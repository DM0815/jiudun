const icons = {
  mask: 'M2 9Q2 6 6 6h12q4 0 4 3v5q0 4-4 4h-2q-2 0-3-3l-1-2-1 2q-1 3-3 3H6q-4 0-4-4z M6 10h3 M15 10h3',
  globe: 'M21.5 12A9.5 9.5 0 1 1 2.5 12a9.5 9.5 0 1 1 19 0M2.5 12h19M12 2.5q-9 9.5 0 19 9-9.5 0-19',
  book: 'M5 3h15v18H5q-2 0-2-2V5q0-2 2-2M3 19q0-2 2-2h15M8 3v14M12 7h4',
  right: 'm9 5 7 7-7 7', left: 'm15 5-7 7 7 7', back: 'M20 12H4m7-7-7 7 7 7',
  volume: 'M3 9h4l5-5v16l-5-5H3zM16 9q3 3 0 6M19 5q6 7 0 14',
  mute: 'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',
  full: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  pin: 'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  check: 'M4 12l5 5L20 6', plus: 'M5 12h14M12 5v14', minus: 'M5 12h14',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  reset: 'M4 10A8 8 0 1 1 5 17M4 4v6h6',
  flag: 'M5 21V4q3-2 7 0t7 0v10q-3 2-7 0t-7 0',
};
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
const $ = selector => document.querySelector(selector);
const escapeText = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const main = $('main');
const appKey = 'deep-blue-v1';
let state;
let saved;
try {
  saved = localStorage.getItem(appKey);
  state = JSON.parse(saved);
} catch {}
state ||= { logs: [], done: {}, sound: true };
let site = lookup.get(state.site) || featured[0];
let gear = ['tank', 'lamp', 'reel'];
let dive = state.dive && lookup.has(state.dive.siteId)
  ? restoreDive(lookup.get(state.dive.siteId), state.dive) : null;
language = state.language || (saved || navigator.language.startsWith('zh') ? 'zh' : 'en');
let chart, toastTimer;
function notify(message) {
  $('#notice').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#notice').textContent = '', 3200);
}
function save() {
  state.language = language;
  state.site = site.id;
  state.dive = dive;
  try {
    const latest = localStorage.getItem(appKey);
    if (latest !== saved) {
      location.reload();
      return;
    }
    const next = JSON.stringify(state);
    localStorage.setItem(appKey, next);
    saved = next;
  }
  catch { notify(t('浏览器禁止存储，进度仅在本次打开时保留')); }
}

const button = (id, label, symbol, type = '') => `<button class="${type}" data-do="${id}" title="${label}" aria-label="${label}">${icon(symbol)}</button>`;
const cta = (id, label) => `<button class="gold cta" data-do="${id}">${label}${icon('right')}</button>`;
const modes = ['', '舒缓', '挑战', '硬核'];
function frame(page, background, title = '') {
  chart?.destroy();
  chart = null;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.title = language === 'zh' ? '深潜禁区 · 全球潜水模拟器' : 'Deep Limit · World Dive Simulator';
  document.body.className = page;
  $('#backdrop').classList.remove('murky');
  $('#backdrop').style.backgroundImage = background ? 'url("assets/' + background + '.webp")' : '';
  $('header').innerHTML = `${title ? `<button data-do="back" class="back">${icon('back')}${title}</button>` : ''}
    <nav><button data-do="language" class="language">${language === 'zh' ? 'English' : '中文'}</button>
      ${button('sound',state.sound ? t('关闭音效') : t('开启音效'),state.sound ? 'volume' : 'mute')}
      ${document.fullscreenEnabled ? button('fullscreen',t('切换全屏'),'full') : ''}</nav>`;
  main.scrollTop = 0;
}

