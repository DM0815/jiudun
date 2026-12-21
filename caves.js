// Coordinates on screen are percentages of the section. Depth and horizontal
// span have different scales, so line lengths use metric coordinates.
function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function lineLength(cave, a, b) {
  return Math.hypot((a.x - b.x) * cave.span, (a.y - b.y) * cave.depth) / 100;
}

function interpolate(a, b, fraction) {
  return { x: a.x + fraction * (b.x - a.x), y: a.y + fraction * (b.y - a.y),
    r: a.r + fraction * (b.r - a.r) };
}

function nearestPoint(path, point) {
  let best = { distance: Infinity };
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i];
    const dx = b.x - a.x, dy = b.y - a.y;
    const fraction = Math.max(0, Math.min(1,
      ((point.x - a.x) * dx + (point.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
    const node = interpolate(a, b, fraction);
    const gap = distance(node, point);
    if (gap < best.distance) {
      best = { ...node, distance: gap, along: a.along + fraction * (b.along - a.along) };
    }
  }
  return best;
}

function pointAt(path, along) {
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i];
    if (along <= b.along) return interpolate(a, b, (along - a.along) / (b.along - a.along || 1));
  }
  return path.at(-1);
}

// Collision and the visible cutout use the same overlapping cross sections.
// Small variations in radius add rock relief without moving the depth anchors.
function passageDiscs(paths) {
  const discs = [];
  for (const path of paths) {
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i];
      const steps = Math.max(1, Math.ceil(distance(a, b) * 2));
      for (let j = 0; j <= steps; j++) {
        const pt = interpolate(a, b, j / steps);
        const relief = Math.sin(pt.x * .86 + pt.y) + .5 * Math.cos(pt.x + pt.y * 2.5);
        pt.r *= 1 + relief * .065;
        discs.push(pt);
      }
    }
  }
  return discs;
}

function compileSection(section) {
  const depth = Math.max(...section.paths.flat().map(node => node[1]));
  const paths = section.paths.map(nodes => {
    let along = 0;
    const path = [];
    for (const [x, z, r] of nodes) {
      const point = { x, y: z / depth * 100, r };
      if (path.length) along += distance(path.at(-1), point);
      path.push({ ...point, along });
    }
    return path;
  });
  const cave = { ...section, depth, paths, discs: passageDiscs(paths), target: paths[0].at(-1) };
  // Only passages leading from the surface to the objective are entry lines.
  cave.entries = paths.filter(path => path[0].y === 0 &&
    distance(path[0], paths[0][0]) === 0 && distance(path.at(-1), cave.target) === 0);
  cave.lines = cave.entries.map((path, i) => {
    let start = path.at(-1).along * .29;
    if (section.labels) start = nearestPoint(path, {x:section.labels[i][0], y:section.labels[i][1] / depth * 100}).along;
    // The main line must be reachable with the included reel, even in a long horizontal gallery.
    let remaining = 54;
    for (let j = 1; j < path.length; j++) {
      const previous = path[j - 1], next = path[j];
      const length = lineLength(cave, previous, next);
      if (length > remaining) {
        start = Math.min(start, previous.along + (next.along - previous.along) * remaining / length);
        break;
      }
      remaining -= length;
    }
    const attach = { ...pointAt(path, start), along: start };
    return [attach, ...path.filter(pt => pt.along > start)];
  });
  cave.survey = section.survey ? { x:section.survey[0], y:section.survey[1] * 100 / depth }
    : paths.length > cave.entries.length ? paths.at(-1).at(-1) : pointAt(paths[0], paths[0].at(-1).along * .56);
  return cave;
}

const compiledSections = new Map();
function getSection(site, n, depth) {
  if (site.kind !== 'cave') return null;
  if (!compiledSections.has(site.id)) {
    const bend = (n % 2 ? 1 : -1) * (18 + n % 23);
    const section = caveSections[site.name] || {
      span: 80,
      paths: [[[0,0,12],[0,depth*.18,11],[bend,depth*.38,7],[bend,depth*.62,8],
        [bend*.4,depth*.75,6],[0,depth,10]]],
    };
    compiledSections.set(site.id, compileSection(section));
  }
  return compiledSections.get(site.id);
}

