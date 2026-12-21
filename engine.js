const environments = {
  cave: {
    label: '洞穴', scenes: ['shallow', 'deep'], risk: 3,
    routes: ['钟乳石廊', '垂直井道'], junction: '双洞交汇处', goal: '地下河暗厅',
    target: '水下石笋群', intro: '越过最后一道天光，沿岩壁寻找暗河的交汇处。',
    hazard: '一片泥云从岩顶落下，灯光在面前散成一团白雾。', trap: '回程的泥云吞没了引导线。',
  },
  wreck: {
    label: '沉船', scenes: ['wreck', 'wreck2'], risk: 3,
    routes: ['左舷甲板', '货舱裂口'], junction: '升降井', goal: '船体深处',
    target: '锈蚀的舵轮', intro: '一座倾覆的钢铁迷宫，穿过旧船舱寻找最后的航行痕迹。',
    hazard: '腐朽的舱板突然落下，细碎的铁锈在水中翻涌。', trap: '散开的渔网堵住了离开船舱的路。',
  },
  reef: {
    label: '珊瑚礁', scenes: ['reef', 'reef2'], risk: 1,
    routes: ['浅礁花园', '外礁水道'], junction: '珊瑚拱门', goal: '清洁站',
    target: '海葵与小丑鱼', intro: '穿过珊瑚花园，在鱼群聚集的礁盘边缘架起相机。',
    hazard: '大群雀鲷突然涌出，几乎看不见前方的礁石。', trap: '浪涌卷起白沙，礁沟轮廓消失了。',
  },
  wall: {
    label: '断崖', scenes: ['wall', 'wall2'], risk: 3,
    routes: ['背流石台', '崖外蓝水'], junction: '岩壁折角', goal: '悬崖边缘',
    target: '断层全景', intro: '海床在脚下戛然而止。岩壁外的蓝水深不见底。',
    hazard: '贴着岩壁的下沉流突然加速，气泡被压成一道弧线。', trap: '一股横流把你推离岩壁。',
  },
  lake: {
    label: '湖泊', scenes: ['fresh', 'shallow'], risk: 2,
    routes: ['水草缓坡', '沉木峡谷'], junction: '冷泉口', goal: '湖底平台',
    target: '沉木年轮', intro: '湖底的沉木隐约可见，冷暖水交汇处的光影正在扭曲。',
    hazard: '水温骤降，面镜边缘正在起雾。', trap: '湖底沉积物掩住了旧航迹。',
  },
  ruin: {
    label: '遗迹', scenes: ['ruin', 'lake'], risk: 2,
    routes: ['残垣外缘', '石门内侧'], junction: '淤积石阶', goal: '遗迹中心',
    target: '石刻纹样', intro: '光线穿过残垣，石缝里还留着岁月冲不走的痕迹。',
    hazard: '石阶突然塌落，积存多年的泥沙遮住了整条路。', trap: '碎石挡住出口，石门被淤泥掩埋。',
  },
  ice: {
    label: '冰下', scenes: ['ice', 'ice2'], risk: 3,
    routes: ['冰脊下沿', '浮冰裂隙'], junction: '蓝冰穹顶', goal: '冰川暗面',
    target: '冰层气泡带', intro: '冰盖上方传来低沉的开裂声。冰冷的蓝色一直延伸到视野尽头。',
    hazard: '碎冰不断擦过头顶，冰层的回响盖住了呼吸声。', trap: '浮冰挤压了来路，冰屑在灯前飞舞。',
  },
  sea: {
    label: '开放水域', scenes: ['sea', 'sea2'], risk: 2,
    routes: ['沿岸浅滩', '离岸急流'], junction: '潮流交界', goal: '蓝水深处',
    target: '环游的鱼群', intro: '跟随水流进入蓝水，寻找从远洋赶来的访客。',
    hazard: '一股突如其来的逆流把鱼群冲散，四周失去了参照物。', trap: '潮水改变了方向，返程浮标已经漂远。',
  },
};