function home() {
  frame('home', profile(site).jiudun ? 'cover' : scene(site));
  const menu = (id, label, glyph, primary = '') => `<button data-do="${id}" class="menu ${primary}">${icon(glyph)}${label}${icon('right')}</button>`;
  main.innerHTML = `
    <div class="hero">
      <h1><img src="assets/title${language === 'en' ? '-en' : ''}.webp" alt="${language === 'en' ? 'Deep Limit' : '深潜禁区'}"></h1>
      <div class="subtitle">${t('全球潜水模拟器')}</div>
      <div class="menus">
        ${menu(dive ? 'resume' : 'prep', dive ? t('继续潜水') : t('开始探索'), 'mask', 'gold')}
        ${menu('atlas', t('世界地图'), 'globe')}
        ${menu('log', t('潜水日志'), 'book')}
      </div>
    </div>
    <div class="ruler" aria-hidden="true">${Array.from({length: 31}, (_, i) => `<i>${i % 5 ? '' : i * 2}</i>`).join('')}</div>
    <footer><small>${t('游戏模拟 · 请勿用于真实潜水')}</small>
      <div class="location">
        ${button('prevSite',t('上一站'),'left')}
        <button data-do="atlas">${icon('pin')}${countryName(site.country)} · ${escapeText(siteName(site))}</button>
        ${button('nextSite',t('下一站'),'right')}
      </div>
    </footer>`;
}

const filters = { query: '', kind: '', country: '', scope: '' };
let page = 0, matches;
const pageSize = 30;
function atlas() {
  frame('atlas', null, t('世界地图'));
  const options = (map, key) => Object.entries(map).map(([v,t]) =>
    `<option value="${v}" ${filters[key]===v?'selected':''}>${t}</option>`).join('');
  const countries = [...new Set(sites.map(s => s.country).filter(Boolean))].sort((a,b)=>countryName(a).localeCompare(countryName(b),language));
  main.innerHTML = `<section class="world">
    <aside>
      <input id="query" type="search" placeholder="${t('搜索潜点、国家或地区')}" aria-label="${t('搜索潜点')}" value="${escapeText(filters.query)}">
      <div class="filter">
        <select id="country" aria-label="${t('国家或地区')}"><option value="">${t('全球')}</option>${options(Object.fromEntries(countries.map(c=>[c,countryName(c)])),'country')}</select>
        <select id="kind" aria-label="${t('地形')}"><option value="">${t('全部地形')}</option>${options(Object.fromEntries(Object.entries(environments).map(([k,v])=>[k,t(v.label)])),'kind')}</select>
        <select id="scope" aria-label="${t('探索进度')}"><option value="">${t('全部')}</option>${options({special:t('精选'),done:t('已拍摄'),todo:t('待探索')},'scope')}</select>
      </div>
      <div id="total"></div><div id="list"></div><div id="pages"></div>
    </aside>
    <div class="ocean">
      <div class="chart">
        <canvas id="map" aria-label="${t('世界潜点地图，可拖动缩放，点击选点')}"></canvas>
        <div class="zoom">${button('in',t('放大'),'plus')}${button('out',t('缩小'),'minus')}${button('reset',t('复位'),'reset')}</div>
        <small>© OpenStreetMap contributors · Diver Earth · Wikidata · ODbL · Natural Earth</small>
      </div>
      <section id="focus"></section>
    </div>
  </section>`;
  chart = worldChart($('#map'), pickSite);
  for (const key in filters) {
    $('#' + key).oninput = e => {
      filters[key] = e.target.value;
      filterSites();
    };
  }
  filterSites();
}

function filterSites() {
  matches = sites.filter(s =>
    (!filters.kind || filters.kind === s.kind) &&
    (!filters.country || filters.country === s.country) &&
    (!filters.scope || (filters.scope === 'special' ? s.special : !!state.done[s.id] === (filters.scope === 'done'))) &&
    s.search.includes(filters.query.trim().toLowerCase()));
  $('#total').innerHTML = `<span>${matches.length.toLocaleString()} ${t('个潜点')} · <b>${t('精选')} ${matches.filter(s=>s.special).length}</b></span><button data-do="clear">${t('清空筛选')}</button>`;
  pickSite(matches.includes(site) ? site : matches[0]);
}

