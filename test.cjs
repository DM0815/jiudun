const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

// Load the same classic scripts used by the offline browser entry point.
const source = ['data/locations.js', 'data/expeditions.js', 'engine.js', 'map.js']
  .map(path => fs.readFileSync(__dirname + '/' + path, 'utf8')).join('\n');
const { sites, profile, actions, startDive, takeAction, score, scene } = vm.runInNewContext(
  source + '\n({ sites, profile, actions, startDive, takeAction, score, scene })'
);

function play(site, seed, route = 1, gear = ['tank', 'lamp', 'reel']) {
  const p = profile(site);
  let d = startDive(site, gear, seed);
  while (!d.ended) {
    const options = actions(p, d);
    let choice;
    if (d.event) choice = d.event === 'buddy' ? 0 : 1;
    else if (d.photo) choice = options.findIndex(a => a.delta < 0);
    else if (d.step === 1) choice = route;
    else choice = 0;
    assert.ok(choice >= 0 && d.history.length < 20);
    takeAction(p, d, choice);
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