const startingCash = 1200;
const maxWeight = 9;
const equipment = {
  tank: { name: '备用气瓶', cost: 500, weight: 4, effect: '独立气源 · 3 L × 200 bar' },
  suit: { name: '加厚潜服', cost: 400, weight: 3, effect: '降低 40% 热量流失' },
  lamp: { name: '长续航灯', cost: 350, weight: 2, effect: '电量上限 +45' },
  reel: { name: '导向线轮', cost: 300, weight: 2, effect: '洞潜主线轮 75 → 135 m' },
  camera: { name: '微光相机', cost: 400, weight: 2, effect: '拍照省电，照片分翻倍' },
  heat: { name: '发热背心', cost: 250, weight: 1, effect: '持续供热 35 秒' },
  fins: { name: '碳纤脚蹼', cost: 450, weight: 2, effect: '游速提高 20%' },
  cell: { name: '应急电池', cost: 90, weight: .5, effect: '预接备用电源 · 30 电量' },
  pack: { name: '暖包', cost: 60, weight: .5, effect: '消耗品 · 持续保温 18 秒' },
};

const landmarks = {
  cave: ['侧洞化石带', '倒悬石笋', '涌泉裂缝'],
  wreck: ['沉船铭牌', '断裂螺旋桨', '船长室'],
  reef: ['海扇花园', '鹿角珊瑚丛', '海葵岩'],
  wall: ['玄武岩柱', '悬空石桥', '断壁裂痕'],
  lake: ['淡水海绵', '古树桩', '水下泉眼'],
  ruin: ['倒塌门柱', '遗失的碑文', '石墙缺口'],
  ice: ['冰下气泡', '冰脊裂纹', '浮冰倒影'],
  sea: ['鱼群回波', '漂流浮标', '海流分界线'],
};

function loadout(gear, owned = []) {
  let cost = 0, weight = 0;
  for (const key of gear) {
    if (!owned.includes(key)) cost += equipment[key].cost;
    weight += equipment[key].weight;
  }
  const valid = weight <= maxWeight && new Set(gear).size === gear.length;
  return { cost, weight, drag: Math.max(0, weight - 6), valid };
}

function checkout(state, site, gear) {
  const order = loadout(gear, state.owned);
  if (!order.valid || order.cost > state.cash) return null;
  const d = startDive(site, gear);
  state.cash -= order.cost;
  state.owned = [...new Set([...state.owned, ...gear])];
  state.packed = [...gear];
  d.spent = order.cost;
  return d;
}

function useSupply(state, d, key) {
  if (d.ended || d.paused || !d.gear.includes(key) || !state.owned.includes(key)) return false;
  if (key === 'heat' && !d.heatUsed && d.warmth < 100) {
    d.heating += 35;
    d.heatUsed = true;
    return true;
  }
  if (key === 'pack' && d.warmth < 100) d.heating += 18;
  else if (key === 'cell' && d.light < d.maxLight) d.light = Math.min(d.maxLight, d.light + 30);
  else return false;
  state.owned = state.owned.filter(id => id !== key);
  state.packed = state.packed.filter(id => id !== key);
  d.gear = d.gear.filter(id => id !== key);
  return true;
}

function fee(p) {
  return 100 + 100 * p.risk;
}

function payout(p, d) {
  if (d.ended !== '安全出水') return 0;
  return (d.photo ? fee(p) : 0) + (d.survey ? 80 : 0) + (d.extra ? 120 : 0);
}

function siteNumber(id) {
  let n = 0;
  for (const c of id) n = (n * 31 + c.codePointAt(0)) >>> 0;
  return n;
}

function profile(site) {
  const n = siteNumber(site.id);
  const env = environments[site.kind];
  const jiudun = site.zh === '九顿天窗';
  const depth = site.depth ?? (10 + env.risk * 9 + n % 20);
  const cave = getSection(site, n, depth);
  const drift = (n >>> 3) % 41 - 20;
  return {
    ...env, depth: cave?.depth ?? depth, span: cave?.span ?? 60, cave, jiudun,
    visibility: cave?.visibility ?? (5 + (n >>> 13) % 19),
    temperature: cave?.temperature ?? (site.kind === 'ice' ? 2 : 27 - n % 9),
    target: cave?.targetName || site.target || env.target,
    levels: [0, .12 + n % 9 / 100, .33 + (n >>> 5) % 18 / 100, .61 + (n >>> 12) % 19 / 100, 1],
    ridgeWidth: 15 + n % 9,
    surveyX: (n >>> 10) % 2 ? -39 : 39,
    landmark: landmarks[site.kind][(n >>> 16) % 3],
    drift, subject: cave?.target || { x: drift, y: 96 },
    routes: jiudun ? ['南洞石廊', '北洞竖井'] : env.routes,
    dark: (['cave', 'wreck'].includes(site.kind) ? 9 : 5) + (n >>> 4) % 3,
    flow: env.risk + (n >>> 8) % 3,
  };
}

