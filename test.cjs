const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

// Load the same classic scripts used by the offline browser entry point.
const source = ['data/locations.js', 'data/expeditions.js', 'data/caves.js', 'caves.js', 'engine.js', 'locale.js', 'map.js']
  .map(path => fs.readFileSync(__dirname + '/' + path, 'utf8')).join('\n');
const api = vm.runInThisContext(`(() => {
  ${source}
  return { sites, profile, liveActions, beginTask, advance, startDive, score, scene, conditions,
    returnGas, restoreDive, startingCash, checkout, useSupply, payout, loadout, handleReel, inWater, switchTank, mainPressure, cavePosition, followTarget,
    adjustTrim, lineLength, swimDepth, viewfinder, lift, clearSwim, aimLamp };
})()`);
const { sites, profile, liveActions, beginTask, advance, startDive, score, scene, conditions,
  returnGas, restoreDive, startingCash, checkout, useSupply, payout, loadout, handleReel, inWater, switchTank, mainPressure, cavePosition } = api;

function act(p, d, index = 0) {
  const action = liveActions(p, d)[index];
  assert.ok(action && !action.disabled);
  beginTask(p, d, index);
  while (d.busy && !d.ended) {
    const before = d.gas;
    advance(p, d, 0, 0, .05);
    assert.ok(d.gas < before);
  }
}

function photograph(p, d) {
  for (let i = 0; i < 100 && api.lineLength(p, d, p.subject) > .5; i++) {
    advance(p, d, 0, 0, .05, p.subject);
  }
  api.adjustTrim(p, d, 0);
  for (let i = 0; i < 160 && d.focus < 1 && !d.ended; i++) advance(p, d, 0, 0, .05);
  assert.equal(d.focus, 1, d.siteId + ' ' + [d.x, d.y, d.ended]);
  act(p, d);
}

function swimTo(p, d, x, y) {
  for (let i = 0; i < 800 && !d.ended; i++) {
    if (d.event) {
      act(p, d);
      continue;
    }
    if (Math.hypot(x - d.x, y - d.y) < 1) return;
    advance(p, d, x - d.x, y - d.y, .05);
    if (p.cave) assert.ok(inWater(p.cave,d));
  }
  assert.ok(d.ended, 'Could not reach ' + [d.siteId,x,y,d.x,d.y,d.reel.used]);
}

function surface(p, d, side) {
  if (p.cave) {
    const path = p.cave.entries[side > 0 ? 1 : 0] || p.cave.entries[0];
    const position = cavePosition(p.cave,d);
    for (const point of path.slice().reverse()) {
      if (point.along < position.along) swimTo(p, d, point.x, point.y);
    }
  } else {
    // Cross below the ridge before ascending, or a cross-current can carry us into the other lane.
    if (d.y > 72 && d.x * side < 0) swimTo(p, d, side * 12, 72);
    swimTo(p, d, side * 30, 46);
    swimTo(p, d, 0, 0);
  }
  if (!d.ended) act(p, d);
}

function play(site, seed, route = 1, gear = ['tank', 'lamp', 'reel'], extra = false) {
  const p = profile(site);
  const d = startDive(site, gear, seed);
  const side = route ? 1 : -1;
  if (p.cave) {
    const path = p.cave.entries[route] || p.cave.entries[0];
    for (const point of path) swimTo(p, d, point.x, point.y);
  } else {
    swimTo(p, d, side * 30, 46);
    swimTo(p, d, p.drift, 96);
  }
  if (!d.ended) photograph(p, d);
  if (!d.ended && extra) act(p, d);
  surface(p, d, side);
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
      const gear = site.kind === 'cave' ? ['fins','suit','reel'] : ['tank','suit','reel'];
      const d = play(site, seed, 1, gear);
      assert.equal(d.ended, '安全出水', site.name + ' seed ' + seed + JSON.stringify(d));
      assert.ok(d.photo && score(d) > 0);
    }
  }
});

