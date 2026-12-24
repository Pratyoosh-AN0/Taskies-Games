// Car physics. The same code drives your car on your device and the bots on the host.
import { HALF, F_BRAKE, F_SLIDE, F_OFF, F_PIT, F_LOCK, F_BOOST } from './const.js';

// Downforce grows with speed squared, so fast corners hold more grip than slow ones and the
// brakes bite hardest at the top end.
export const VMAX = 88, LAT_A = 19.5, LAT_B = .0047, BRAKE_A = 20, BRAKE_B = .0045, PIT_V = 22;
const POWER = 900, DRAG = POWER / VMAX ** 3, THRUST = 13.5, WALL = 1.05;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

/* ---------- tyres ---------- */
export const TYRES = [{ k: 'S', name: 'Soft', mu: 1.035, life: 7000, color: '#ff3b4e' }, { k: 'M', name: 'Medium', mu: 1, life: 11000, color: '#ffd21f' }, { k: 'H', name: 'Hard', mu: .968, life: 18000, color: '#ffffff' }];
export const WET = .9;   // a soaked road holds this much of a dry one
export function tyreGrip(c) {
  const wet = c.wet ? WET : 1; if (!c.wm) return TYRES[c.ty].mu * wet;
  const w = c.w, heat = (c.temp - 98) / 100;
  return wet * TYRES[c.ty].mu * (1 - .055 * Math.min(w, 1) - .3 * Math.max(0, Math.min(w, 1.35) - .75)) * (1 - Math.min(.09, heat * heat * .8));
}
export function fit(c, ty, wm = c.wm) { c.ty = ty; c.wm = wm; c.w = 0; c.wt = [0, 0, 0, 0]; c.temp = 82; c.mu = tyreGrip(c); }

export function newCar(id) {
  const c = { id, x: 0, z: 0, y: 0, yaw: 0, vx: 0, vz: 0, r: 0, steer: 0, i: 0, f: 0, d: 0, slope: 0, speed: 0, flags: 0, hit: 0, prog: 0, pi: 0, ers: .8, pit: 0, box: false, next: 1, pen: 0, hold: 0, wm: 0, slot: 0, latG: 0, lonG: 0 };
  fit(c, 1); return c;
}
// Nearest point on the centre line, searched only around where the car just was.
export function locate(t, c, wide) {
  const n = t.n; let bi = 0, bf = 0, bd = 1e12;
  const from = wide ? 0 : c.i - 7, to = wide ? n - 1 : c.i + 7;
  for (let k = from; k <= to; k++) {
    const i = (k + n) % n, j = (i + 1) % n, ax = t.x[i], az = t.z[i], ex = t.x[j] - ax, ez = t.z[j] - az;
    const f = clamp(((c.x - ax) * ex + (c.z - az) * ez) / (ex * ex + ez * ez || 1), 0, 1);
    const dx = c.x - ax - ex * f, dz = c.z - az - ez * f, d = dx * dx + dz * dz;
    if (d < bd) { bd = d; bi = i; bf = f; }
  }
  const j = (bi + 1) % n; let tx = t.tx[bi] * (1 - bf) + t.tx[j] * bf, tz = t.tz[bi] * (1 - bf) + t.tz[j] * bf; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l;
  const ox = c.x - (t.x[bi] + (t.x[j] - t.x[bi]) * bf), oz = c.z - (t.z[bi] + (t.z[j] - t.z[bi]) * bf);
  c.i = bi; c.f = bf; c.cx = tx; c.cz = tz; c.d = -ox * tz + oz * tx;
  c.y = t.h[bi] + (t.h[j] - t.h[bi]) * bf; c.slope = (t.h[j] - t.h[bi]) / t.ds; c.dist = Math.sqrt(bd);
}
// Distance raced since the lights, in metres. Returns true when the line is crossed forwards.
export function advance(t, c) {
  const p = (c.i + c.f) * t.ds; let d = p - c.pi; const L = t.len;
  if (d > L / 2) d -= L; if (d < -L / 2) d += L;
  const before = Math.floor(c.prog / L); c.pi = p; c.prog += d;
  return Math.floor(c.prog / L) > before && c.prog >= L ? 1 : 0;
}
export function placeOnGrid(t, c, slot) {
  const back = 9 + slot * 8, n = t.n, i = ((Math.round(-back / t.ds) % n) + n) % n, side = slot % 2 ? 2.6 : -2.6;
  c.x = t.x[i] - t.tz[i] * side; c.z = t.z[i] + t.tx[i] * side; c.yaw = Math.atan2(t.tx[i], t.tz[i]);
  c.vx = c.vz = c.r = c.steer = c.speed = c.hit = 0; c.i = i; locate(t, c); c.pi = (c.i + c.f) * t.ds; c.prog = c.pi - t.len; c.slot = slot;
}
export function recover(t, c) {
  const i = c.i; c.x = t.x[i]; c.z = t.z[i]; c.yaw = Math.atan2(t.tx[i], t.tz[i]); c.vx = t.tx[i] * 8; c.vz = t.tz[i] * 8; c.r = 0; locate(t, c);
}