function pickSite(selected) {
  if (selected) site = selected;
  page = Math.max(0, Math.floor(matches.indexOf(selected) / pageSize));
  showList();
  chart.update(matches, selected);
  if (!selected) {
    $('#focus').innerHTML = `<p>${t('没有匹配的潜点，请调整筛选条件。')}</p>`;
    return;
  }
  const p = profile(site);
  $('#focus').innerHTML = `<img alt="" src="assets/${scene(site)}.webp"><div>
    <b>${countryName(site.country)} · ${t(p.label)} · ${t(modes[p.risk])}</b>
    <h2>${escapeText(siteName(site))}</h2>
    <p>${introduction(site,p)}</p>
    ${site.url ? `<a href="${escapeText(site.url)}" target="_blank" rel="noopener noreferrer">${t('潜点资料')} ↗</a>` : `<small>${t('模拟路线')}</small>`}
    </div>${cta('prep',t('准备下潜'))}`;
}

function showList() {
  const max = Math.ceil(matches.length / pageSize);
  $('#list').innerHTML = matches.slice(page*pageSize, (page+1)*pageSize).map((s,i) =>
    `<button class="row ${s === site ? 'selected' : ''}" data-do="pick" data-index="${page*pageSize+i}">
      <span>${escapeText(siteName(s))}<small>${countryName(s.country)} · ${t(environments[s.kind].label)}</small></span>
      ${state.done[s.id] ? icon('check') : s.special ? icon('flag') : icon('right')}</button>`).join('');
  $('#list').scrollTop = 0;
  const current = $('.selected');
  if (current) $('#list').scrollTop = current.offsetTop - $('#list').clientHeight / 2;
  $('#pages').innerHTML = max ? `<button data-do="prev" ${page?'':'disabled'}>${t('上页')}</button>${page+1} / ${max}<button data-do="next" ${page+1<max?'':'disabled'}>${t('下页')}</button>` : '';
}

function prep() {
  const p = profile(site);
  frame('prep', scene(site), t('潜前准备'));
  const burden = loadout(gear);
  const extra = burden.drag * 4;
  const drag = language === 'en' ? `Weight penalty · +${extra}% of base gas per leg above 6 kg.` : `负重惩罚 · 超过 6 kg 后，每段额外消耗基础气量的 ${extra}%。`;
  main.innerHTML = `<section class="panel">
    <b>${countryName(site.country)} · ${t(p.label)} · ${t(modes[p.risk])}</b>
    <h2>${escapeText(siteName(site))}</h2>
    <p>${introduction(site,p)}</p>
    <div class="objective">${icon('camera')}${language === 'en' ? `Photograph ${t(p.target)} and return safely` : `拍摄${p.target}，安全返航`}</div>
    <p>${language === 'en' ? 'Solo · Target' : '单人潜水 · 任务深度'} ${p.depth} m · ${temperatureAt(p, p.depth)} °C · ${flowLabel(p)}</p>
    <div class="divider"><strong>${t('附加装备')}</strong><span class="${burden.valid?'':'danger'}">¥ ${burden.cost} / 1200　${burden.weight} / 9 kg</span></div>
    <div class="kits">${Object.entries(equipment).map(([id,item]) =>
      `<button data-do="gear" data-key="${id}" aria-pressed="${gear.includes(id)}">
        <strong>${t(item.name)}</strong>${gear.includes(id)?icon('check'):icon('plus')}
        <small>¥ ${item.cost}　${item.weight} kg</small><span>${t(item.effect)}</span></button>`).join('')}</div>
    <p class="${burden.valid?'':'danger'}">${burden.valid ? drag : t('超出预算或载重，请卸下部分装备。')}${dive?' ' + t('新下潜会替换上次进度。'):''}</p>
    <div class="buttons"><button data-do="atlas">${icon('globe')}${t('更换潜点')}</button>
    <button class="gold" data-do="start" ${burden.valid?'':'disabled'}>${dive?t('重新下潜'):t('开始下潜')}${icon('right')}</button></div>
  </section>`;
}

function flowLabel(p) {
  if (language === 'en') return p.flow > 3 ? 'Strong current' : 'Mild current';
  return p.flow > 3 ? '强流' : '缓流';
}

