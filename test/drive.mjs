// Drives laps the way a person would at each level of driving help, including not steering at all.
import { buildTrack } from '../src/shared/track.js'; import { PRESETS } from '../src/shared/presets.js'; import * as S from '../src/shared/sim.js';
const A = { full: { brake: true, steer: true, tc: true, abs: true }, some: { tc: true, abs: true }, none: { tc: false, abs: false } }; let bad = 0;
const drivers = {
  'hands off, assisted': ['full', () => ({ steer: 0, throttle: 1, brake: 0 })],
  'keyboard, assisted': ['full', (t, c, b) => { const s = S.botInput(t, c, b, [c]).steer; return { steer: Math.abs(s) > .35 ? Math.sign(s) : 0, throttle: 1, brake: 0 }; }],
  'keyboard, standard': ['some', (t, c, b) => { const i = S.botInput(t, c, b, [c]); return { steer: Math.abs(i.steer) > .3 ? Math.sign(i.steer) : 0, throttle: i.throttle > .3 ? 1 : 0, brake: i.brake > .3 ? 1 : 0 }; }],
  'smooth, pro': ['none', (t, c, b) => { const i = S.botInput(t, c, b, [c]); return { ...i, brake: Math.min(.88, i.brake), throttle: i.throttle * (1 - .65 * Math.abs(c.steer) * Math.max(0, 1 - c.speed / 42)) }; }],
  'full pedals, pro': ['none', (t, c, b) => { const i = S.botInput(t, c, b, [c]); return { ...i, throttle: i.throttle > .3 ? 1 : 0, brake: i.brake > .3 ? 1 : 0 }; }] };
for (const wet of [false, true]) for (const p of PRESETS) for (const [name, [aid, f]] of Object.entries(drivers)) {
  const t = buildTrack(p.pts).track, c = S.newCar(1), b = { pace: .95, lane: 0, slip: 0, aggr: 0, def: 0 }, laps = []; S.placeOnGrid(t, c, 0); c.wet = wet; S.fit(c, 1, 1); let off = 0, slide = 0, lock = 0, hit = 0; for (let s = 0; s < 60 * 240 && laps.length < 3; s++) { S.stepCar(t, c, S.assist(t, c, f(t, c, b), A[aid]), 1 / 60); if (c.flags & 4) off++; if (c.flags & 2) slide++; if (c.flags & 16) lock++; if (c.hit > 3) hit++; if (S.advance(t, c)) laps.push(s / 60); }
  const ok = laps.length === 3 || name === 'full pedals, pro'; if (!ok) bad++; console.log(ok ? 'ok ' : 'BAD', wet ? 'wet' : 'dry', p.name.padEnd(12), name.padEnd(20), 'laps', laps.map((x, i) => (x - (laps[i - 1] || 0)).toFixed(1)).join(' ').padEnd(17), `off ${(off / 60).toFixed(1)}s slide ${(slide / 60).toFixed(1)}s lock ${(lock / 60).toFixed(1)}s walls ${hit}`);
} process.exit(bad ? 1 : 0);