test('启动资金、跨站装备、超载、补给与补货', () => {
  const wallet = { cash: startingCash, owned: [], packed: [] };
  assert.equal(wallet.cash, 1200);
  assert.equal(checkout(wallet, sites[0], ['tank','suit','lamp']), null);
  assert.equal(checkout(wallet, sites[0], ['tank','tank']), null);
  assert.equal(wallet.cash, 1200);
  const d = checkout(wallet, sites[0], ['tank', 'heat', 'pack', 'cell']);
  assert.equal(wallet.cash, 300);
  assert.equal(loadout(d.gear, wallet.owned).cost, 0);
  assert.equal(useSupply(wallet, d, 'cell'), false);
  d.light = 60;
  d.warmth = 30;
  assert.equal(useSupply(wallet, d, 'cell'), true);
  assert.equal(useSupply(wallet, d, 'cell'), false);
  assert.equal(useSupply(wallet, d, 'pack'), true);
  assert.equal(useSupply(wallet, d, 'heat'), true);
  assert.equal(useSupply(wallet, d, 'heat'), false);
  assert.equal(d.light, 90);
  assert.equal(d.warmth, 30);
  assert.equal(d.heating, 53);
  advance(profile(sites[0]), d, 0, 0, 1);
  assert.equal(d.heating, 52);
  assert.ok(d.warmth > 30);
  advance(profile(sites[0]), d, 0, 0, 52);
  assert.equal(d.heating, 0);
  const warmed = d.warmth;
  advance(profile(sites[0]), d, 0, 0, 1);
  assert.ok(d.warmth < warmed);
  assert.ok(wallet.packed.includes('heat') && !wallet.owned.includes('pack'));
  const next = checkout(wallet, sites[1], ['tank','heat','pack','cell']);
  assert.equal(next.spent, 150);
  assert.equal(wallet.cash, 150);
  assert.equal(checkout(wallet, sites[1], ['lamp']), null);
  assert.equal(wallet.cash, 150);
  assert.ok(!loadout(['tank','suit','lamp','reel']).valid);
});

test('九顿双洞、记录仪、提前折返和失败结算', () => {
  const site = sites[0];
  const p = profile(site);
  assert.throws(() => startDive(site, ['tank','suit','lamp','reel']));
  for (const route of [0, 1]) {
    const d = play(site, 2, route, undefined, true);
    assert.ok(d.history.includes(p.routes[route]), JSON.stringify(d));
    assert.equal(d.ended, '安全出水');
    assert.ok(d.photo && d.extra);
    assert.equal(payout(p, d), 520);
    assert.equal(d.rested, true);
    assert.equal(d.trace.length, d.history.length);
    assert.equal(d.trace.at(-1).depth, 0);
    assert.equal(d.trace.at(-1).gas, Math.ceil(d.gas));
  }
  const early = startDive(site, []);
  swimTo(p, early, 0, 14);
  swimTo(p, early, 0, 0);
  act(p, early);
  assert.equal(early.ended, '安全出水');
  assert.equal(payout(p, early), 0);
  const failed = startDive(site, []);
  failed.gas = .01;
  failed.photo = true;
  advance(p, failed, 0, 0, .2);
  assert.equal(failed.ended, '气源耗尽');
  assert.equal(score(failed), 0);
  assert.equal(payout(p, failed), 0);
  assert.equal(liveActions(p, failed).length, 0);
});

test('悬停耗气、暂停冻结、脚蹼加速和深度影响', () => {
  const d = startDive(sites[0], ['tank'], 2);
  const p = profile(sites[0]);
  advance(p, d, 0, 0, 1);
  assert.ok(d.gas < d.maxGas && d.light < d.maxLight);
  d.paused = true;
  const frozen = JSON.stringify(d);
  advance(p, d, 1, 1, 1);
  assert.equal(JSON.stringify(d), frozen);
  d.paused = false;
  const fast = { ...d, pace:'fast' };
  const fins = { ...d, gear:['fins'] };
  for (const player of [d, fast, fins]) advance(p, player, 0, 1, .1);
  assert.ok(fast.y > fins.y && fins.y > d.y);
  assert.ok(fast.nerve < d.nerve && fast.gas < d.gas);
  assert.ok(fast.litres > d.litres && fast.breath > d.breath);
  const base = conditions(p, d, 30);
  assert.ok(base.litres > conditions(p, d, 10).litres);
  assert.equal(base.temp, 21);
  assert.ok(conditions(p, { ...d, warmth: 10 }, 30).litres > base.litres);
  assert.ok(conditions(p, { ...d, nerve: 10 }, 30).litres > base.litres);
});