/* ---------- driving ---------- */
// inp: steer, throttle, brake, boost, and the driver aids `tc` (traction control) and `abs`, on unless false.
export function stepCar(t, c, inp, dt, tow = 0) {
  if (c.merge > 0) c.merge -= dt; const lane = c.pit >= 2, off = !lane && Math.abs(c.d) > HALF + .5, mu = c.mu = tyreGrip(c), grip = (off ? .5 : 1) * mu;
  const st = clamp(inp.steer, -1, 1), rate = (Math.abs(st) < Math.abs(c.steer) || st * c.steer < 0 ? 10 : 5.6) * dt;
  c.steer += clamp(st - c.steer, -rate, rate);
  let sx = Math.sin(c.yaw), cz = Math.cos(c.yaw), u = c.vx * sx + c.vz * cz, w = -c.vx * cz + c.vz * sx;
  let brake = inp.brake, gas = brake > .05 ? 0 : inp.throttle; const au = Math.abs(u), turn = Math.abs(c.steer), slow = clamp(1 - au / 42, 0, 1);
  // Past the limit the front wheels lock: less stopping, hardly any steering, and a scrubbed tyre.
  const lock = inp.abs === false && brake > .9 && u > 9 && !off; if (lock) brake = .8;
  // Off-throttle and trail braking help the nose in; power pushes it wide.
  let lat = (LAT_A + LAT_B * u * u) * grip * (1 - .05 * tow); const front = lat * Math.sqrt(1 - (.52 * brake) ** 2) * (lock ? .38 : 1 - .06 * gas * slow);
  const target = -c.steer * Math.sign(u || 1) * Math.min(au / 6.8, front * 1.03 / Math.max(au, 1));
  c.r += (target - c.r) * Math.min(1, (10 + 3 * brake) * dt);
  // Too much power out of a slow corner spins the rear tyres. Traction control trims the throttle instead.
  let spin = 0; const ask = gas * slow * turn; if (inp.tc === false) spin = clamp((ask - .3) * 2.2, 0, 1); else gas *= 1 - .35 * slow * turn * (mu < .95 ? 1.4 : 1);
  if (spin) c.r += -Math.sign(c.steer) * spin * 3.4 * dt; c.yaw += c.r * dt;
  const boost = inp.boost && c.ers > .01 && gas > .5 && u > 15 && !lane;
  let a = 0;
  if (gas > 0) a += gas * Math.min(THRUST * grip * (1 - .3 * spin), POWER * (1 + tow * .2 + (boost ? .2 : 0)) / Math.max(u, 1));
  else if (u > 1) a -= 2.2;
  a -= DRAG * (1 - tow * .2) * u * au + c.slope * 6 * (sx * c.cx + cz * c.cz) + (off ? .2 * u : 0) + .028 * Math.abs(c.r * u);
  if (brake) { if (u > .6) a -= (BRAKE_A + BRAKE_B * u * u) * grip * brake; else a -= u > -7 ? 7 * brake : 0; }
  c.ers = clamp(c.ers + (boost ? -dt / 8 : brake > .2 && u > 12 ? dt / 7 * brake : gas ? dt / 60 : dt / 22), 0, 1);
  // Turn the velocity with the car, keeping whatever the tyres can't hold as a slide.
  sx = Math.sin(c.yaw); cz = Math.cos(c.yaw); u = c.vx * sx + c.vz * cz; w = -c.vx * cz + c.vz * sx;
  const nu = u + a * dt; if (brake && u > 0 && nu < 0) u = 0; else u = nu;
  if (!gas && !brake && Math.abs(u) < .4) u = 0;
  const hold = lat * (1.12 - .5 * spin) * dt; w = Math.abs(w) <= hold ? 0 : w - Math.sign(w) * hold; const slide = Math.abs(w) > 1.2; if (slide && u > 0) u -= Math.min(u, Math.abs(w) * .5 * dt);
  c.vx = sx * u - cz * w; c.vz = cz * u + sx * w;
  c.x += c.vx * dt; c.z += c.vz * dt; locate(t, c); c.hit = 0;
  const right = c.d > 0, lim = (right ? t.lr[c.i] : t.ll[c.i]) - WALL, over = Math.abs(c.d) - lim;
  if (over > 0) {
    const nx = right ? -c.cz : c.cz, nz = right ? c.cx : -c.cx, vn = c.vx * nx + c.vz * nz;
    c.x -= nx * over; c.z -= nz * over; c.d -= right ? over : -over;
    if (vn > 0) {
      c.vx -= nx * vn * 1.25; c.vz -= nz * vn * 1.25; const k = 1 - Math.min(.35, vn * .022); c.vx *= k; c.vz *= k; c.hit = vn;
      const along = Math.sin(c.yaw) * c.cx + Math.cos(c.yaw) * c.cz, ty = Math.atan2(c.cx * Math.sign(along || 1), c.cz * Math.sign(along || 1));
      let e = ty - c.yaw; e = Math.atan2(Math.sin(e), Math.cos(e)); c.yaw += e * Math.min(1, .05 + vn * .02);
    }
  }
  c.speed = u; c.latG += (c.r * u / 9.8 - c.latG) * Math.min(1, dt * 10); c.lonG += (a / 9.8 - c.lonG) * Math.min(1, dt * 10);
  if (c.wm && !lane) {
    const load = Math.min(1.2, Math.abs(c.r * u) / (LAT_A + LAT_B * u * u)), d = Math.abs(u) * dt / TYRES[c.ty].life * c.wm * (.72 + .55 * load * load + (lock ? 5 : 0) + (slide ? 2.5 : 0) + spin * 3 + (off ? .6 : 0)); c.w += d;
    const out = c.r > 0 ? 1 : -1, s = load * .7;   // the outside tyres and the braking or driving axle work hardest
    c.wt[0] += d * (1 - s * out + .25 * brake); c.wt[1] += d * (1 + s * out + .25 * brake); c.wt[2] += d * (1 - s * out + .2 * gas); c.wt[3] += d * (1 + s * out + .2 * gas);
    c.temp += (74 + 30 * load + 14 * brake + (slide || lock ? 34 : 0) + spin * 30 + c.w * 8 - c.temp) * dt / 7;
  }
  c.flags = (brake > .2 ? F_BRAKE : 0) | (slide || spin > .3 ? F_SLIDE : 0) | (off ? F_OFF : 0) | (c.pit || c.merge > 0 ? F_PIT : 0) | (lock ? F_LOCK : 0) | (boost ? F_BOOST : 0);
}

