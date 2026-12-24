// Car physics. Same code drives your car on your device and the bots on the host.
import { HALF, F_BRAKE, F_SLIDE, F_OFF } from './const.js';

export const VMAX = 82, LAT_A = 22, LAT_B = 0.0042, BRAKE_A = 24;
const POWER = 800, DRAG = POWER / VMAX ** 3, THRUST = 14, WALL = 1.05;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export function newCar(id) {
  return { id, x: 0, z: 0, y: 0, yaw: 0, vx: 0, vz: 0, r: 0, steer: 0, i: 0, f: 0, d: 0, slope: 0, speed: 0, flags: 0, hit: 0, prog: 0, pi: 0 };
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
  c.vx = c.vz = c.r = c.steer = c.speed = c.hit = 0; c.i = i; locate(t, c); c.pi = (c.i + c.f) * t.ds; c.prog = c.pi - t.len;
}
export function recover(t, c) {
  const i = c.i; c.x = t.x[i]; c.z = t.z[i]; c.yaw = Math.atan2(t.tx[i], t.tz[i]); c.vx = t.tx[i] * 8; c.vz = t.tz[i] * 8; c.r = 0; locate(t, c);
}
export function stepCar(t, c, inp, dt, tow = 0) {
  const off = Math.abs(c.d) > HALF + .5, grip = off ? .52 : 1;
  const st = clamp(inp.steer, -1, 1), rate = (Math.abs(st) < Math.abs(c.steer) || st * c.steer < 0 ? 9 : 5.2) * dt;
  c.steer += clamp(st - c.steer, -rate, rate);
  let sx = Math.sin(c.yaw), cz = Math.cos(c.yaw), u = c.vx * sx + c.vz * cz, w = -c.vx * cz + c.vz * sx;
  const brake = inp.brake, lat = (LAT_A + LAT_B * u * u) * grip * (1 - .16 * brake);
  const target = -c.steer * Math.sign(u || 1) * Math.min(Math.abs(u) / 7.5, lat * 1.03 / Math.max(Math.abs(u), 1));
  c.r += (target - c.r) * Math.min(1, 11 * dt); c.yaw += c.r * dt;
  let a = 0;
  if (inp.throttle > 0 && !brake) a += inp.throttle * Math.min(THRUST * grip, POWER * (1 + tow * .22) / Math.max(u, 1));
  else if (u > 1) a -= 1.8;
  a -= DRAG * (1 - tow * .2) * u * Math.abs(u) + c.slope * 6 * (sx * c.cx + cz * c.cz) + (off ? .17 * u : 0);
  if (brake) { if (u > .6) a -= (BRAKE_A + .003 * u * u) * grip * brake; else a -= u > -7 ? 7 * brake : 0; }
  // Turn the velocity with the car, keeping whatever the tyres can't hold as a slide.
  sx = Math.sin(c.yaw); cz = Math.cos(c.yaw); u = c.vx * sx + c.vz * cz; w = -c.vx * cz + c.vz * sx;
  const nu = u + a * dt; if (brake && u > 0 && nu < 0) u = 0; else u = nu;
  if (!inp.throttle && !brake && Math.abs(u) < .4) u = 0;
  const hold = lat * 1.12 * dt; w = Math.abs(w) <= hold ? 0 : w - Math.sign(w) * hold;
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
  c.speed = u;
  c.flags = (brake > .2 ? F_BRAKE : 0) | (Math.abs(w) > 1.6 || (brake > .8 && u > 25) ? F_SLIDE : 0) | (off ? F_OFF : 0);
}
// Pushes car a out of car b. Each side only ever moves itself, so it works across the network.
export function bump(a, b, half) {
  const dx = a.x - b.x, dz = a.z - b.z; if (dx * dx + dz * dz > 36 || Math.abs(a.y - b.y) > 3) return 0;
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
export function towFrom(a, others) {
  let best = 0; if (a.speed < 30) return 0; const s = Math.sin(a.yaw), c = Math.cos(a.yaw);
  for (const b of others) {
    if (b === a || Math.abs(a.y - b.y) > 3) continue; const dx = b.x - a.x, dz = b.z - a.z, f = dx * s + dz * c;
    if (f > 4 && f < 38 && Math.abs(dx * c - dz * s) < 1.8) best = Math.max(best, 1 - (f - 4) / 34);
  }
  return best;
}
export function safeSpeed(t, c, ahead) { const k = (c.i + c.f) + Math.max(0, c.speed) * ahead / t.ds, i = Math.floor(k); return t.v[i % t.n] + (t.v[(i + 1) % t.n] - t.v[i % t.n]) * (k - i); }

export function botInput(t, c, bot, others) {
  const u = Math.max(c.speed, 0); let want = bot.lane;
  for (const o of others) {
    if (o === c || Math.abs(o.y - c.y) > 3) continue;
    const dx = o.x - c.x, dz = o.z - c.z, f = dx * c.cx + dz * c.cz, side = o.d - c.d;
    if (f > 0 && f < 9 + u * .25 && Math.abs(side) < 2.7 && o.speed < u + 2) want += (o.d > 0 ? -1 : 1) * (bot.clean ? 3.8 : 3.1);
    else if (bot.guard && f < 0 && f > -14 && o.speed > u - 1) want += Math.sign(side || 1) * .9;
    else if (Math.abs(f) < 5.5 && Math.abs(side) < 3) want -= Math.sign(side || 1) * 1.2;
  }
  bot.off = (bot.off || 0) + (want - (bot.off || 0)) * .035;
  const Ld = 9 + u * .3, k = Math.round(c.i + c.f + Ld / t.ds) % t.n, d = clamp(t.line[k] + bot.off, -HALF + 1.2, HALF - 1.2);
  const gx = t.x[k] - t.tz[k] * d - c.x, gz = t.z[k] + t.tx[k] * d - c.z; let e = Math.atan2(gx, gz) - c.yaw; e = Math.atan2(Math.sin(e), Math.cos(e));
  const cap = Math.min(Math.max(u, 1) / 7.5, (LAT_A + LAT_B * u * u) / Math.max(u, 1)), steer = clamp(-(2 * Math.max(u, 4) * Math.sin(e) / Ld) / cap, -1, 1);
  const v = safeSpeed(t, c, .1) * bot.pace;
  // Two cars can wedge nose to nose and crawl along together. The one behind lifts so the other can go.
  let ahead = false; if (u < 8 && v > 14) for (const o of others) { if (o === c || Math.abs(o.y - c.y) > 3) continue; const dx = o.x - c.x, dz = o.z - c.z, f = dx * c.cx + dz * c.cz; if (dx * dx + dz * dz < 25 && (f > .05 || Math.abs(f) <= .05 && o.id < c.id)) { ahead = true; break; } }
  bot.jam = ahead ? (bot.jam || 0) + 1 : Math.max(0, (bot.jam || 0) - 3); if (bot.jam > 70) { bot.jam = 0; bot.lift = 45; }
  if (bot.lift > 0) { bot.lift--; return { steer: 0, throttle: 0, brake: u > .5 ? 1 : 0 }; }
  return { steer, throttle: u < v ? 1 : u < v + 1 ? .4 : 0, brake: u > v + 1.5 ? clamp((u - v) / 5, .2, 1) : 0 };
}