function insideDisc(disc, point) {
  return (disc.x - point.x) ** 2 + (disc.y - point.y) ** 2 <= disc.r ** 2;
}

function inWater(cave, point) {
  if (point.y < 0 || point.y > 100 || Math.abs(point.x) > 50) return false;
  return cave.discs.some(pt => insideDisc(pt, point));
}

function cavePosition(cave, d) {
  let nearest;
  cave.entries.forEach((path, route) => {
    const point = nearestPoint(path, d);
    if (!nearest || point.distance < nearest.distance ||
      (point.distance === nearest.distance && route === d.route)) {
      nearest = { ...point, route, progress: point.along / path.at(-1).along };
    }
  });
  return nearest;
}

function clearSwim(cave, from, to) {
  if (cave.discs.some(disc => insideDisc(disc, from) && insideDisc(disc, to))) return true;

  // Intersect each disc with the swim segment and merge the covered intervals.
  // Sampling at fixed steps would miss thin walls between adjacent passages.
  const length = distance(from, to);
  if (!length) return false;
  const dx = (to.x - from.x) / length;
  const dy = (to.y - from.y) / length;
  const intervals = [];
  for (const disc of cave.discs) {
    const x = disc.x - from.x, y = disc.y - from.y;
    const along = x * dx + y * dy;
    const across = x * dy - y * dx;
    if (Math.abs(across) > disc.r) continue;
    const halfChord = Math.sqrt(disc.r ** 2 - across ** 2);
    if (along + halfChord < 0 || along - halfChord > length) continue;
    intervals.push([along - halfChord, along + halfChord]);
  }
  intervals.sort((a, b) => a[0] - b[0]);
  let covered = 0;
  for (const [start, end] of intervals) {
    if (start > covered + 1e-9) return false;
    covered = Math.max(covered, end);
    if (covered >= length - 1e-9) return true;
  }
  return false;
}

function reachableLinePoint(cave, d) {
  if (d.reel.attached === null) return null;
  const near = nearestPoint(cave.lines[d.reel.attached], d);
  if (near.distance > 5) return null;
  return clearSwim(cave, d, near) ? near : null;
}

function caveReturnPath(cave, d) {
  const linePoint = reachableLinePoint(cave, d);
  if (linePoint) {
    const entry = cave.entries[d.reel.attached];
    return [...entry.filter(pt => pt.along < linePoint.along), linePoint, d];
  }
  // Each disc is centered on a passage. Swimming to the center of a disc
  // containing the diver cannot cross the wall of a neighboring shaft.
  let center;
  for (const disc of cave.discs) {
    if (!insideDisc(disc, d)) continue;
    if (!center || distance(disc, d) < distance(center, d)) center = disc;
  }
  let path = cave.entries[d.reel.attached ?? d.route] || cave.entries[0];
  let near = nearestPoint(path, center);
  for (const candidate of cave.paths) {
    if (candidate === path) continue;
    const point = nearestPoint(candidate, center);
    if (point.distance < near.distance) {
      path = candidate;
      near = point;
    }
  }
  const projection = nearestPoint(path, d);
  if (insideDisc(center, projection)) near = projection;
  const route = path.filter(pt => pt.along < near.along);
  // Every side passage starts at a surveyed or modeled node of the first entry.
  if (!cave.entries.includes(path)) {
    const entry = cave.entries[0];
    const junction = entry.findIndex(pt => distance(pt, path[0]) === 0);
    route.unshift(...entry.slice(0, junction));
  }
  return [...route, near, d];
}

function onGuideline(cave, d) {
  if (d.reel.recovering) return distance(d, d.reel.nodes.at(-1)) < 8;
  return !!reachableLinePoint(cave, d);
}