/* ---------- pit lane ---------- */
// The lane runs beside the start straight. Once you ask for a stop the car drives itself through:
// it slows for the entry, holds the limit, stops in its box, changes tyres and rejoins.
const rel = (t, c) => { let s = (c.i + c.f) * t.ds; return s > t.len / 2 ? s - t.len : s; };
export const boxAt = (t, slot) => t.pit.from + 40 + slot * t.pit.gap;
export function pitInput(t, c, dt) {
  const P = t.pit; if (!P || (!c.pit && !c.box)) return null; const s = rel(t, c), u = Math.max(0, c.speed);
  if (c.pit < 2) {
    if (s > P.from + 14 || s < P.from - 190) { c.pit = 0; return null; } const go = P.from - s, v = Math.sqrt(PIT_V ** 2 + 2 * 21 * Math.max(0, go));
    if (go > 45 && u < v - 1) return null; c.pit = 1; if (go <= 0) { c.pit = 2; c.box = false; }
    return { ...aim(t, c, P.side * (HALF - 2.2) * smooth(1 - go / 60)), ...pace(u, v) };
  }
  const box = boxAt(t, c.slot), left = box - s;
  if (c.pit === 2) {
    if (left < .5 && u < 1.2 || left < -1) { c.pit = 3; c.hold = 2.1 + Math.abs(Math.sin(c.slot * 7 + c.prog)) * .7 + c.pen; c.held = c.hold; }
    return { ...aim(t, c, P.side * (P.lane + (P.box - P.lane) * smooth(1 - (left - 4) / 13))), ...pace(u, Math.min(PIT_V, Math.sqrt(2 * 9 * Math.max(0, left - .2)) + .4)) };
  }
  if (c.pit === 3) { c.vx = c.vz = c.r = 0; c.hold -= dt; if (c.hold <= 0) { fit(c, c.next); c.pit = 4; c.served = true; } return { steer: 0, throttle: 0, brake: 1 }; }
  if (s > P.to) { c.pit = 0; c.merge = 2.5; return null; }   // nobody can hit you while you get up to speed
  return { ...aim(t, c, P.side * (P.lane * (1 - smooth((s - P.to + 32) / 32)) + (P.box - P.lane) * smooth(1 - (s - box) / 13))), ...pace(u, s > P.to - 34 ? 60 : PIT_V) };
}
const pace = (u, v) => ({ throttle: u < v - .4 ? 1 : u < v ? .3 : 0, brake: u > v + .5 ? clamp((u - v) / 3, .15, 1) : 0 });
// Steering that heads for an offset `d` from the centre line a little way ahead.
export function aim(t, c, d, reach = 0) {
  const u = Math.max(c.speed, 0), Ld = reach || 9 + u * .3, k = Math.round(c.i + c.f + Ld / t.ds) % t.n, gx = t.x[k] - t.tz[k] * d - c.x, gz = t.z[k] + t.tx[k] * d - c.z; let e = Math.atan2(gx, gz) - c.yaw; e = Math.atan2(Math.sin(e), Math.cos(e));
  const cap = Math.min(Math.max(u, 1) / 6.8, (LAT_A + LAT_B * u * u) * (c.mu || 1) / Math.max(u, 1)); return { steer: clamp(-(2 * Math.max(u, 4) * Math.sin(e) / Ld) / cap, -1, 1) };
}

