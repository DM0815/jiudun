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
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(drift);

let audio, volume;
function playSound(enabled) {
  if (!window.AudioContext) return;
  if (!audio && enabled) {
    audio = new AudioContext();
    volume = audio.createGain();
    volume.connect(audio.destination);
    const buffer = audio.createBuffer(1, audio.sampleRate * 5, audio.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const waves = audio.createBufferSource();
    waves.buffer = buffer;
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
