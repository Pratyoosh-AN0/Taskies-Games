// Turns a hand-drawn loop into a raceable circuit. Pure maths, no DOM: the
// server and the drawing screen both run this exact file.
import { HALF } from './const.js';
import { VMAX, LAT_A, LAT_B, BRAKE_A } from './sim.js';

const RMIN = 17, DS = 3, SEP = HALF * 2 + 4.5, CLEAR = 7, SLOPE = 0.095;
const mod = (a, n) => ((a % n) + n) % n;

function resample(P, step) {
  const n = P.length, cum = [0];
  for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; cum.push(cum[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const L = cum[n], m = Math.min(5000, Math.max(12, Math.round(L / step) || 12)), out = [];
  let k = 0;
  for (let j = 0; j < m; j++) {
    const s = (j / m) * L;
    while (k < n - 1 && cum[k + 1] < s) k++;
    const a = P[k], b = P[(k + 1) % n], t = (s - cum[k]) / (cum[k + 1] - cum[k] || 1);
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}
const length = P => { let L = 0; for (let i = 0; i < P.length; i++) { const b = P[(i + 1) % P.length]; L += Math.hypot(b[0] - P[i][0], b[1] - P[i][1]); } return L; };
function smooth(P, passes) {
  const n = P.length;
  for (let k = 0; k < passes; k++) {
    const Q = P.map(p => [p[0], p[1]]);
    for (let i = 0; i < n; i++) { const a = Q[(i + n - 1) % n], b = Q[(i + 1) % n]; P[i][0] = Q[i][0] * .5 + (a[0] + b[0]) * .25; P[i][1] = Q[i][1] * .5 + (a[1] + b[1]) * .25; }
  }
  return P;
}
function curvature(P) {
  const n = P.length, K = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n];
    const x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = c[0] - b[0], y2 = c[1] - b[1];
    K[i] = Math.atan2(x1 * y2 - y1 * x2, x1 * x2 + y1 * y2) / ((Math.hypot(x1, y1) + Math.hypot(x2, y2)) / 2 || 1);
  }
  return K;
}
// Opens out anything tighter than a car can turn.
function openCorners(P, step) {
  for (let round = 0; round < 14; round++) {
    let bad = 0;
    for (let k = 0; k < 25; k++) {
      const K = curvature(P), n = P.length; let any = 0;
      const mv = new Map();
      for (let i = 0; i < n; i++) if (Math.abs(K[i]) > 1 / RMIN) {
        any++;
        for (let o = -2; o <= 2; o++) { const j = mod(i + o, n), a = P[(j + n - 1) % n], b = P[(j + 1) % n]; mv.set(j, [(a[0] + b[0]) / 2 - P[j][0], (a[1] + b[1]) / 2 - P[j][1]]); }
      }
      for (const [j, [x, y]] of mv) { P[j][0] += x * .8; P[j][1] += y * .8; }
      bad = any; if (!any) break;
    }
    P = resample(P, step);
    if (!bad) break;
  }
  return P;
}
function crossings(P) {
  const n = P.length, out = [];
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n], rx = b[0] - a[0], ry = b[1] - a[1];
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const c = P[j]; if (Math.abs(c[0] - a[0]) > 14 || Math.abs(c[1] - a[1]) > 14) continue;
      const d = P[(j + 1) % n], sx = d[0] - c[0], sy = d[1] - c[1], den = rx * sy - ry * sx;
      if (!den) continue;
      const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / den, u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / den;
      if (t >= 0 && t < 1 && u >= 0 && u < 1) out.push({ i, j, sin: Math.abs(den) / (Math.hypot(rx, ry) * Math.hypot(sx, sy)), x: a[0] + rx * t, y: a[1] + ry * t });
    }
  }
  return out;
}
const arc = (a, b, n) => { const d = Math.abs(a - b); return Math.min(d, n - d); };
function exempt(i, j, X, n, step) {
  for (const c of X) {
    const z = (SEP * 1.35 / Math.max(.3, c.sin) + 8) / step;
    if ((arc(i, c.i, n) < z && arc(j, c.j, n) < z) || (arc(i, c.j, n) < z && arc(j, c.i, n) < z)) return true;
  }
  return false;
}
function tooClose(P, step, X, push) {
  const n = P.length, gap = Math.ceil(62 / step); let worst = null;
  for (let i = 0; i < n; i++) for (let j = i + gap; j < n; j++) {
    if (n - (j - i) < gap) continue;
    const dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1];
    if (dx > SEP || dx < -SEP || dy > SEP || dy < -SEP) continue;
    const d = Math.hypot(dx, dy); if (d >= SEP || exempt(i, j, X, n, step)) continue;
    if (!worst || d < worst.d) worst = { d, x: (P[i][0] + P[j][0]) / 2, y: (P[i][1] + P[j][1]) / 2 };
    if (push) { const f = (SEP + .6 - d) * .22 / (d || 1); P[i][0] -= dx * f; P[i][1] -= dy * f; P[j][0] += dx * f; P[j][1] += dy * f; }
  }
  return worst;
}
function solveHeights(P, X, step) {
  const n = P.length;
  if (!X.length) return new Float32Array(n);
  const zones = X.map(c => { const w = Math.ceil(((HALF + 3) / Math.max(.3, c.sin) + 9) / step), A = [], B = []; for (let o = -w; o <= w; o++) { A.push(mod(c.i + o, n)); B.push(mod(c.j + o, n)); } return [A, B]; });
  let best = null, bestMax = 1e9;
  for (let mask = 0; mask < 1 << X.length; mask++) {
    const h = new Float32Array(n); let ok = false;
    for (let it = 0; it < 24; it++) {
      let ch = false;
      zones.forEach((z, k) => {
        const [up, dn] = mask >> k & 1 ? z : [z[1], z[0]]; let m = 0;
        for (const j of dn) if (h[j] > m) m = h[j];
        for (const i of up) if (h[i] < m + CLEAR - .01) { h[i] = m + CLEAR; ch = true; }
      });
      if (!ch) { ok = true; break; }
      for (let r = 0; r < 2; r++) {
        for (let i = 0; i < n; i++) { const p = h[mod(i - 1, n)] - SLOPE * step; if (h[i] < p) h[i] = p; }
        for (let i = n - 1; i >= 0; i--) { const p = h[(i + 1) % n] - SLOPE * step; if (h[i] < p) h[i] = p; }
      }
    }
    const mx = Math.max(...h); if (ok && mx < bestMax) { bestMax = mx; best = h; }
  }
  if (!best || bestMax > 24) return null;
  for (let k = 0; k < 14; k++) { const q = best.slice(); for (let i = 0; i < n; i++) best[i] = (q[mod(i - 1, n)] + q[i] * 2 + q[(i + 1) % n]) / 4; }
  for (const c of X) if (Math.abs(best[c.i] - best[c.j]) < 5.4) return null;
  return best;
}

