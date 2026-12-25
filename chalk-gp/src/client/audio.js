// All race sound. The engine, tyres, weather and one-shots come from one file made by
// tools/sound; loops are layered and pitched by revs the way racing games do it, then mixed
// differently for each camera.
let asleep = false, end, A = null, out, vo, fx, wet, talking = 0, S = null, buf = null; const eng = [], beds = {};
export let muted = false;
export function unlock() {
  if (asleep) return; if (A) { if (A.state !== 'running') A.resume().catch(() => {}); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; A = new C({ latencyHint: 'balanced' });   // a slightly bigger buffer, so a busy frame cannot crackle
 
  const G = (v, to) => { const g = A.createGain(); g.gain.value = v; g.connect(to); return g; }, F = (type, hz, q, to) => { const f = A.createBiquadFilter(); f.type = type; f.frequency.value = hz; f.Q.value = q; f.connect(to); return f; };
  const lim = A.createDynamicsCompressor(); lim.threshold.value = -9; lim.knee.value = 10; lim.ratio.value = 8; lim.attack.value = .006; lim.release.value = .22; end = G(.8, A.destination); lim.connect(end);
  out = G(muted ? 0 : 1, lim); fx = G(1, out); const e = F('peaking', 2600, 1, lim); e.gain.value = 4; vo = G(muted ? 0 : 1, F('highpass', 130, .7, e));
  const b = A.createBuffer(1, A.sampleRate, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const noise = A.createBufferSource(); noise.buffer = b; noise.loop = true; noise.start(); scr = { g: G(0, out) }; scr.f = F('bandpass', 3400, .9, scr.g); noise.connect(scr.f);
  A.resume?.().catch(() => {}); loadSounds(G, F);
}
let scr;
// Overdrive: quiet passes clean, loud gets crushed the way a flat-out engine crushes a microphone.
const HOT = Float32Array.from({ length: 1025 }, (_, i) => { const x = i / 512 - 1; return Math.tanh(x * 1.35 + .22 * x * x) * 1.12; });
async function loadSounds(G, F) {
  try { const [j, m] = await Promise.all([fetch('sounds.json').then(r => r.json()), fetch('sounds.mp3').then(r => r.arrayBuffer())]); buf = await decode(m); S = j; } catch { return; }   // the race still runs in silence
  const rv = A.createConvolver(), q = S.room, n = Math.round(q[1] * buf.sampleRate), ir = A.createBuffer(2, n, buf.sampleRate), src = buf.getChannelData(0), o = Math.round(q[0] * buf.sampleRate); for (const c of [0, 1]) { const d = ir.getChannelData(c), w = c ? Math.round(.007 * buf.sampleRate) : 0; for (let i = 0; i < n; i++) d[i] = src[o + i + w] || 0; } rv.buffer = ir; rv.connect(out); wet = G(.1, rv);
  const loop = (k, to) => { const s = A.createBufferSource(), g = G(0, to); s.buffer = buf; s.loop = true; s.loopStart = S[k][0]; s.loopEnd = S[k][0] + S[k][1]; s.connect(g); s.start(0, S[k][0] + Math.random() * S[k][1]); return { s, g, f: S[k][2] || 0, v: -1 }; };
  // your car gets every layer; the two nearest rivals get fewer, which nobody can hear at a distance
  for (let i = 0; i < 3; i++) { const pan = A.createStereoPanner ? A.createStereoPanner() : null, bus = G(0, pan || fx); if (pan) { pan.connect(fx); pan.connect(wet); } else bus.connect(wet); const lp = F('lowpass', 9000, .5, bus), body = F('peaking', 380, .55, lp), bite = F('peaking', 2700, .8, body), hot = A.createWaveShaper(), drive = G(1, hot); hot.curve = HOT; hot.oversample = '2x'; hot.connect(F('highpass', 38, .7, bite)); eng.push({ bus, lp, body, bite, drive, pan, on: (i ? [1, 3, 5] : [0, 1, 2, 3, 4, 5]).map(k => loop('on' + k, drive)), off: (i ? [1] : [0, 1, 2]).map(k => loop('off' + k, drive)), rev: 160, load: 0, gear: 1, cut: 0 }); }
  for (const k of ['scrape', 'squeal', 'kerb', 'dirt', 'wind', 'rain', 'spray', 'crowd']) beds[k] = loop(k, fx); beds.squeal.g.connect(wet);
}
export function setMuted(m) { muted = m; if (A) { level(); vo.gain.setTargetAtTime(m ? 0 : 1, A.currentTime, .03); } }
// Everything else steps back while someone is talking.
const level = () => out.gain.setTargetAtTime(muted ? 0 : talking ? .5 : 1, A.currentTime, talking ? .06 : .35);
export const awake = () => A?.state === 'running' && !muted;
export function raw(x, rate) { const b = A.createBuffer(1, x.length, rate); b.copyToChannel(x, 0); return b; }
export const decode = d => new Promise((ok, no) => A.decodeAudioData(d, ok, no));
export function voice(b, rate, done) { const s = A.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; s.connect(vo); talking++; level(); let over = false; const end = say => { if (over) return; over = true; talking--; level(); if (say) done(); }; s.onended = () => end(true); s.start(); return () => { end(false); try { s.stop(); } catch {} }; }
export function play(k, vol = 1, rate = 1, pan = 0) { if (!S?.[k]) return; const s = A.createBufferSource(), g = A.createGain(); s.buffer = buf; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); let o = g; if (pan && A.createStereoPanner) { o = A.createStereoPanner(); o.pan.value = pan; g.connect(o); } o.connect(fx); if (wet) o.connect(wet); s.start(0, S[k][0], S[k][1]); }
export function gear(u) { u = Math.max(0, u); const g = Math.min(7, Math.floor(u / 11)), lo = g * 11, span = 11; return { n: g + 1, rpm: g >= 7 ? .55 + Math.min(.45, (u - 77) / 14) : (g ? .5 : .15) + (g ? .5 : .85) * (u - lo) / span }; }

const set = (l, v, t, k) => { if (Math.abs(v - l.v) > .004 || (v === 0 && l.v)) { l.v = v; l.g.gain.setTargetAtTime(v, t, k); } };
// Blends the two loops either side of the wanted note, and stretches each to hit it exactly.
function blend(L, f, vol, dop, t) { let i = 0; while (i < L.length - 2 && L[i + 1].f < f) i++; const a = L[i], b = L[i + 1], x = b ? Math.max(0, Math.min(1, (f - a.f) / (b.f - a.f))) : 0; L.forEach((l, k) => { const v = k === i ? Math.cos(x * 1.5708) : b && k === i + 1 ? Math.sin(x * 1.5708) : 0; if (v > .003) l.s.playbackRate.setTargetAtTime(f / l.f * dop, t, .012); set(l, v * vol, t, .02); }); }
// How each camera hears the car: brightness, body, bite, echo, and how loud wind and rivals are.
const EARS = { chase: { lp: 12500, body: 5, bite: 3, room: .16, wind: .45, me: 1 }, close: { lp: 14500, body: 6, bite: 4, room: .13, wind: .5, me: 1.08 }, halo: { lp: 9000, body: 9, bite: 1, room: .05, wind: .9, me: 1.12 }, tv: { lp: 15000, body: 3, bite: 5, room: .42, wind: .1, me: 1.25 } }; let ears = EARS.chase;
export function camera(m) { const e = EARS[m] || EARS.chase; if (e === ears || !A) return; ears = e; wet?.gain.setTargetAtTime(e.room, A.currentTime, .08); }
// list: loudest first, { id, u, rpm?, gas, vol, pan, dop, dist, me }
export function engines(list, dt = .016) {
  if (!eng.length) return; const t = A.currentTime;
  eng.forEach((e, i) => {
    const c = list[i]; if (!c) { if (e.live) { e.bus.gain.setTargetAtTime(0, t, .08); e.live = false; } return; } const q = c.rpm ?? gear(c.u).rpm, n = c.gear ?? gear(c.u).n, fresh = e.id !== c.id || !e.live; e.id = c.id; e.live = true;
    const want = 82 + 224 * q; if (fresh) { e.rev = want; e.gear = n; } if (n !== e.gear) { const up = n > e.gear; e.gear = n; if (c.u > 6 && c.vol > .15) { if (up && c.gas) { e.cut = .05; e.kick = .09; play('up', .95 * c.vol, .95 + Math.random() * .1, c.pan); } else if (!up) { e.blip = .09; play('down', .7 * c.vol, .95 + Math.random() * .1, c.pan); play('pop' + (Math.random() * 3 | 0), .95 * c.vol, .9 + Math.random() * .25, c.pan); } } }
    e.cut = Math.max(0, e.cut - dt); e.blip = Math.max(0, (e.blip || 0) - dt); e.rev += (want * (e.blip ? 1.12 : 1) - e.rev) * Math.min(1, dt * (want < e.rev ? 30 : 38)); e.load += ((e.blip || c.gas ? 1 : 0) - e.load) * Math.min(1, dt * (c.gas ? 22 : 14));
    if (c.gas) e.lift = true; else if (e.lift && e.load < .5) { e.lift = false; if (q > .55 && c.vol > .15 && t - (e.bang || 0) > .5) { e.bang = t; play('pop' + (Math.random() * 3 | 0), .6 * c.vol * q, .8 + Math.random() * .4, c.pan); } }   // lift off at high revs and it bangs, once
    e.kick = Math.max(0, (e.kick || 0) - dt); e.n = (e.n || 0) + dt; const shake = 1 + .006 * Math.sin(e.n * 41) + .004 * Math.sin(e.n * 67 + 1);   // never perfectly steady, but no random jitter: that is heard as static
    const lim = c.gas && q > .985 && c.me ? .75 + .25 * Math.sign(Math.sin(t * 95)) : 1, on = e.load * (e.cut ? .06 : e.kick ? 1.35 : 1) * lim; blend(e.on, e.rev * shake, on, c.dop || 1, t); blend(e.off, e.rev * shake, (1 - e.load) * .9, c.dop || 1, t); e.drive.gain.setTargetAtTime(.75 + .75 * q * e.load, t, .03); e.bite.gain.setTargetAtTime((c.me ? ears.bite : 2) + 4 * q * e.load - 2, t, .05);
    e.bus.gain.setTargetAtTime(c.vol * (c.me ? ears.me : 1) * .4, t, .04); e.lp.frequency.setTargetAtTime(Math.max(700, (c.me ? ears.lp : 11000) / (1 + (c.dist || 0) / 55)), t, .06); e.body.gain.setTargetAtTime(c.me ? ears.body : 2, t, .1); e.pan?.pan.setTargetAtTime(c.pan || 0, t, .05);
  });
}
// Everything under the car and around it, each 0 to 1 except speed in m/s.
export function world({ scrape = 0, slide = 0, kerb = 0, dirt = 0, u = 0, rain = 0, spray = 0, crowd = 0 }) {
  if (!beds.wind) return; const t = A.currentTime, b = (k, v, r) => { if (r) beds[k].s.playbackRate.setTargetAtTime(r, t, .06); set(beds[k], v, t, .06); }, w = Math.min(1, u / 85);
  b('scrape', scrape * .9 * Math.min(1, u / 14), .75 + w * .5); b('squeal', slide * .5 * (rain ? .35 : 1), .86 + w * .22); b('kerb', kerb * .9 * Math.min(1, u / 20), Math.max(.4, u / 38)); b('dirt', dirt * .8 * Math.min(1, u / 14), .7 + w * .5); b('wind', w * w * .45 * ears.wind, .75 + w * .7); b('rain', rain * .42); b('spray', spray * .5 * w, .8 + w * .3); b('crowd', crowd * .55);
}
export function quiet() { if (A) { engines([]); world({}); } }
// kept for the drawing board's little notes
export function beep(f = 440, d = .16, v = .3, type = 'sine') { if (!A) return; const o = A.createOscillator(), g = A.createGain(), t = A.currentTime; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .7, t + .006); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(out); o.start(); o.stop(t + d); }
let thudAt = 0; export function thud(v) { if (!A || A.currentTime - thudAt < .12) return; thudAt = A.currentTime; play(v > 16 ? 'smash' : v > 5 ? 'crunch' : 'bump', Math.min(1.3, .3 + v * .06), .85 + Math.random() * .3); }
export function tune() { play('good', .8); }
export function sleep(on) { asleep = on; if (A) (on ? A.suspend() : A.resume())?.catch?.(() => {}); }
export function scratch(v) { if (!A) return; scr.g.gain.setTargetAtTime(Math.min(.2, v * .013), A.currentTime, .02); scr.f.frequency.setTargetAtTime(2600 + Math.min(2200, v * 60), A.currentTime, .04); }
export function tap() { play('tick', .55); }

export const probe = () => ({ state: A?.state, sounds: !!S, out, end, A });
