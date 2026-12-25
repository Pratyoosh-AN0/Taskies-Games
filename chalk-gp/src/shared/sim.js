// Car physics. The same code drives your car on your device and the bots on the host.
// Four tyres on two axles, each with a limit to share between turning, braking and power. Ask one
// axle for too much and it lets go: the nose washes wide, or the tail steps out and you catch it.
import { HALF, F_BRAKE, F_SLIDE, F_OFF, F_SAFE, F_LOCK, F_BOOST } from './const.js';

// Downforce grows with speed squared, so fast corners hold more grip than slow ones and the
// brakes bite hardest at the top end.
export const VMAX = 88, LAT_A = 19.5, LAT_B = .0047, BRAKE_A = 20, BRAKE_B = .0045;
const POWER = 900, DRAG = POWER / VMAX ** 3, THRUST = 14.5, SUB = 3;
const AF = 1.67, AR = 1.43, KZ = 2.1, PF = .105, PR = .085;   // axles from the middle, turning inertia, slip angle where each axle peaks
export const HL = 2.62, HW = .97;                             // half the car's length and width
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const AID = .8;             // how much the electronics help, 0 to 1
export const WET = .88;   // a soaked road holds this much of a dry one
// Grip against slip: rises to a peak, then falls away gently so a slide can be held.
const grab = x => { const a = Math.abs(x), g = a < 1 ? a * (1.5 - .5 * a * a) : Math.max(.8, 1 - .055 * (a - 1)); return x < 0 ? -g : g; };

export function newCar(id) {
  return { id, x: 0, z: 0, y: 0, yaw: 0, vx: 0, vz: 0, r: 0, steer: 0, gas: 0, brk: 0, i: 0, f: 0, d: 0, slope: 0, speed: 0, flags: 0, hit: 0, prog: 0, pi: 0, ers: .8, pen: 0, slot: 0, safe: 0, mu: 1, ax: 0, sr: 0, latG: 0, lonG: 0 };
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
  c.vx = c.vz = c.r = c.steer = c.gas = c.brk = c.ax = c.sr = c.speed = c.hit = 0; c.i = i; locate(t, c); c.pi = (c.i + c.f) * t.ds; c.prog = c.pi - t.len; c.slot = slot;
}
export function recover(t, c) {
  const i = c.i; c.x = t.x[i]; c.z = t.z[i]; c.yaw = Math.atan2(t.tx[i], t.tz[i]); c.vx = t.tx[i] * 8; c.vz = t.tz[i] * 8; c.r = c.sr = 0; c.safe = 2.5; locate(t, c);
}