function startDive(site, gear, seed = Math.floor(Math.random() * 100000)) {
  if (!loadout(gear).valid) throw Error('装备超限');
  const cylinderLitres = site.kind === 'cave' ? 24 : 12;
  const maxGas = 100 + (gear.includes('tank') ? 300 / cylinderLitres : 0);
  const maxLight = gear.includes('lamp') ? 145 : 100;
  return {
    cylinderLitres, stageBar: gear.includes('tank') ? 200 : 0, onStage: false,
    backups: 2, heating: 0,
    reel: initialReel(gear), progress: 0,
    x: 0, y: 0, facing: 1, seconds: 0, busy: 0, task: null, paused: false,
    vx: 0, vy: 0, stroke: 0, trim: 0, hovering: false, silt: null, focus: 0, breath: 0, lampAngle: 0,
    pace: 'steady', exposure: 0, rested: false, leak: false, cloud: false, trace: [],
    siteId: site.id, gear: [...gear], seed, gas: maxGas, maxGas, light: maxLight, maxLight,
    warmth: 100, nerve: 100, minutes: 0, step: 0, peak: 0, route: null, returning: false,
    event: null, photo: false, extra: false, survey: false, heatUsed: false, ended: '', history: [],
  };
}

function restoreDive(site, saved) {
  const d = { ...startDive(site, saved.gear, saved.seed), ...saved };
  if (saved.lampAngle === undefined && d.facing < 0) d.lampAngle = Math.PI;
  if (d.cloud) d.clearAt ??= d.seconds + 8;
  if (saved.stageBar === undefined && d.gear.includes('tank')) d.stageBar *= d.gas / d.maxGas;
  // First release saved a companion incident. Resume with a solo equipment fault.
  if (d.event === 'buddy') d.event = 'mask';
  if (saved.y === undefined) {
    const p = profile(site);
    d.y = p.levels[d.step] * 100;
    d.x = d.step === 2 ? (d.route === 1 ? 25 : -25) : d.step === 4 ? p.drift : 0;
    if (p.cave) {
      const path = p.cave.entries[d.route] || p.cave.entries[0];
      const point = pointAt(path, path.at(-1).along * p.levels[d.step]);
      d.x = point.x;
      d.y = point.y;
    } else if (ridge(p, d.y)) d.x = (d.route === 1 ? 1 : -1) * Math.max(ridge(p, d.y), Math.abs(d.x));
    d.seconds = d.minutes * 3;
    d.departed = d.step > 0;
    d.passedFork = d.step >= 2 || d.returning;
    d.passedDeep = d.step >= 3 || d.returning;
    d.returnIncident = d.returning && d.step <= 2;
    d.trapSeen = d.event === 'trap' || d.history.some(label => label === '搜索替代路线' || label === '沿狭缝穿过');
  }
  const cave = profile(site).cave;
  if (cave && !inWater(cave, d)) {
    const point = cavePosition(cave, d);
    d.x = point.x;
    d.y = point.y;
  }
  if (cave) d.progress = cavePosition(cave, d).progress;
  if (!saved.trace) {
    d.peak = Math.max(d.peak, depthAt(profile(site), d.step));
    d.exposure = d.minutes * d.peak / 2;
  }
  return d;
}

function depthAt(p, step) {
  const depth = p.depth * p.levels[step];
  return p.depth < 8 ? Math.round(depth * 10) / 10 : Math.round(depth);
}

function scene(site, d) {
  const p = profile(site);
  if (p.jiudun) {
    if (!d || !d.step) return 'pool';
    if (d.step === 2) return d.route ? 'north' : 'south';
    return ['', 'shallow', '', 'deep', 'device'][d.step];
  }
  if (site.kind === 'ruin') return site.country === 'CN' ? 'lake' : 'ruin';
  return p.scenes[d && d.step >= 3 ? 1 : 0];
}

// Inventory is tracked as surface-equivalent litres. Keep the original gas
// gauge scale for a restored dive so its log and remaining fraction agree.
function gasUnit(d) {
  return 200 * (d.cylinderLitres + (d.gear.includes('tank') ? 3 : 0)) / d.maxGas;
}

function mainPressure(d) {
  return Math.max(0, (d.gas * gasUnit(d) - 3 * d.stageBar) / d.cylinderLitres);
}

