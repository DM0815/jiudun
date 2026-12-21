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
  const depth = jiudun ? 68 : 10 + env.risk * 9 + n % 20;
  return {
    ...env, depth, jiudun, target: site.target || env.target,
    levels: [0, .12 + n % 9 / 100, .33 + (n >>> 5) % 18 / 100, .61 + (n >>> 12) % 19 / 100, 1],
    branch: 1 + (n >>> 10) % 3,
    landmark: landmarks[site.kind][(n >>> 16) % 3],
    drift: (n >>> 3) % 41 - 20,
    routes: jiudun ? ['南洞石廊', '北洞竖井'] : env.routes,
    cold: (site.kind === 'ice' ? 13 : 5 + n % 4),
    dark: (['cave', 'wreck'].includes(site.kind) ? 9 : 5) + (n >>> 4) % 3,
    flow: env.risk + (n >>> 8) % 3,
  };
}

function startDive(site, gear, seed = Math.floor(Math.random() * 100000)) {
  if (!loadout(gear).valid || new Set(gear).size !== gear.length) throw Error('装备超限');
  const maxGas = gear.includes('tank') ? 140 : 100;
  const maxLight = gear.includes('lamp') ? 145 : 100;
  return {
    siteId: site.id, gear: [...gear], seed, gas: maxGas, maxGas, light: maxLight, maxLight,
    warmth: 100, nerve: 100, minutes: 0, step: 0, peak: 0, route: null, returning: false,
    event: null, photo: false, extra: false, survey: false, heatUsed: false, ended: '', history: [],
  };
}

function depthAt(p, step) {
  return Math.round(p.depth * p.levels[step]);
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

function legCost(p, d, level, route, returning) {
  const drag = loadout(d.gear).drag;
  const shortcut = level === 2 && route === 1;
  return {
    gas: 6 + p.flow + level + drag - (shortcut ? 5 : 0) - (returning ? 2 : 0) - (returning && d.helped ? 2 : 0),
    light: p.dark - (shortcut ? 3 : 0),
    warmth: p.cold - (d.gear.includes('suit') ? 3 : 0),
    nerve: level + (shortcut ? 10 : 0),
    minutes: shortcut ? 2 : 4 + level,
  };
}

function returnGas(p, d) {
  let gas = 0;
  for (let i = d.step; i > 0; i--) gas += legCost(p, d, i, d.route, true).gas;
  return gas;
}

const stats = { gas: '气量', light: '电量', warmth: '体温', nerve: '镇定' };
const failures = { gas: '气源耗尽', light: '照明中断', warmth: '严重失温', nerve: '陷入恐慌' };

function encounter(p, d) {
  switch (d.event) {
    case 'hazard':
      return { story: p.hazard, options: [
        ['等待水况稳定', { gas: 7, warmth: 5, minutes: 4 }],
        ['用强光辨认方向', { light: 14, nerve: 9, minutes: 1 }],
      ] };
    case 'trap':
      return { story: p.trap, options: [
        ['搜索替代路线', { gas: 13, light: 9, minutes: 6 }],
        ['沿狭缝穿过', { gas: 4, nerve: 32, warmth: 9, minutes: 2 }],
      ] };
    case 'buddy':
      return { story: '潜伴的灯在急促闪烁。他的相机被一截废线缠住了。', options: [
        ['帮他解开废线', { gas: 8, light: 6, nerve: -18, minutes: 3 }],
        ['示意他丢弃相机', { nerve: 19, minutes: 1 }],
      ] };
    case 'cold':
      return { story: '冷水团裹住身体，手指开始发僵。潜伴指向远处透亮的暖流。', options: [
        ['绕向暖流', { gas: 9, warmth: -8, minutes: 4 }],
        ['穿过冷水团', { warmth: 17, nerve: 6, minutes: 1 }],
      ] };
    case 'light':
      return { story: '灯头接触不良，几次闪烁后，周围只剩下潜伴的光束。', options: [
        ['停下检修', { gas: 6, warmth: 6, minutes: 4 }],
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
    const hint = !back && d.step === 1 && route === 1 ? (hasLine ? '已携带线轮' : '返程有障碍') : '';
    list.push({ label, hint, cost: legCost(p, d, level, route, back), delta: back ? -1 : 1, route });
  }
  if (d.event) {
    for (const [label, cost] of encounter(p, d).options) {
      const help = d.event === 'buddy' && cost.nerve < 0;
      list.push({ label, cost, resolve: true, help, hint: help ? '潜伴协助返航，每段省气 2' : '' });
    }
  } else {
    if (!d.returning) {
      if (d.step < 4) {
        move(d.step === 1 ? 0 : d.route, false);
        if (d.step === 1) move(1, false);
      } else if (!d.photo) {
        list.push({ label: '拍摄' + p.target, cost: { gas: 6, light: d.gear.includes('camera') ? 3 : 12, minutes: 3 }, photo: true });
      } else if (!d.extra) {
        list.push({ label: p.jiudun ? '回收科考记录仪' : '追加全景测绘', hint: '额外 500 分',
          cost: { gas: 17, light: 19, warmth: 11, nerve: 10, minutes: 8 }, extra: true });
      }
    }
    if (d.step === p.branch && !d.survey) {
      list.push({ label: '绕行调查' + p.landmark, hint: '支线 300 分',
        cost: { gas: 5 + p.flow, light: p.dark, nerve: -15, minutes: 5 }, survey: true });
    }
    if (d.step > 0) move(d.route, true);
  }
  if (d.gear.includes('heat') && !d.heatUsed && d.warmth < 100) {
    list.push({ label: '开启发热背心', cost: { warmth: -35 }, heat: true });
  }
  if (d.nerve <= 65) list.push({ label: '平复呼吸', cost: { nerve: -25, gas: 5, warmth: 3, minutes: 2 } });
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
  if (a.heat) d.heatUsed = true;
  if (a.resolve) d.event = null;
  const failed = Object.keys(stats).find(k => !d[k]);
  if (failed) {
    d.ended = failures[failed];
    return;
  }
  if (a.photo) d.photo = true;
  if (a.survey) d.survey = true;
  if (a.help) d.helped = true;
  if (a.extra) d.extra = true;
  if (!a.delta) return;
  d.route = a.route;
  d.step += a.delta;
  d.peak = Math.max(d.peak, depthAt(p, d.step));
  d.returning = a.delta < 0;
  if (d.step === 0) d.ended = '安全出水';
  if (!d.returning && d.step === 2) d.event = 'hazard';
  if (!d.returning && d.step === 3) d.event = ['cold', 'light', 'buddy'][d.seed % 3];
  if (d.returning && d.step === 1 && d.route === 1 && !d.gear.includes('reel')) {
    d.event = 'trap';
  }
  if (d.returning && d.step === 2 && (d.route === 0 || d.gear.includes('reel')) && d.seed % 2 === 0) {
    d.event = ['light', 'buddy', 'cold'][d.seed % 3];
  }
}

function score(d) {
  if (d.ended !== '安全出水') return 0;
  const photo = d.photo ? (d.gear.includes('camera') ? 1200 : 600) : 0;
  return d.peak * 5 + d.gas + photo + (d.extra ? 500 : 0) + (d.survey ? 300 : 0);
}