test('短踢按米换算，松开滑行、反向制动，悬停和调节浮力消耗当前气源', () => {
  const site = sites[0], p = profile(site);
  const shallow = sites.find(s => s.depth === 5);
  const lake = profile(shallow);
  const d = startDive(site, ['tank']);
  const other = startDive(shallow, ['tank']);
  for (let i = 0; i < 20; i++) {
    advance(p, d, 0, 1, .05);
    advance(lake, other, 0, 1, .05);
  }
  const depth = api.swimDepth(p, d);
  assert.ok(depth > .4 && Math.abs(depth - api.swimDepth(lake, other)) < .05);
  const speed = d.vy;
  advance(p, d, 0, 0, .1);
  assert.ok(api.swimDepth(p, d) > depth && d.vy > 0 && d.vy < speed);
  advance(p, d, 0, -1, .05);
  assert.ok(d.vy > 0);
  advance(p, d, 0, -1, .3);
  assert.ok(d.vy < 0);
  switchTank(p, d);
  const main = mainPressure(d), reserve = d.stageBar;
  api.adjustTrim(p, d, 1);
  assert.ok(d.stageBar < reserve && Math.abs(mainPressure(d) - main) < 1e-8);
  assert.ok(api.lift(p, d) > 0);
  const gas = d.gas;
  api.adjustTrim(p, d, -1);
  assert.ok(api.lift(p, d) < 0);
  assert.equal(d.gas, gas);
  api.adjustTrim(p, d, 0);
  assert.ok(d.hovering && Math.abs(api.lift(p, d)) < .01);
  for (let i = 0; i < 20; i++) advance(p, d, 0, 0, .05);
  const held = d.y;
  advance(p, d, 0, 0, 3);
  assert.ok(Math.abs(held - d.y) < .001 && d.gas < gas);
  advance(p, d, 1, 0, .1);
  assert.equal(d.hovering, false);
  assert.ok(d.vx > 0);
  advance(p, d, -1, 0, .02);
  assert.equal(d.facing, 1);
  const angle = d.lampAngle;
  advance(p, d, -1, 0, .3);
  api.aimLamp(d, .3);
  assert.equal(d.facing, -1);
  const turn = Math.abs(d.lampAngle - angle);
  assert.ok(turn > 0 && turn < Math.PI);
  assert.equal(restoreDive(site, JSON.parse(JSON.stringify(d))).lampAngle, d.lampAngle);
  advance(p, d, -1, 0, .3);
  api.aimLamp(d, .3);
  assert.ok(Math.cos(d.lampAngle) < -.95);
});

test('九顿取景受实际能见度、泥沙和游动限制，对焦可读档且需手动按快门', () => {
  const site = sites[0], p = profile(site);
  let d = startDive(site, []);
  Object.assign(d, { x: p.subject.x, y: p.subject.y - 5, passedFork: true, passedDeep: true });
  api.adjustTrim(p, d, 0);
  advance(p, d, 0, 0, 1);
  const water = conditions(p, d, api.swimDepth(p, d));
  assert.equal(water.visibility, 2);
  assert.equal(api.viewfinder(p, d, water).range, 6);
  assert.equal(d.focus, 0);
  const light = d.light;
  beginTask(p, d, 0);
  assert.ok(!d.busy && !d.photo && d.light === light);
  for (let i = 0; i < 100 && api.lineLength(p, d, p.subject) > .5; i++) advance(p, d, 0, 0, .05, p.subject);
  assert.ok(api.lineLength(p, d, p.subject) <= .5 && d.stroke && !d.focus);
  api.adjustTrim(p, d, 0);
  d.silt = { x: d.x, y: d.y, time: d.seconds };
  advance(p, d, 0, 0, .5);
  assert.equal(d.focus, 0);
  assert.ok(api.lineLength(p, d, p.subject) < 1);
  assert.equal(api.viewfinder(p, d, conditions(p, d)).hint, '等待泥沙沉降');
  for (let i = 0; i < 140 && !d.focus; i++) advance(p, d, 0, 0, .05);
  assert.ok(d.focus > 0 && d.focus < 1);
  const saved = JSON.parse(JSON.stringify(d));
  d = restoreDive(site, saved);
  assert.equal(d.focus, saved.focus);
  advance(p, d, 0, 0, 1);
  assert.equal(d.focus, 1);
  assert.equal(d.photo, false);
  // On a narrow screen the subject can be right of the diver but left of the extended hand.
  api.aimLamp(d, .05, { x: -24, y: 20 });
  assert.ok(Math.abs(d.lampAngle - Math.atan2(20, -24)) < 1e-8);
  advance(p, d, -1, 0, .05);
  assert.equal(d.focus, 0);
  assert.equal(liveActions(p, d)[0].disabled, true);
  photograph(p, d);
  assert.equal(d.photo, true);
});