function switchTank(p, d) {
  if (!d.gear.includes('tank') || d.paused || d.ended || d.busy) return;
  if (d.onStage ? mainPressure(d) <= .01 : d.stageBar <= .01) return;
  d.onStage = !d.onStage;
  logAction(p, d, d.onStage ? '切到备用气瓶' : '切回主气瓶');
}

function breathe(p, d, litres) {
  const main = mainPressure(d) * d.cylinderLitres;
  const reserve = d.stageBar * 3;
  const fromReserve = d.onStage ? Math.min(litres, reserve) : Math.max(0, litres - main);
  d.stageBar = Math.max(0, (reserve - fromReserve) / 3);
  d.gas = Math.max(0, d.gas - litres / gasUnit(d));
  if (d.gas > 0 && (d.onStage ? d.stageBar === 0 : litres >= main)) {
    d.onStage = !d.onStage;
    logAction(p, d, d.onStage ? '切到备用气瓶' : '切回主气瓶');
  }
}

function changeLamp(p, d) {
  if (!d.backups || d.ended || d.paused) return;
  d.backups--;
  d.maxLight = d.light = 55;
  if (d.event === 'light') d.event = null;
  logAction(p, d, '切换备用灯');
}


// The exposure meter is a fictional gameplay constraint, not a dive table.
function temperatureAt(p, depth) {
  return p.cave?.temperature ?? (p.temperature === 2 ? 2 : p.temperature - Math.floor(depth / 10));
}

function siltDensity(d) {
  if (!d.silt) return 0;
  const age = d.seconds - d.silt.time;
  return Math.max(0, 1 - age / 7) * Math.max(0, 1 - distance(d, d.silt) / 12);
}

function obscurity(p, d) {
  if (d.cloud || d.event === 'drift' || d.event === 'mask') return 1;
  if (p.cave && (d.event === 'hazard' || d.event === 'trap')) return 1;
  return siltDensity(d);
}

function conditions(p, d, depth = depthAt(p, d.step)) {
  const pressure = 1 + depth / 10;
  const temp = temperatureAt(p, depth);
  const stress = Math.max(0, 70 - d.nerve) / 100;
  const cold = Math.max(0, 55 - d.warmth) / 100;
  const effort = 14 + stress * 10 + cold * 12;
  const leakRate = (d.leak || d.event === 'valve') && mainPressure(d) > 0 ? 24 : 0;
  const litres = Math.round(pressure * effort) + leakRate;
  const clear = Math.max(2, p.visibility - Math.floor(depth / 12));
  const murk = obscurity(p, d);
  const visibility = d.event === 'light' ? 0 : Math.max(1, Math.round(clear * (1 - murk)));
  return { pressure, temp, litres, visibility, leakRate, murk };
}

const stats = { gas: '气量', light: '电量', warmth: '体温', nerve: '镇定' };
const failures = { gas: '气源耗尽', light: '照明中断', warmth: '严重失温', nerve: '陷入恐慌' };

function encounter(p, d) {
  switch (d.event) {
    case 'valve':
      return { story: '耳后传来持续嘶声，气泡正沿肩带涌出。压力表的指针开始下滑。', options: [
        ['隔离漏气气路', { nerve: 6, seconds: 2 }],
        ['带着漏气继续', { nerve: 10, seconds: 1 }],
      ] };
    case 'buoyancy':
      return { story: '浮力突然偏大，深度计上的数字快速减小。深度变化让耳朵隐隐作痛。', options: [
        ['暂停并恢复中性浮力', { warmth: 5, nerve: -6, seconds: 3 }],
        ['修正姿态', { nerve: 18, seconds: 1 }],
      ] };
    case 'drift':
      return { story: '急流把你推离了原航线。泥沙遮住了去路，远处只剩模糊的轮廓。', options: [
        ['沿原路寻找标记', { seconds: 3, light: 6 }],
        ['顶流游回', { seconds: 1, nerve: 14, effort: 2 }],
      ] };
    case 'mask':
      return { story: '面镜边缘开始渗水，眼前的轮廓变得模糊。', options: [
        ['更换备用面镜', { light: 5, seconds: 2 }],
        ['重新调整面镜', { nerve: 12, seconds: 1 }],
      ] };
    case 'hazard':
      return { story: p.hazard, options: [
        ['等待水况稳定', { warmth: 5, seconds: 4 }],
        ['用强光辨认方向', { light: 14, nerve: 9, seconds: 1 }],
      ] };
    case 'trap':
      return { story: p.trap, options: [
        ['搜索替代路线', { light: 9, seconds: 6 }],
        ['沿狭缝穿过', { nerve: 32, warmth: 9, seconds: 2 }],
      ] };
    case 'cold':
      return { story: '冷水团裹住身体，手指开始发僵。前方隐约可见一股暖流。', options: [
        ['绕向暖流', { warmth: -8, seconds: 4 }],
        ['穿过冷水团', { warmth: 17, nerve: 6, seconds: 1 }],
      ] };
    case 'light':
      return { story: '灯头接触不良，几次闪烁后，眼前只剩微弱的仪表背光。', options: [
        ['停下检修', { warmth: 6, seconds: 4 }],
        ...(d.backups ? [['切换备用灯', { seconds: 1 }]] : []),
      ] };
  }
}

