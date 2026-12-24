// All sound is synthesised, so there is nothing to download.
let A = null, out, noise; const eng = [];
export let muted = false;
export function unlock() { if (A) { if (A.state !== 'running') A.resume().catch(() => {}); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; A = new C(); out = A.createGain(); out.gain.value = muted ? 0 : .5; const k = A.createDynamicsCompressor(); out.connect(k); k.connect(A.destination);
  const b = A.createBuffer(1, A.sampleRate, A.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; noise = A.createBufferSource(); noise.buffer = b; noise.loop = true; noise.start();
  for (let i = 0; i < 3; i++) { const f = A.createBiquadFilter(), g = A.createGain(), a = A.createOscillator(), s = A.createOscillator(), sg = A.createGain(); f.type = 'lowpass'; f.Q.value = 1.2; g.gain.value = 0; a.type = 'sawtooth'; s.type = 'square'; sg.gain.value = .35; a.connect(f); s.connect(sg); sg.connect(f); f.connect(g); g.connect(out); a.start(); s.start(); eng.push({ f, g, a, s }); }
  skid = band(1500, 3); wind = band(500, .6);
  A.resume?.().catch(() => {}); }
let skid, wind; function band(hz, q) { const f = A.createBiquadFilter(), g = A.createGain(); f.type = 'bandpass'; f.frequency.value = hz; f.Q.value = q; g.gain.value = 0; noise.connect(f); f.connect(g); g.connect(out); return { f, g }; }
export function setMuted(m) { muted = m; if (A) out.gain.setTargetAtTime(m ? 0 : .5, A.currentTime, .03); }
export function gear(u) { u = Math.max(0, u); const g = Math.min(7, Math.floor(u / 11)), lo = g * 11, span = 11; return { n: g + 1, rpm: g >= 7 ? .55 + Math.min(.45, (u - 77) / 14) : (g ? .5 : .15) + (g ? .5 : .85) * (u - lo) / span }; }
export function engines(list) { if (!A) return; const t = A.currentTime; for (let i = 0; i < 3; i++) { const e = eng[i], c = list[i]; if (!c) { e.g.gain.setTargetAtTime(0, t, .08); continue; } const f = 62 + gear(c.u).rpm * 205; e.a.frequency.setTargetAtTime(f, t, .025); e.s.frequency.setTargetAtTime(f * .5, t, .025); e.f.frequency.setTargetAtTime(500 + f * (c.gas ? 7 : 3), t, .05); e.g.gain.setTargetAtTime(c.vol * (c.gas ? .15 : .09), t, .05); } }
export function tyres(s, u) { if (!A) return; const t = A.currentTime; skid.g.gain.setTargetAtTime(s * .16, t, .05); wind.g.gain.setTargetAtTime(Math.min(.09, u * .0011), t, .1); }
export function quiet() { if (A) { engines([]); tyres(0, 0); } }
export function beep(f = 440, d = .16, v = .3, type = 'square') { if (!A) return; const o = A.createOscillator(), g = A.createGain(), t = A.currentTime; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(out); o.start(); o.stop(t + d); }
export function thud(v) { if (!A) return; const f = A.createBiquadFilter(), g = A.createGain(), t = A.currentTime; f.type = 'lowpass'; f.frequency.value = 420; g.gain.setValueAtTime(Math.min(.8, v * .06), t); g.gain.exponentialRampToValueAtTime(.001, t + .22); noise.connect(f); f.connect(g); g.connect(out); setTimeout(() => { noise.disconnect(f); g.disconnect(); }, 260); }
export function tune() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => beep(f, .3, .2, 'triangle'), i * 110)); }