/* ---------- driving ---------- */
export const inGravel = (t, c) => t.gk[c.i] > .5 && c.d * t.gs[c.i] > t.w[c.i] + 3;
// inp: steer, throttle, brake, boost. Nothing here drives for you.
export function stepCar(t, c, inp, dt, tow = 0) {
  if (c.safe > 0) c.safe -= dt; const off = Math.abs(c.d) > t.w[c.i] + .5, sand = off && inGravel(t, c), grip = (c.mu = c.wet ? WET : 1) * (sand ? .52 : off ? .64 : 1), h = dt / SUB;
  // Hands and feet take time to move, which is also what makes a keyboard usable.
  const st = clamp(inp.steer, -1, 1), back = Math.abs(st) < Math.abs(c.steer) || st * c.steer < 0, rs = (back ? 9 : 4.6) * dt; c.steer += clamp(st - c.steer, -rs, rs);
  const wantB = clamp(inp.brake, 0, 1), wantG = wantB > .05 ? 0 : clamp(inp.throttle, 0, 1); c.gas += clamp(wantG - c.gas, -12 * dt, 4.5 * dt); c.brk += clamp(wantB - c.brk, -12 * dt, 6.5 * dt);
  const boost = inp.boost && c.ers > .01 && c.gas > .5 && c.speed > 15; let u = 0, v = 0, ax = 0, lock = 0, spin = 0, sr = 0, fy = 0;
  for (let q = 0; q < SUB; q++) {
    const s = Math.sin(c.yaw), k = Math.cos(c.yaw); u = c.vx * s + c.vz * k; v = c.vx * k - c.vz * s; const au = Math.abs(u), N = (LAT_A + LAT_B * u * u) * grip * (1 - .05 * tow);
    // Weight moves forward under braking and back under power.
    const F = clamp(.46 - c.ax * .0042, .34, .64), Nf = N * F, Nr = N * (1 - F) * 1.15;
    // The electronics every modern racing car has. They never steer, brake or slow the car for you. They
    // only stop your own hands and feet from asking a tyre for more than it has.
    const tail = Math.atan2(v - AR * c.r, Math.max(au, 3)) / PR, loose = smooth((Math.abs(tail) - .75) / .7), into = tail * c.steer > 0, ask = c.steer * (into ? 1 - .75 * loose * AID : 1);
    ax = 0; let fb = 0, rx = 0;
    if (c.brk > .01) { if (u > .5) { const B = (BRAKE_A + BRAKE_B * u * u) * grip * c.brk; fb = B * .63; rx = -B * .37; } else rx = u > -7 ? -7 * c.brk : 0; }
    else if (c.gas > .01) rx = c.gas * Math.min(THRUST, POWER * (1 + tow * .2 + (boost ? .2 : 0)) / Math.max(u, 1)); else if (u > 1) rx = -2.4;
    // What is left for turning once the pedals have taken their share.
    lock = u > 12 && c.brk > .95 && Math.abs(c.steer) > .85 && fb > Nf ? 1 : 0; const useF = Math.min(1, fb / Nf), latF = Math.max(lock ? .5 : .62, Math.sqrt(1 - useF * useF * .92)); if (fb && Math.abs(c.steer) > .3) fb *= 1 - .22 * Math.abs(c.steer) * AID;
    if (rx > 0) rx *= 1 - AID * clamp(loose * .8 + Math.max(0, Math.abs(c.steer) - .35) * clamp(1.35 - u / 48, 0, .75), 0, .85); const over = rx > 0 ? rx / Nr : 0; spin = clamp((over - .9) * 3, 0, 1); if (rx > 0) rx = Math.min(rx, Nr * (1 - .12 * spin)); const useR = Math.min(1, Math.abs(rx) / Nr) * (rx > 0 ? .78 : .7), latR = Math.max(rx > 0 ? .5 : .66, Math.sqrt(1 - useR * useR));
    // The front wheels follow the road by themselves, like a real caster. Steering asks for slip on top.
    const vf = v + AF * c.r, bf = Math.atan2(vf, Math.max(au, 3)), delta = clamp(bf - Math.sign(u || 1) * ask * PF * 1.04, -.44, .44), Ff = -Nf * latF * grab((bf - delta) / PF);
    sr = Math.atan2(v - AR * c.r, Math.max(au, 3)); const Fr = -Nr * latR * grab(sr / PR); fy = Ff * Math.cos(delta) + Fr;
    ax = rx - fb - Ff * Math.sin(delta) * Math.sign(u || 1) - DRAG * (1 - tow * .2) * u * au - c.slope * 6 * (s * c.cx + k * c.cz) - (sand ? .36 * u : off ? .13 * u : 0);
    // Crawling, a car simply goes where the wheels point.
    const go = smooth((au - 2) / 5); let nu = u + ax * h; if (c.brk > .01 && u > 0 && nu < 0) nu = 0; if (c.gas < .01 && c.brk < .01 && Math.abs(nu) < .4) nu = 0;
    c.r += (AF * Ff * Math.cos(delta) - AR * Fr) / KZ * h * go; c.r *= 1 - (.9 + 2.6 * loose * AID) * h; if (go < 1) c.r += (-u * Math.tan(c.steer * .34) / (AF + AR) - c.r) * Math.min(1, 14 * h) * (1 - go);
    const dv = (au < 2 ? 0 : fy) * h; let nv = v + dv; if (go < 1) nv *= 1 - Math.min(1, 14 * h) * (1 - go); if (Math.abs(nv) > Math.abs(v) + 2 * Math.abs(dv)) nv = v;
    c.vx = s * nu + k * nv; c.vz = k * nu - s * nv; c.yaw += c.r * h; c.x += c.vx * h; c.z += c.vz * h; c.ax += (ax - c.ax) * Math.min(1, 9 * h);
  }
  c.ers = clamp(c.ers + (boost ? -dt / 8 : c.brk > .2 && u > 12 ? dt / 7 * c.brk : c.gas > .1 ? dt / 60 : dt / 22), 0, 1);
  locate(t, c); wall(t, c); c.speed = c.vx * Math.sin(c.yaw) + c.vz * Math.cos(c.yaw); c.sr = sr;
  c.latG += (fy / 9.8 - c.latG) * Math.min(1, dt * 10); c.lonG += (ax / 9.8 - c.lonG) * Math.min(1, dt * 10);
  const slide = c.speed > 5 && (Math.abs(sr) > PR * 1.7 || spin > .35 && Math.abs(c.steer) > .3); c.flags = (c.brk > .2 ? F_BRAKE : 0) | (slide ? F_SLIDE : 0) | (off ? F_OFF : 0) | (c.safe > 0 ? F_SAFE : 0) | ((c.lk = lock ? (c.lk || 0) + dt : 0) > .3 ? F_LOCK : 0) | (boost ? F_BOOST : 0);
}