// Positions use a 100-unit cross-section. The two paths meet above and below the central ridge.
function ridge(p, y) {
  const taper = 1 - Math.abs(y - 46) / 21;
  if (taper <= 0) return 0;
  const relief = Math.sin(y * .6 + p.drift) + .55 * Math.sin(y * 2.3);
  return (p.ridgeWidth + relief) * taper ** .77;
}

function swimDepth(p, d) {
  return p.depth * d.y / 100;
}

function current(p, d) {
  const factor = d.event === 'drift' ? 2 : 1;
  return (p.cave ? .38 : 1) * factor * p.flow * .27 * Math.sin(d.seconds / 6 + d.y / 24) * Math.min(1, d.y / 15);
}

function swimSpeed(d) {
  return (d.gear.includes('fins') ? 5.4 : 4.5) * (d.pace === 'fast' ? 1.5 : 1);
}

// Relative lift, not a dive table. A compressed suit loses lift, a lighter cylinder gains it.
function lift(p, d) {
  const depth = swimDepth(p, d);
  const compression = depth / (depth + 10) * (d.gear.includes('suit') ? .8 : .5);
  return d.trim - compression + .4 * (1 - d.gas / d.maxGas);
}

function adjustTrim(p, d, direction) {
  if (d.paused || d.ended || d.busy) return;
  const change = direction ? direction * .5 : -lift(p, d);
  const trim = Math.max(-2, Math.min(2, d.trim + change));
  const litres = (trim - d.trim) * (1 + swimDepth(p, d) / 10);
  if (litres > 0) {
    if (litres >= d.gas * gasUnit(d)) return;
    breathe(p, d, litres);
  }
  d.trim = trim;
  d.hovering = direction === 0;
  d.following = false;
  if (direction) d.focus = 0;
}

function kickBeat(d) {
  const period = d.pace === 'fast' ? .68 : 1;
  return Math.sin(2 * Math.PI * d.stroke / period);
}

function swimPitch(d) {
  return Math.atan2(d.vy, Math.abs(d.vx) + .6);
}

function aimLamp(d, seconds, offset) {
  const pitch = swimPitch(d);
  const forward = d.facing > 0 ? pitch : Math.PI - pitch;
  const aim = offset ? Math.atan2(offset.y, offset.x) : forward;
  // Take the short arc across the +/- pi boundary. A half turn takes about half a second.
  const delta = aim - d.lampAngle;
  const arc = Math.atan2(Math.sin(delta), Math.cos(delta));
  const locked = d.focus >= 1 || d.task?.type === 'photo';
  const limit = locked ? Math.PI : 2 * Math.PI * seconds;
  d.lampAngle += Math.max(-limit, Math.min(limit, arc));
}

// Short kicks travel in metres so small corrections feel alike across different section scales.
// A sustained kick blends into the section's travel speed on long, compressed routes.
function kickSpeed(p, d, ux, uy) {
  if (d.following) return swimSpeed(d);
  const speed = swimSpeed(d) * (1 + .28 * kickBeat(d));
  if (d.stroke >= 2) return speed;
  const metres = Math.hypot(ux * p.span, uy * p.depth) / 100;
  const kick = Math.min(12, .6 / metres) * speed / 4.5;
  const cruise = Math.max(0, d.stroke - 1);
  return kick + (speed - kick) * cruise * cruise * (3 - 2 * cruise);
}