// points: [[x,y],...] in any unit. Returns {ok, track, map} or {ok:false, msg, at}.
// `map` converts world metres back to the caller's drawing units.
// `start` moves the line that far round the lap (0 to 1) from the automatic spot.
export function buildTrack(points, flip = false, start = 0) {
  let P = [];
  for (const p of points) if (!P.length || Math.hypot(p[0] - P[P.length - 1][0], p[1] - P[P.length - 1][1]) > 1e-6) P.push([+p[0], +p[1]]);
  if (P.length < 8) return { ok: false, msg: 'Too short. Draw one big loop.' };
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const diag = Math.hypot(x1 - x0, y1 - y0); if (!(diag > 0)) return { ok: false, msg: 'Too short. Draw one big loop.' };
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  let fail = null;
  for (const size of [900, 1120, 1380]) {
    const k = size / diag, st = 6, un = at => ({ x: at.x / k + cx, y: at.y / k + cy });
    let Q = resample(P.map(p => [(p[0] - cx) * k, (p[1] - cy) * k]), st);
    Q = smooth(Q, 5); Q = openCorners(Q, st);
    if (!(length(Q) >= 620)) return { ok: false, msg: 'That loop is too thin to drive. Give it some room.' };
    if (length(Q) > 6200) { fail ??= { ok: false, msg: 'Too much scribble. Keep it to one loop.' }; break; }
    let X = crossings(Q);
    if (X.length > 5) { fail = { ok: false, msg: 'Too many crossings. Five bridges is the limit.', at: un(X[5]) }; break; }
    for (let r = 0; r < 60; r++) {
      if (!tooClose(Q, st, X, true)) break;
      smooth(Q, 1); if (r % 6 === 5) { Q = openCorners(resample(Q, st), st); X = crossings(Q); }
    }
    Q = openCorners(resample(Q, st), st);
    Q = smooth(resample(Q, DS), 4); Q = resample(Q, DS); X = crossings(Q);
    if (!(length(Q) >= 560)) return { ok: false, msg: 'That loop is too thin to drive. Give it some room.' };
    const flat = X.find(c => c.sin < .42);
    if (flat) { fail = { ok: false, msg: 'This crossing is too shallow for a bridge. Cross at a wider angle.', at: un(flat) }; continue; }
    const bad = tooClose(Q, DS, X, false);
    if (bad && bad.d < SEP - 2.2) { fail = { ok: false, msg: 'Two bits of track are touching here. Leave a gap.', at: un(bad) }; continue; }
    if (flip) { Q.reverse(); X = crossings(Q); }
    const h = solveHeights(Q, X, DS);
    if (!h) { fail = { ok: false, msg: 'These crossings are too close together for bridges.', at: un(X[0]) }; continue; }
    const track = finish(Q, h, X.length, start);
    return { ok: true, track, map: (x, z) => [x / k + cx, z / k + cy] };
  }
  return fail;
}