function story(p, d) {
  const en = language === 'en';
  if (d.event) return t(encounter(p, d).story);
  if (d.step === 1 && stopTime(d)) {
    return en ? 'Your depth and time require a simulated stop before surfacing.' : '累计深度和时长已触发模拟减压停留，完成后才能出水。';
  }
  if (d.returning) return d.step === 1 ? t('头顶传来水面的声音。再走一段，就能把记录带回去。') : t('沿来路折返，留意剩余气量和照明。');
  switch (d.step) {
    case 0: return en ? `Photograph ${t(p.target)}. Only actions use resources. If any meter hits zero, the dive ends.` : '本次任务是拍摄' + p.target + '。选择行动才会消耗资源，任一指标归零即挑战失败。';
    case 1: return en ? `${t(p.routes[0])} takes longer. ${t(p.routes[1])} costs calm and risks a return trap without a reel.` : p.routes[0] + '耗时更久。' + p.routes[1] + '可以抄近路，但会消耗镇定，缺少线轮还会遭遇返航障碍。';
    case 2: return d.route === 1 && !d.gear.includes('reel') ? t('你走了捷径。返程将要多处理一次障碍。') : en ? `Next up: ${t(p.junction)}. Check your return gas.` : '前方就是' + p.junction + '。检查返程气量。';
    case 3: return en ? `You’re close to ${t(p.target)}. Can you still afford the return trip?` : '已经接近' + p.target + '。返航也要逐段消耗资源，是否继续？';
    case 4:
      if (d.extra) return t('额外任务完成。把资料带回水面，才能计入日志。');
      if (d.photo) return p.jiudun ? t('快门落下，岩缝里还有一盏橙灯。是上次考察遗留的记录仪。') : t('照片已经存入相机。现在有机会测绘周围的全景，但要消耗更多资源。');
      return en ? `You can see ${t(p.target)}. Take the shot or turn back?` : p.target + '出现在眼前。调整相机，还是直接撤离？';
  }
}

