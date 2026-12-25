// Turns a hand-drawn loop into a raceable circuit. Pure maths, no DOM: the
// server and the drawing screen both run this exact file.
import { HALF } from './const.js';
import { VMAX, LAT_A, LAT_B, BRAKE_A, BRAKE_B } from './sim.js';

const WIDER = 2.6;   // metres added to each side of the road at the tightest corners
const RMIN = 11, DS = 3, SEP = HALF * 2 + 4.5, CLEAR = 7, SLOPE = 0.095;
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
// A hairpin drawn too narrow for a road is rebuilt: same middle line, same tip, legs set apart and a
// proper half circle at the end. Without this, opening its tip point by point pulls the hairpin back
// until nothing is left of it.
function rebuildHairpins(P, step) {
  const R = 13, W = Math.round(R * 1.9 / step), near = Math.round(R * 1.57 / step);
  for (let round = 0; round < 24; round++) {
    const n = P.length; if (n < W * 6) return P; const H = P.map((p, i) => { const q = P[(i + 1) % n]; return Math.atan2(q[1] - p[1], q[0] - p[0]); }), D = H.map((h, i) => { const d = h - H[mod(i - 1, n)]; return Math.atan2(Math.sin(d), Math.cos(d)); }), gap = (i, k) => { const a = P[mod(i - k, n)], b = P[(i + k) % n]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }, rough = i => { for (let o = -near; o <= near; o++) if (Math.abs(D[mod(i + o, n)]) > step / RMIN) return true; return false; };
    let best = -1, top = 2.2, T = 0; for (let o = -W; o <= W; o++) T += D[mod(o, n)];
    for (let i = 0; i < n; i++) { const g = Math.abs(T) > top ? gap(i, near) : 1e9; if (g < 2 * R * .9 || g < 2 * R * 1.5 && rough(i)) { top = Math.abs(T); best = i; } T += D[(i + W + 1) % n] - D[mod(i - W, n)]; } if (best < 0) return P;
    let c = 0, m = 0; for (let o = -W; o <= W; o++) { const a = Math.abs(D[mod(best + o, n)]); c += a * o; m += a; } const tip = mod(best + Math.round(c / m), n), t = P[tip], side = Math.sign(D.reduce((q, _, o) => o <= 2 * W ? q + D[mod(best + o - W, n)] : q, 0)) || 1;
    const kMax = Math.floor(n * .4), w = Math.max(R, Math.min(R * 1.5, gap(tip, near) / 2)); let k0 = 2; while (k0 < kMax && gap(tip, k0) < 2 * w) k0++; if (k0 >= kMax) return P;
    let mid = []; for (let k = k0; k > 0; k--) { const a = P[mod(tip - k, n)], b = P[(tip + k) % n], q = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (Math.hypot(q[0] - t[0], q[1] - t[1]) > w + step * .5) mid.push(q); } if (!mid.length) { const a = P[mod(tip - k0, n)], b = P[(tip + k0) % n]; mid = [[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]]; }
    for (let q = 0; q < 4; q++) mid = mid.map((p, i) => i && i < mid.length - 1 ? [0, 1].map(z => (mid[i - 1][z] + 2 * p[z] + mid[i + 1][z]) / 4) : p);
    const e = mid[mid.length - 1], l = Math.hypot(t[0] - e[0], t[1] - e[1]) || 1, ax = (t[0] - e[0]) / l, ay = (t[1] - e[1]) / l, C = [t[0] - ax * w, t[1] - ay * w], out = [], back = [];
    mid.forEach((p, i) => { const a = mid[Math.max(0, i - 1)], b = mid[i + 1] || t, d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * side, ny = (b[0] - a[0]) / d * side; out.push([p[0] - nx * w, p[1] - ny * w]); back.unshift([p[0] + nx * w, p[1] + ny * w]); });
    const nx = -ay * side, ny = ax * side; for (let q = 0; q <= 10; q++) { const f = q / 10 * Math.PI, x = -Math.cos(f) * w, y = Math.sin(f) * w; out.push([C[0] + nx * x + ax * y, C[1] + ny * x + ay * y]); }
    const rest = []; for (let k = k0 + 1; k < n - k0; k++) rest.push(P[(tip + k) % n]); P = resample(out.concat(back, rest), step);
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

/* ---------- crossings: bridge or untangle? ---------- */
export const SHEET = 1.5;   // metres per drawing unit for everything drawn from 4.1 on. A circuit carries its own as `m`.
const UNIT = .95, LMIN = 1350, LMAX = 7300, MAXBRIDGES = 4, LOOP = 135;   // metres per drawing unit for circuits saved before 4.1, lap length, and the shortest loop that can climb over itself
const shortArc = (c, n, ds) => Math.min(c.j - c.i, n - (c.j - c.i)) * ds;
// A road can cross itself on a bridge if it does so at a fair angle, has room to climb, and there are not too many.
function verdicts(X, n, ds) {
  const ok = X.filter(c => c.bridge = c.sin >= .42 && shortArc(c, n, ds) >= LOOP);
  if (ok.length > MAXBRIDGES) ok.sort((a, b) => shortArc(b, n, ds) - shortArc(a, n, ds)).slice(MAXBRIDGES).forEach(c => c.bridge = false);
  return X;
}
// Removes one crossing. A small curl is simply cut off. Otherwise the stretch between the two
// passes is driven the other way round, which joins the same corners without crossing there.
function untangle(P, c, ds) {
  const { i, j } = c, n = P.length;
  if ((j - i) * ds < LOOP) return P.slice(0, i + 1).concat(P.slice(j + 1));
  if ((n - (j - i)) * ds < LOOP) return P.slice(i + 1, j + 1);
  return P.slice(0, i + 1).concat(P.slice(i + 1, j + 1).reverse(), P.slice(j + 1));
}

// A line drawn almost flat has no room to turn round at its ends, so its short side is stretched to `w` metres.
function fatten(P, w) {
  let mx = 0, my = 0, a = 0, b = 0, c = 0; for (const [x, y] of P) { mx += x / P.length; my += y / P.length; } for (const [x, y] of P) { a += (x - mx) ** 2; b += (x - mx) * (y - my); c += (y - my) ** 2; }
  const t = Math.atan2(2 * b, a - c) / 2, ux = -Math.sin(t), uy = Math.cos(t); let lo = 1e9, hi = -1e9; for (const [x, y] of P) { const d = (x - mx) * ux + (y - my) * uy; lo = Math.min(lo, d); hi = Math.max(hi, d); }
  if (hi - lo >= w) return; const f = w / Math.max(1, hi - lo) - 1; for (const p of P) { const d = ((p[0] - mx) * ux + (p[1] - my) * uy) * f; p[0] += ux * d; p[1] += uy * d; }
}

// Turns any loop into a circuit. It repairs rather than refuses: tight corners are widened, sizes
// are scaled to a sensible lap, impossible crossings are untangled, and if that is not enough the
// line is eased a little more and tried again. Only a scribble too small to be a loop fails.
// points: [[x,y],...] on a sheet about 1000 wide. `start` moves the line round the lap (0 to 1).
// unit: metres per sheet unit (w.m). Leave it out for old circuits.
// Returns {ok, track, map, notes:{bridges, untangled:[{x,y}], eased:[corner numbers], scaled}}; map
// converts world metres back to sheet units.
export function buildTrack(points, flip = false, start = 0, unit = UNIT) {
  let P = []; for (const p of points) if (!P.length || Math.hypot(p[0] - P[P.length - 1][0], p[1] - P[P.length - 1][1]) > 1e-6) P.push([+p[0], +p[1]]);
  const raw = P.length > 2 ? length(P) : 0; if (P.length < 6 || !(raw > 150)) return { ok: false, msg: 'Draw a bigger loop.' };
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, st = 4;
  let k = unit, fixed = [], grow = 1;
  for (let round = 0; round < 16; round++) {
    const last = round >= 13; fixed = []; let Q = resample(P.map(p => [(p[0] - cx) * k, (p[1] - cy) * k]), st); Q = smooth(Q, 1 + (round > 4 ? (round - 4) ** 2 * 5 : 0));
    if (round > 8) fatten(Q, 45 * (round - 8));
    if (last) { const n = Q.length; Q = resample(smooth(resample(Q, length(Q) / 60), 6 + (round - 13) * 40), st); }   // give up the detail, keep the outline
    const L0 = length(Q); if (!(L0 > 60)) return { ok: false, msg: 'Draw a bigger loop.' };
    if (L0 * grow < LMIN || L0 > LMAX) { const f = L0 > LMAX ? LMAX * .97 / L0 : LMIN * 1.03 / L0; k *= f; for (const q of Q) { q[0] *= f; q[1] *= f; } Q = resample(Q, st); }
    const tight = []; { const K = curvature(smooth(Q.map(q => q.slice()), 1)), n = Q.length; for (let i = 0; i < n; i++) if (Math.abs(K[i]) > 1 / (RMIN - 2) && Math.abs(K[i]) >= Math.abs(K[mod(i - 1, n)]) && Math.abs(K[i]) > Math.abs(K[(i + 1) % n])) tight.push(Q[i].slice()); }
    if (unit === SHEET && round < 9) Q = rebuildHairpins(Q, st);   // drawn circuits only; surveyed ones are already right
    Q = openCorners(Q, st); let X = verdicts(crossings(Q), Q.length, st);
    // a wobble where the pen met the start again is not worth a mention
    const drop = c => { if (shortArc(c, Q.length, st) > 48) fixed.push([c.x, c.y]); Q = untangle(Q, c, st); if (Q.length < 24) return false; Q = openCorners(smooth(resample(Q, st), 4), st); X = verdicts(crossings(Q), Q.length, st); return true; };
    let alive = true; for (let t = 0; t < 40 && alive; t++) { const c = X.filter(c => !c.bridge).sort((a, b) => shortArc(a, Q.length, st) - shortArc(b, Q.length, st))[0]; if (!c) break; alive = drop(c); }
    if (!alive || X.some(c => !c.bridge)) continue;
    for (let r = 0; r < 60; r++) { if (!tooClose(Q, st, X, true)) break; smooth(Q, 1); if (r % 6 === 5) { Q = openCorners(resample(Q, st), st); X = crossings(Q); } }
    Q = openCorners(resample(Q, st), st); Q = smooth(resample(Q, DS), 1); Q = resample(Q, DS); X = verdicts(crossings(Q), Q.length, DS);
    const L = length(Q), close = tooClose(Q, DS, X, false); if (X.some(c => !c.bridge)) { if (round > 1) grow = 1; continue; }
    if (!(L > LMIN * .72) || L > LMAX * 1.15) { if (!last) { k *= L > LMAX ? .93 : 1.1; continue; } }
    if (close && close.d < SEP - 2.2) { if (L * 1.13 < LMAX) { k *= 1.13; grow = 9; } continue; }   // strands touch: more room first, more easing after
    if (flip) { Q.reverse(); X = verdicts(crossings(Q), Q.length, DS); }
    let h = solveHeights(Q, X, DS); if (!h) { const c = X.sort((a, b) => shortArc(a, Q.length, DS) - shortArc(b, Q.length, DS))[0]; Q = openCorners(smooth(resample(untangle(Q, c, DS), DS), 6), DS); fixed.push([c.x, c.y]); X = verdicts(crossings(Q), Q.length, DS); if (X.some(c => !c.bridge) || (h = tooClose(Q, DS, X, false)) && h.d < SEP - 2.2 || !(h = solveHeights(Q, X, DS))) continue; }
    { const K = curvature(Q); if (K.some(k => Math.abs(k) > 1 / 8.5)) continue; }
    const track = finish(Q, h, X.length, start), un = p => ({ x: p[0] / k + cx, y: p[1] / k + cy }), eased = new Set();
    for (const p of tight) { let b = null, m = 34; track.cn.forEach(([i], q) => { const d = Math.hypot(track.x[i] - p[0], track.z[i] - p[1]); if (d < m) { m = d; b = q + 1; } }); if (b) eased.add(b); }
    return { ok: true, track, map: (x, z) => [x / k + cx, z / k + cy], notes: { bridges: X.length, untangled: fixed.map(un), eased: [...eased].sort((a, b) => a - b), scaled: k > unit * 1.06 ? 1 : k < unit * .94 ? -1 : 0 } };
  }
  return { ok: false, msg: 'This line did not make a circuit. Undo, or draw another loop.' };
}

// Runs many times a second while the line is still being drawn. Works on the open line:
// numbered corners, crossings with their verdict, length and longest straight so far.
export function readLine(points, unit = SHEET) {
  const p = []; for (const q of points) if (!p.length || Math.hypot(q[0] - p[p.length - 1][0], q[1] - p[p.length - 1][1]) > .5) p.push(q); const st = 7, out = { corners: [], crossings: [], length: 0, straight: 0 }; if (p.length < 4) return out;
  const S = [p[0].slice()]; let left = st / unit; for (let i = 1; i < p.length; i++) { let [ax, ay] = p[i - 1]; const [bx, by] = p[i]; let d = Math.hypot(bx - ax, by - ay); while (d >= left) { ax += (bx - ax) * left / d; ay += (by - ay) * left / d; S.push([ax, ay]); d = Math.hypot(bx - ax, by - ay); left = st / unit; } left -= d; } const n = S.length; out.length = n * st; if (n < 8) return out;
  for (let k = 0; k < 3; k++) { const q = S.map(v => v.slice()); for (let i = 1; i < n - 1; i++) for (const a of [0, 1]) S[i][a] = q[i][a] * .5 + (q[i - 1][a] + q[i + 1][a]) * .25; }
  const K = new Float32Array(n); for (let i = 1; i < n - 1; i++) { const x1 = S[i][0] - S[i - 1][0], y1 = S[i][1] - S[i - 1][1], x2 = S[i + 1][0] - S[i][0], y2 = S[i + 1][1] - S[i][1]; K[i] = Math.atan2(x1 * y2 - y1 * x2, x1 * x2 + y1 * y2) / st; }
  let flat = 0; for (let i = 1; i < n - 3;) { const s = Math.abs(K[i]) > 1 / 130 ? Math.sign(K[i]) : 0; if (!s) { flat++; out.straight = Math.max(out.straight, flat * st); i++; continue; } let j = i, m = i, turn = 0; while (j < n - 1 && Math.sign(K[j]) === s && Math.abs(K[j]) > 1 / 130) { turn += Math.abs(K[j]) * st; if (Math.abs(K[j]) > Math.abs(K[m])) m = j; j++; } if (turn > .35 && j < n - 2) { const a = S[m - 1], b = S[m + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out.corners.push({ x: S[m][0], y: S[m][1], ox: (b[1] - a[1]) / l * s, oy: -(b[0] - a[0]) / l * s }); flat = 0; } i = j; }
  const X = []; for (let i = 0; i < n - 1; i++) { const a = S[i], b = S[i + 1], rx = b[0] - a[0], ry = b[1] - a[1]; for (let j = i + 3; j < n - 1; j++) { const c = S[j]; if (Math.abs(c[0] - a[0]) > 20 || Math.abs(c[1] - a[1]) > 20) continue; const sx = S[j + 1][0] - c[0], sy = S[j + 1][1] - c[1], den = rx * sy - ry * sx; if (!den) continue; const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / den, u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / den; if (t >= 0 && t < 1 && u >= 0 && u < 1) X.push({ x: a[0] + rx * t, y: a[1] + ry * t, arc: (j - i) * st, sin: Math.abs(den) / (Math.hypot(rx, ry) * Math.hypot(sx, sy)) }); } }
  let used = 0; for (const c of X) { c.bridge = c.sin >= .42 && c.arc >= LOOP && used < MAXBRIDGES; if (c.bridge) used++; } out.crossings = X; return out;
}

// Joins an unfinished line back to its start with a curve that leaves and arrives in the
// direction the pen was already going.
export function closeLine(p) {
  const n = p.length; if (n < 6) return p; const a = p[n - 1], b = p[0], gap = Math.hypot(b[0] - a[0], b[1] - a[1]); if (gap < 8) return p;
  const aim = (i, s) => { let j = i, d = 0; while (j + s >= 0 && j + s < n && d < 34) { d += Math.hypot(p[j + s][0] - p[j][0], p[j + s][1] - p[j][1]); j += s; } const l = Math.hypot(p[j][0] - p[i][0], p[j][1] - p[i][1]) || 1; return [(p[i][0] - p[j][0]) / l, (p[i][1] - p[j][1]) / l]; }, u = aim(n - 1, -1), v = aim(0, 1), r = Math.min(gap * .85, 210) / 3 * 1.25, o = p.slice(), m = Math.max(3, Math.round(gap / 7));
  for (let i = 1; i < m; i++) { const t = i / m, s = 1 - t; o.push([0, 1].map(k => s ** 3 * a[k] + 3 * s * s * t * (a[k] + u[k] * r) + 3 * s * t * t * (b[k] + v[k] * r) + t ** 3 * b[k])); } return o;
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
  // Tight corners get a wider road, opening out through the braking zone, so there is room to brake late
  // down the inside. w is half the road's width at each point.
  const apex = K.map((v, i) => { let m = 0; for (let o = -3; o <= 3; o++) m = Math.max(m, Math.abs(K[mod(i + o, n)])); return h[i] > .3 ? 0 : Math.max(0, Math.min(1, (m - 1 / 55) / (1 / 20 - 1 / 55))); }); let w = Array(n).fill(HALF); const before = Math.round(85 / DS), after = Math.round(30 / DS);
  for (let i = 0; i < n; i++) if (apex[i]) for (let o = -before; o <= after; o++) { const q = o < 0 ? Math.min(1, (1 + o / before) * 1.7) : 1 - o / after * .6, j = mod(i + o, n); w[j] = Math.max(w[j], HALF + WIDER * apex[i] * q * q * (3 - 2 * q)); }
  // How far each side runs before the wall.
  const ll = [], lr = [];
  for (let i = 0; i < n; i++) {
    const a = Q[mod(i - 1, n)], b = Q[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l;
    const base = h[i] > .8 ? HALF + 1.3 : w[i] + 6.5; let R = base, L = base; const inner = Math.max(HALF + .9, 1 / Math.max(1e-6, Math.abs(K[i])) - 2); if (K[i] > 0) R = Math.min(R, inner); else L = Math.min(L, inner);   // the inside barrier of a hairpin must not fold over itself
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
  ll.splice(0, n, ...ease(ll)); lr.splice(0, n, ...ease(lr)); w = w.map((v, i) => Math.max(HALF, Math.min(v, ll[i] - 1.2, lr[i] - 1.2))); w = ease(w).map((v, i) => Math.min(v, Math.max(HALF, Math.min(ll[i], lr[i]) - 1)));
  return hydrate({ x: r2(Q.map(p => p[0])), z: r2(Q.map(p => p[1])), h: r2(h), ll: r2(ll), lr: r2(lr), w: r2(w), cn, straight, bridges, startOk });
}

// What goes over the wire. hydrate() rebuilds the rest on the other side.
export const packTrack = t => ({ x: t.x, z: t.z, h: t.h, ll: t.ll, lr: t.lr, w: t.w, cn: t.cn, straight: t.straight, bridges: t.bridges });
export function hydrate(t) {
  const n = t.x.length; let L = 0;
  t.n = n; t.tx = new Float32Array(n); t.tz = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = mod(i - 1, n), b = (i + 1) % n, dx = t.x[b] - t.x[a], dz = t.z[b] - t.z[a], l = Math.hypot(dx, dz) || 1;
    t.tx[i] = dx / l; t.tz[i] = dz / l; L += Math.hypot(t.x[b] - t.x[i], t.z[b] - t.z[i]);
  }
  t.len = L; t.ds = L / n; t.w ||= Array(n).fill(HALF);
  // Racing line: slide each point sideways until the path is as straight as the road allows.
  const d = new Float32Array(n), px = i => t.x[i] - t.tz[i] * d[i], pz = i => t.z[i] + t.tx[i] * d[i];
  for (const [st, its] of [[14, 60], [8, 80], [4, 90], [2, 60], [1, 40]]) for (let k = 0; k < its; k++) for (let i = 0; i < n; i++) {
    const a = mod(i - st, n), b = (i + st) % n, ex = (px(a) + px(b)) / 2 - px(i), ez = (pz(a) + pz(b)) / 2 - pz(i);
    const M = t.w[i] - 1.7; d[i] = Math.max(-M, Math.min(M, d[i] + (-ex * t.tz[i] + ez * t.tx[i]) * .7));
  }
  for (let k = 0; k < 6; k++) { const q = d.slice(); for (let i = 0; i < n; i++) d[i] = (q[mod(i - 1, n)] + 2 * q[i] + q[(i + 1) % n]) / 4; }
  t.line = d;
  // Fastest safe speed at every point, then brake for what comes next.
  const pts = Array.from({ length: n }, (_, i) => [px(i), pz(i)]), v = new Float32Array(n), seg = i => { const b = pts[(i + 1) % n]; return Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]); };
  let K = curvature(pts); for (let k = 0; k < 4; k++) { const q = K.slice(); for (let i = 0; i < n; i++) K[i] = (q[mod(i - 1, n)] + 2 * q[i] + q[(i + 1) % n]) / 4; }
  for (let i = 0; i < n; i++) { const R = 1 / Math.max(1e-5, Math.abs(K[i])), q = 1 - LAT_B * .9 * R; v[i] = q <= 0 ? VMAX : Math.min(VMAX, Math.sqrt(LAT_A * .9 * R / q)); }
  const cap = v.slice(); t.brake = new Uint8Array(n);
  for (let k = 0; k < 2; k++) for (let i = n - 1; i >= 0; i--) { const m = Math.sqrt(v[(i + 1) % n] ** 2 + 2 * (BRAKE_A + BRAKE_B * v[(i + 1) % n] ** 2) * .8 * seg(i)); if (m < v[i]) v[i] = m; }
  for (let i = 0; i < n; i++) { const m = v[(i + 1) % n]; t.brake[i] = v[i] < cap[i] - 1 && m < v[i] - .15 ? 1 : 0; }
  // For each point, which corner comes next.
  // Gravel traps lie outside the faster corners. gk: how much of the run-off they fill, gs: which side.
  { const k = new Float32Array(n), m = new Float32Array(n); t.gs = new Int8Array(n); t.gk = new Float32Array(n); for (let i = 0; i < n; i++) { let q = 0; for (let o = -3; o < 3; o++) { const a = (i + o + n) % n, b = (a + 1) % n; q += t.tx[a] * t.tz[b] - t.tz[a] * t.tx[b]; } k[i] = q / (6 * t.ds); m[i] = Math.abs(k[i]) > 1 / 130 && t.h[i] < .4 ? 1 : 0; } const w = Math.round(16 / t.ds); for (let i = 0; i < n; i++) { let q = 0, z = 0; for (let o = -w; o <= w; o++) { const j = (i + o + n) % n; q += m[j]; z += m[j] * k[j]; } t.gk[i] = Math.min(1, q / w * .9); t.gs[i] = z > 0 ? -1 : 1; } t.k = k; }
  t.nx = new Uint16Array(n); if (t.cn.length) for (let i = 0; i < n; i++) { let b = 0, m = 1e9; t.cn.forEach(([c], k) => { const d = (c - i + n) % n; if (d < m) { m = d; b = k; } }); t.nx[i] = b; }
  t.v = v; t.corners = t.cn.length; t.trap = Math.round(n * .12); { let b = 0; for (let i = Math.round(20 / t.ds); i < n; i++) if (t.brake[(i + 1) % n] && !t.brake[i] && v[i] > b + .5) { b = v[i]; t.trap = (i - 3 + n) % n; } }   // flat out, just before the hardest stop
  return t;
}


// Adds a hairpin to a closed loop: the road leaves at `from`, runs out to `tip`, turns back on itself
// and rejoins. All in sheet units. Returns the new points and where the tip ended up, or null with no room.
export function addHairpin(points, from, tip, unit = SHEET) {
  const P = resample(points.map(p => [+p[0], +p[1]]), 4 / unit), n = P.length, st = length(P) / n, g = 26 / unit; let a = 0, m = 1e9;
  for (let i = 0; i < n; i++) { const d = Math.hypot(P[i][0] - from[0], P[i][1] - from[1]); if (d < m) { m = d; a = i; } }
  const A = P[a], q = Math.max(2, Math.round(16 / unit / st)), t0 = P[mod(a - q, n)], t1 = P[mod(a + q, n)], tl = Math.hypot(t1[0] - t0[0], t1[1] - t0[1]) || 1, tx = (t1[0] - t0[0]) / tl, ty = (t1[1] - t0[1]) / tl;
  let dx = tip[0] - A[0], dy = tip[1] - A[1], l = Math.hypot(dx, dy) || 1; const reach = Math.min(500 / unit, Math.max(70 / unit, l)), side = tx * dy - ty * dx < 0 ? -1 : 1, lean = Math.max(-.7, Math.min(.7, (dx * tx + dy * ty) / l)), up = Math.sqrt(1 - lean * lean) * side;
  dx = tx * lean - ty * up; dy = ty * lean + tx * up;                              // never flatter than 45 degrees to the road
  const w = Math.ceil(g / 2 / Math.abs(up) / st), ox = dy * side, oy = -dx * side; if (w * 2 + 6 > n) return null;   // o: from one leg to the other, along the road
  const C = [A[0] + dx * (reach - g / 2), A[1] + dy * (reach - g / 2)], at = s => [C[0] + ox * g / 2 * s, C[1] + oy * g / 2 * s], out = []; for (let k = w; k <= n - w; k++) out.push(P[(a + k) % n]);
  const leg = (p, q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]), c = Math.max(1, Math.round(d / st)); for (let k = 1; k <= c; k++) out.push([p[0] + (q[0] - p[0]) * k / c, p[1] + (q[1] - p[1]) * k / c]); };
  leg(out[out.length - 1], at(-1)); for (let k = 1; k < 9; k++) { const f = k / 9 * Math.PI, c = -Math.cos(f), s = Math.sin(f); out.push([C[0] + (ox * c + dx * s) * g / 2, C[1] + (oy * c + dy * s) * g / 2]); } leg(at(1), out[0]); out.pop();
  return { pts: out.map(p => [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]), tip: [C[0] + dx * g / 2, C[1] + dy * g / 2] };
}
