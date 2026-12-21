const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

// Load the same classic scripts used by the offline browser entry point.
const source = ['data/locations.js', 'data/expeditions.js', 'engine.js', 'locale.js', 'map.js']
  .map(path => fs.readFileSync(__dirname + '/' + path, 'utf8')).join('\n');
const { sites, profile, actions, startDive, takeAction, score, scene, conditions, returnGas, restoreDive } = vm.runInNewContext(
  source + '\n({ sites, profile, actions, startDive, takeAction, score, scene, conditions, returnGas, restoreDive })'
);

function play(site, seed, route = 1, gear = ['tank', 'lamp', 'reel']) {
  const p = profile(site);
  let d = startDive(site, gear, seed);
  while (!d.ended) {
    const options = actions(p, d);
    let choice;
    if (d.event) choice = ['valve','hazard','cold'].includes(d.event) ? 0 : 1;
    else if (d.photo) choice = options.findIndex(a => a.delta < 0 || a.stop);
    else if (d.step === 1) choice = route;
    else choice = 0;
    assert.ok(choice >= 0 && d.history.length < 20);
    assert.notEqual(d.event, 'buddy');
    for (const { cost } of options) {
      if (cost.minutes) assert.ok(cost.gas > 0);
    }
    const before = d.gas;
    takeAction(p, d, choice);
    assert.equal(d.gas, Math.max(0, before - options[choice].cost.gas));
    if (d.event === 'hazard') d = JSON.parse(JSON.stringify(d));
  }
  return d;
}

test('地点 ID 唯一，坐标与场景有效', () => {
  assert.equal(new Set(sites.map(s => s.id)).size, sites.length);
  const images = new Set();
  for (const site of sites) {
    assert.ok(Math.abs(site.lon) <= 180 && Math.abs(site.lat) <= 90);
    for (let step = 0; step <= 4; step++) {
      for (const route of [0, 1]) images.add(scene(site, { step, route }));
    }
  }
  for (const name of images) assert.ok(fs.existsSync(__dirname + '/assets/' + name + '.webp'), name);
});

test('每个潜点在六种事件组合下都有拍摄后安全返航的路径', () => {
  for (const site of sites) {
    for (let seed = 0; seed < 6; seed++) {
      const gear = site.kind === 'ice' ? ['tank', 'suit', 'reel'] : undefined;
      const d = play(site, seed, 1, gear);
      assert.equal(d.ended, '安全出水', site.name + ' seed ' + seed);
      assert.ok(d.photo && score(d) > 0);
    }
  }
});

test('九顿双洞、折返、超载和失败结算', () => {
  const site = sites.find(s => s.zh === '九顿天窗');
  const p = profile(site);
  assert.throws(() => startDive(site, ['tank', 'lamp', 'suit']));
  for (const route of [0, 1]) {
    const d = play(site, 1, route);
    assert.ok(d.history.includes(p.routes[route]));
    assert.equal(d.ended, '安全出水');
  }
  const early = startDive(site, []);
  takeAction(p, early, 0);
  takeAction(p, early, actions(p, early).findIndex(a => a.delta < 0));
  assert.equal(early.ended, '安全出水');
  assert.equal(early.photo, false);
  const failed = play(site, 1, 0, []);
  assert.notEqual(failed.ended, '安全出水');
  assert.equal(score(failed), 0);
  assert.equal(actions(p, failed).length, 0);
});

test('深度、低温、紧张、漏气和游速会影响耗气或返程风险', () => {
  const d = startDive(sites[0], ['tank'], 2);
  const p = profile(sites[0]);
  const base = conditions(p, d, 30);
  assert.ok(base.litres > conditions(p, d, 10).litres);
  assert.ok(base.temp < conditions(p, d, 10).temp);
  assert.ok(conditions(p, { ...d, warmth: 10 }, 30).litres > base.litres);
  assert.ok(conditions(p, { ...d, nerve: 10 }, 30).litres > base.litres);
  for (const choice of [0, 1, 0, 0]) takeAction(p, d, choice);
  assert.equal(d.event, 'valve');
  takeAction(p, d, 1);
  assert.ok(d.leak);
  assert.ok(returnGas(p, d) > returnGas(p, { ...d, leak: false }));
  takeAction(p, d, actions(p, d).findIndex(a => a.repair));
  assert.equal(d.leak, false);
  const back = state => actions(p, state).find(a => a.delta < 0).cost;
  const fast = back({ ...d, pace: 'fast' });
  assert.ok(fast.minutes < back(d).minutes && fast.nerve > back(d).nerve);
});

test('浑水、偏航、捷径折返障碍及模拟停留', () => {
  const p = profile(sites[0]);
  const d = startDive(sites[0], ['tank'], 1);
  for (const choice of [0, 1, 1]) takeAction(p, d, choice);
  assert.equal(conditions(p, d).visibility, 1);
  assert.equal(d.event, 'drift');
  takeAction(p, d, 0);
  takeAction(p, d, actions(p, d).findIndex(a => a.delta < 0));
  assert.equal(d.event, 'trap');
  const deep = play(sites[0], 1);
  assert.equal(deep.rested, true);
  assert.equal(deep.trace.length, deep.history.length);
  assert.equal(deep.trace.at(-1).depth, 0);
  assert.equal(deep.trace.at(-1).gas, deep.gas);
});

test('首版九顿北洞存档可继续并独自返航，保留历史记录', () => {
  const saved = {
    siteId: 'exp-九顿天窗', gear: ['tank', 'lamp', 'reel'], seed: 2,
    gas: 93, maxGas: 140, light: 118, maxLight: 145, warmth: 80, nerve: 84,
    minutes: 18, step: 3, peak: 44, route: 1, returning: false, event: 'buddy',
    history: ['前往分岔口', '北洞竖井', '等待水况稳定', '前往双洞交汇处'],
  };
  const d = restoreDive(sites[0], structuredClone(saved));
  const p = profile(sites[0]);
  assert.equal(d.event, 'mask');
  assert.equal(d.gas, 93);
  while (!d.ended) {
    const i = d.event ? 0 : actions(p, d).findIndex(a => a.delta < 0 || a.stop);
    assert.ok(i >= 0 && d.history.length < 20);
    takeAction(p, d, i);
  }
  assert.equal(d.ended, '安全出水');
  assert.deepEqual(d.history.slice(0, 4), saved.history);
  assert.equal(d.trace.length, d.history.length - 4);
});

test('精选任务、地形、故障及日志都支持英文，切换语言不修改潜水状态', () => {
  const context = vm.createContext({});
  vm.runInContext(source, context);
  const labels = vm.runInContext(`
    language = 'en';
    featured.flatMap(s => {
      const p = profile(s);
      const d = startDive(s, ['tank'], 1);
      const labels = [siteName(s), introduction(s,p), t(p.target), t(p.label), t(p.goal),
        t(p.junction), ...p.routes.map(t), actionText('绕行调查' + p.landmark), actionText('拍摄' + p.target)];
      for (const event of ['hazard','trap','cold','light','mask','drift','valve','buoyancy']) {
        d.event = event;
        labels.push(t(encounter(p,d).story), ...actions(p,d).map(a => actionText(a.label)));
      }
      return labels;
    })
  `, context);
  for (const label of labels) {
    assert.ok(label);
    assert.doesNotMatch(label, /[\p{Script=Han}]/u);
  }
  assert.equal(vm.runInContext("language='zh'; actionText('前往分岔口')", context), '前往分岔口');
  assert.ok(sites.some(s => s.special && s.search.includes('zoutpier')));
});