function finish(Q, h, bridges, shift) {
  const n = Q.length; let K = curvature(Q);
  for (let k = 0; k < 6; k++) { const q = K.slice(); for (let i = 0; i < n; i++) K[i] = (q[mod(i - 1, n)] + 2 * q[i] + q[(i + 1) % n]) / 4; }
  // Start line goes on the longest flat straight.
  let bs = 0, bl = -1;
  for (let i = 0; i < n; i++) { let l = 0; while (l < n && Math.abs(K[(i + l) % n]) < .0045 && h[(i + l) % n] < .3) l++; if (l > bl) { bl = l; bs = i; } }
  let start = mod(bs + Math.round(Math.min(Math.max(bl * .45, Math.min(30, bl * .8)), 48)), n);
  let startOk = true; const straight = Math.round(bl * DS), auto = start;
  if (shift) { start = mod(start + Math.round(shift * n), n); for (let o = -30; o < 6; o++) { const i = mod(start + o, n); if (h[i] > .5 || Math.abs(K[i]) > 1 / 70) startOk = false; } if (!startOk) start = auto; }
  const rot = a => Array.from({ length: n }, (_, i) => a[(i + start) % n]);
  Q = rot(Q); h = rot(h); K = rot(K);
  // How far each side runs before the wall.
  const ll = [], lr = [];
  for (let i = 0; i < n; i++) {
    const a = Q[mod(i - 1, n)], b = Q[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l;
    const base = h[i] > .8 ? HALF + 1.3 : HALF + 6.5; let R = base, L = base;
    for (let j = 0; j < n; j++) {
      if (arc(i, j, n) * DS < 45 || Math.abs(h[i] - h[j]) > 4.5) continue;
      const dx = Q[j][0] - Q[i][0], dz = Q[j][1] - Q[i][1]; if (Math.abs(dx) > 30 || Math.abs(dz) > 30) continue;
      const d = Math.hypot(dx, dz), side = dx * nx + dz * nz, lim = Math.max(HALF + .9, d / 2 - .8);
      if (side > 0) R = Math.min(R, lim); else L = Math.min(L, lim);
    }
    lr.push(R); ll.push(L);
  }
  const ease = a => { let q = a.map((_, i) => { let m = 99; for (let o = -5; o <= 5; o++) m = Math.min(m, a[mod(i + o, n)]); return m; }); for (let k = 0; k < 6; k++) q = q.map((v, i) => (q[mod(i - 1, n)] + 2 * v + q[(i + 1) % n]) / 4); return q; };
  const cn = []; for (let i = 0; i < n;) { const s = Math.abs(K[i]) > 1 / 130 ? Math.sign(K[i]) : 0; if (!s) { i++; continue; } let j = i, m = i; while (j < n && Math.sign(K[j]) === s && Math.abs(K[j]) > 1 / 130) { if (Math.abs(K[j]) > Math.abs(K[m])) m = j; j++; } if (j - i > 5) cn.push([m, s]); i = j; }
  const r2 = a => a.map(v => Math.round(v * 100) / 100);
  return hydrate({ x: r2(Q.map(p => p[0])), z: r2(Q.map(p => p[1])), h: r2(h), ll: r2(ease(ll)), lr: r2(ease(lr)), cn, straight, bridges, startOk });
}

// What goes over the wire. hydrate() rebuilds the rest on the other side.
export const packTrack = t => ({ x: t.x, z: t.z, h: t.h, ll: t.ll, lr: t.lr, cn: t.cn, straight: t.straight, bridges: t.bridges });
export function hydrate(t) {
  const n = t.x.length; let L = 0;
  t.n = n; t.tx = new Float32Array(n); t.tz = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = mod(i - 1, n), b = (i + 1) % n, dx = t.x[b] - t.x[a], dz = t.z[b] - t.z[a], l = Math.hypot(dx, dz) || 1;
    t.tx[i] = dx / l; t.tz[i] = dz / l; L += Math.hypot(t.x[b] - t.x[i], t.z[b] - t.z[i]);
  }
  t.len = L; t.ds = L / n;
  // Racing line: slide each point sideways until the path is as straight as the road allows.
  const d = new Float32Array(n), px = i => t.x[i] - t.tz[i] * d[i], pz = i => t.z[i] + t.tx[i] * d[i], M = HALF - 1.7;
  for (const [st, its] of [[14, 60], [8, 80], [4, 90], [2, 60], [1, 40]]) for (let k = 0; k < its; k++) for (let i = 0; i < n; i++) {
    const a = mod(i - st, n), b = (i + st) % n, ex = (px(a) + px(b)) / 2 - px(i), ez = (pz(a) + pz(b)) / 2 - pz(i);
    d[i] = Math.max(-M, Math.min(M, d[i] + (-ex * t.tz[i] + ez * t.tx[i]) * .7));
  }
  for (let k = 0; k < 6; k++) { const q = d.slice(); for (let i = 0; i < n; i++) d[i] = (q[mod(i - 1, n)] + 2 * q[i] + q[(i + 1) % n]) / 4; }
  t.line = d;
  // Fastest safe speed at every point, then brake for what comes next.
  const pts = Array.from({ length: n }, (_, i) => [px(i), pz(i)]), v = new Float32Array(n), seg = i => { const b = pts[(i + 1) % n]; return Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]); };
  let K = curvature(pts); for (let k = 0; k < 4; k++) { const q = K.slice(); for (let i = 0; i < n; i++) K[i] = (q[mod(i - 1, n)] + 2 * q[i] + q[(i + 1) % n]) / 4; }
  for (let i = 0; i < n; i++) { const R = 1 / Math.max(1e-5, Math.abs(K[i])), q = 1 - LAT_B * .9 * R; v[i] = q <= 0 ? VMAX : Math.min(VMAX, Math.sqrt(LAT_A * .9 * R / q)); }
  const cap = v.slice(); t.brake = new Uint8Array(n);
  for (let k = 0; k < 2; k++) for (let i = n - 1; i >= 0; i--) { const m = Math.sqrt(v[(i + 1) % n] ** 2 + 2 * BRAKE_A * .82 * seg(i)); if (m < v[i]) v[i] = m; }
  for (let i = 0; i < n; i++) { const m = v[(i + 1) % n]; t.brake[i] = v[i] < cap[i] - 1 && m < v[i] - .15 ? 1 : 0; }
  t.v = v; t.corners = t.cn.length; t.trap = Math.round(n * .12); { let b = 0; for (let i = Math.round(20 / t.ds); i < n; i++) if (t.brake[(i + 1) % n] && !t.brake[i] && v[i] > b + .5) { b = v[i]; t.trap = (i - 3 + n) % n; } }   // flat out, just before the hardest stop
  return t;
}