function propulsion(p, d, dx, dy, seconds, steering) {
  const length = Math.hypot(dx, dy);
  if (length) d.hovering = false;
  d.stroke = length ? d.stroke + seconds : 0;
  const speed = length ? kickSpeed(p, d, dx / length, dy / length) : 0;
  // Brake and compensate for drift on the final approach to a tapped point.
  const approach = steering ? Math.min(1, length / 3) : 1;
  const thrust = steering && length ? Math.min(4, speed / length) : speed / Math.max(1, length);
  const drag = loadout(d.gear).drag;
  const response = (length ? .18 : .38) + .025 * drag;
  const braking = d.hovering || approach < 1;
  const blend = d.following ? 1 : 1 - Math.exp(-seconds / (braking ? .085 : response));
  const drift = d.hovering || d.following ? 0 : approach;
  const buoyancy = drift * lift(p, d) * Math.min(2.5, 70 / p.depth);
  d.vx += (dx * thrust - d.vx) * blend;
  d.vy += (dy * thrust - buoyancy - d.vy) * blend;
  if (Math.abs(d.vx) > .1) d.facing = Math.sign(d.vx);
  return drift * current(p, d);
}

function returnGas(p, d) {
  // Integrate the depth of each leg, including deeper sections between the
  // objective and the exit. A shallow air bell can follow a deep sump.
  const intensity = effort(p, d);
  function leg(length, depth) {
    const water = conditions(p, d, depth);
    const rate = (water.litres - water.leakRate) * intensity + water.leakRate;
    return rate * length / swimSpeed(d) / 3;
  }
  let litres = 0;
  if (p.cave) {
    const path = caveReturnPath(p.cave, d);
    for (let i = 1; i < path.length; i++) {
      const start = path[i - 1];
      const end = path[i];
      litres += leg(distance(start, end), (swimDepth(p, start) + swimDepth(p, end)) / 2);
    }
  } else {
    const x = Math.abs(d.x);
    const length = d.y > 46 && x * 46 < p.ridgeWidth * d.y
      ? Math.hypot(x - p.ridgeWidth, d.y - 46) + Math.hypot(p.ridgeWidth, 46) : Math.hypot(x, d.y);
    litres = leg(length, swimDepth(p, d) / 2);
  }
  return Math.ceil(litres / gasUnit(d));
}

function effort(p, d) {
  return 1 + p.flow * .04 + loadout(d.gear).drag * .04 + (d.pace === 'fast' ? .85 : 0);
}

function logAction(p, d, label) {
  d.history.push(label);
  d.trace.push({ depth: +swimDepth(p, d).toFixed(1), gas: Math.ceil(d.gas), time: d.minutes });
}

function checkMeters(p, d) {
  if (d.light <= 0 && d.backups) changeLamp(p, d);
  for (const key of Object.keys(stats)) {
    if (d[key] <= 0) {
      d[key] = 0;
      d.ended = failures[key];
      return;
    }
  }
}

function interaction(p, d) {
  if (d.busy > 0 || d.event || d.ended) return null;
  if (Math.hypot(d.x, d.y) < 8 && d.departed) return 'exit';
  if (distance(d, p.subject) < (p.cave ? 6 : 10)) {
    if (!d.photo) return 'photo';
    if (!d.extra) return 'extra';
  }
  if (!d.survey && distance(d, p.cave?.survey || {x:p.surveyX, y:63}) < 7) return 'survey';
  return null;
}

function viewfinder(p, d, water) {
  const range = lineLength(p, d, p.subject);
  const vx = d.vx + (d.hovering ? 0 : current(p, d));
  const speed = Math.hypot(vx * p.span, d.vy * p.depth) / 100;
  let hint = '';
  if (water.murk > .25) hint = '等待泥沙沉降';
  else if (p.cave && !clearSwim(p.cave, d, p.subject)) hint = '岩壁遮挡，请调整位置';
  else if (range > water.visibility) hint = '超出能见度，请靠近目标';
  return { range, hint, moving: !!d.stroke || speed > .25 };
}

function canFocus(p, d, water) {
  const frame = viewfinder(p, d, water);
  return !frame.hint && !frame.moving;
}