// The continuous main line leads only to its own marker. The diver must
// unclip there before retracing the ordered tie-offs on the temporary line.
function followTarget(cave, d) {
  const line = d.reel;
  if (line.recovering) {
    const end = line.nodes.at(-1);
    return line.nodes.length > 1 && distance(d, end) < 8 ? end : null;
  }
  const near = reachableLinePoint(cave, d);
  if (!near) return null;
  const path = cave.lines[line.attached];
  if (distance(d, path[0]) < 1) return null;
  if (near.distance > 1) return near;
  return pointAt(path, Math.max(path[0].along, near.along - 1.5));
}

function swimCave(cave, d, x, y) {
  const next = { x: Math.max(-50, Math.min(50, x)), y };
  const blocked = !clearSwim(cave, d, next);
  if (blocked) {
    // Slide along a wall, never project a swimmer across a rock barrier.
    if (next.x !== d.x && clearSwim(cave, d, {x: next.x, y: d.y})) next.y = d.y;
    else if (clearSwim(cave, d, {x: d.x, y: next.y})) next.x = d.x;
    else return true;
  }
  if (!moveReel(cave, d, next)) return false;
  d.x = next.x;
  d.y = next.y;
  const nearest = cavePosition(cave, d);
  d.progress = nearest.progress;
  d.route = nearest.route;
  return blocked;
}

function initialReel(gear) {
  return { capacity: gear.includes('reel') ? 135 : 75, used: 0, nodes: [], attached: null, recovering: false };
}

function moveReel(cave, d, next) {
  const line = d.reel;
  if (!line.nodes.length || line.attached !== null) return true;
  let end = line.nodes.at(-1);
  if (line.recovering) {
    while (line.nodes.length > 1 && distance(next, end) < 2 && lineLength(cave, next, end) < 6) {
      line.nodes.pop();
      end = line.nodes.at(-1);
    }
    if (line.secondary && distance(next, line.secondary) < 4) line.secondary = null;
    line.used = end.used;
    return true;
  }
  const paid = end.used + lineLength(cave, end, next);
  if (paid > line.capacity) {
    line.full = true;
    return false;
  }
  line.full = false;
  line.used = paid;
  if (distance(end, next) >= 1 || paid - end.used >= 3) line.nodes.push({ ...next, used: paid });
  return true;
}

function reachableMarker(cave, d) {
  return cave.lines.findIndex(path => distance(d, path[0]) < 5 &&
    d.reel.used + lineLength(cave, d, path[0]) <= d.reel.capacity);
}

function reelAction(cave, d) {
  if (!cave || d.busy || d.ended || d.paused) return null;
  const line = d.reel;
  if (!line.nodes.length) return Math.hypot(d.x,d.y) < 9 ? '固定主线轮' : null;
  if (line.attached !== null) {
    return distance(d, cave.lines[line.attached][0]) < 7 ? '解开接点并收线' : null;
  }
  if (line.recovering) return line.nodes.length === 1 && distance(d,line.nodes[0]) < 6 ? '回收线轮' : null;
  if (!line.secondary && line.nodes.length > 2 && !line.full) return '设置二次固定';
  if (line.secondary && !line.full && reachableMarker(cave, d) >= 0) return '连接主线并放标记';
  return '开始收线';
}

function handleReel(p, d) {
  const action = reelAction(p.cave, d);
  if (!action) return;
  d.following = false;
  const line = d.reel;
  if (action === '固定主线轮') line.nodes.push({ x:d.x, y:d.y, used:0 });
  else if (action === '设置二次固定') line.secondary = {x:d.x, y:d.y};
  else if (action === '回收线轮') d.reel = initialReel(d.gear);
  else if (action === '连接主线并放标记') {
    line.attached = reachableMarker(p.cave, d);
    const anchor = p.cave.lines[line.attached][0];
    line.used += lineLength(p.cave, d, anchor);
    line.nodes.push({ ...anchor, used:line.used });
  } else {
    if (line.attached === null && distance(d, line.nodes.at(-1)) > 0) {
      line.nodes.push({ x:d.x, y:d.y, used:line.used });
    }
    line.full = false;
    line.attached = null;
    line.recovering = true;
  }
  logAction(p, d, action);
}
