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

const equipment = {
  tank: { name: '备用气瓶', cost: 500, weight: 4, effect: '气量上限 +40' },
  suit: { name: '加厚潜服', cost: 400, weight: 3, effect: '每段少损失 3 体温' },
  lamp: { name: '长续航灯', cost: 350, weight: 2, effect: '电量上限 +45' },
  reel: { name: '导向线轮', cost: 300, weight: 2, effect: '消除捷径的返航障碍' },
  camera: { name: '微光相机', cost: 400, weight: 2, effect: '拍照省电，照片分翻倍' },
  heat: { name: '发热背心', cost: 250, weight: 1, effect: '主动恢复 35 体温，限一次' },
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

function loadout(gear) {
  let cost = 0, weight = 0;
  for (const key of gear) {
    cost += equipment[key].cost;
    weight += equipment[key].weight;
  }
  return { cost, weight, drag: Math.max(0, weight - 6), valid: cost <= 1200 && weight <= 9 };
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
  return {
    ...env, depth, jiudun, visibility: 5 + (n >>> 13) % 19,
    temperature: site.kind === 'ice' ? 2 : 27 - n % 9, target: site.target || env.target,
    levels: [0, .12 + n % 9 / 100, .33 + (n >>> 5) % 18 / 100, .61 + (n >>> 12) % 19 / 100, 1],
    branch: 1 + (n >>> 10) % 3,
    landmark: landmarks[site.kind][(n >>> 16) % 3],
    drift: (n >>> 3) % 41 - 20,
    routes: jiudun ? ['南洞石廊', '北洞竖井'] : env.routes,
    dark: (['cave', 'wreck'].includes(site.kind) ? 9 : 5) + (n >>> 4) % 3,
    flow: env.risk + (n >>> 8) % 3,
  };
}

function startDive(site, gear, seed = Math.floor(Math.random() * 100000)) {
  if (!loadout(gear).valid || new Set(gear).size !== gear.length) throw Error('装备超限');
  const maxGas = gear.includes('tank') ? 140 : 100;
  const maxLight = gear.includes('lamp') ? 145 : 100;
  return {
    pace: 'steady', exposure: 0, rested: false, leak: false, cloud: false, trace: [],
    siteId: site.id, gear: [...gear], seed, gas: maxGas, maxGas, light: maxLight, maxLight,
    warmth: 100, nerve: 100, minutes: 0, step: 0, peak: 0, route: null, returning: false,
    event: null, photo: false, extra: false, survey: false, heatUsed: false, ended: '', history: [],
  };
}

function restoreDive(site, saved) {
  const d = { ...startDive(site, saved.gear, saved.seed), ...saved };
  // First release saved a companion incident. Resume with a solo equipment fault.
  if (d.event === 'buddy') d.event = 'mask';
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

function stageName(p, d) {
  return ['水面', '分岔口', p.routes[d.route], p.junction, p.goal][d.step];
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

// One game gas unit corresponds to 34 surface-equivalent litres.
// The exposure meter is a fictional gameplay constraint, not a dive table.
function temperatureAt(p, depth) {
  return p.temperature === 2 ? 2 : p.temperature - Math.floor(depth / 10);
}

function conditions(p, d, depth = depthAt(p, d.step)) {
  const pressure = 1 + depth / 10;
  const temp = temperatureAt(p, depth);
  const stress = Math.max(0, 70 - d.nerve) / 100;
  const cold = Math.max(0, 55 - d.warmth) / 100;
  const effort = 14 + stress * 10 + cold * 12;
  const litres = Math.round(pressure * effort) + (d.leak ? 24 : 0);
  const visibility = d.cloud ? 1 : Math.max(2, p.visibility - Math.floor(depth / 12));
  return { pressure, temp, litres, visibility };
}

function expenditure(p, d, minutes, depth, effort = 1) {
  return Math.ceil(conditions(p, d, depth).litres * effort * minutes / 34);
}

function legCost(p, d, level, route, returning) {
  const drag = loadout(d.gear).drag;
  const shortcut = level === 2 && route === 1;
  const fast = d.pace === 'fast';
  const againstFlow = returning && route === 1 && level >= 2;
  const average = (depthAt(p, level) + depthAt(p, level - 1)) / 2;
  const minutes = (shortcut ? 3 : 4 + (level >= 3 ? 1 : 0)) - (fast ? 1 : 0);
  const exertion = 1 + p.flow * (againstFlow ? .055 : .04) + drag * .04 + (fast ? .65 : 0);
  const gas = expenditure(p, d, minutes, average, exertion);
  const insulation = d.gear.includes('suit') ? 3 : 0;
  const temp = temperatureAt(p, average);
  const ascent = depthAt(p, level) - depthAt(p, level - 1);
  const buoyancy = returning && fast ? Math.ceil(ascent / minutes) : 0;
  const cooling = 5 + Math.floor((27 - temp) / 3) - insulation;
  return {
    gas,
    light: p.dark - (shortcut ? 3 : 0) - (fast ? 2 : 0) + (d.cloud ? 2 : 0),
    warmth: Math.max(1, cooling - (fast ? 3 : 0)),
    nerve: level + buoyancy + (shortcut ? 10 : 0) + (fast ? 5 : 0) + (d.cloud ? 4 : 0),
    minutes,
  };
}

function stopTime(d) {
  return d.rested ? 0 : Math.min(8, Math.floor(d.exposure / 360) * 2);
}

function returnGas(p, d) {
  const forecast = { ...d };
  let gas = 0;
  while (forecast.step > 0) {
    const level = forecast.step;
    if (level === 1 && stopTime(forecast)) {
      const minutes = stopTime(forecast);
      gas += expenditure(p, forecast, minutes, depthAt(p, 1));
      forecast.warmth -= minutes;
    }
    const cost = legCost(p, forecast, level, d.route, true);
    gas += cost.gas;
    forecast.nerve -= cost.nerve;
    forecast.warmth -= cost.warmth;
    forecast.exposure += cost.minutes * (depthAt(p, level) + depthAt(p, level - 1)) / 2;
    if (level <= 2) forecast.cloud = false;
    forecast.step--;
  }
  return gas;
}

const stats = { gas: '气量', light: '电量', warmth: '体温', nerve: '镇定' };
const failures = { gas: '气源耗尽', light: '照明中断', warmth: '严重失温', nerve: '陷入恐慌' };

function encounter(p, d) {
  switch (d.event) {
    case 'valve':
      return { story: '耳后传来持续嘶声，气泡正沿肩带涌出。压力表的指针开始下滑。', options: [
        ['切换备用气路', { nerve: 6, minutes: 2 }],
        ['带着漏气继续', { nerve: 10, minutes: 1 }],
      ] };
    case 'buoyancy':
      return { story: '浮力突然偏大，深度计上的数字快速减小。深度变化让耳朵隐隐作痛。', options: [
        ['暂停并恢复中性浮力', { warmth: 5, nerve: -6, minutes: 3 }],
        ['修正姿态', { nerve: 18, minutes: 1 }],
      ] };
    case 'drift':
      return { story: '急流把你推离了原航线。泥沙遮住了去路，远处只剩模糊的轮廓。', options: [
        ['沿原路寻找标记', { minutes: 3, light: 6 }],
        ['顶流游回', { minutes: 1, nerve: 14, effort: 2 }],
      ] };
    case 'mask':
      return { story: '面镜边缘开始渗水，眼前的轮廓变得模糊。', options: [
        ['更换备用面镜', { light: 5, minutes: 2 }],
        ['重新调整面镜', { nerve: 12, minutes: 1 }],
      ] };
    case 'hazard':
      return { story: p.hazard, options: [
        ['等待水况稳定', { warmth: 5, minutes: 4 }],
        ['用强光辨认方向', { light: 14, nerve: 9, minutes: 1 }],
      ] };
    case 'trap':
      return { story: p.trap, options: [
        ['搜索替代路线', { light: 9, minutes: 6 }],
        ['沿狭缝穿过', { nerve: 32, warmth: 9, minutes: 2 }],
      ] };
    case 'cold':
      return { story: '冷水团裹住身体，手指开始发僵。前方隐约可见一股暖流。', options: [
        ['绕向暖流', { warmth: -8, minutes: 4 }],
        ['穿过冷水团', { warmth: 17, nerve: 6, minutes: 1 }],
      ] };
    case 'light':
      return { story: '灯头接触不良，几次闪烁后，眼前只剩微弱的仪表背光。', options: [
        ['停下检修', { warmth: 6, minutes: 4 }],
        ['切换备用灯芯', { light: 16, minutes: 1 }],
      ] };
  }
}

function actions(p, d) {
  if (d.ended) return [];
  const list = [];
  const hasLine = d.gear.includes('reel');
  function move(route, back) {
    const level = back ? d.step : d.step + 1;
    const label = back ? (d.step === 1 ? '返回水面' : d.returning ? '继续返航' : '立即返航')
      : d.step === 1 ? p.routes[route] : '前往' + [null, '分岔口', null, p.junction, p.goal][level];
    let hint = !back && d.step === 1 && route === 1 ? (hasLine ? '已携带线轮' : '返程有障碍') : '';
    if (back && d.pace === 'fast') hint = '快速上浮增加浮力风险';
    list.push({ label, hint, cost: legCost(p, d, level, route, back), delta: back ? -1 : 1, route });
  }
  if (d.event) {
    for (const [label, cost] of encounter(p, d).options) {
      list.push({ label, cost, resolve: true });
    }
  } else {
    if (!d.returning) {
      if (d.step < 4) {
        move(d.step === 1 ? 0 : d.route, false);
        if (d.step === 1) move(1, false);
      } else if (!d.photo) {
        list.push({ label: '拍摄' + p.target, cost: { light: d.gear.includes('camera') ? 3 : 12, minutes: 3 }, photo: true });
      } else if (!d.extra) {
        list.push({ label: p.jiudun ? '回收科考记录仪' : '追加全景测绘', hint: '额外 500 分',
          cost: { light: 12, warmth: 5, nerve: 5, minutes: p.jiudun ? 2 : 8 }, extra: true });
      }
    }
    if (!d.rested && d.step === p.branch && !d.survey) {
      list.push({ label: '绕行调查' + p.landmark, hint: '支线 300 分',
        cost: { light: p.dark, nerve: -15, minutes: 5 }, survey: true });
    }
    if (d.step === 1 && stopTime(d)) {
      const minutes = stopTime(d);
      list.push({ label: '完成模拟减压停留', cost: { minutes, light: minutes, warmth: minutes }, stop: true });
    } else if (d.step > 0) move(d.route, true);
  }
  if (d.gear.includes('heat') && !d.heatUsed && d.warmth < 100) {
    list.push({ label: '开启发热背心', cost: { warmth: -35 }, heat: true });
  }
  if (d.nerve <= 65) list.push({ label: '平复呼吸', cost: { nerve: -25, warmth: 3, minutes: 2 } });
  if (d.leak) list.push({ label: '隔离漏气气路', cost: { minutes: 2, nerve: 3 }, repair: true });
  for (const a of list) {
    if (!a.delta && a.cost.minutes) {
      const depth = depthAt(p, d.step);
      a.cost.gas = expenditure(p, d, a.cost.minutes, depth, a.cost.effort);
      if (a.cost.warmth === undefined) {
        const cooling = (30 - conditions(p, d, depth).temp) / (d.gear.includes('suit') ? 25 : 16);
        a.cost.warmth = Math.ceil(cooling * a.cost.minutes);
      }
    }
  }
  return list;
}

function takeAction(p, d, index) {
  const a = actions(p, d)[index];
  if (!a) return;
  const limits = { gas: d.maxGas, light: d.maxLight, warmth: 100, nerve: 100 };
  for (const key of Object.keys(stats)) {
    d[key] = Math.max(0, Math.min(d[key] - (a.cost[key] || 0), limits[key]));
  }
  d.minutes += a.cost.minutes || 0;
  d.history.push(a.label);
  const from = depthAt(p, d.step);
  const to = depthAt(p, d.step + (a.delta || 0));
  if (a.stop) {
    d.returning = true;
    d.rested = true;
    d.exposure = 0;
  } else {
    d.exposure += (a.cost.minutes || 0) * (from + to) / 2;
    if (a.delta > 0) d.rested = false;
  }
  if (d.event === 'valve' && a.resolve) d.leak = index === 1;
  if (a.repair) d.leak = false;
  if (d.event === 'hazard' && a.resolve) d.cloud = index === 1 && (d.route === 1 || d.pace === 'fast');
  if (d.event === 'drift' && a.resolve) d.cloud = false;
  if (a.delta < 0 && d.step <= 2) d.cloud = false;

  if (a.heat) d.heatUsed = true;
  if (a.resolve) {
    d.event = d.event === 'hazard' && d.cloud && p.flow >= 4 && !d.gear.includes('reel') ? 'drift' : null;
  }
  const failed = Object.keys(stats).find(k => !d[k]);
  d.trace.push({ depth: failed ? from : to, gas: d.gas, time: d.minutes });
  if (failed) {
    d.ended = failures[failed];
    return;
  }
  if (a.photo) d.photo = true;
  if (a.survey) d.survey = true;
  if (a.extra) d.extra = true;
  if (!a.delta) return;
  d.route = a.route;
  d.step += a.delta;
  d.peak = Math.max(d.peak, depthAt(p, d.step));
  d.returning = a.delta < 0;
  if (d.step === 0) d.ended = '安全出水';
  if (!d.returning && d.step === 2) d.event = 'hazard';
  if (!d.returning && d.step === 3) {
    const incidents = ['cold', 'light', 'valve', 'buoyancy', 'mask', 'valve'];
    d.event = d.pace === 'fast' ? 'buoyancy' : incidents[d.seed % incidents.length];
  }
  if (d.returning && d.step === 1 && d.route === 1 && !d.gear.includes('reel') &&
      !d.history.some(label => label === '搜索替代路线' || label === '沿狭缝穿过')) {
    d.event = 'trap';
  }
  if (d.returning && d.step === 2 && (d.route === 0 || d.gear.includes('reel')) && d.seed % 2 === 0) {
    d.event = ['light', 'mask', 'cold'][d.seed % 3];
  }
}

function score(d) {
  if (d.ended !== '安全出水') return 0;
  const photo = d.photo ? (d.gear.includes('camera') ? 1200 : 600) : 0;
  return Math.round(d.peak * 5) + d.gas + photo + (d.extra ? 500 : 0) + (d.survey ? 300 : 0);
}