test('浑水、偏航、漏气、中途读档和折返障碍', () => {
  const p = profile(sites[0]);
  let d = startDive(sites[0], ['tank'], 2);
  const north = p.cave.entries[1];
  for (const point of north.slice(1,4)) swimTo(p, d, point.x, point.y);
  for (let i = 0; i < 200 && !d.event; i++) advance(p, d, 31 - d.x, 35 - d.y, .05);
  assert.equal(d.event, 'hazard');
  const y = d.y;
  advance(p, d, 0, 1, .5);
  assert.ok(d.y >= y && d.event);
  act(p, d, 1);
  assert.equal(conditions(p, d).visibility, 1);
  assert.equal(d.event, 'drift');
  act(p, d);
  for (const point of north.slice(4,7)) swimTo(p, d, point.x, point.y);
  for (let i = 0; i < 200 && !d.event; i++) advance(p, d, 30 - d.x, 79 - d.y, .05);
  assert.equal(d.event, 'valve');
  act(p, d, 1);
  assert.ok(d.leak);
  assert.ok(returnGas(p, d) > returnGas(p, { ...d, leak: false }));
  beginTask(p, d, liveActions(p, d).findIndex(a => a.type === 'repair'));
  advance(p, d, 0, 0, .5);
  d = restoreDive(sites[0], JSON.parse(JSON.stringify(d)));
  assert.equal(d.busy, 1.5);
  advance(p, d, 0, 0, d.busy);
  assert.equal(d.leak, false);
  surface(p, d, 1);
  assert.equal(d.history.filter(label => label === '搜索替代路线').length, 1);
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
  surface(p, d, 1);
  assert.equal(d.ended, '安全出水');
  assert.deepEqual(d.history.slice(0, 4), saved.history);
  assert.equal(d.trace.length, d.history.length - 4);
});