/* ---------- other cars ---------- */
const ghosted = (a, b) => (a.flags | b.flags) & F_PIT || a.pit || b.pit;
// Pushes car a out of car b. Each side only ever moves itself, so it works across the network.
export function bump(a, b, half) {
  const dx = a.x - b.x, dz = a.z - b.z; if (dx * dx + dz * dz > 36 || Math.abs(a.y - b.y) > 3 || ghosted(a, b)) return 0;
  const as = Math.sin(a.yaw) * 1.35, ac = Math.cos(a.yaw) * 1.35, bs = Math.sin(b.yaw) * 1.35, bc = Math.cos(b.yaw) * 1.35; let hit = 0;
  for (let p = -1; p <= 1; p += 2) for (let q = -1; q <= 1; q += 2) {
    const x = a.x + as * p - b.x - bs * q, z = a.z + ac * p - b.z - bc * q, d = Math.hypot(x, z);
    if (d < 2.05 && d > .001) {
      const nx = x / d, nz = z / d, o = (2.05 - d) * half * .7; a.x += nx * o; a.z += nz * o;
      const vn = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
      if (vn < 0) { a.vx -= nx * vn * .62; a.vz -= nz * vn * .62; hit = Math.max(hit, -vn); }
    }
  }
  return hit;
}
// For the stewards: how hard two cars met, and how far a is ahead of b along the road.
export function touch(a, b) {
  const dx = a.x - b.x, dz = a.z - b.z; if (dx * dx + dz * dz > 27 || Math.abs(a.y - b.y) > 3 || ghosted(a, b)) return null;
  const f = dx * b.cx + dz * b.cz, side = Math.abs(a.d - b.d); if (Math.abs(f) > 4.7 || side > 1.8) return null;
  const l = Math.hypot(dx, dz) || 1; return { v: -((a.vx - b.vx) * dx + (a.vz - b.vz) * dz) / l, f, along: -Math.sign(f) * ((a.vx - b.vx) * b.cx + (a.vz - b.vz) * b.cz) };
}
export function towFrom(a, others) {
  let best = 0; if (a.speed < 30) return 0; const s = Math.sin(a.yaw), c = Math.cos(a.yaw);
  for (const b of others) {
    if (b === a || Math.abs(a.y - b.y) > 3) continue; const dx = b.x - a.x, dz = b.z - a.z, f = dx * s + dz * c;
    if (f > 4 && f < 38 && Math.abs(dx * c - dz * s) < 1.8) best = Math.max(best, 1 - (f - 4) / 34);
  }
  return best;
}
export function safeSpeed(t, c, ahead) { const k = (c.i + c.f) + Math.max(0, c.speed) * ahead / t.ds, i = Math.floor(k); return (t.v[i % t.n] + (t.v[(i + 1) % t.n] - t.v[i % t.n]) * (k - i)) * Math.sqrt(Math.min(1.03, c.mu || 1)); }
// Driver aids for people: brakes for the corner, and turns in gently to hold the lane you chose.
export function assist(t, c, inp, on) {
  if (on.brake) { const v = safeSpeed(t, c, .12) * .985, over = c.speed - v; if (over > 1.2) { inp.brake = Math.max(inp.brake, Math.min(1, over / 5)); inp.throttle = 0; } else if (over > 0) inp.throttle = Math.min(inp.throttle, .3); }
  // Hands off, it follows the racing line by itself. Steer, and it only takes the edge off, so the car goes where you point it.
  if (on.steer && c.speed > 6 && Math.abs(c.d) < HALF + 4) { const idle = 1 - Math.min(1, Math.abs(inp.steer) * 1.6), k = Math.round(c.i + c.f + (9 + c.speed * .3) / t.ds) % t.n, keep = clamp(c.d, 1.3 - HALF, HALF - 1.3); inp.steer = clamp(inp.steer + aim(t, c, keep + (t.line[k] - keep) * .5 * idle).steer * (.7 + .3 * idle), -1, 1); }
  inp.tc = on.tc; inp.abs = on.abs; return inp;
}

