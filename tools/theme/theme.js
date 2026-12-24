// The Chalk GP theme. An original tune, written as data and played by a small synth:
// surf guitar over playground stomps and claps. tools/theme/render.py turns it into two
// looping layers (src/client/theme-*.mp3), so playing it costs nothing while you race.
//   calm  bass, claps, soft guitar          menus
//   drive drums, loud guitar, organ lead    added during the race
export const BPM = 148, BARS = 32, BEAT = 60 / BPM, LENGTH = BARS * 4 * BEAT;
const hz = m => 440 * 2 ** ((m - 69) / 12), _ = 0, H = -1;   // _ rest, H hold

// Hook: one small figure stepped down Am, G, F, E. Eighth notes.
const HOOK = [
  [69, _, 72, 76, 75, 76, 72, 69], [67, 69, _, 64, 67, 69, _, _],
  [67, _, 71, 74, 73, 74, 71, 67], [66, 67, _, 62, 66, 67, _, _],
  [65, _, 69, 72, 71, 72, 69, 65], [64, 65, _, 60, 64, 65, _, _],
  [64, 68, 71, 76, 74, 71, 68, 71], [76, _, 76, 76, _, _, _, _]];
const SING = [
  [79, H, H, 76, H, H, 72, H], [74, H, H, 71, H, H, 67, H], [76, H, H, 72, H, H, 69, H], [72, H, 74, H, 76, H, 77, H],
  [79, H, H, 76, H, H, 84, H], [83, H, H, 79, H, H, 74, H], [77, H, 76, H, 74, H, 72, H], [74, H, H, H, 71, 74, 79, H]];
const ANSWER = [
  [57, _, 60, 64, _, _, _, _], [_, _, _, _, 64, 67, 69, _], [57, _, 60, 64, _, _, _, _], [_, _, _, _, 67, 64, 62, _],
  [53, _, 57, 60, _, _, _, _], [_, _, _, _, 60, 64, 65, _], [56, 59, 64, 68, 64, 68, 71, 74], [76, _, 76, _, 76, 76, 76, _]];
const HOOK_CH = ['Am', 'Am', 'G', 'G', 'F', 'F', 'E', 'E'], SING_CH = ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G'];
const CH = { Am: [45, [57, 60, 64]], G: [43, [55, 59, 62]], F: [41, [53, 57, 60]], E: [40, [56, 59, 64]], C: [48, [55, 60, 64]] };
const PARTS = [{ m: HOOK, c: HOOK_CH, k: 'hook' }, { m: HOOK, c: HOOK_CH, k: 'hook2' }, { m: SING, c: SING_CH, k: 'sing' }, { m: ANSWER, c: HOOK_CH, k: 'break' }];