/* ---------- hitting things ---------- */
// A push (jx, jz) at a point (px, pz) moves the car and turns it.
export function shove(c, jx, jz, px, pz, turn = .75) { c.vx += jx; c.vz += jz; const rx = px - c.x, rz = pz - c.z; c.r = clamp(c.r + (rz * jx - rx * jz) / KZ * turn, -7, 7); }
const spinAt = (c, px, pz) => [c.vx + c.r * (pz - c.z), c.vz - c.r * (px - c.x)];   // how fast that point of the car is moving
// Every corner of the car that touches the barrier pushes back, so nose first it stops square, a brush
// scrapes along, and a clipped tail snaps it round. Slow contact has no bounce at all: a car leaning on
// the barrier rests there instead of buzzing.
const CORNERS = [[HL, HW], [HL, -HW], [-HL, HW], [-HL, -HW]];
function wall(t, c) {
  c.hit = 0; const lx = -c.cz, lz = c.cx, s = Math.sin(c.yaw), k = Math.cos(c.yaw), I = (c.i + 1) % t.n, R = t.lr[c.i] + (t.lr[I] - t.lr[c.i]) * c.f, L = t.ll[c.i] + (t.ll[I] - t.ll[c.i]) * c.f, on = []; let worst = 0, side = 0;
  for (const [a, b] of CORNERS) { const ox = s * a + k * b, oz = k * a - s * b, d = c.d + ox * lx + oz * lz, over = d > 0 ? d - R : -d - L; if (over > -.03) on.push([ox, oz, d > 0 ? 1 : -1]); if (over > worst) { worst = over; side = d > 0 ? 1 : -1; } }
  if (!on.length) return; const v0 = Math.hypot(c.vx, c.vz); if (side) { c.x -= lx * side * worst; c.z -= lz * side * worst; c.d -= side * worst; }
  for (let q = 0; q < 4; q++) for (const [ox, oz, g] of on) {
    const nx = lx * g, nz = lz * g, px = c.x + ox, pz = c.z + oz, [wx, wz] = spinAt(c, px, pz), vn = wx * nx + wz * nz; if (vn <= 0) continue; if (vn > c.hit) { c.hit = vn; c.hx = px; c.hz = pz; }
    const arm = oz * nx - ox * nz, j = vn * (q === 0 && vn > 2 ? 1.2 : 1) / (1 + arm * arm / KZ), tx = -nz, tz = nx, f = clamp(-(wx * tx + wz * tz) * .3, -j * .3, j * .3); shove(c, -nx * j + tx * f, -nz * j + tz * f, px, pz, 1);
  }
  if (v0 > 3) { c.r *= .9; return; } const g = on[0][2], head = Math.abs(s * lx + k * lz);   // 1 when it points straight at the barrier
  if ((c.vx * lx + c.vz * lz) * g < -.02) return; if (Math.hypot(c.vx, c.vz) < .5) { if (head > .75 && on.every(q => q[2] === g)) c.vx = c.vz = c.r = 0; else c.r *= .7; }
}
const free = (a, b) => (a.flags | b.flags) & F_SAFE || a.safe > 0 || b.safe > 0;
// Two solid rectangles. Finds the shallowest way apart and the point where they meet, then works out
// the blow. `ma` and `mb` say which of the two cars this device is allowed to move.
export function collide(a, b, ma = true, mb = false, soft = false) {
  const dx = a.x - b.x, dz = a.z - b.z; if (dx * dx + dz * dz > 32 || Math.abs(a.y - b.y) > 2.2 || free(a, b)) return null;
  const as = Math.sin(a.yaw), ac = Math.cos(a.yaw), bs = Math.sin(b.yaw), bc = Math.cos(b.yaw); let deep = 1e9, nx = 0, nz = 0;
  for (const [x, z] of [[as, ac], [ac, -as], [bs, bc], [bc, -bs]]) { const ra = HL * Math.abs(as * x + ac * z) + HW * Math.abs(ac * x - as * z), rb = HL * Math.abs(bs * x + bc * z) + HW * Math.abs(bc * x - bs * z), d = dx * x + dz * z, o = ra + rb - Math.abs(d); if (o <= 0) return null; if (o < deep) { deep = o; const g = d < 0 ? -1 : 1; nx = x * g; nz = z * g; } }
  let px = 0, pz = 0, n = 0; const inside = (o, os, oc, x, z) => { const X = x - o.x, Z = z - o.z; return Math.abs(X * os + Z * oc) <= HL + .02 && Math.abs(X * oc - Z * os) <= HW + .02; };
  for (const e of [-HL, HL]) for (const w of [-HW, HW]) { let x = a.x + as * e + ac * w, z = a.z + ac * e - as * w; if (inside(b, bs, bc, x, z)) { px += x; pz += z; n++; } x = b.x + bs * e + bc * w; z = b.z + bc * e - bs * w; if (inside(a, as, ac, x, z)) { px += x; pz += z; n++; } }
  if (n) { px /= n; pz /= n; } else { px = (a.x + b.x) / 2; pz = (a.z + b.z) / 2; }
  const push = Math.min(deep, .5) * (ma && mb ? .5 : .55); if (ma) { a.x += nx * push; a.z += nz * push; } if (mb) { b.x -= nx * push; b.z -= nz * push; }
  const [ax, az] = spinAt(a, px, pz), [bx, bz] = spinAt(b, px, pz), rx = ax - bx, rz = az - bz, vn = rx * nx + rz * nz, out = { v: Math.max(0, -vn), x: px, z: pz, jx: 0, jz: 0, f: dx * b.cx + dz * b.cz };
  if (vn >= 0 || soft) return out; const aa = (pz - a.z) * nx - (px - a.x) * nz, ab = (pz - b.z) * nx - (px - b.x) * nz, j = -vn * (vn < -2 ? 1.28 : 1) / (2 + (aa * aa + ab * ab) / KZ * .75), tx = -nz, tz = nx, vt = rx * tx + rz * tz, f = clamp(-vt * .25, -j * .3, j * .3);
  out.jx = nx * j + tx * f; out.jz = nz * j + tz * f; if (ma) shove(a, out.jx, out.jz, px, pz); if (mb) shove(b, -out.jx, -out.jz, px, pz); return out;
}
// For the stewards: how hard two cars met, and how far a is ahead of b along the road.
export function touch(a, b) {
  const dx = a.x - b.x, dz = a.z - b.z; if (dx * dx + dz * dz > 34 || Math.abs(a.y - b.y) > 3 || free(a, b)) return null;
  const f = dx * b.cx + dz * b.cz, side = Math.abs(a.d - b.d); if (Math.abs(f) > 5.5 || side > 2.1) return null;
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
export function safeSpeed(t, c, ahead) { const k = (c.i + c.f) + Math.max(0, c.speed) * ahead / t.ds, i = Math.floor(k); return (t.v[i % t.n] + (t.v[(i + 1) % t.n] - t.v[i % t.n]) * (k - i)) * Math.sqrt(c.mu || 1); }
// Steering that heads for an offset `d` from the centre line a little way ahead.
export function aim(t, c, d, reach = 0) {
  const u = Math.max(c.speed, 0), Ld = reach || 9 + u * .3, k = Math.round(c.i + c.f + Ld / t.ds) % t.n, gx = t.x[k] - t.tz[k] * d - c.x, gz = t.z[k] + t.tx[k] * d - c.z, go = Math.hypot(c.vx, c.vz) > 6 && u > 5 ? Math.atan2(c.vx, c.vz) : c.yaw; let e = Math.atan2(gx, gz) - go; e = Math.atan2(Math.sin(e), Math.cos(e));
  if (Math.abs(e) > 1.7) return { steer: -Math.sign(e) }; const cap = Math.min(Math.max(u, 1) / 8.5, (LAT_A + LAT_B * u * u) * (c.mu || 1) / Math.max(u, 1)), y = clamp((2 * Math.max(u, 4) * Math.sin(e) / Ld * 1.04 + (u > 9 ? (2 * u * Math.sin(e) / Ld - c.r) * .22 : 0)) / cap, -1.1, 1.1), a = Math.abs(y);
  return { steer: clamp(-Math.sign(y) * a * (.62 + .3 * a * a * a), -1, 1) };
}

/* ---------- bots ---------- */
// Each bot makes one decision per corner: follow the line, dive for the inside, go round the
// outside, cover the inside, or get it wrong. How often depends on who is driving.
export function botInput(t, c, bot, others) {
  const u = Math.max(c.speed, 0), n = t.n, ac = t.cn.length ? t.cn[t.nx[c.i]] : null, gap = ac ? ((ac[0] - c.i + n) % n) * t.ds : 999, inside = ac ? ac[1] : 1, A = bot.aggr ?? .4;
  let ahead = null, af = 40, behind = null, bf = -26;
  for (const o of others) { if (o === c || Math.abs(o.y - c.y) > 3 || o.flags & F_SAFE) continue; const f = (o.x - c.x) * c.cx + (o.z - c.z) * c.cz, s = Math.abs(o.d - c.d); if (s > 9) continue; if (f > 1 && f < af) { af = f; ahead = o; } if (f < 0 && f > bf) { bf = f; behind = o; } }
  if (ac && bot.ck !== t.nx[c.i]) { bot.ck = t.nx[c.i]; bot.plan = 0; bot.late = 1; bot.rolled = false; bot.wide = Math.random() < (bot.push ?? .3); }
  if (ac && !bot.rolled && gap < 60 + u * 1.3 && !bot.done && !bot.tame) {
    const R = Math.random(), pressed = behind && bf > -14; bot.rolled = true;
    if (ahead && af < 11 + u * .24 && u > ahead.speed - 4 && R < A) { const shut = ahead.d * inside > 1.6; bot.plan = shut ? 2 : 1; bot.late = shut ? 1.01 : 1.045 + A * .065; }
    else if (pressed && behind.speed > u - 3 && R < (bot.def ?? .35)) bot.plan = 3;
    else if (Math.random() < (bot.slip ?? .025) * (pressed ? 1.8 : 1)) { bot.plan = 4; bot.late = 1.06 + Math.random() * .05; }
  }
  const Ld = 9 + u * .3, k = Math.round(c.i + c.f + Ld / t.ds) % n, hw = Math.min(t.w[c.i], t.w[k]); let want = t.line[k] + bot.lane, room = 3.1;
  if (bot.plan === 1) { want = inside * (hw - 1.5); room = 0; } else if (bot.plan === 2) want = -inside * (hw - 1.6); else if (bot.plan === 3) want = gap > 40 ? inside * (hw - 2.6) : want * .5 + inside * (hw - 2.6) * .5;
  let v = safeSpeed(t, c, .1) * bot.pace * (gap > 12 ? bot.late || 1 : 1), stuck = false, yields = false, shove = 0, rub = 0;
  for (const o of others) {
    if (o === c || Math.abs(o.y - c.y) > 3 || o.flags & F_SAFE) continue;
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
  const A1 = aim(t, c, clamp(bot.off, -hw + 1.2, hw - 1.2), Ld), ease = 1 - clamp(Math.abs(A1.steer) * 1.1 - .2, 0, 1) * clamp(1.5 - u / 45, 0, .75) - (Math.abs(c.sr || 0) > .16 ? .5 : 0);
  return { ...A1, throttle: (u < v ? 1 : u < v + 1 ? .4 : 0) * Math.max(0, ease), brake: u > v + 1.5 ? clamp((u - v) / 4.5, .2, 1) : 0, boost };
}