/* ---------- bots ---------- */
// Each bot makes one decision per corner: follow the line, dive for the inside, go round the
// outside, cover the inside, or get it wrong. How often depends on who is driving.
export function botInput(t, c, bot, others) {
  const u = Math.max(c.speed, 0), n = t.n, ac = t.cn.length ? t.cn[t.nx[c.i]] : null, gap = ac ? ((ac[0] - c.i + n) % n) * t.ds : 999, inside = ac ? ac[1] : 1, A = bot.aggr ?? .4;
  let ahead = null, af = 40, behind = null, bf = -26;
  for (const o of others) { if (o === c || Math.abs(o.y - c.y) > 3 || o.pit || o.flags & F_PIT) continue; const f = (o.x - c.x) * c.cx + (o.z - c.z) * c.cz, s = Math.abs(o.d - c.d); if (s > 9) continue; if (f > 1 && f < af) { af = f; ahead = o; } if (f < 0 && f > bf) { bf = f; behind = o; } }
  if (ac && bot.ck !== t.nx[c.i]) { bot.ck = t.nx[c.i]; bot.plan = 0; bot.late = 1; bot.rolled = false; bot.wide = Math.random() < (bot.push ?? .3); }
  if (ac && !bot.rolled && gap < 60 + u * 1.3 && !bot.done && !bot.tame) {
    const R = Math.random(), pressed = behind && bf > -14; bot.rolled = true;
    if (ahead && af < 11 + u * .24 && u > ahead.speed - 4 && R < A) { const shut = ahead.d * inside > 1.6; bot.plan = shut ? 2 : 1; bot.late = shut ? 1.01 : 1.045 + A * .065; }
    else if (pressed && behind.speed > u - 3 && R < (bot.def ?? .35)) bot.plan = 3;
    else if (Math.random() < (bot.slip ?? .025) * (pressed ? 1.8 : 1)) { bot.plan = 4; bot.late = 1.06 + Math.random() * .05; }
  }
  const Ld = 9 + u * .3, k = Math.round(c.i + c.f + Ld / t.ds) % n; let want = t.line[k] + bot.lane, room = 3.1;
  if (bot.plan === 1) { want = inside * (HALF - 1.5); room = 0; } else if (bot.plan === 2) want = -inside * (HALF - 1.6); else if (bot.plan === 3) want = gap > 40 ? inside * (HALF - 2.6) : want * .5 + inside * (HALF - 2.6) * .5;
  let v = safeSpeed(t, c, .1) * bot.pace * (gap > 12 ? bot.late || 1 : 1), stuck = false, yields = false, shove = 0, rub = 0;
  for (const o of others) {
    if (o === c || Math.abs(o.y - c.y) > 3 || o.pit || o.flags & F_PIT) continue;
    const dx = o.x - c.x, dz = o.z - c.z, f = dx * c.cx + dz * c.cz, side = o.d - c.d, as = Math.abs(side);
    if (f > 0 && f < 9 + u * .25 && as < 2.7 && o.speed < u + 2) { if (room) want += (o.d > 0 ? -1 : 1) * (bot.clean ? 3.8 : room); }
    else if (Math.abs(f) < 5.5 && as < 3) want -= Math.sign(side || 1) * (bot.wide && gap > 60 ? -(bot.push ?? .3) * .9 : 1.2);   // some leave room, some lean on you
    if (Math.abs(f) < 4.7 && as < 2.05) { rub = -Math.sign(side || 1); }
    // Brake for a car that is, or is about to be, right in front.
    const du = u - o.speed; if (f > 0 && f < 10 + Math.max(0, du) ** 2 / 26 && du > -2) { const soon = side + ((o.vx - c.vx) * -c.cz + (o.vz - c.vz) * c.cx) * Math.min(.5, f / Math.max(du, 8)); if (Math.min(as, Math.abs(soon)) < (bot.plan === 1 ? 1.75 : 2.1)) v = Math.min(v, Math.max(o.speed < 9 ? 7 : 0, o.speed + Math.sqrt(2 * 17 * Math.max(0, f - 6.2)) - (f < 5.6 ? 1.5 : 0) + (bot.push > .5 ? 1.2 : 0))); }
    if (u < 8 && v > 14 && dx * dx + dz * dz < 25) { stuck = true; yields = f > .3 || (f > -.3 && o.id < c.id); shove = Math.sign(side || 1); }
  }
  bot.off = bot.off ?? c.d; bot.off += (want - bot.off) * (bot.plan === 1 ? .06 : .04);
  if (rub) { const to = c.d + rub * (u < 15 ? 2.2 : 1.1); if ((to - bot.off) * rub > 0) bot.off += (to - bot.off) * .3; }   // wheels touching: steer apart
  // Two cars can wedge nose to nose and crawl along together. The one behind lifts so the other can go.
  bot.jam = stuck ? (bot.jam || 0) + 1 : Math.max(0, (bot.jam || 0) - 3); if (bot.jam > 60) { bot.jam = 0; if (yields) bot.lift = 45; else bot.off = c.d - shove * 2.4; }
  if (bot.lift > 0) { bot.lift--; return { steer: 0, throttle: 0, brake: u > .5 ? 1 : 0 }; }
  const boost = gap > 90 && u > 35 && !bot.done && (ahead && af < 26 ? c.ers > .12 : behind ? c.ers > .3 : c.ers > .85);
  return { ...aim(t, c, clamp(bot.off, -HALF + 1.2, HALF - 1.2), Ld), throttle: u < v ? 1 : u < v + 1 ? .4 : 0, brake: u > v + 1.5 ? clamp((u - v) / 4.5, .2, 1) : 0, boost };
}