function routeDiagram(p, d) {
  const cx = 135;
  const at = step => 22 + 214 * p.levels[step];
  const goal = cx + p.drift;
  const left = cx - 59 + p.drift, right = cx + 59 + p.drift;
  const path = (points, active) => `<polyline points="${points}" stroke="${active ? '#ffca54' : '#668c9b'}" stroke-width="2" fill="none"/>`;
  const node = (x, step, selected, text, below = false) => {
    const y = at(step);
    const here = selected && d.step === step;
    return `<circle cx="${x}" cy="${y}" r="5" fill="${here ? '#ffca54' : '#c2ebf0'}"/>
      ${here ? `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#ffca54"/>` : ''}
      <text x="${x}" y="${y + (below ? 23 : -12)}" text-anchor="middle" fill="currentColor">${t(text)}</text>`;
  };
  const sideX = p.branch === 2 && d.route !== 1 ? 16 : 254;
  const origin = p.branch === 2 ? (d.route === 1 ? right : left) : p.branch === 1 ? cx : goal;
  const side = at(p.branch) - 15;
  return `<svg class="diagram" viewBox="0 0 270 272" aria-label="${t('模拟路线剖面')}">
    ${path(cx + ',22 ' + cx + ',' + at(1), d.step >= 1)}
    ${[left,right].map((x,i)=>path(`${cx},${at(1)} ${x},${at(2)} ${goal},${at(3)}`, d.route === i)).join('')}
    ${path(`${goal},${at(3)} ${goal},236`, d.peak === p.depth)}
    <g stroke-dasharray="4 4">${path(`${origin},${at(p.branch)} ${sideX},${side}`,d.survey)}</g>
    <rect x="${sideX-4}" y="${side-4}" width="8" height="8" fill="${d.survey?'#ffca54':'#80e7e5'}"/>
    ${node(cx,0,true,t('水面'))}${node(cx,1,true,'')}
    ${node(left,2,!d.route,p.routes[0])}${node(right,2,d.route===1,p.routes[1])}
    ${node(goal,3,true,p.junction,true)}${node(goal,4,true,p.goal,true)}
  </svg>`;
}

function diveScreen() {
  const d = dive;
  const p = profile(site);
  frame('dive', scene(site, d), t('保存并返回'));
  const gas = returnGas(p, d);
  const water = conditions(p, d);
  const fast = d.pace === 'fast';
  $('#backdrop').classList.toggle('murky', d.cloud);
  const en = language === 'en';
  main.innerHTML = `<section class="hud">${Object.entries(stats).map(([k,label]) => {
    const pct = d[k] / (k === 'gas' ? d.maxGas : k === 'light' ? d.maxLight : 100) * 100;
    return `<div class="${pct <= 25 ? 'danger' : ''}">${t(label)} <strong>${d[k]}</strong><div class="meter"><i style="width:${pct}%"></i></div></div>`;
  }).join('')}</section>
  <section class="telemetry">
    <strong>${depthAt(p,d.step)} <small>m</small></strong>
    <span>${d.minutes} ${t('分钟')}</span>
    <span class="${d.gas <= gas+10?'danger':''}">${t('返程基础耗气')} ${gas}</span>
    ${routeDiagram(p,d)}
  </section>
  <section class="instruments">
    <span>${water.pressure.toFixed(1)} ATA · ${water.temp} °C · ${flowLabel(p)}</span>
    <span>${en ? 'Gas draw' : '耗气速率'} ${water.litres} L/min · ${en ? 'Visibility' : '能见度'} ${water.visibility} m</span>
    ${d.leak ? `<b>${en ? 'Active leak' : '持续漏气'}</b>` : ''}
    ${stopTime(d) ? `<b>${en ? 'Stop' : '停留'} ${stopTime(d)} min</b>` : ''}
    ${!d.event ? `<button data-do="pace" aria-pressed="${fast}">${fast
      ? (en ? 'Fast · Slow down' : '快速 · 切换平稳')
      : (en ? 'Steady · Speed up' : '平稳 · 切换快速')}</button>` : ''}
  </section>
  <section class="decisions">
    <b>${escapeText(siteName(site))}　/　${d.returning?t('返航'):t('探索')}　${d.photo?t('已拍摄'):t('目标')+' · '+t(p.target)}</b>
    <h2>${d.event ? t('突发状况') : t(stageName(p,d))}</h2>
    <p>${story(p,d)}</p>
    <div class="choices">${actions(p,d).map((a,i)=>{
      const costs = Object.entries(stats).filter(([k])=>a.cost[k]).map(([k,label])=>
        t(label) + (a.cost[k] > 0 ? ' −' : ' +') + Math.abs(a.cost[k])).join('　');
      const fatal = Object.keys(stats).some(k => a.cost[k] >= d[k]);
      return `<button data-do="act" data-index="${i}" class="${fatal?'fatal':''}">
        <strong>${actionText(a.label)}</strong> <em>${fatal?t('将失败'):t(a.hint || '')}</em>
        <small>${a.cost.minutes ? a.cost.minutes + " min · " : ""}${costs}</small>${icon('right')}</button>`;
    }).join('')}</div>
  </section>`;
}

function finish() {
  const d = dive;
  const ok = d.ended === '安全出水';
  const success = ok && d.photo;
  const record = { siteId: d.siteId, result: success ? '任务完成' : ok ? '提前撤回' : d.ended,
    minutes: d.minutes, peak: d.peak, points: score(d), step: d.step, route: d.route, history: d.history, trace: d.trace, gas: d.gas, extra: d.extra };
  state.logs.unshift(record);
  state.logs.length = Math.min(state.logs.length, 100);
  if (success) state.done[site.id] = Math.max(record.points, state.done[site.id] || 0);
  dive = null;
  save();
  resultScreen();
}

function resultScreen() {
  const record = state.logs[0];
  const success = record.result === '任务完成';
  const ok = success || record.result === '提前撤回';
  const target = t(profile(site).target);
  const last = escapeText(actionText(record.history.at(-1)));
  const captured = language === 'en'
    ? 'Photo recovered · ' + target + (record.extra ? ' · Bonus complete' : '')
    : '成功带回影像 · ' + target + (record.extra ? '，额外任务完成。' : '。');
  const failed = language === 'en' ? 'Dive failed. Last action: ' + last : '未能返回水面，最后一次行动为“' + last + '”。';
  frame('result', scene(site, ok ? null : record), t('主菜单'));
  main.innerHTML = `<section class="panel">
    <b>${escapeText(siteName(site))} · ${record.points} ${t('分')}</b>
    <h2>${t(record.result)}</h2>
    <p>${success ? captured : ok ? t('平安出水，摄影任务留待下次。') : failed}</p>
    <div class="objective">${t('最深')} ${record.peak} m　${t('用时')} ${record.minutes} ${t('分钟')}　${t('剩余气量')} ${record.gas}</div>
    ${timeline(record)}
    <div class="buttons"><button data-do="prep">${t('再次挑战')}</button>${cta('atlas',t('探索世界'))}</div>
  </section>`;
}

function timeline(record) {
  const offset = record.history.length - (record.trace?.length || 0);
  return '<ol class="timeline">' + record.history.map((label, i) => {
    const point = record.trace?.[i - offset];
    const info = point ? `<small>${point.time} min · ${point.depth} m · ${t('气量')} ${point.gas}</small>` : '';
    return `<li>${escapeText(actionText(label))}${info}</li>`;
  }).join('') + '</ol>';
}

function logbook() {
  frame('log','cover',t('潜水日志'));
  const solved = Object.keys(state.done).length;
  main.innerHTML = `<section class="panel"><b>${t('已完成')} ${solved} / ${sites.length}　${t('精选')} ${featured.filter(s=>state.done[s.id]).length} / ${featured.length}</b>
    <h2>${t('潜水日志')}</h2>
    ${!state.logs.length?`<p>${t('完成第一次潜水后，在这里查看航迹与得分。')}</p>`:''}
    ${state.logs.map(row=>`<details>
      <summary>${escapeText(siteName(lookup.get(row.siteId)))} · ${t(row.result)}<small>${row.peak} m　${row.minutes} ${t('分钟')}　${row.points} ${t('分')}</small></summary>
      ${timeline(row)}</details>`).join('')}
    ${cta('atlas',t('探索世界'))}</section>`;
}

function back() {
  if (document.body.className === 'prep') atlas();
  else { save(); home(); }
}
document.addEventListener('click', async event => {
  const control = event.target.closest('button[data-do]');
  if (!control) return;
  const { do: action, key, index } = control.dataset;
  if (action === 'sound') state.sound = !state.sound;
  playSound(state.sound);
  switch (action) {
    case 'language': {
      language = state.language = language === 'zh' ? 'en' : 'zh';
      save();
      const render = { home, atlas, prep, dive: diveScreen, result: resultScreen, log: logbook };
      render[document.body.className]();
      break;
    }
    case 'pace':
      dive.pace = dive.pace === 'steady' ? 'fast' : 'steady';
      save();
      diveScreen();
      break;
    case 'back': back(); break;
    case 'sound':
      control.innerHTML = icon(state.sound?'volume':'mute');
      control.ariaLabel = control.title = state.sound?t('关闭音效'):t('开启音效');
      save();
      break;
    case 'fullscreen':
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch { notify(t('当前窗口无法切换全屏')); }
      break;
    case 'prevSite':
    case 'nextSite': {
      const idx = featured.indexOf(site);
      site = featured[(Math.max(idx,0) + (action==='prevSite'?-1:1) + featured.length) % featured.length];
      save();
      home();
      break;
    }
    case 'atlas': atlas(); break;
    case 'prev': page--; showList(); break;
    case 'next': page++; showList(); break;
    case 'pick': pickSite(matches[index]); break;
    case 'clear':
      for (const k in filters) filters[k] = '';
      atlas();
      break;
    case 'in': chart.magnify(2); break;
    case 'out': chart.magnify(.5); break;
    case 'reset': chart.reset(); break;
    case 'log': logbook(); break;
    case 'prep': save(); prep(); break;
    case 'gear': {
      const offset = main.scrollTop;
      gear = gear.includes(key) ? gear.filter(k=>k!==key) : [...gear,key];
      prep();
      main.scrollTop = offset;
      break;
    }
    case 'start':
      dive = startDive(site,gear);
      save();
      diveScreen();
      break;
    case 'resume':
      site = lookup.get(dive.siteId);
      gear = [...dive.gear];
      diveScreen();
      break;
    case 'act':
      takeAction(profile(site), dive, +index);
      if (dive.ended) finish();
      else { save(); diveScreen(); }
      break;
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !document.fullscreenElement && document.body.className !== 'home') back();
});
home();