function liveActions(p, d) {
  if (d.ended || d.paused || d.busy > 0) return [];
  const choices = [];
  if (d.event) {
    for (const [label, cost] of encounter(p, d).options) choices.push({ label, cost, type: 'resolve' });
  } else {
    switch (interaction(p, d)) {
      case 'exit':
        choices.push({ label: '返回水面', type: 'exit', cost: { seconds: stopTime(d) } });
        break;
      case 'photo':
        choices.push({ label: '拍摄' + p.target, type: 'photo',
          disabled: d.focus < 1 || !canFocus(p, d, conditions(p, d, swimDepth(p, d))),
          cost: { seconds: 1, light: d.gear.includes('camera') ? 3 : 12 } });
        break;
      case 'extra':
        choices.push({ label: p.jiudun ? '回收科考记录仪' : '追加全景测绘',
          type: 'extra', cost: { light: 12, warmth: 5, nerve: 5, seconds: p.jiudun ? 2 : 4 } });
        break;
      case 'survey':
        choices.push({ label: '绕行调查' + p.landmark, type: 'survey', cost: { seconds: 2, light: 6 } });
        break;
    }
  }
  if (d.leak) choices.push({ label: '隔离漏气气路', type: 'repair', cost: { seconds: 2, nerve: 3 } });
  if (d.nerve < 65) choices.push({ label: '平复呼吸', type: 'calm', cost: { seconds: 2, nerve: -25 } });
  return choices;
}

function stopTime(d) {
  return d.rested ? 0 : Math.min(6, Math.floor(d.exposure / 360) * 2);
}

function completeTask(p, d) {
  const task = d.task;
  d.task = null;
  if (task.type === 'exit') {
    d.y = 0;
    d.rested = true;
    d.ended = '安全出水';
  }
  if (task.type === 'repair') d.leak = false;
  if (task.type === 'resolve') {
    if (d.event === 'light' && task.index === 1 && task.backups === d.backups) changeLamp(p, d);
    const risk = task.index === 1;
    if (d.event === 'buoyancy' && !risk) adjustTrim(p, d, 0);
    if (d.event === 'valve') d.leak = risk;
    if (d.event === 'hazard') {
      d.cloud = risk && (d.route === 1 || d.pace === 'fast');
      if (d.cloud) d.clearAt = d.seconds + 8;
    }
    if (d.event === 'drift') d.cloud = false;
    d.event = d.event === 'hazard' && d.cloud && p.flow >= 4 && !onGuideline(p.cave, d) ? 'drift' : null;
  }
  if (['photo','extra','survey'].includes(task.type)) d[task.type] = true;
  if (task.label !== '切换备用灯') logAction(p, d, task.label);
}

function beginTask(p, d, index) {
  const action = liveActions(p, d)[index];
  if (!action || action.disabled) return;
  const { cost, label, type } = action;
  d.vx = d.vy = d.stroke = d.focus = 0;
  d.task = { type, index, label, backups: d.backups, effort: cost.effort || 1 };
  d.busy = cost.seconds;
  d.light -= cost.light || 0;
  d.warmth = Math.min(100, d.warmth - (cost.warmth || 0));
  d.nerve = Math.min(100, d.nerve - (cost.nerve || 0));
  checkMeters(p, d);
  if (d.ended) logAction(p, d, label);
  else if (!d.busy) completeTask(p, d);
}

function swim(p, d, dx, dy, seconds, steering) {
  const flow = propulsion(p, d, dx, dy, seconds, steering);
  const oldY = d.y;
  const nextX = d.x + (d.vx + flow) * seconds;
  const rise = d.event === 'buoyancy' ? 1.35 : 0;
  const y = Math.min(100, Math.max(0, d.y + (d.vy - rise) * seconds));
  if (p.cave) {
    const hitWall = swimCave(p.cave, d, nextX, y);
    if (hitWall && d.stroke && !d.following) d.silt = { x: d.x, y: d.y, time: d.seconds };
  } else {
    const edge = ridge(p, y);
    const side = ridge(p, oldY) ? Math.sign(d.x) : Math.sign(nextX) || -1;
    d.x = edge ? side * Math.max(edge, Math.min(50, side * nextX)) : Math.max(-50, Math.min(50, nextX));
    d.y = y;
    if (edge) d.route = d.x > 0 ? 1 : 0;
    d.progress = y / 100;
  }
  if (d.x !== nextX) d.vx = 0;
  if (d.y !== y || d.y === 0 || d.y === 100) d.vy = 0;
  const position = 100 * d.progress;
  d.step = position < 25 ? 1 : position < 67 ? 2 : position < 87 ? 3 : 4;
  d.peak = Math.max(d.peak, +swimDepth(p, d).toFixed(1));
  if (!d.departed && Math.hypot(d.x, d.y) >= 10) {
    d.departed = true;
    logAction(p, d, '前往分岔口');
  }
  if (position > 25) d.rested = false;
  if (position < 25 || d.seconds >= d.clearAt) d.cloud = false;
  if (d.event) return;
  if (!d.passedFork && position >= 38) {
    d.passedFork = true;
    logAction(p, d, p.cave && !p.jiudun ? '进入洞道' : p.routes[d.route]);
    d.event = 'hazard';
  } else if (!d.passedDeep && position >= 70) {
    d.passedDeep = true;
    d.event = d.pace === 'fast' ? 'buoyancy' : ['cold', 'light', 'valve', 'buoyancy', 'mask', 'valve'][d.seed % 6];
  } else if (d.passedDeep && !d.returnIncident && position <= 56) {
    d.returnIncident = true;
    if (d.seed % 2 === 0) d.event = ['light', 'mask', 'cold'][d.seed % 3];
  } else if (d.passedFork && !d.trapSeen && position < 25 && d.route === 1 && !onGuideline(p.cave, d)) {
    d.trapSeen = true;
    d.event = 'trap';
  }
}

