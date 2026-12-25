// A car pushed into a barrier must come to rest. It may slide along, but never buzz or bounce on the spot.
import { buildTrack } from '../src/shared/track.js'; import { PRESETS } from '../src/shared/presets.js'; import * as S from '../src/shared/sim.js'; let bad = 0, n = 0, worst = [];
for (const id of ['p3', 'p5', 'g-mc-1929', 'g-sg-2008']) { const p = PRESETS.find(p => p.id === id), t = buildTrack(p.pts, false, 0, p.m).track;
  for (let i = 0; i < t.n; i += 23) for (const side of [-1, 1]) for (const ang of [.4, 1, 1.5, 2.2, 3]) for (const [steer, gas, brake] of [[0, 0, 0], [0, 1, 0], [1, 1, 0], [-1, 1, 0], [0, 0, 1]]) {
    const c = S.newCar(1); S.placeOnGrid(t, c, 0); const d = side * ((side > 0 ? t.lr[i] : t.ll[i]) - 2); c.x = t.x[i] - t.tz[i] * d; c.z = t.z[i] + t.tx[i] * d; c.i = i; c.yaw = Math.atan2(t.tx[i], t.tz[i]) - side * ang; c.vx = Math.sin(c.yaw) * 20; c.vz = Math.cos(c.yaw) * 20; S.locate(t, c);
    // a buzz is many small reversals while going nowhere; one bounce after a real crash is fine
    let mx = 0, buzz = 0, px = 0, pz = 0, py = 0; for (let s = 0; s < 420; s++) { const x = c.x, z = c.z, y = c.yaw; S.stepCar(t, c, { steer, throttle: gas, brake }, 1 / 60); const dx = c.x - x, dz = c.z - z, dy = c.yaw - y; if (s > 180 && Math.hypot(dx, dz) < .04 && (dx * px + dz * pz < -1e-7 || dy * py < -1.5e-8)) { buzz++; mx = Math.max(mx, Math.hypot(dx, dz), Math.abs(dy)); } px = dx; pz = dz; py = dy; }
    if (gas && !steer) { const x = c.x, z = c.z, still = Math.abs(c.speed) < 1; for (let s = 0; s < 240; s++) S.stepCar(t, c, { steer: 0, throttle: 0, brake: 1 }, 1 / 60); if (still && Math.hypot(c.x - x, c.z - z) < 3) { bad++; worst.push([999, `${p.name} at ${i} side ${side} angle ${ang}: cannot reverse out`]); } }
    n++; if (buzz > 8) { bad++; worst.push([buzz + mx, `${p.name} at ${i} side ${side} angle ${ang} steer ${steer} gas ${gas} brake ${brake}: ${buzz} reversals in 4 s, up to ${(mx * 1000).toFixed(1)} mm`]); }
  }
}
worst.sort((a, b) => b[0] - a[0]).slice(0, 8).forEach(w => console.log('BAD', w[1])); console.log(bad ? `${bad} problems in ${n}` : 'ok'); process.exit(bad ? 1 : 0);
