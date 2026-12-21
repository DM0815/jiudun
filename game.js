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
state.cash ??= startingCash;
state.owned ??= [...(state.dive?.gear || [])];
state.packed ??= [...state.owned];
let gear = [...state.packed];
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
  cancelAnimationFrame(animation);
  clearDirection();
  chart?.destroy();
  chart = null;
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.title = language === 'zh' ? '深潜禁区 · 全球潜水模拟器' : 'Deep Limit · World Dive Simulator';
  document.body.className = page;
  $('#backdrop').classList.remove('murky', 'blackout');
  $('#backdrop').style.backgroundPosition = '';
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
    <p>${p.cave?.source ? actionText('拍摄'+p.target) : introduction(site,p)}</p>
    ${p.cave ? sectionInfo(p) : site.url ? `<a href="${escapeText(site.url)}" target="_blank" rel="noopener noreferrer">${t('潜点资料')} ↗</a>` : `<small>${t('模拟路线')}</small>`}
    </div>${cta('prep',t('准备下潜'))}`;
  previewSection(p);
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
  frame('prep', 'outfitter', t('潜水装备店'));
  const order = loadout(gear, state.owned);
  const remaining = state.cash - order.cost;
  const problem = remaining < 0 ? '资金不足' : !order.valid ? '超出载重' : '';
  const start = order.cost ? '结账下潜' : gear.length ? '开始下潜' : '基础装备下潜';
  const targetDepth = p.cave ? +swimDepth(p, p.cave.target).toFixed(1) : p.depth;
  const objective = language === 'en' ? `Photograph ${t(p.target)} and surface` : `拍摄${p.target}，安全返航`;
  const gearCards = Object.entries(equipment).map(([id, item], index) => {
    const price = state.owned.includes(id) ? t('已购') : '¥' + item.cost;
    const selected = gear.includes(id);
    return `<button data-do="gear" data-key="${id}" aria-pressed="${selected}">
      <i style="background-position:${index%3*50}% ${Math.floor(index/3)*50}%"></i>
      <span><strong>${t(item.name)}</strong>
        <small>${t(item.effect)}</small>
        <b>${price}</b> · ${item.weight} kg</span>${icon(selected ? 'check' : 'plus')}
    </button>`;
  });
  main.innerHTML = `<section class="shop">
    <div class="catalog">
      <div class="wallet"><span>${state.owned.length ? t('账户余额') : t('启动资金')} <b>¥${state.cash}</b></span>
        <small>${t('购入装备可跨站使用，消耗品用后补购。')}</small></div>
      <div class="kits">${gearCards.join('')}</div>
    </div>
    <section class="bag">
      <div class="commission" style="background-image:linear-gradient(0deg,#031620,transparent),url(assets/${scene(site)}.webp)">
        <button data-do="atlas">${icon('globe')}${t('更换潜点')}</button>
        <h2>${escapeText(siteName(site))}</h2>
        <small>${targetDepth} m · ${temperatureAt(p, targetDepth)} °C · ${flowLabel(p)} · ${t(p.label)}</small>
      </div>
      <div class="brief">
        <div class="objective">${icon('camera')}${objective}</div>
        <b>${t('委托报酬')} +¥${fee(p)}</b>
        ${sectionInfo(p)}
        <div class="divider"><strong>${t('入水清单')}</strong><button data-do="empty" ${gear.length ? '' : 'disabled'}>${t('清空')}</button></div>
        <small>${t(p.cave ? '洞潜含双瓶、双调节器、主灯、两支备用灯、备用面镜、75 m 主线轮及相机。' : '基础潜具和相机免费提供。')}</small>
        <div class="packed">${gear.map(key => `<button data-do="gear" data-key="${key}">${t(equipment[key].name)} ×</button>`).join('')}</div>
        ${dive ? `<p class="danger">${t('新下潜会替换上次进度。')}</p>` : ''}
      </div>
    </section>
    <div class="checkout">
      <div>${t('负重')} <strong class="${order.valid ? '' : 'danger'}">${order.weight} / ${maxWeight} kg</strong>
        <small>${language === 'en' ? 'Gas penalty' : '负重耗气'} +${order.drag * 4}%</small></div>
      <div>${t('本次采购')} <strong>¥${order.cost}</strong>
        <small class="${remaining < 0 ? 'danger' : ''}">${t('剩余资金')} ¥${remaining}</small></div>
      <button class="gold" data-do="start" ${problem ? 'disabled' : ''}>${t(problem || start)}${icon('right')}</button>
    </div>
  </section>`;
  previewSection(p);
}
function flowLabel(p) {
  if (language === 'en') return p.flow > 3 ? 'Strong current' : 'Mild current';
  return p.flow > 3 ? '强流' : '缓流';
}

let animation;
const keys = new Map();
let destination;
let lastSave = 0;

function clearDirection() {
  keys.clear();
  destination = null;
}

function pauseDive(paused) {
  if (!dive || document.body.className !== 'dive') return;
  dive.paused = paused;
  clearDirection();
  save();
  diveScreen();
}

function diveScreen() {
  const p = profile(site);
  const d = dive;
  const en = language === 'en';
  const touch = matchMedia('(pointer: coarse)').matches;
  frame('dive', scene(site, d), t('保存并返回'));
  main.innerHTML = `<div class="liveHud">
    <div class="diveSite">${escapeText(siteName(site))}</div>
    <section class="hud">${Object.entries(stats).map(([key, label]) =>
      `<div id="meter-${key}">${t(label)} <strong></strong><div class="meter"><i></i></div></div>`).join('')}</section>
    <div class="readings"><strong id="depth"></strong><span id="elapsed"></span><span id="gas"></span><span id="water"></span><span id="equipment"></span></div>
    <div class="trim">
      <div class="trimStatus"><span id="motion"></span><span id="lift"></span></div>
      <button data-do="trim" data-key="q">${t('排气')} ↓ Q</button>
      <button data-do="trim" data-key="n">${t('悬停')} N</button>
      <button data-do="trim" data-key="e">${t('充气')} ↑ E</button>
    </div>
  </div>
  <div id="waterway">
    <canvas id="course"></canvas>
    <div class="marker exit">${en ? 'Exit' : '出口'} ↑</div>
    <div class="marker side">${en ? 'Survey' : '调查'} +¥80</div>
    <div class="marker shot">${icon('camera')}<span></span></div>
    ${p.cave ? (p.cave.labels || []).map(([x,z,label]) =>
      `<div class="lane" style="left:${50+x/1.2}%;top:${.86*z*100/p.depth}%">${t(label)}</div>`).join('') :
      `<div class="lane left">${t(p.routes[0])}</div><div class="lane right">${t(p.routes[1])}</div>`}
    ${p.cave ? `<small class="scale">${t(p.cave.practice ? '虚构练习场' : '资料推演剖面')}</small>` : ''}
    <div class="beam"></div>
    <div class="swimmer">
      <img src="assets/swimmer.webp" alt="">
      <i class="fin upper"></i><i class="fin lower"></i>
      <i class="grip"></i>
    </div>
    <div class="reticle" hidden></div>
  </div>
  <section class="console">
    ${p.cave ? '<div class="lineStatus"></div>' : ''}
    <div class="guidance" aria-live="polite"></div>
    <div class="commands"></div>
    <div class="tools">
      ${p.cave ? '<button data-do="line"></button><button data-do="follow"></button>' : ''}
      <button data-do="pause">${en ? 'Pause' : '暂停'} · P</button>
      <button data-do="pace" aria-pressed="${d.pace === 'fast'}">${t(d.pace === 'fast' ? '减速' : '加速')}</button>
      ${d.gear.includes('tank') ? '<button data-do="tank"></button>' : ''}
      ${['heat','cell','pack'].filter(id => d.gear.includes(id) && !(id === 'heat' && d.heatUsed)).map(id =>
        `<button data-do="use" data-key="${id}">${t(equipment[id].name)}</button>`).join('')}
      <small>${t(touch ? '点按水域游动，点「悬停」稳住身体' : 'WASD / 方向键 · 松开滑行，或点按水域')}</small>
    </div>
  </section>
  ${d.paused ? `<div class="paused"><section class="panel">
    <b>${escapeText(siteName(site))} · ${en ? 'Paused' : '已暂停'}</b>
    <h2>${actionText('拍摄' + p.target)}</h2>
    <p>${t('轻按方向键蹬水，长按连续踢蹼，松开滑行。也可点按水域游动。按 Q 排气下沉，E 充气上浮，N 调平并悬停。充气和抵抗水流都会耗气。')}</p>
    <p>${t('靠近目标，等取景框变绿再按空格拍摄。拍完沿原路返回出口。按数字键或点击按钮处理状况。')}</p>
    ${p.cave ? `<p>${t('在出口固定线轮，潜入后二次固定，游到金色圆环连接主线。按 G 循线返航，在原接点按 F 解开，再按 G 沿青线回收，最后按 F 收好线轮。')}</p>${sectionInfo(p)}` : ''}
    ${cta('pause',t('继续潜水'))}</section></div>` : ''}`;
  previewSection(p);
  const field = $('#waterway');
  field.classList.toggle('still', d.paused);
  field.classList.toggle('cavern', !!p.cave);
  const canvas = $('#course');
  const diver = $('.swimmer');
  const grip = $('.grip');
  const beam = $('.beam');
  const reticle = $('.reticle');
  const trimButtons = document.querySelectorAll('.trim button');
  const point = event => {
    if (d.paused || d.busy) return;
    const rect = field.getBoundingClientRect();
    d.following = false;
    destination = {
      x: Math.max(-50, Math.min(50, ((event.clientX - rect.left) / rect.width - .5) * 120)),
      y: Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height - .07) * 100 / .86)),
    };
    if (!d.extra && distance(destination, p.subject) < 3) destination = p.subject;
  };
  field.onpointerdown = event => {
    field.setPointerCapture(event.pointerId);
    point(event);
  };
  field.onpointermove = event => {
    if (field.hasPointerCapture(event.pointerId)) point(event);
  };
  function locate(selector, point) {
    const marker = $(selector);
    marker.style.left = (50 + point.x / 1.2) + '%';
    marker.style.top = (7 + point.y * .86) + '%';
  }
  locate('.side', p.cave?.survey || {x:p.surveyX, y:63});
  locate('.shot', p.subject);
  locate('.reticle', p.subject);
  let lastBreath = d.breath;
  let last = performance.now();
  let previousCommands = '';
  let previousScene;
  function update(now) {
    if (d !== dive || document.body.className !== 'dive') return;
    const before = d.seconds;
    let elapsed = Math.min(1, (now - last) / 1000);
    last = now;
    const dx = Number(keys.has('d') || keys.has('arrowright')) - Number(keys.has('a') || keys.has('arrowleft'));
    const dy = Number(keys.has('s') || keys.has('arrowdown')) - Number(keys.has('w') || keys.has('arrowup'));
    if (dx || dy) destination = null;
    while (!d.paused && elapsed > 0 && !d.ended) {
      const seconds = Math.min(.05, elapsed);
      if (destination && distance(d, destination) < .25 && lineLength(p, d, destination) < .4) destination = null;
      advance(p, d, dx, dy, seconds, destination);
      elapsed -= seconds;
    }
    // Even a tap released between animation frames should produce one short kick.
    for (const [key, input] of keys) {
      if (input.released && now >= input.until) keys.delete(key);
    }
    if (d.ended) {
      finish();
      return;
    }
    if (now - lastSave > 2000) {
      lastSave = now;
      save();
    }
    const background = scene(site, d);
    if (background !== previousScene) {
      $('#backdrop').style.backgroundImage = 'url("assets/' + background + '.webp")';
      previousScene = background;
    }
    $('#backdrop').style.backgroundPosition = (50 + d.x * .45) + '% ' + d.y + '%';
    const depth = swimDepth(p, d);
    const water = conditions(p, d, depth);
    const blackout = !water.visibility;
    field.classList.toggle('obscured', blackout || water.murk > .25);
    field.classList.toggle('blackout', blackout);
    $('#backdrop').classList.toggle('murky', water.murk > .25);
    $('#backdrop').classList.toggle('blackout', blackout);
    if (d.breath < lastBreath && state.sound && !d.paused) exhaleSound();
    lastBreath = d.breath;
    const gas = returnGas(p, d);
    $('#depth').textContent = depth.toFixed(1) + ' m';
    $('#elapsed').textContent = d.minutes.toFixed(1) + ' min';
    const status = [(d.onStage ? '' : '▸ ') + t('主瓶') + ' ' + Math.ceil(mainPressure(d)) + ' bar'];
    if (d.gear.includes('tank')) {
      status.push((d.onStage ? '▸ ' : '') + t('备瓶') + ' ' + Math.ceil(d.stageBar) + ' bar');
      const toggle = $('[data-do="tank"]');
      toggle.textContent = t(d.onStage ? '切回主气瓶' : '切到备用气瓶');
      toggle.disabled = !!d.busy || (d.onStage ? mainPressure(d) : d.stageBar) <= .01;
      toggle.setAttribute('aria-pressed', d.onStage);
    }
    status.push(t('备用灯') + ' ×' + d.backups);
    if (d.heating) status.push(t('供热') + ' ' + Math.ceil(d.heating) + ' s');
    $('#equipment').textContent = status.join(' · ');
    const buoyancy = lift(p, d);
    $('#lift').textContent = t(Math.abs(buoyancy) < .08 ? '中性浮力' : buoyancy > 0 ? '正浮力 ↑' : '负浮力 ↓');
    $('#motion').textContent = t(motionLabel(d));
    for (const button of trimButtons) {
      button.disabled = !!d.busy || d.paused;
      if (button.dataset.key === 'n') button.setAttribute('aria-pressed', d.hovering);
    }
    $('#gas').textContent = t('返程基础耗气') + ' ≈ ' + gas;
    $('#gas').classList.toggle('danger', d.gas <= gas + 10);
    $('#water').textContent = water.temp + ' °C · ' + water.pressure.toFixed(1) + ' ATA · ' + (d.litres ?? water.litres) + ' L/min · ' +
      (en ? 'Vis ' : '能见度 ') + water.visibility + ' m · ' + (current(p,d) > 0 ? '→' : '←') + ' ' + flowLabel(p);
    for (const key of Object.keys(stats)) {
      const meter = $('#meter-' + key);
      const pct = d[key] / (key === 'gas' ? d.maxGas : key === 'light' ? d.maxLight : 100) * 100;
      meter.classList.toggle('danger', pct <= 25);
      meter.querySelector('strong').textContent = Math.ceil(d[key]);
      meter.querySelector('i').style.width = pct + '%';
    }
    $('.exit').hidden = d.y < 9 && Math.abs(d.x) < 12;
    diver.style.left = (50 + d.x / 1.2) + '%';
    diver.style.top = (7 + d.y * .86) + '%';
    const pitch = swimPitch(d);
    diver.style.transform = `translate(-50%,-50%) rotateY(${d.facing < 0 ? 180 : 0}deg) rotate(${pitch}rad)`;
    diver.style.setProperty('--kick', (kickBeat(d) * 9) + 'deg');
    const nearby = interaction(p, d);
    $('.side').hidden = d.survey || (p.cave && distance(p.cave.survey,p.cave.target) < 12);
    $('.shot').hidden = d.extra || nearby === 'photo' || d.task?.type === 'photo';
    $('.shot span').textContent = d.photo ? '+¥120' : t('目标');
    const focus = d.task?.type === 'photo' ? 1 : d.focus;
    reticle.hidden = nearby !== 'photo' && !focus;
    reticle.classList.toggle('locked', focus >= 1);
    reticle.style.setProperty('--focus', (focus * 360) + 'deg');
    const width = diver.offsetWidth;
    const hand = grip.getBoundingClientRect();
    const bounds = canvas.getBoundingClientRect();
    let reach = width * Math.min(1.45, .3 + .1 * water.visibility);
    let offset;
    if (focus) {
      // The lamp is at the hand, and each screen scales the two section axes differently.
      const box = reticle.getBoundingClientRect();
      offset = { x: box.left + box.width / 2 - hand.left, y: box.top + box.height / 2 - hand.top };
      reach = Math.max(reach, Math.hypot(offset.x, offset.y) * 1.5);
    }
    aimLamp(d, d.seconds - before, offset);
    beam.style.left = (hand.left - bounds.left) + 'px';
    beam.style.top = (hand.top - bounds.top) + 'px';
    beam.style.width = reach + 'px';
    beam.style.transform = `translateY(-50%) rotate(${d.lampAngle}rad)`;
    drawCourse(canvas, p, d, water, width, pitch);
    let message = d.photo ? (en ? 'Return to the exit ↑' : '影像已保存，游回上方出口 ↑') : actionText('拍摄' + p.target);
    if (nearby === 'extra') message = t(p.jiudun
      ? '快门落下，岩缝里还有一盏橙灯。是上次考察遗留的记录仪。'
      : '照片已经存入相机。现在有机会测绘周围的全景，但要消耗更多资源。');
    if (p.cave && !d.departed && !d.reel.nodes.length) message += en ? ' · F to tie off' : ' · 按 F 固定线轮';
    else if (p.cave && !d.reel.secondary && d.reel.nodes.length && !d.reel.recovering) message = t('潜入后按 F 二次固定，再到金色圆环接主线。');
    else if (!d.departed) message += en ? ' · Swim down to begin ↓' : ' · 向下游动 ↓';
    if (water.murk > .25) message = t('泥沙遮挡 · 停踢等待或沿线撤回');
    if (nearby === 'photo') {
      const frame = viewfinder(p, d, water);
      let prompt = '保持稳定，正在对焦';
      if (frame.hint) prompt = frame.hint;
      else if (frame.moving) prompt = touch ? '点「悬停」稳住身体' : '松开方向键，按 N 悬停';
      else if (d.focus >= 1) prompt = touch ? '已对焦 · 点下方按钮拍摄' : '已对焦 · 空格或点按拍摄';
      message = t('目标距离') + ' ' + frame.range.toFixed(1) + ' m · ' + t(prompt);
    }
    if (d.leak) message = (en ? 'Active leak · ' : '持续漏气 · ') + message;
    if (d.event) message = t(encounter(p, d).story);
    if (d.task) message = (d.task.type === 'exit' ? t('完成模拟减压停留') : actionText(d.task.label)) + ' · ' + d.busy.toFixed(1) + ' s';
    if (p.cave) {
      const line = d.reel;
      const follow = $('[data-do="follow"]');
      follow.hidden = !(d.following || followTarget(p.cave, d));
      follow.textContent = t(d.following ? '停止循线' : '循线返航') + ' · G';
      follow.setAttribute('aria-pressed', !!d.following);
      const action = reelAction(p.cave,d);
      const button = $('[data-do="line"]');
      button.hidden = !action;
      button.textContent = action ? t(action) + ' · F' : '';
      const status = line.full ? '线已放尽' : line.attached !== null ? '主线已连接' :
        line.recovering ? '沿青线回收' : action === '设置二次固定' ? '可做二次固定' : line.nodes.length ? '前往金色接点' : '主线未连接';
      $('.lineStatus').textContent = t(status) + ' · ' + line.used.toFixed(1) + ' / ' + line.capacity + ' m';
      $('.lineStatus').classList.toggle('danger', line.full || (d.progress > .35 && !onGuideline(p.cave, d)));
    }
    const guidance = $('.guidance');
    if (guidance.textContent !== message) guidance.textContent = message;
    $('.guidance').classList.toggle('warning', !!d.event || d.leak);
    const commands = liveActions(p,d).map(({ label, cost, type, disabled }, index) => {
      const impacts = Object.entries(stats).filter(([k]) => cost[k]).map(([k,name]) => t(name) + (cost[k] > 0 ? ' −' : ' +') + Math.abs(cost[k]));
      return `<button data-do="act" data-kind="${type}" data-index="${index}" ${disabled ? 'disabled' : ''}>${index+1} · ${actionText(label)}
        <small>${[cost.seconds + ' s', ...impacts].join(' · ')}</small></button>`;
    }).join('');
    if (commands !== previousCommands) {
      $('.commands').innerHTML = commands;
      previousCommands = commands;
    }
    if (!d.paused) animation = requestAnimationFrame(update);
  }
  update(last);
}

function motionLabel(d) {
  if (d.busy) return '作业中';
  if (d.following) return '循线返航';
  if (d.stroke) return d.pace === 'fast' ? '加速踢蹼' : '踢蹼';
  if (Math.hypot(d.vx, d.vy) > .45) return '滑行';
  if (!d.y && !d.hovering) return '水面';
  return d.hovering ? '悬停' : '随流漂移';
}

const limestone = new Image();
limestone.src = 'assets/limestone.webp';

function previewSection(p) {
  const preview = $('.previewSection');
  if (!preview) return;
  const ctx = preview.getContext('2d');
  const w = preview.width, h = preview.height;
  ctx.drawImage(sectionLayer(p.cave,w,h,2),0,0);
  const x = value => w * (.5 + value / 120);
  const y = value => h * (.07 + value * .0086);
  drawLines(ctx,p.cave,{reel:initialReel([])},x,y,2);
  ctx.fillStyle = '#ffca54';
  ctx.beginPath();
  ctx.arc(x(p.cave.target.x), y(p.cave.target.y), 8, 0, 2*Math.PI);
  ctx.fill();
}

function sectionInfo(p) {
  if (!p.cave) return '';
  const {source, map, report, zh, en} = p.cave;
  if (!source) return '<small>' + t('缺少剖面资料 · 虚构练习场') + '</small>';
  const link = (url, title) => url ? `<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${t(title)} ↗</a>` : '';
  return `<details class="surveyInfo">
    <summary>${t(p.cave.practice ? '缺少剖面资料 · 虚构练习场' : '地貌资料与剖面依据')}</summary>
    <p>${escapeText(language === 'en' ? en : zh)}</p>
    <canvas class="previewSection" width="800" height="440" aria-label="${t(p.cave.practice ? '虚构练习场' : '资料推演剖面')}"></canvas>
    <small>${t(p.cave.practice ? '缺少剖面资料 · 虚构练习场' : '依据公开描述绘制，洞宽、线位及局部走向为游戏推演。')}</small>
    ${link(source,'潜点资料')} ${link(map,'公开图件')} ${link(report,'现场记录')}
  </details>`;
}

function sectionLayer(cave, w, h, ratio) {
  const layer = document.createElement('canvas');
  layer.width = w;
  layer.height = h;
  const ctx = layer.getContext('2d');
  ctx.fillStyle = '#00121f';
  ctx.fillRect(0,0,w,h);
  if (limestone.naturalWidth) {
    ctx.globalAlpha = .48;
    ctx.drawImage(limestone,0,0,w,h);
    ctx.globalAlpha = 1;
  }
  ctx.save();
  ctx.translate(.5*w,.07*h);
  ctx.scale(w/120,h*.0086);
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  for (const pt of cave.discs) {
    ctx.moveTo(pt.x + pt.r, pt.y);
    ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI*2);
  }
  ctx.fill();
  ctx.restore();
  // Light falls away from the opening. Keep the scene artwork behind the
  // section from showing unrelated ropes through the navigable passages.
  ctx.save();
  ctx.globalCompositeOperation = 'destination-over';
  const water = ctx.createRadialGradient(w/2, 0, 0, w/2, 0, h);
  water.addColorStop(0, '#1788a4');
  water.addColorStop(.38, '#08455f');
  water.addColorStop(1, '#021323');
  ctx.fillStyle = water;
  ctx.fillRect(0,0,w,h);
  ctx.restore();
  const step = [1,2,5,10,20,25,50].find(v => cave.depth/v <= 7) || 50;
  ctx.font = (11*ratio) + 'px monospace';
  ctx.fillStyle = '#bfedf6';
  ctx.strokeStyle = '#a4eafa44';
  for (let z = 0; z <= cave.depth; z += step) {
    const y = h * (.07 + .86*z/cave.depth);
    ctx.fillText(z+'m', 5*ratio,y);
    ctx.beginPath();
    ctx.moveTo(0,y+4*ratio);
    ctx.lineTo(32*ratio,y+4*ratio);
    ctx.stroke();
  }
  const scale = [1,2,5,10,20,50,100,200,500].find(v => v >= cave.span/10) || 1000;
  const bar = w * scale / (1.2 * cave.span);
  ctx.fillStyle = '#bfedf6';
  ctx.fillRect(w - bar - 8*ratio, h - 8*ratio, bar, 2*ratio);
  ctx.textAlign = 'right';
  ctx.fillText(scale + ' m', w - 8*ratio, h - 12*ratio);
  return layer;
}

function drawLines(ctx, cave, d, x, y, ratio) {
  function line(points, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = ratio * 1.8;
    ctx.beginPath();
    for (const pt of points) ctx.lineTo(x(pt.x),y(pt.y));
    ctx.stroke();
  }
  function marker(pt, color, radius) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x(pt.x),y(pt.y),radius*ratio,0,Math.PI*2);
    ctx.fill();
  }
  for (const [index, path] of cave.lines.entries()) {
    const color = index === d.reel.attached ? '#83ffe5' : '#ffe1a0';
    line(path, color);
    marker(path[0], '#02131c', 8);
    marker(path[0], color, 6);
    marker(path[0], '#02131c', 3);
    for (let i=1; i<path.length; i++) {
      const a = path[i-1], b = path[i];
      if (distance(a,b) < 10) continue;
      ctx.save();
      ctx.translate((x(a.x)+x(b.x))/2, (y(a.y)+y(b.y))/2);
      ctx.rotate(Math.atan2(y(a.y)-y(b.y), x(a.x)-x(b.x)));
      ctx.scale(ratio,ratio);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(6,0);
      ctx.lineTo(-5,-4);
      ctx.lineTo(-5,4);
      ctx.fill();
      ctx.restore();
    }
  }
  const { nodes, attached, recovering } = d.reel;
  if (nodes.length) {
    line(attached !== null || recovering ? nodes : [...nodes, d], '#72fff1');
    marker(nodes[0], '#72fff1', 4);
    if (d.reel.secondary) marker(d.reel.secondary, '#72fff1', 4);
    if (attached !== null) {
      const ring = cave.lines[attached][0];
      ctx.fillStyle = '#fff5b8';
      ctx.fillRect(x(ring.x) - 3*ratio, y(ring.y) - 3*ratio, 6*ratio, 6*ratio);
    }
    if (recovering) marker(nodes.at(-1), '#ffca54', 6);
  }
}

function drawCourse(canvas, p, d, water, diverWidth, pitch) {
  const ratio = Math.min(2, devicePixelRatio);
  const w = Math.round(canvas.clientWidth * ratio);
  const h = Math.round(canvas.clientHeight * ratio);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d');
  const x = value => w * (.5 + value / 120);
  const y = value => h * (.07 + value * .0086);
  ctx.clearRect(0, 0, w, h);
  if (p.cave) {
    if (!canvas.layer || canvas.layer.width !== w || canvas.layer.height !== h || canvas.loaded !== limestone.naturalWidth) {
      canvas.layer = sectionLayer(p.cave, w, h, ratio);
      canvas.loaded = limestone.naturalWidth;
    }
    ctx.drawImage(canvas.layer,0,0);
    const light = ctx.createRadialGradient(x(d.x), y(d.y), 0, x(d.x), y(d.y), w*.15);
    light.addColorStop(0, '#99efff40');
    light.addColorStop(1, '#99efff00');
    ctx.fillStyle = light;
    ctx.fillRect(0,0,w,h);
    drawLines(ctx,p.cave,d,x,y,ratio);
  } else {
    drawRidge(ctx,p,d,x,y,w,h,ratio);
  }
  if (destination) {
    ctx.beginPath();
    ctx.arc(x(destination.x), y(destination.y), 7 * ratio, 0, 2*Math.PI);
    ctx.strokeStyle = '#ffca54';
    ctx.stroke();
  }
  drawWaterEffects(ctx, d, water, x, y, ratio, diverWidth * ratio, pitch);
}

function drawRidge(ctx,p,d,x,y,w,h,ratio) {
  ctx.lineWidth = ratio * 1.4;
  ctx.beginPath();
  for (let level = 25; level <= 67; level += .5) ctx.lineTo(x(ridge(p, level)), y(level));
  for (let level = 67; level >= 25; level -= .5) ctx.lineTo(x(-ridge(p, level)), y(level));
  ctx.closePath();
  ctx.fillStyle = '#01121c';
  ctx.fill();
  ctx.save();
  ctx.clip();
  if (limestone.naturalWidth) {
    ctx.globalAlpha = .85;
    ctx.drawImage(limestone, x(-26), y(25), w * 52/120, h * .42);
  }
  ctx.restore();
  ctx.strokeStyle = '#83cadd77';
  ctx.stroke();
  ctx.setLineDash([4*ratio,6*ratio]);
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x(0),y(0));
    ctx.lineTo(x(side * 30),y(46));
    ctx.lineTo(x(side * 21),y(61));
    ctx.lineTo(x(p.drift),y(96));
    ctx.strokeStyle = d.step === 2 && side === Math.sign(d.x) ? '#ffca54' : '#affaff88';
    ctx.stroke();
  }
  ctx.setLineDash([]);
}

function finish() {
  const d = dive;
  const ok = d.ended === '安全出水';
  const success = ok && d.photo;
  const record = { siteId: d.siteId, result: success ? '任务完成' : ok ? '提前撤回' : d.ended,
    minutes: d.minutes, peak: d.peak, points: score(d), step: d.step, route: d.route, history: d.history, trace: d.trace, gas: Math.ceil(d.gas), extra: d.extra };
  record.income = payout(profile(site), d);
  record.spent = d.spent || 0;
  state.cash += record.income;
  state.logs.unshift(record);
  state.logs.length = Math.min(state.logs.length, 100);
  if (success) state.done[site.id] = Math.max(record.points, state.done[site.id] || 0);
  dive = null;
  gear = [...state.packed];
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
    <p><b>${t('本次收入')} +¥${record.income}</b> · ${t('账户余额')} ¥${state.cash}</p>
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
      ${row.income === undefined ? '' : `<small>${t('本次采购')} ¥${row.spent} · ${t('本次收入')} +¥${row.income}</small>`}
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
    case 'tank':
      switchTank(profile(site), dive);
      save();
      break;
    case 'trim':
      if (dive.paused || dive.busy) break;
      if (key === 'n') clearDirection();
      adjustTrim(profile(site), dive, { q: -1, n: 0, e: 1 }[key]);
      save();
      break;
    case 'follow':
      if (dive.paused) break;
      clearDirection();
      dive.following = !dive.following && !!followTarget(profile(site).cave, dive);
      break;
    case 'line':
      if (dive.paused) break;
      handleReel(profile(site), dive);
      save();
      break;
    case 'pause': pauseDive(!dive.paused); break;
    case 'use':
      if (dive.paused) break;
      if (!useSupply(state, dive, key)) break;
      logAction(profile(site), dive, equipment[key].name);
      save();
      control.remove();
      break;
    case 'pace':
      if (dive.paused) break;
      dive.pace = dive.pace === 'steady' ? 'fast' : 'steady';
      control.setAttribute('aria-pressed', dive.pace === 'fast');
      control.textContent = t(dive.pace === 'fast' ? '减速' : '加速');
      save();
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
    case 'empty': gear = []; prep(); break;
    case 'gear': {
      const offset = main.scrollTop;
      gear = gear.includes(key) ? gear.filter(k=>k!==key) : [...gear,key];
      prep();
      main.scrollTop = offset;
      break;
    }
    case 'start': {
      const nextDive = checkout(state, site, gear);
      if (!nextDive) break;
      dive = nextDive;
      save();
      diveScreen();
      break;
    }
    case 'resume':
      site = lookup.get(dive.siteId);
      gear = [...dive.gear];
      diveScreen();
      break;
    case 'act':
      if (dive.paused) break;
      beginTask(profile(site), dive, +index);
      if (dive.ended) finish();
      else { destination = null; save(); }
      break;
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !document.fullscreenElement && document.body.className !== 'home') back();
  if (document.body.className !== 'dive' || event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.toLowerCase();
  if (key === 'g' && !event.repeat) $('[data-do="follow"]')?.click();
  if (key === 'f' && !event.repeat) $('[data-do="line"]')?.click();
  if (key === 'p' && !event.repeat) pauseDive(!dive.paused);
  if (dive.paused) return;
  if (key === ' ' && $('[data-kind="photo"]')) {
    event.preventDefault();
    if (!event.repeat) $('[data-kind="photo"]').click();
  }
  if (['q', 'n', 'e'].includes(key) && !event.repeat) {
    $(`[data-do="trim"][data-key="${key}"]`).click();
  }
  if (['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(key)) {
    event.preventDefault();
    if (!event.repeat) keys.set(key, { until: performance.now() + 150, released: false });
  }
  if (/^[1-4]$/.test(key) && !event.repeat) {
    document.querySelectorAll('[data-do="act"]')[Number(key) - 1]?.click();
  }
});
document.addEventListener('keyup', event => {
  const input = keys.get(event.key.toLowerCase());
  if (input) input.released = true;
});
window.addEventListener('blur', () => pauseDive(true));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseDive(true);
});
window.addEventListener('pagehide', () => {
  if (document.body.className === 'dive') save();
});
home();