// Three seconds of play represent one simulated minute, even while hovering or reading an incident.
function advance(p, d, dx, dy, seconds, destination = null) {
  if (d.ended || d.paused || seconds <= 0) return;
  if (d.busy) seconds = Math.min(seconds, d.busy);
  const working = d.busy > 0;
  if (destination) {
    dx = destination.x - d.x;
    dy = destination.y - d.y;
  }
  if (!working && d.following) {
    const next = followTarget(p.cave, d);
    if (dx || dy) d.following = false;
    else if (!next) {
      d.following = false;
      d.hovering = true;
    } else {
      dx = next.x - d.x;
      dy = next.y - d.y;
    }
  }
  const moving = !working && (dx || dy);
  if (!working) swim(p, d, dx, dy, seconds, !!destination);
  const depth = swimDepth(p, d);
  const water = conditions(p, d, depth);
  if (!working && !d.photo && interaction(p, d) === 'photo' && canFocus(p, d, water)) {
    const focusTime = d.gear.includes('camera') ? .45 : .85;
    d.focus = Math.min(1, d.focus + seconds / focusTime);
    const dx = p.subject.x - d.x;
    if (Math.abs(dx) > .2) d.facing = Math.sign(dx);
  } else {
    d.focus = 0;
  }
  const minutes = seconds / 3;
  d.seconds += seconds;
  if (d.silt && d.seconds - d.silt.time >= 7) d.silt = null;
  d.minutes = +(d.seconds / 3).toFixed(1);
  d.exposure += minutes * depth;
  const holding = d.hovering ? .12 * Math.abs(current(p, d)) : 0;
  const intensity = moving ? effort(p, d) : d.task?.effort || 1 + holding;
  const breathing = (water.litres - water.leakRate) * intensity;
  d.litres = Math.round(breathing + water.leakRate);
  d.breath = (d.breath + seconds * breathing / water.pressure / 60) % 1;
  // Switching regulators does not stop a leak on the main cylinder.
  const lost = Math.min(mainPressure(d) * d.cylinderLitres, water.leakRate * minutes);
  d.gas -= lost / gasUnit(d);
  breathe(p, d, breathing * minutes);
  d.light -= seconds * (p.dark * .09 + (d.cloud ? .3 : 0));
  const heated = Math.min(seconds, d.heating);
  d.heating -= heated;
  d.warmth -= seconds * (.34 + (29 - water.temp) * .041) * (d.gear.includes('suit') ? .6 : 1);
  d.warmth = Math.min(100, d.warmth + heated);
  if (p.cave && d.progress > .35 && !onGuideline(p.cave, d)) {
    d.nerve -= seconds * (d.cloud ? 1.3 : .35);
  }
  const rapid = moving && d.pace === 'fast';
  d.nerve -= seconds * (.12 + (d.cloud ? .55 : 0) + (rapid ? (dy < 0 ? .85 : .55) : 0) + (d.event && !working ? .65 : 0));
  checkMeters(p, d);
  if (d.ended) {
    logAction(p, d, d.task?.label || d.ended);
    return;
  }
  if (working) {
    d.busy = d.busy <= seconds + 1e-8 ? 0 : d.busy - seconds;
    if (!d.busy) completeTask(p, d);
  }
}

function score(d) {
  if (d.ended !== '安全出水') return 0;
  const photo = d.photo ? (d.gear.includes('camera') ? 1200 : 600) : 0;
  return Math.round(d.peak * 5) + Math.ceil(d.gas) + photo + (d.extra ? 500 : 0) + (d.survey ? 300 : 0);
}