test('精选任务、地形、故障及日志都支持英文，切换语言不修改潜水状态', () => {
  const context = vm.createContext({});
  vm.runInContext(source, context);
  const labels = vm.runInContext(`
    language = 'en';
    sites.filter(s => s.special || s.kind === "cave").flatMap(s => {
      const p = profile(s);
      const d = startDive(s, ['tank'], 1);
      const labels = [siteName(s), introduction(s,p), t(p.target), t(p.label), t(p.goal),
        t(p.junction), ...p.routes.map(t), actionText('绕行调查' + p.landmark), actionText('拍摄' + p.target)];
      for (const event of ['hazard','trap','cold','light','mask','drift','valve','buoyancy']) {
        d.event = event;
        labels.push(t(encounter(p,d).story), ...liveActions(p,d).map(a => actionText(a.label)));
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

function followBack(p, d) {
  d.following = true;
  for (let i = 0; i < 3000 && d.following && !d.ended; i++) {
    if (d.event) act(p, d);
    else advance(p, d, 0, 0, .05);
    assert.ok(inWater(p.cave, d));
  }
  assert.equal(d.following, false, d.siteId);
  assert.equal(d.ended, '', d.siteId);
}

test('逐洞核查剖面、线轮二次固定、接线存档、循线返航与收线', () => {
  const caves = sites.filter(site => site.kind === 'cave');
  assert.equal(caves.length, 88);
  assert.equal(caves.filter(site => profile(site).cave.practice).length, 1);
  for (const site of caves) {
    const p = profile(site);
    const cave = p.cave;
    assert.match(cave.source, /^https?:\/\//);
    assert.ok(cave.zh && cave.en && cave.span > 0 && cave.depth > 0);
    assert.ok(inWater(cave, cave.target) && inWater(cave, cave.survey));
    for (const path of cave.paths) {
      if (cave.entries.includes(path)) continue;
      const [junction] = path;
      assert.ok(cave.entries[0].some(pt => pt.x === junction.x && pt.y === junction.y), site.name);
    }
    for (const [index, path] of cave.entries.entries()) {
      let d = startDive(site, ['suit', 'fins'], 1);
      handleReel(p, d);
      assert.equal(d.reel.nodes.length, 1);
      const [ring, ...main] = cave.lines[index];
      for (const pt of path) {
        if (pt.along >= ring.along) break;
        swimTo(p, d, pt.x, pt.y);
        if (!d.reel.secondary && d.reel.nodes.length > 2) handleReel(p, d);
      }
      swimTo(p, d, ring.x, ring.y);
      if (!d.reel.secondary) handleReel(p, d);
      assert.ok(d.reel.secondary, site.name);
      handleReel(p, d);
      assert.equal(d.reel.attached, index, site.name);
      assert.ok(d.reel.used > 0 && d.reel.used <= 75);
      const saved = JSON.parse(JSON.stringify(d));
      d = restoreDive(site, saved);
      assert.deepEqual(d.reel, saved.reel);
      for (const pt of main) swimTo(p, d, pt.x, pt.y);
      photograph(p, d);
      assert.ok(d.photo, site.name);
      followBack(p, d);
      handleReel(p, d);
      assert.ok(d.reel.recovering, site.name + ' ' + [d.x, d.y]);
      followBack(p, d);
      handleReel(p, d);
      assert.equal(d.reel.nodes.length, 0, site.name);
      assert.equal(d.reel.used, 0);
      act(p, d);
      assert.equal(d.ended, '安全出水', site.name);
    }
  }
});

test('Goul de la Tannerie 跨相邻水域可循线，窄岩壁仍会阻挡', () => {
  const site = sites.find(s => s.name === 'Goul de la Tannerie');
  const p = profile(site);
  const d = startDive(site, []);
  d.reel.attached = 0;
  d.x = 3;
  d.y = 18.5;
  const target = api.followTarget(p.cave, d);
  assert.ok(target && target.distance < 5);
  followBack(p, d);
  const marker = p.cave.lines[0][0];
  assert.ok(Math.hypot(d.x - marker.x, d.y - marker.y) < 1);

  // Farther down the same line a thin rock lip interrupts the 4.71-unit swim.
  d.x = 34;
  d.y = 16.5;
  assert.ok(inWater(p.cave, d));
  assert.ok(cavePosition(p.cave, d).distance < 5);
  assert.equal(inWater(p.cave, { x: 33.91, y: 16.34 }), false);
  assert.equal(api.followTarget(p.cave, d), null);
  assert.equal(api.clearSwim(p.cave, d, { x: 33.82, y: 16.18 }), false);
});

test('九顿交汇处的返程估算跟随已接主线，离线后按所在洞道计算', () => {
  const site = sites[0], p = profile(site);
  const d = startDive(site, []);
  d.x = p.cave.target.x - 2;
  d.y = p.cave.target.y;
  d.route = 0;
  assert.equal(returnGas(p, d), 21);
  d.reel.attached = 1;
  // Rejoining the north line adds a short swim at 112 m (28.09 units total).
  assert.equal(returnGas(p, d), 29);
  d.x = p.cave.target.x + 2;
  d.reel.attached = 0;
  assert.equal(returnGas(p, d), 22);
  d.x = p.cave.survey.x;
  d.y = p.cave.survey.y;
  d.reel.attached = 1;
  const fromSidePassage = returnGas(p, d);
  d.reel.attached = null;
  assert.equal(fromSidePassage, returnGas(p, d));
});

test('Vrbnik 洞口返程不能穿墙绕到相邻竖井', () => {
  const site = sites.find(s => s.name === 'Grotte Vrbnik');
  const p = profile(site);
  const d = startDive(site, []);
  d.x = -12;
  d.y = 11;
  assert.ok(inWater(p.cave, d));
  assert.equal(inWater(p.cave, { x: -15, y: d.y }), false);
  assert.equal(returnGas(p, d), 1);
  d.x = -23;
  assert.ok(inWater(p.cave, d));
  assert.equal(returnGas(p, d), 10);
});

test('达哈卜调查点返程须先下潜穿过 59 米拱门', () => {
  const site = sites.find(s => s.name === '达哈卜蓝洞');
  const p = profile(site);
  const d = startDive(site, []);
  const { survey, target } = p.cave;
  d.x = target.x;
  d.y = target.y;
  const fromArch = returnGas(p, d);
  d.x = survey.x;
  d.y = survey.y;
  const projection = cavePosition(p.cave, d);
  assert.equal(inWater(p.cave, { x: (projection.x + d.x) / 2, y: (projection.y + d.y) / 2 }), false);
  // The outer shaft and the entire entry passage together cost 24.59 gas units.
  assert.ok(fromArch < 25);
  assert.equal(returnGas(p, d), 25);
  d.reel.attached = 0;
  assert.equal(returnGas(p, d), 25);
});

test('岩壁阻挡直穿，线轮放尽时须先回收', () => {
  const site = sites[0], p = profile(site);
  const d = startDive(site, []);
  assert.equal(startDive(site, ['reel']).reel.capacity, 135);
  assert.equal(inWater(p.cave, { x:0, y:55 }), false);
  for (let i = 0; i < 300; i++) advance(p, d, 0, 1, .05);
  assert.ok(d.y < 55 && inWater(p.cave, d));
  assert.ok(d.silt && !d.event);
  assert.equal(conditions(p, d).visibility, 1);
  api.adjustTrim(p, d, 0);
  for (let i = 0; i < 141; i++) advance(p, d, 0, 0, .05);
  assert.equal(d.silt, null);
  assert.ok(conditions(p, d).visibility > 1);
  const tied = startDive(site, []);
  handleReel(p, tied);
  for (const point of p.cave.entries[0].slice(1, 5)) swimTo(p, tied, point.x, point.y);
  for (let i = 0; i < 100 && !tied.reel.full; i++) advance(p, tied, 1, 0, .05);
  assert.ok(tied.reel.full && tied.reel.used <= 75);
  handleReel(p, tied);
  assert.ok(tied.reel.recovering);
  followBack(p, tied);
  handleReel(p, tied);
  assert.equal(tied.reel.used, 0);
});

test('主瓶与独立气源、漏气隔离、自动切换和备用灯耗尽', () => {
  const p = profile(sites[0]);
  const d = startDive(sites[0], ['tank']);
  assert.equal(mainPressure(d), 200);
  assert.equal(d.stageBar, 200);
  advance(p, d, 0, 0, 3);
  const after = mainPressure(d);
  assert.ok(Math.abs(after - (200 - 14 / 24)) < 1e-8);
  assert.equal(d.stageBar, 200);
  switchTank(p, d);
  advance(p, d, 0, 0, 3);
  assert.ok(Math.abs(mainPressure(d) - after) < 1e-8);
  assert.ok(Math.abs(d.stageBar - (200 - 14 / 3)) < 1e-8);
  d.leak = true;
  advance(p, d, 0, 0, 3);
  assert.ok(Math.abs(mainPressure(d) - (after - 1)) < 1e-8);
  act(p, d);
  assert.equal(d.leak, false);
  switchTank(p, d);
  assert.equal(d.onStage, false);
  d.gas = (d.stageBar * 3 + 1) / 48;
  advance(p, d, 0, 0, 3);
  assert.equal(d.onStage, true);
  assert.ok(mainPressure(d) < 1e-8);
  d.light = .01;
  d.event = 'light';
  assert.equal(conditions(p, d).visibility, 0);
  act(p, d, 1);
  assert.equal(d.backups, 1);
  assert.ok(conditions(p, d).visibility > 0);
  d.light = .01;
  advance(p, d, 0, 0, .1);
  assert.equal(d.backups, 0);
  d.light = .01;
  advance(p, d, 0, 0, .1);
  assert.equal(d.ended, '照明中断');
});

test('故障期间电量耗尽时，自动换灯立即恢复视野且只用一支备用灯', () => {
  const p = profile(sites[0]);
  const d = startDive(sites[0], []);
  d.event = 'light';
  d.light = .01;
  advance(p, d, 0, 0, .1);
  assert.equal(d.backups, 1);
  assert.equal(d.event, null);
  assert.ok(conditions(p, d).visibility > 0);
  assert.ok(!liveActions(p, d).some(action => action.label === '切换备用灯'));
});
