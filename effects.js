// Suspended particles and slow-moving bubbles, independent of game time.
const particles = document.querySelector('#particles');
const brush = particles.getContext('2d');
const motes = Array.from({ length: 132 }, () => ({
  x: Math.random(), y: Math.random(), size: Math.random() ** 3 * 2.3 + .4, offset: Math.random() * 6,
}));
function resize() {
  particles.width = innerWidth;
  particles.height = innerHeight;
}
resize();
addEventListener('resize', resize);
let lastFrame = 0;
function drift(time) {
  requestAnimationFrame(drift);
  if (time - lastFrame < 40 || document.body.className === 'atlas') return;
  const elapsed = Math.min(80, time - lastFrame);
  lastFrame = time;
  brush.clearRect(0, 0, innerWidth, innerHeight);
  for (const dot of motes) {
    dot.y -= dot.size * elapsed / 150000;
    if (dot.y < 0) dot.y = 1;
    const wobble = Math.sin(time / 4200 + dot.offset);
    brush.fillStyle = 'rgba(192,237,255,' + (.18 + .13 * wobble) + ')';
    brush.beginPath();
    brush.arc(dot.x * innerWidth + wobble * 18, dot.y * innerHeight, dot.size, 0, 2 * Math.PI);
    brush.fill();
  }
}
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches) requestAnimationFrame(drift);

function drawBubbles(ctx, d, x, y, ratio, width, angle) {
  const canvas = ctx.canvas;
  const leaking = d.leak || d.event === 'valve';
  canvas.bubbles ??= [];
  // Release bubbles into the water at the regulator. The diver can leave them behind.
  if ((d.breath < .28 || leaking) && d.seconds >= (canvas.nextBubble ?? 0)) {
    const offset = (leaking ? -.12 : .31) * width;
    canvas.bubbles.push({
      x: x(d.x) + d.facing * offset * Math.cos(angle),
      y: y(d.y) + offset * Math.sin(angle) - width * .1,
      radius: ratio * (1 + Math.random() * 1.7), time: d.seconds,
    });
    canvas.nextBubble = d.seconds + (leaking ? .055 : .13);
  }
  ctx.lineWidth = ratio * .8;
  canvas.bubbles = canvas.bubbles.filter(bubble => d.seconds - bubble.time < 1.65);
  for (const bubble of canvas.bubbles) {
    const age = d.seconds - bubble.time;
    ctx.strokeStyle = `rgba(188,240,255,${.65 - age * .39})`;
    ctx.beginPath();
    ctx.arc(bubble.x + 5 * ratio * Math.sin(6 * age + bubble.time), bubble.y - age * 48 * ratio,
      bubble.radius * (1 + age * .35), 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawWaterEffects(ctx, d, water, x, y, ratio, width, pitch) {
  const { width: w, height: h } = ctx.canvas;
  const dark = !water.visibility;
  ctx.save();
  if (!reducedMotion.matches && !dark) drawBubbles(ctx, d, x, y, ratio, width, pitch);
  if (d.silt && !dark) {
    const age = d.seconds - d.silt.time;
    const cx = x(d.silt.x), cy = y(d.silt.y);
    const cloud = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * (.09 + age * .014));
    cloud.addColorStop(0, `rgba(157,147,123,${.82 * (1 - age / 7)})`);
    cloud.addColorStop(1, 'rgba(139,134,107,0)');
    ctx.fillStyle = cloud;
    ctx.fillRect(0, 0, w, h);
  }
  if (dark || water.murk > 0) {
    // Leave a small contact area at the diver's hands, covering even the guide arrows beyond it.
    const cx = x(d.x), cy = y(d.y);
    const radius = dark ? width * .55 : width * (1.9 - water.murk);
    const extent = Math.max(radius * 2, Math.hypot(w, h));
    const fog = ctx.createRadialGradient(cx, cy, 0, cx, cy, extent);
    fog.addColorStop(0, dark ? '#01071199' : '#26394033');
    fog.addColorStop(radius / extent, dark ? '#010610' : '#33494b');
    fog.addColorStop(1, dark ? '#000205' : '#06151f');
    ctx.globalAlpha = dark ? 1 : Math.min(1, water.murk * 1.65);
    ctx.fillStyle = fog;
    ctx.fillRect(0, 0, w, h);
    if (!dark && d.event !== 'mask') {
      const time = reducedMotion.matches ? 0 : d.seconds;
      ctx.fillStyle = '#eee2bc66';
      for (const dot of motes) {
        const angle = dot.offset + time * .12;
        const r = width * (.2 + (dot.x + time * .08) % 1);
        ctx.beginPath();
        ctx.arc(cx + r * Math.cos(angle), cy + r * Math.sin(angle), ratio * dot.size, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

let audio, volume, noise;
function exhaleSound() {
  if (!audio || audio.state !== 'running') return;
  const air = audio.createBufferSource();
  air.buffer = noise;
  const filter = audio.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 660;
  const gain = audio.createGain();
  const now = audio.currentTime;
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(.26, now + .13);
  gain.gain.exponentialRampToValueAtTime(.001, now + 1.1);
  air.connect(filter).connect(gain).connect(volume);
  air.start(now, 0, 1.1);
}

function playSound(enabled) {
  if (!window.AudioContext) return;
  if (!audio && enabled) {
    audio = new AudioContext();
    volume = audio.createGain();
    volume.connect(audio.destination);
    noise = audio.createBuffer(1, audio.sampleRate * 5, audio.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const waves = audio.createBufferSource();
    waves.buffer = noise;
    waves.loop = true;
    const filter = audio.createBiquadFilter();
    filter.frequency.value = 230;
    waves.connect(filter).connect(volume);
    waves.start();
    const swell = audio.createOscillator();
    swell.frequency.value = .16;
    const intensity = audio.createGain();
    intensity.gain.value = 115;
    swell.connect(intensity).connect(filter.frequency);
    swell.start();
  }
  if (!audio) return;
  volume.gain.value = enabled ? .44 : 0;
  if (!enabled) return;
  audio.resume();
  const ping = audio.createOscillator();
  const gain = audio.createGain();
  ping.frequency.value = 680;
  gain.gain.value = .1;
  gain.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + .55);
  ping.connect(gain).connect(volume);
  ping.start();
  ping.stop(audio.currentTime + .6);
}