export async function render(layer, rate = 32000, channels = 2) {
  const tail = 2.2, O = window.OfflineAudioContext || window.webkitOfflineAudioContext, C = new O(channels, Math.ceil((LENGTH + tail) * rate), rate), drive = layer === 'drive';
  const out = C.createGain(); out.gain.value = .8; out.connect(C.destination);
  // short springy room
  const ir = C.createBuffer(channels, rate * 1.3 | 0, rate); for (let c = 0; c < channels; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) { const t = i / rate; d[i] = (Math.random() * 2 - 1) * Math.exp(-t * 5) * (.6 + .4 * Math.sin(t * 95)); } }
  const verb = C.createConvolver(), wet = C.createGain(); verb.buffer = ir; wet.gain.value = .2; verb.connect(wet); wet.connect(out);
  const noise = C.createBuffer(1, rate, rate); { const d = noise.getChannelData(0); for (let i = 0; i < rate; i++) d[i] = Math.random() * 2 - 1; }
  const env = (g, t, v, a, d) => { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + a + d); };
  const pan = p => { if (channels < 2 || !C.createStereoPanner) return out; const n = C.createStereoPanner(); n.pan.value = p; n.connect(out); return n; };
  const L = pan(-.35), Rr = pan(.35), mid = out;
  const burst = (t, f, q, v, d, type = 'bandpass', to = mid, send = 0) => { const s = C.createBufferSource(), b = C.createBiquadFilter(), g = C.createGain(); s.buffer = noise; b.type = type; b.frequency.value = f; b.Q.value = q; env(g, t, v, .001, d); s.connect(b); b.connect(g); g.connect(to); if (send) { const w = C.createGain(); w.gain.value = send; g.connect(w); w.connect(verb); } s.start(t, Math.random() * .4); s.stop(t + d + .05); };
  const kick = (t, v) => { const o = C.createOscillator(), g = C.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(46, t + .11); env(g, t, v, .002, .2); o.connect(g); g.connect(mid); o.start(t); o.stop(t + .3); };
  const clap = (t, v) => { for (const [d, k] of [[0, .6], [.011, .7], [.024, 1]]) burst(t + d, 1500, 1.1, v * k, k === 1 ? .13 : .02, 'bandpass', k === 1 ? L : Rr, .5); };
  const stomp = (t, v) => { kick(t, v * .8); burst(t, 220, .8, v * .6, .09, 'lowpass'); };
  // plucked string, one short recording per pitch
  const strings = new Map(), string = m => { if (strings.has(m)) return strings.get(m); const n = Math.round(rate / hz(m)), len = rate * .75 | 0, b = C.createBuffer(1, len, rate), d = b.getChannelData(0), y = new Float32Array(n); let last = 0; for (let i = 0; i < n; i++) y[i] = last = last * .35 + (Math.random() * 2 - 1) * .65; for (let i = 0, p = 0; i < len; i++) { const q = (p + 1) % n; d[i] = y[p]; y[p] = (y[p] * .52 + y[q] * .48) * .9965; p = q; } for (let i = 0; i < len; i++) d[i] *= Math.min(1, (len - i) / (rate * .06)); strings.set(m, b); return b; };
  const shape = C.createWaveShaper(); { const k = new Float32Array(513); for (let i = 0; i < 513; i++) k[i] = Math.tanh((i / 256 - 1) * (drive ? 3.2 : 1.6)); shape.curve = k; }
  const amp = C.createBiquadFilter(), gtr = C.createGain(); amp.type = 'peaking'; amp.frequency.value = 2300; amp.gain.value = 6; gtr.gain.value = drive ? .62 : .95; shape.connect(amp); amp.connect(gtr); gtr.connect(L); { const w = C.createGain(); w.gain.value = .9; gtr.connect(w); w.connect(verb); }
  const pluck = (t, m, v, d = .5) => { const s = C.createBufferSource(), g = C.createGain(); s.buffer = string(m); s.playbackRate.value = hz(m) * (Math.round(rate / hz(m)) + .48) / rate; g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t + d, .03); s.connect(g); g.connect(shape); s.start(t); s.stop(t + d + .2); };
  const tone = (t, m, d, v, type, cut, to, send = 0, vib = 0) => { const o = C.createOscillator(), f = C.createBiquadFilter(), g = C.createGain(); o.type = type; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.value = cut; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.setValueAtTime(v, t + Math.max(.02, d - .03)); g.gain.linearRampToValueAtTime(0, t + d + .03); if (vib) { const l = C.createOscillator(), q = C.createGain(); l.frequency.value = 5.8; q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(hz(m) * vib, t + Math.min(d, .3)); l.connect(q); q.connect(o.frequency); l.start(t); l.stop(t + d + .1); } o.connect(f); f.connect(g); g.connect(to); if (send) { const w = C.createGain(); w.gain.value = send; g.connect(w); w.connect(verb); } o.start(t); o.stop(t + d + .1); };

  PARTS.forEach((P, pi) => P.m.forEach((bar, bi) => {
    const t0 = (pi * 8 + bi) * 4 * BEAT, e = BEAT / 2, [root, chord] = CH[P.c[bi]], stop = P.k !== 'sing' && bi === 7, brk = P.k === 'break';
    if (drive) {
      if (!brk) for (let q = 0; q < 4; q++) { if (stop && q > 1) break; kick(t0 + q * BEAT, .5); if (q & 1) { burst(t0 + q * BEAT, 1900, .7, .42, .15, 'bandpass', mid, .4); burst(t0 + q * BEAT, 190, 1, .5, .08, 'lowpass'); } }
      if (!brk) kick(t0 + 5 * e, .32);
      for (let i = 0; i < 16; i++) if (!stop && (!brk || i % 4 === 2)) burst(t0 + i * e / 2, 8200, .8, i % 4 === 2 ? .12 : i & 1 ? .035 : .06, i % 4 === 2 ? .07 : .025, 'highpass', Rr);
      if (bi === 0) burst(t0, 5200, .3, .28, 1.3, 'highpass', mid, .3);
      if (stop) for (const i of [8, 9, 10, 11, 12, 13, 14, 15]) burst(t0 + i * e / 2, 1500, .7, .14 + (i - 8) * .035, .09, 'bandpass', mid, .3);
    } else {
      // stomp stomp clap, the playground game
      for (const h of [0, 4]) { stomp(t0 + h * e, .4); stomp(t0 + (h + 1) * e, .28); clap(t0 + (h + 2) * e, 1.1); }
      if (bi % 4 === 3) { clap(t0 + 5 * e, .7); clap(t0 + 7 * e, .95); }
      const walk = [0, 0, 7, 0, 12, 7, 0, 7]; for (let i = 0; i < 8; i++) if (!(stop && i > 3)) { tone(t0 + i * e, root + walk[i] - (root > 45 ? 12 : 0), e * .8, .15, 'triangle', 900, mid); tone(t0 + i * e, root + walk[i] - (root > 45 ? 12 : 0), e * .55, .085, 'sawtooth', 1100, mid); }
    }
    // guitar: gentle in the menus, double-picked when racing
    bar.forEach((m, i) => { if (m <= 0) return; let n = 1; while (bar[i + n] === H) n++; const t = t0 + i * e, d = n * e;
      if (P.k !== 'sing') { if (!drive) pluck(t, m - (brk ? 0 : 12), .5, d * 1.4); else if (!brk || bi > 5) { pluck(t, m, .8, e * .55); pluck(t + e / 2, m, .6, e * .5); if (P.k === 'hook2') pluck(t, m + 12, .3, e * .5); } }
      else if (drive) { tone(t, m, d * .94, .2, 'square', 3600, mid, .5, .006); tone(t, m + 12, d * .94, .08, 'square', 5200, Rr, .4, .006); tone(t, m - 12, d * .94, .1, 'sawtooth', 2400, L, .3); }
      else pluck(t, m - 12, .7, d); });
    // organ stabs on the off beats
    if (!stop && !(brk && drive)) for (const i of [1, 3, 5, 7]) for (const m of chord) tone(t0 + i * e, m + 12, brk ? .05 : .09, drive ? .07 : .05, 'square', 2200, Rr, .25);
  }));
  const raw = await new Promise((ok, no) => { C.oncomplete = e => ok(e.renderedBuffer); const p = C.startRendering(); p?.catch?.(no); });
  // fold the ringing tail back onto the start so the loop has no seam
  const n = Math.round(LENGTH * rate); for (let c = 0; c < channels; c++) { const d = raw.getChannelData(c); for (let i = n; i < d.length; i++) d[i - n] += d[i]; }
  return raw;
}
