const regions = {
  zh: new Intl.DisplayNames(['zh-CN'], { type: 'region' }),
  en: new Intl.DisplayNames(['en'], { type: 'region' }),
};
function countryName(code, lang = language) {
  if (/^[A-Z]{2}$/.test(code)) return regions[lang].of(code);
  return lang === 'en' ? 'Other waters' : '其他海域';
}

function inferKind(type, name) {
  const tags = type.split(/[;:]/);
  if (tags.includes('wreck')) return 'wreck';
  const explicit = tags.find(tag => Object.hasOwn(environments, tag));
  if (explicit) return explicit;
  const hints = (type + ' ' + name).toLowerCase();
  if (/wreck|épave|wrack|沉船/.test(hints)) return 'wreck';
  if (/cave|cavern|speleology|cenote|grotte|grotto|cueva/.test(hints)) return 'cave';
  if (/archaeology|archeology|ruins/.test(hints)) return 'ruin';
  if (/\blake\b|quarry|\blac |see\b|gravière/.test(hints)) return 'lake';
  if (/wall|pinnacle|drop.off/.test(hints)) return 'wall';
  if (/reef|coral|récif|arrecife/.test(hints)) return 'reef';
  return 'sea';
}

const featured = expeditions.map(s => ({ ...s, id: 'exp-' + s.zh, name: s.zh, special: true }));
const openSites = locationsData.map(([name, country, lon, lat, type, sources, aliases]) => ({
  id: sources[0], name, country, lon, lat, kind: inferKind(type, name), aliases,
}));
const linked = new Set(featured.flatMap(s => s.links || []));
for (const s of featured) {
  s.aliases = openSites.filter(o => s.links?.includes(o.id))
    .map(o => o.name + ' ' + o.aliases).join(' ');
}
const sites = [...featured, ...openSites.filter(s => !linked.has(s.id))];
const lookup = new Map(sites.map(s => [s.id, s]));
for (const s of sites) {
  const terrain = environments[s.kind].label;
  s.search = [s.name, s.en, s.aliases, s.country, countryName(s.country, 'zh'), countryName(s.country, 'en'),
    terrain, english[terrain], s.intro, s.introEn].join(' ').toLowerCase();
}

// The diagram and hit test share a single equirectangular projection.
function worldChart(canvas, select) {
  const ctx = canvas.getContext('2d');
  let width, height, scale;
  let lon = 0, lat = 0, zoom = 1;
  let points = [], current, drag;
  const x = lng => width / 2 + (lng - lon) * scale;
  const y = latitude => height / 2 + (lat - latitude) * scale;
  function paint() {
    const ratio = Math.min(devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    scale = Math.min(width / 366, height / 184) * zoom;
    ctx.scale(ratio, ratio);
    ctx.strokeStyle = '#28536066';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    const spacing = zoom > 8 ? 5 : zoom > 3 ? 10 : 30;
    for (let i = -180; i <= 180; i += spacing) {
      ctx.moveTo(x(i), y(90));
      ctx.lineTo(x(i), y(-90));
    }
    for (let i = -90; i <= 90; i += spacing) {
      ctx.moveTo(x(-180), y(i));
      ctx.lineTo(x(180), y(i));
    }
    ctx.stroke();
    ctx.fillStyle = '#1b414c';
    ctx.strokeStyle = '#467684';
    for (const polygon of coastlines) {
      ctx.beginPath();
      for (const [lng, latitude] of polygon) ctx.lineTo(x(lng), y(latitude));
      ctx.fill();
      ctx.stroke();
    }
    for (const point of points) {
      const px = x(point.lon), py = y(point.lat);
      ctx.fillStyle = point.special ? '#ffca57' : '#5bdddfa8';
      ctx.beginPath();
      ctx.arc(px, py, point.special ? 3.5 : 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!current) return;
    const px = x(current.lon), py = y(current.lat);
    ctx.strokeStyle = '#ffc24c';
    ctx.fillStyle = '#ffc24c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 10, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, 2 * Math.PI);
    ctx.fill();
  }
  function move(nextLon, nextLat) {
    lon = Math.max(-180, Math.min(180, nextLon));
    lat = Math.max(-90, Math.min(90, nextLat));
    paint();
  }
  function magnify(factor, px = width / 2, py = height / 2) {
    const prev = zoom;
    zoom = Math.max(1, Math.min(256, zoom * factor));
    if (zoom === 1) return move(0, 0);
    const change = (1 - prev / zoom) / scale;
    move(lon + (px - width / 2) * change, lat - (py - height / 2) * change);
  }
  canvas.onwheel = e => {
    e.preventDefault();
    magnify(e.deltaY < 0 ? 1.5 : 1 / 1.5, e.offsetX, e.offsetY);
  };
  canvas.onpointerdown = e => {
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, lon, lat };
  };
  canvas.onpointermove = e => {
    if (drag) move(drag.lon - (e.clientX - drag.x) / scale, drag.lat + (e.clientY - drag.y) / scale);
  };
  canvas.onpointercancel = () => { drag = null; };
  canvas.onpointerup = e => {
    if (!drag) return;
    const moved = Math.hypot(e.clientX - drag.x, e.clientY - drag.y);
    drag = null;
    if (moved > 5) return;
    let nearest, distance = 16;
    for (const point of points) {
      const delta = Math.hypot(x(point.lon) - e.offsetX, y(point.lat) - e.offsetY);
      if (delta < distance) {
        distance = delta;
        nearest = point;
      }
    }
    if (!nearest) return;
    const coincident = points.filter(p => p.lat === nearest.lat && p.lon === nearest.lon);
    select(coincident[(coincident.indexOf(current) + 1) % coincident.length]);
  };
  const observer = new ResizeObserver(paint);
  observer.observe(canvas);
  return {
    destroy: () => observer.disconnect(),
    magnify,
    reset: () => { zoom = 1; move(0, 0); },
    update(data, site) {
      points = data;
      current = site;
      if (site && (x(site.lon) < 0 || y(site.lat) < 0 || x(site.lon) > width || y(site.lat) > height)) {
        move(site.lon, site.lat);
      } else paint();
    },
  };
}
