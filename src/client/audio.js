// Effects are synthesised here. The theme is two pre-rendered loops (see tools/theme).
let A = null, out, vo, noise, talking = 0; const eng = [];
export let muted = false;
export function unlock() { if (A) { if (A.state !== 'running') A.resume().catch(() => {}); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; A = new C(); out = A.createGain(); out.gain.value = muted ? 0 : .5; const k = A.createDynamicsCompressor(); out.connect(k); k.connect(A.destination); vo = A.createGain(); vo.gain.value = muted ? 0 : .95; { const h = A.createBiquadFilter(), e = A.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = 130; e.type = 'peaking'; e.frequency.value = 2600; e.gain.value = 4; vo.connect(h); h.connect(e); e.connect(k); }
  const b = A.createBuffer(1, A.sampleRate, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noise = A.createBufferSource(); noise.buffer = b; noise.loop = true; noise.start();
  for (let i = 0; i < 3; i++) { const f = A.createBiquadFilter(), g = A.createGain(), a = A.createOscillator(), s = A.createOscillator(), sg = A.createGain(); f.type = 'lowpass'; f.Q.value = 1.2; g.gain.value = 0; a.type = 'sawtooth'; s.type = 'square'; sg.gain.value = .35; a.connect(f); s.connect(sg); sg.connect(f); f.connect(g); g.connect(out); a.start(); s.start(); eng.push({ f, g, a, s }); }
  skid = band(1500, 3); wind = band(500, .6);
  scr = band(3400, .9); A.resume?.().catch(() => {}); loadTheme(); }
let skid, wind, scr; function band(hz, q) { const f = A.createBiquadFilter(), g = A.createGain(); f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = q; g.gain.value = 0; noise.connect(f); f.connect(g); g.connect(out); return { f, g }; }
export function setMuted(m) { muted = m; if (A) { level(); vo.gain.setTargetAtTime(m ? 0 : .95, A.currentTime, .03); } }
// Everything else ducks while someone is talking.
const level = () => out.gain.setTargetAtTime(muted ? 0 : talking ? .2 : .5, A.currentTime, talking ? .06 : .3);
export const awake = () => A?.state === 'running' && !muted;
export function raw(x, rate) { const b = A.createBuffer(1, x.length, rate); b.copyToChannel(x, 0); return b; }
export const decode = d => new Promise((ok, no) => A.decodeAudioData(d, ok, no));
export function voice(b, rate, done) { const s = A.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; s.connect(vo); talking++; level(); let over = false; const end = say => { if (over) return; over = true; talking--; level(); if (say) done(); }; s.onended = () => end(true); s.start(); return () => { end(false); try { s.stop(); } catch {} }; }
export function gear(u) { u = Math.max(0, u); const g = Math.min(7, Math.floor(u / 11)), lo = g * 11, span = 11; return { n: g + 1, rpm: g >= 7 ? .55 + Math.min(.45, (u - 77) / 14) : (g ? .5 : .15) + (g ? .5 : .85) * (u - lo) / span }; }
export function engines(list) { if (!A) return; const t = A.currentTime; for (let i = 0; i < 3; i++) { const e = eng[i], c = list[i]; if (!c) { e.g.gain.setTargetAtTime(0, t, .08); continue; } const f = 62 + gear(c.u).rpm * 205; e.a.frequency.setTargetAtTime(f, t, .025); e.s.frequency.setTargetAtTime(f * .5, t, .025); e.f.frequency.setTargetAtTime(500 + f * (c.gas ? 7 : 3), t, .05); e.g.gain.setTargetAtTime(c.vol * (c.gas ? .15 : .09), t, .05); } }
export function tyres(s, u) { if (!A) return; const t = A.currentTime; skid.g.gain.setTargetAtTime(s * .16, t, .05); wind.g.gain.setTargetAtTime(Math.min(.09, u * .0011), t, .1); }
export function quiet() { if (A) { engines([]); tyres(0, 0); } }
export function beep(f = 440, d = .16, v = .3, type = 'square') { if (!A) return; const o = A.createOscillator(), g = A.createGain(), t = A.currentTime; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(out); o.start(); o.stop(t + d); }
export function thud(v) { if (!A) return; const f = A.createBiquadFilter(), g = A.createGain(), t = A.currentTime; f.type = 'lowpass'; f.frequency.value = 420; g.gain.setValueAtTime(Math.min(.8, v * .06), t); g.gain.exponentialRampToValueAtTime(.001, t + .22); noise.connect(f); f.connect(g); g.connect(out); setTimeout(() => { noise.disconnect(f); g.disconnect(); }, 260); }
export function tune() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, .3, .2, 'triangle'), i * 110)); }

export function sleep(on) { if (A) (on ? A.suspend() : A.resume())?.catch?.(() => {}); }
export function scratch(v) { if (!A) return; scr.g.gain.setTargetAtTime(Math.min(.32, v * .02), A.currentTime, .02); scr.f.frequency.setTargetAtTime(2600 + Math.min(2200, v * 60), A.currentTime, .04); }
export function tap() { if (!A) return; const t = A.currentTime; scr.g.gain.cancelScheduledValues(t); scr.g.gain.setValueAtTime(.22, t); scr.g.gain.exponentialRampToValueAtTime(.001, t + .07); scr.g.gain.setValueAtTime(0, t + .08); }

/* theme */
const LOOP = 32 * 4 * 60 / 148, PAD = .5; let layers = null, src = [], bus, gc, gd, mode = 'off', on = true;
async function loadTheme() {
  bus = A.createGain(); gc = A.createGain(); gd = A.createGain(); gc.gain.value = gd.gain.value = 0; bus.gain.value = on ? 1 : 0; gc.connect(bus); gd.connect(bus); bus.connect(out);
  try { layers = await Promise.all(['theme-calm.mp3', 'theme-drive.mp3'].map(async u => { const b = await (await fetch(u)).arrayBuffer(); return new Promise((ok, no) => A.decodeAudioData(b, ok, no)); })); } catch { return; }   // no music is fine, the game still runs
  const m = mode; mode = 'off'; music(m);
}
function roll() { for (const s of src) try { s.stop(); } catch {} const t = A.currentTime + .03; src = layers.map((b, i) => { const s = A.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD + LOOP; s.connect(i ? gd : gc); s.start(t, PAD); return s; }); }
// menu: calm layer. grid: hush for the lights. race: whole band from the top. last: a notch faster.
export function music(m) {
  if (m === mode) return; const was = mode; mode = m; if (!A || !layers) return; const t = A.currentTime, to = (g, v, k) => { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(v, t, k); };
  if ((m === 'menu' && was !== 'race' && was !== 'last' && was !== 'results') || (m === 'race' && was !== 'last') || !src.length) roll();
  const [c, d, k] = { off: [0, 0, .2], menu: [.62, 0, .5], grid: [0, 0, .5], race: [.3, .42, .02], last: [.33, .48, .1], results: [.6, .25, .6] }[m]; to(gc, c, k); to(gd, d, k);
  for (const s of src) s.playbackRate.setTargetAtTime(m === 'last' ? 1.075 : 1, t, .25);
}
export function setMusic(v) { on = v; if (A && bus) bus.gain.setTargetAtTime(v ? 1 : 0, A.currentTime, .08); }
export const probe = () => ({ ready: !!layers, mode, state: A?.state, calm: gc?.gain.value, drive: gd?.gain.value, rate: src[0]?.playbackRate.value, length: layers?.[0].duration, bus, A });
