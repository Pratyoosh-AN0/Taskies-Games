// Builds the 3D circuit. Everything static is merged or instanced so a whole
// race is roughly 60 draw calls, which is what keeps phones smooth.
import * as THREE from 'three';
import { HALF, COLORS } from '../shared/const.js';
import { Wet } from './wet.js';

const PAL = {
  day:      { top: '#2f6fb5', low: '#c4dcea', grass: '#6d8250', grass2: '#5c7343', road: '#74767b', sun: '#fff1d6', sunI: 3.4, hemi: '#bcd6f2', gnd: '#77705a', hemiI: 1.55, dir: [-.55, .62, .35], hill: ['#6f8f86', '#9ab6c0'], fog: [240, 1700], cloud: '#ffffff', cloudO: .95, lit: 0, sea: '#2f7f97', exp: 1.02 },
  sunset:   { top: '#38568f', low: '#f3c59c', grass: '#7d8242', grass2: '#6b7038', road: '#767679', sun: '#ffb878', sunI: 4, hemi: '#d3cdd2', gnd: '#8a7a68', hemiI: 1.9, dir: [-.8, .3, .5], hill: ['#7c6f82', '#c29a8f'], fog: [200, 1450], cloud: '#ffd8bd', cloudO: .9, lit: .7, sea: '#5f7f92', exp: 1.05 },
  overcast: { top: '#8a99a6', low: '#c9d0d3', grass: '#647558', grass2: '#56664b', road: '#5c6066', sun: '#e8eef2', sunI: 1.1, hemi: '#d3dde4', gnd: '#6f6f64', hemiI: 2.5, dir: [-.3, .85, .3], hill: ['#7d8d8c', '#a6b1b4'], fog: [130, 1000], cloud: '#e4e9ec', cloudO: .8, lit: .35, sea: '#5d7a85', exp: 1 },
  dusk:     { top: '#131c40', low: '#7b6a9c', grass: '#3f5a4c', grass2: '#364d42', road: '#6a6e7c', sun: '#a5b4f5', sunI: 1.5, hemi: '#a3abc9', gnd: '#555a66', hemiI: 2.2, dir: [.5, .55, -.5], hill: ['#363d63', '#574f80'], fog: [150, 1200], cloud: '#81759f', cloudO: .7, lit: 1.6, sea: '#2a3f66', exp: 1.15 },
  rain:     { top: '#14181d', low: '#3a4149', grass: '#353f31', grass2: '#2c3529', road: '#565a61', sun: '#dfe9f7', sunI: 1.9, hemi: '#9fadc0', gnd: '#3f4348', hemiI: 1.75, dir: [-.35, .85, .3], hill: ['#262b31', '#2e343b'], fog: [14, 300], cloud: '#262c33', cloudO: .6, lit: 2.2, sea: '#141c22', exp: 1.3 },
};
const SPONSORS = [['NORRVIK TYRES', '#10243f', '#ffffff'], ['Pemba Coffee', '#6b2f1a', '#ffe9c9'], ['HALDEN', '#ffffff', '#c8202f'], ['Kestrel Air', '#0f6d8c', '#ffffff'], ['BRIGHTWELL OIL', '#ffd21f', '#1b1b1f'], ['orla radio', '#5b2a86', '#ffffff'], ['Volta Foods', '#1f7a4d', '#ffffff'], ['CHALK GP', '#123a8c', '#ffffff']];
const lin = s => { const c = new THREE.Color(s); return [c.r, c.g, c.b]; };
export function rngFrom(seed) { let s = (seed | 0) % 2147483646 + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; }
function canvas(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
function tex(c, rep = true, aniso = 4) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; return t; }

class Geo {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; }
  tri(a, b, c, n, col, ua, ub, uc) { this.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) { this.n.push(...n); this.c.push(...col); } this.u.push(...ua, ...ub, ...uc); }
  quad(a, b, c, d, col, uv, n) {
    if (!n) { const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = d[0] - a[0], y2 = d[1] - a[1], z2 = d[2] - a[2]; n = [y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2]; const l = Math.hypot(...n) || 1; n = n.map(v => v / l); }
    uv ||= [[0, 0], [1, 0], [1, 1], [0, 1]];
    this.tri(a, b, d, n, col, uv[0], uv[1], uv[3]); this.tri(b, c, d, n, col, uv[1], uv[2], uv[3]);
  }
  box(x, y, z, w, h, d, col, m) {
    const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); if (m) g.applyMatrix4(m); this.add(g, col);
  }
  add(g, col) { g = g.index ? g.toNonIndexed() : g; const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv?.array; for (let i = 0; i < P.length; i++) { this.p.push(P[i]); this.n.push(N[i]); } for (let i = 0; i < P.length / 3; i++) { this.c.push(...col); this.u.push(U ? U[i * 2] : 0, U ? U[i * 2 + 1] : 0); } }
  done() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); this.p = this.n = this.c = this.u = null; g.computeBoundingSphere(); return g; }
}
export { Geo, lin };

export function buildWorld(t, race, tier, mirror = false) {
  const pal = { ...(PAL[race.time] || PAL.day) }, env = race.env || 'country', R = rngFrom(t.len * 7 + t.n), n = t.n, scene = new THREE.Scene(), hi = tier === 'high', low = tier === 'low', wetDay = race.time === 'rain', night = race.time === 'dusk' || wetDay;
  const lit = wetDay ? .62 : 1, lampAt = Math.round(36 / t.ds), pool = i => { if (!wetDay) return 1; const m = Math.min(i % lampAt, lampAt - i % lampAt) * t.ds; return lit + .75 * Math.exp(-m * m / 130); };
  scene.fog = new THREE.Fog(pal.low, pal.fog[0], pal.fog[1]);
  const at = (i, off, up) => { i = (i + n) % n; return [t.x[i] - t.tz[i] * off, t.h[i] + up, t.z[i] + t.tx[i] * off]; };
  const curv = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let o = -3; o < 3; o++) { const a = (i + o + n) % n, b = (a + 1) % n; s += t.tx[a] * t.tz[b] - t.tz[a] * t.tx[b]; } curv[i] = s / (6 * t.ds); }
  const near = (x, z, step = 3) => { let m = 1e9; for (let i = 0; i < n; i += step) { const a = t.x[i] - x, b = t.z[i] - z, d = a * a + b * b; if (d < m) m = d; } return Math.sqrt(m); };

  /* textures, all drawn here so nothing loads over the network */
  if (env === 'coast') { pal.grass2 = '#8a8654'; } if (env === 'forest') { pal.grass = '#5d7540'; pal.grass2 = '#4c6236'; } if (env === 'hills') { pal.grass = '#74804f'; pal.grass2 = '#7f7a60'; }
  if (race.time === 'dusk') { pal.grass = '#3f5a4c'; pal.grass2 = '#364d42'; }
  const S = low ? 256 : 512;
  const asphalt = tex(canvas(S, S * 2, (g, w, h) => { g.fillStyle = '#d6d6d6'; g.fillRect(0, 0, w, h); for (let i = 0; i < w * 60; i++) { const v = 140 + Math.random() * 115 | 0; g.fillStyle = `rgba(${v},${v},${v},.5)`; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); } for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(${i & 1 ? 0 : 255},${i & 1 ? 0 : 255},${i & 1 ? 0 : 255},.05)`; g.fillRect(Math.random() * w * .7, Math.random() * h * .8, w * (.2 + Math.random() * .4), h * (.06 + Math.random() * .2)); } g.strokeStyle = 'rgba(20,20,22,.4)'; g.lineWidth = w / 230; for (let i = 0; i < 4; i++) { g.beginPath(); let x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); for (let k = 0; k < 9; k++) g.lineTo(x += (Math.random() - .5) * w * .13, y += (Math.random() - .3) * h * .05); g.stroke(); } g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(w * .498, 0, w * .006, h); }), true, low ? 2 : 8);
  const rubber = tex(canvas(64, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x / w, lane = Math.exp(-(((u - .3) / .11) ** 2)) + Math.exp(-(((u - .7) / .11) ** 2)), k = (y * w + x) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 14; d.data[k + 3] = Math.min(150, lane * 105 * (.75 + Math.random() * .5) + 34 * Math.sin(Math.PI * u)); } g.putImageData(d, 0, 0); }));
  const turf = tex(canvas(256, 256, (g, w) => { g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, w, w); for (let i = 0; i < 5200; i++) { const v = 195 + Math.random() * 60 | 0; g.fillStyle = `rgba(${v},${v},${v - 12},.6)`; g.fillRect(Math.random() * w, Math.random() * w, 1.5, 2 + Math.random() * 4); } }), true, low ? 2 : 4);
  const chalk = tex(canvas(64, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = Math.min(x, w - 1 - x) / w, a = Math.min(1, e * 7) * (Math.random() < .2 ? .12 : .6 + Math.random() * .4), k = (y * w + x) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = a * 235; } g.putImageData(d, 0, 0); }));

  /* road, runoff, kerbs, walls */
  const road = new Geo(), grass = new Geo(), solid = new Geo(), fence = new Geo(), white = lin('#eceae4'), dark = lin('#7d7f85'), conc = lin('#a9a8a2'), kerbA = lin('#f3f1ea'), kerbB = lin(race.color === 7 ? '#ff6b5e' : COLORS[race.color] || '#ff6b5e'), g1 = lin(pal.grass), one = lin(pal.road), under = lin('#5f6066'), g2 = lin('#' + new THREE.Color(pal.grass).lerp(new THREE.Color(pal.grass2), .75).getHexString()), gravel = lin(night ? '#5d5a57' : '#b8a37c'), metal = lin('#a7adb3'), metalD = lin('#6d7379'), kred = lin('#c4242f'), town = env === 'town';
  const open = new Uint8Array(n); for (let i = 0; i < n; i++) if (t.h[i] > 4) for (let j = 0; j < n; j++) if (t.h[i] - t.h[j] > 4 && (t.x[i] - t.x[j]) ** 2 + (t.z[i] - t.z[j]) ** 2 < 260) { open[i] = 1; break; }
  const up = [0, 1, 0], E = HALF - .32, tar = lin(wetDay ? '#3d4046' : night ? '#55575e' : '#7b7d83'), inPit = (i, s) => { const m = i * t.ds > t.len / 2 ? i * t.ds - t.len : i * t.ds; return t.pit.wide && s === t.pit.side && m > t.pit.from + 6 && m < t.pit.to - 6; };
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, v0 = i * t.ds / 9, v1 = (i + 1) * t.ds / 9;
    const lp0 = pool(i), tint = c => wetDay ? [c[0] * lp0, c[1] * lp0, c[2] * lp0] : c;
    const strip = (g, o0, u0, o1, u1, p0, q0, p1, q1, col, uv, nn) => g.quad(at(i, o0, u0), at(i, p0, q0), at(j, p1, q1), at(j, o1, u1), tint(col), uv, nn);
    strip(road, -E, 0, -E, 0, 0, 0, 0, 0, one, [[0, v0], [.5, v0], [.5, v1], [0, v1]], up); strip(road, 0, 0, 0, 0, E, 0, E, 0, one, [[.5, v0], [1, v0], [1, v1], [.5, v1]], up);
    const kerb = Math.abs(curv[i]) > 1 / 120 || Math.abs(curv[(i + 4) % n]) > 1 / 120, kc = i & 1 ? kerbA : kred;
    for (const s of [-1, 1]) {
      const L0 = s > 0 ? t.lr[i] : t.ll[i], L1 = s > 0 ? t.lr[j] : t.ll[j];
      const ribbon = (g, a0, y0, a1, y1, b0, z0, b1, z1, col, uv, nn) => s > 0 ? strip(g, a0, y0, a1, y1, b0, z0, b1, z1, col, uv, nn) : strip(g, -b0, z0, -b1, z1, -a0, y0, -a1, y1, col, uv && [uv[1], uv[0], uv[3], uv[2]], nn);
      ribbon(solid, E, 0, E, 0, HALF - .1, 0, HALF - .1, 0, white, null, up);
      const k = HALF + .75;
      ribbon(solid, HALF - .1, 0, HALF - .1, 0, k, kerb ? .06 : 0, k, kerb ? .06 : 0, kerb ? kc : one, null, up);
      if (L0 > k + .05 || L1 > k + .05) { const a = at(i, s * k, 0), b = at(i, s * L0, 0), c = at(j, s * L1, 0), d = at(j, s * k, 0), uv = q => [q[0] / 14, q[2] / 14]; ribbon(grass, k, 0, k, 0, L0, 0, L1, 0, t.h[i] > .8 ? dark : inPit(i, s) ? tar : town ? conc : Math.abs(curv[i]) > 1 / 95 && (curv[i] > 0 ? s < 0 : s > 0) ? gravel : (i >> 2) & 1 ? g1 : g2, [uv(a), uv(b), uv(c), uv(d)], up); }
      const H = .85, solidWall = town || t.h[i] > .5 || t.h[j] > .5;
      if (solidWall) { const pc = kerb && !town ? ((i >> 1) & 1 ? white : kred) : conc; ribbon(solid, L0, 0, L1, 0, L0, H, L1, H, pc); ribbon(solid, L0, H, L1, H, L0 + .35, H, L1 + .35, H, white, null, up); }
      else {   // steel guardrail: two ridges on posts
        ribbon(solid, L0, .34, L1, .34, L0 - .07, .47, L1 - .07, .47, metalD); ribbon(solid, L0 - .07, .47, L1 - .07, .47, L0, .58, L1, .58, metal); ribbon(solid, L0, .58, L1, .58, L0 - .07, .71, L1 - .07, .71, metalD); ribbon(solid, L0 - .07, .71, L1 - .07, .71, L0, .84, L1, .84, metal); ribbon(solid, L0, .84, L1, .84, L0 + .05, .3, L1 + .05, .3, metalD);
        if (i % 2 === 0) { const p = at(i, s * (L0 + .14), .45); solid.box(p[0], p[1], p[2], .12, .95, .12, metalD); }
      }
      const back = i * t.ds, nearStart = back < 90 || back > t.len - 130;
      if (!low && !(open[i] || open[j]) && (town || nearStart)) { const f0 = L0 + .3, f1 = L1 + .3, u0 = i * t.ds / 2.4, u1 = (i + 1) * t.ds / 2.4; ribbon(fence, f0, .8, f1, .8, f0, 3.6, f1, 3.6, [1, 1, 1], [[u0, 0], [u0, 1], [u1, 1], [u1, 0]]); if (i % 3 === 0) { const p = at(i, s * f0, 1.9); solid.box(p[0], p[1], p[2], .1, 3.7, .1, metalD); } }
      const o = open[i] || open[j], b0 = o ? -1.3 : -t.h[i] - .1, b1 = o ? -1.3 : -t.h[j] - .1;
      if (solidWall || o) ribbon(solid, L0 + .35, H, L1 + .35, H, L0 + .35, b0, L1 + .35, b1, conc);
    }
    if (open[i] || open[j]) strip(solid, t.lr[i] + .35, -1.3, t.lr[j] + .35, -1.3, -t.ll[i] - .35, -1.3, -t.ll[j] - .35, -1.3, under);
    if (open[i] !== open[j]) { const k = open[i] ? j : i, a = at(k, -t.ll[k] - .35, -1.3), b = at(k, t.lr[k] + .35, -1.3), c = [b[0], -.1, b[2]], d = [a[0], -.1, a[2]]; solid.quad(a, b, c, d, conc); solid.quad(b, a, d, c, conc); }
  }
  /* start line, grid boxes */
  const paint = new Geo();
  for (let r = 0; r < 2; r++) for (let k = 0; k < 12; k++) { const w = (E * 2) / 12, o = -E + k * w, f = r * .7, P = (off, a) => { const p = at(0, off, .02); return [p[0] + t.tx[0] * a, p[1], p[2] + t.tz[0] * a]; }; paint.quad(P(o, f), P(o + w, f), P(o + w, f + .7), P(o, f + .7), (k + r) & 1 ? white : lin('#2a2b30'), null, up); }
  for (let s = 0; s < 10; s++) {
    const back = 9 + s * 8 - 3, i = ((Math.round(-back / t.ds) % n) + n) % n, side = s % 2 ? 2.6 : -2.6, P = (o, a) => { const p = at(i, side + o, .02); return [p[0] + t.tx[i] * a, p[1], p[2] + t.tz[i] * a]; };
    paint.quad(P(-1.3, 0), P(1.3, 0), P(1.3, .16), P(-1.3, .16), white, null, up); for (const q of [-1.3, 1.14]) paint.quad(P(q, -1.3), P(q + .16, -1.3), P(q + .16, 0), P(q, 0), white, null, up);
  }
  /* pit lane beside the start line: entry line, speed-limit line, one box per car */
  { const P = t.pit, s = P.side, idx = m => ((Math.round(m / t.ds) % n) + n) % n, pw = (m, off, a, w, l, col) => { const i = idx(m), q = (o, b) => { const p = at(i, s * (off + o), .022); return [p[0] + t.tx[i] * b, p[1], p[2] + t.tz[i] * b]; }, k = s > 0 ? [q(0, a), q(w, a), q(w, a + l), q(0, a + l)] : [q(w, a), q(0, a), q(0, a + l), q(w, a + l)]; paint.quad(...k, col, null, up); };
    if (P.wide) { for (let m = P.from + 26; m < P.to - 26; m += t.ds) pw(m, HALF + .82, 0, .18, t.ds + .05, white); for (const m of [P.from + 14, P.to - 30]) pw(m, HALF + .9, 0, 4.6, .5, lin('#ff3048')); }
    const edge = P.wide ? P.box - 1.35 : HALF - 1.7; for (const c of race.cars) { const m = P.from + 40 + c.slot * P.gap, L = Math.min(5.2, P.gap - 1), col = lin(COLORS[c.color]); pw(m, edge, -L / 2, P.wide ? 2.5 : 1.5, .22, col); pw(m, edge, L / 2 - .2, P.wide ? 2.5 : 1.5, .22, col); pw(m, edge + (P.wide ? 2.3 : 1.3), -L / 2, .22, L, col); } }
  /* the chalk line itself: ideal path, red where you should be braking */
  const wear = new Geo(); for (let i = 0; i < n; i++) { const j = (i + 1) % n, w = 1.75, C = [1, 1, 1], q = k => Math.max(-HALF + 2.1, Math.min(HALF - 2.1, t.line[k])); wear.quad(at(i, q(i) - w, .012), at(i, q(i) + w, .012), at(j, q(j) + w, .012), at(j, q(j) - w, .012), C, [[0, i * .12], [1, i * .12], [1, i * .12 + .12], [0, i * .12 + .12]], up); }
  const line = new Geo(), lc = lin('#ffffff'), bc = lin('#ff3048');
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, w = .13; if (!t.brake[i] && i % 4 > 1) continue; line.quad(at(i, t.line[i] - w, .02), at(i, t.line[i] + w, .02), at(j, t.line[j] + w, .02), at(j, t.line[j] - w, .02), t.brake[i] ? bc : lc, [[0, i * .4], [1, i * .4], [1, i * .4 + .4], [0, i * .4 + .4]], up); }

  /* ground: one coarse grid with gentle colour drift */
  let bx0 = 1e9, bz0 = 1e9, bx1 = -1e9, bz1 = -1e9; for (let i = 0; i < n; i++) { bx0 = Math.min(bx0, t.x[i]); bx1 = Math.max(bx1, t.x[i]); bz0 = Math.min(bz0, t.z[i]); bz1 = Math.max(bz1, t.z[i]); }
  const gx = (bx0 + bx1) / 2, gz = (bz0 + bz1) / 2, gp = new THREE.PlaneGeometry(4200, 4200, 70, 70); gp.rotateX(-Math.PI / 2); gp.translate(gx, -.07, gz);
  { const P = gp.attributes.position, U = gp.attributes.uv, C = new Float32Array(P.count * 3), a = new THREE.Color(pal.grass), b = new THREE.Color(pal.grass2), c = new THREE.Color(); for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); U.setXY(i, x / 14, z / 14); c.lerpColors(a, b, .5 + .5 * Math.sin(x * .013 + Math.sin(z * .009) * 2) * Math.cos(z * .011)); c.toArray(C, i * 3); } gp.setAttribute('color', new THREE.BufferAttribute(C, 3)); }
  const L = o => new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
  const mGrass = L({ map: turf }), mSolid = L(), mPaint = L({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const add = (g, m, shadow) => { const q = new THREE.Mesh(g, m); q.matrixAutoUpdate = false; if (hi) { q.receiveShadow = true; q.castShadow = !!shadow; } scene.add(q); return q; };
  add(gp, mGrass); const wet = wetDay ? new Wet(scene, tier, mirror) : null, soak = m => wet ? wet.soak(m) : m; add(road.done(), soak(L({ map: asphalt }))); add(grass.done(), wetDay && town ? soak(L({ map: turf })) : mGrass); add(solid.done(), mSolid); add(paint.done(), mPaint).renderOrder = 2;
  add(wear.done(), new THREE.MeshLambertMaterial({ map: rubber, opacity: wetDay ? .3 : 1, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  if (fence.p.length) { const ft = tex(canvas(64, 64, (g, w) => { g.clearRect(0, 0, w, w); g.strokeStyle = 'rgba(196,203,209,.5)'; g.lineWidth = 1.2; for (let k = -64; k < 128; k += 16) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + 64, 64); g.moveTo(k + 64, 0); g.lineTo(k, 64); g.stroke(); } g.fillStyle = 'rgba(190,198,205,.9)'; g.fillRect(0, 0, 64, 3); }), true, 4), m = add(fence.done(), new THREE.MeshLambertMaterial({ map: ft, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.receiveShadow = false; m.renderOrder = 6; }
  const aid = add(line.done(), new THREE.MeshBasicMaterial({ opacity: .62, vertexColors: true, map: chalk, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); aid.renderOrder = 2; aid.visible = race.showLine !== false;

  /* light */
  const sun = new THREE.DirectionalLight(pal.sun, pal.sunI), dir = new THREE.Vector3(...pal.dir).normalize(); sun.position.copy(dir).multiplyScalar(120); scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(pal.hemi, pal.gnd, pal.hemiI));
  if (hi) { sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = c.bottom = -65; c.right = c.top = 65; c.near = 1; c.far = 320; sun.shadow.bias = -.0006; sun.shadow.normalBias = .05; }

  /* sky, hills, clouds */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2600, 24, 14), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color(pal.top) }, b: { value: new THREE.Color(pal.low) }, s: { value: dir }, k: { value: new THREE.Color(pal.sun) } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b,s,k;varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(b,a,pow(min(h*1.7,1.),.62));float q=max(dot(n,s),0.);c+=k*(pow(q,900.)*1.5+pow(q,14.)*.16);gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
  sky.renderOrder = -10; scene.add(sky);
  const hills = new Geo(); pal.hill.forEach((hc, k) => { const col = lin(hc), r = 1500 + k * 420, m = env === 'hills' ? 200 : 120, tall = env === 'hills' ? 3.2 : env === 'coast' ? .55 : 1, y = q => tall * (40 + k * 70 + 62 * Math.sin(q * 3 + k * 2) * Math.sin(q * 5 + k) + 34 * Math.sin(q * 11 + k * 4) + (env === 'hills' ? 26 : 14) * Math.abs(Math.sin(q * 23))); for (let i = 0; i < m; i++) { const a = i / m * 6.2832, b = (i + 1) / m * 6.2832, p = (q, h) => [Math.cos(q) * r, h, Math.sin(q) * r]; hills.quad(p(a, -20), p(b, -20), p(b, y(b)), p(a, y(a)), col, null, up); } });
  const hm = new THREE.Mesh(hills.done(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); scene.add(hm); hm.renderOrder = -8;
  const puff = tex(canvas(256, 128, (g, w, h) => { for (let i = 0; i < 70; i++) { const x = 40 + Math.random() * 176, y = 82 - Math.random() * 46 * (1 - Math.abs(x - 128) / 105), r = 7 + Math.random() * 20, q = g.createRadialGradient(x, y, 0, x, y, r), v = 200 + Math.max(0, 82 - y) * 1.2 | 0; q.addColorStop(0, `rgba(${v},${v},${v},.34)`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); } }), false);
  const cg = new Geo(); for (let i = 0; i < (race.time === 'overcast' ? 30 : 17); i++) { const a = R() * 6.283, r = 1900, y = 260 + R() * R() * 900, w = 260 + R() * 420, h = w * (.2 + R() * .12), c = [Math.cos(a) * r, y, Math.sin(a) * r], s = [-Math.sin(a) * w, 0, Math.cos(a) * w]; cg.quad([c[0] - s[0], y - h, c[2] - s[2]], [c[0] + s[0], y - h, c[2] + s[2]], [c[0] + s[0], y + h, c[2] + s[2]], [c[0] - s[0], y + h, c[2] - s[2]], [1, 1, 1]); }
  const clouds = new THREE.Mesh(cg.done(), new THREE.MeshBasicMaterial({ map: puff, color: pal.cloud, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, opacity: pal.cloudO })); clouds.renderOrder = -9; scene.add(clouds);

  /* trees */
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), W = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color();
  const inst = (geo, mat, list, shadow) => { if (!list.length) return null; const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((o, i) => { m.setMatrixAt(i, M.compose(V.set(o.x, o.y || 0, o.z), Q.setFromAxisAngle(Y, o.r || 0), W.set(o.s || 1, o.sy || o.s || 1, o.sz || o.s || 1))); if (o.c) m.setColorAt(i, C.set(o.c)); }); m.computeBoundingSphere(); if (hi) { m.castShadow = shadow; m.receiveShadow = false; } m.matrixAutoUpdate = false; scene.add(m); return m; };
  const trunk = lin('#5b4636'), pine = new Geo(), round = new Geo(), shade = (g, y0, y1) => { const P = g.p, C = g.c; for (let i = 0; i < P.length; i += 3) if (C[i] > .99) { const v = .42 + .58 * Math.max(0, Math.min(1, (P[i + 1] - y0) / (y1 - y0))); C[i] = C[i + 1] = C[i + 2] = v; } return g; };
  const blob = (r, x, y, z, d = 1) => { const g = new THREE.IcosahedronGeometry(r, d), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const a = P.getX(i), b = P.getY(i), c = P.getZ(i), k = 1 + .16 * Math.sin(a * 5.1 + x * 3) * Math.cos(b * 4.3 + z) + .1 * Math.sin(c * 7 + y); P.setXYZ(i, a * k, b * k * .86, c * k); } const N = g.attributes.normal; for (let i = 0; i < P.count; i++) { const l = Math.hypot(P.getX(i), P.getY(i), P.getZ(i)) || 1; N.setXYZ(i, P.getX(i) / l, P.getY(i) / l, P.getZ(i) / l); } return g.translate(x, y, z); };
  pine.add(new THREE.CylinderGeometry(.16, .3, 1.8, 5).translate(0, .9, 0), trunk); for (const [r, h, y] of [[2, 2.7, 2.7], [1.7, 2.6, 4.2], [1.3, 2.4, 5.7], [.85, 2.3, 7.1]].slice(low ? 1 : 0)) pine.add(new THREE.ConeGeometry(r, h, 8, 1, true).translate(0, y, 0), [1, 1, 1]); shade(pine, 1.2, 8);
  round.add(new THREE.CylinderGeometry(.18, .36, 2.6, 6).translate(0, 1.3, 0), trunk); for (const b of [[1.9, 0, 4.1, 0], [1.45, 1.35, 3.5, .5], [1.4, -1.2, 3.7, .7], [1.35, .2, 3.5, -1.3], [1.35, .3, 5.4, .2]].slice(0, low ? 3 : 5)) round.add(blob(...b), [1, 1, 1]); shade(round, 2.1, 6.2);
  const dense = { country: 1, town: .55, forest: 1.9, coast: .5, hills: .95 }[env], T = [[], []], want = (low ? 210 : hi ? 620 : 400) * dense | 0, greens = wetDay ? ['#26382b', '#223327', '#2e4232', '#293b2c'] : race.time === 'dusk' ? ['#35574f', '#2f4d4c', '#40625a', '#3a5a4a'] : race.time === 'sunset' ? ['#7d7a3c', '#6d7038', '#94803f', '#5f6a38'] : env === 'forest' ? ['#3f6237', '#34552f', '#4d6d3c', '#3c5a3a'] : ['#567a37', '#4a6d33', '#688a40', '#3f6233'];
  const seaZ = bz1 + 74, spots = [], cut = env === 'forest' ? -1.5 : -.1; for (let k = 0; k < 12000 && T[0].length + T[1].length < want; k++) { let x = bx0 - 170 + R() * (bx1 - bx0 + 340), z = bz0 - 170 + R() * (bz1 - bz0 + 340); const side = R() < .62; if (side) { const i = R() * n | 0, q = R() < .5 ? -1 : 1, p = at(i, q * ((q > 0 ? t.lr[i] : t.ll[i]) + 7 + R() * R() * 60), 0); x = p[0]; z = p[2]; } if (env === 'coast' && z > seaZ - 26) continue; if (!side && Math.sin(x * .021 + 2) + Math.sin(z * .024 + 1) + Math.sin((x + z) * .012) < cut + R() * .8) continue; const d = near(x, z); if (d < 18.5) continue; const p = env === 'forest' || env === 'hills' ? R() < .82 : Math.sin(x * .006) + Math.cos(z * .007) > .7; T[p ? 0 : 1].push({ x, z, r: R() * 6.28, s: .85 + R() * .8, c: greens[R() * 4 | 0] }); }
  const keep = (x, z, r) => T.forEach((l, k) => { T[k] = l.filter(o => (o.x - x) ** 2 + (o.z - z) ** 2 > r * r); });

  /* houses with lit windows */
  const wallTex = canvas(128, 128, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { g.fillStyle = '#4b5a70'; g.fillRect(15 + x * 39, 12 + y * 40, 20, 25); g.fillStyle = '#e9e6dc'; g.fillRect(12 + x * 39, 37 + y * 40, 26, 3); } });
  const winGlow = canvas(128, 128, (g, w) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, w); g.fillStyle = '#ffce7a'; [[0, 0], [2, 0], [1, 1], [2, 1], [0, 2]].forEach(([x, y]) => g.fillRect(15 + x * 39, 12 + y * 40, 20, 25)); });
  const nH = { country: 16, town: 120, forest: 5, coast: 34, hills: 10 }[env] * (low ? .5 : 1), H = []; for (let k = 0; k < 4000 && H.length < nH; k++) { const i = R() * n | 0, s = R() < .5 ? -1 : 1, lim = s > 0 ? t.lr[i] : t.ll[i], o = env === 'town' ? lim + 9 + R() * 5 : 34 + R() * 26, p = at(i, s * o, 0), sz = 7 + R() * 4; if ((env === 'town' && (i * t.ds < 70 || i * t.ds > t.len - 110)) || (env === 'coast' && p[2] > seaZ - 20) || near(p[0], p[2]) < (env === 'town' ? lim + 6.5 : 30) || H.some(h => (h.x - p[0]) ** 2 + (h.z - p[2]) ** 2 < 150)) continue; H.push({ x: p[0], z: p[2], r: Math.atan2(t.tx[i], t.tz[i]), s: sz, sy: env === 'town' ? 8 + R() * 6 : 5 + R() * 4, sz: sz + 2, c: (env === 'coast' ? ['#eae6da', '#f0ece2', '#dfe3e2', '#e9dcc6'] : ['#cdb893', '#bd8f76', '#cfc6b3', '#a9907a', '#c9ad78', '#b7a99a'])[R() * 4 | 0] }); keep(p[0], p[2], 9); }
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), roof = new THREE.ConeGeometry(.82, .5, 4, 1).rotateY(Math.PI / 4).translate(0, .25, 0);
  inst(box, new THREE.MeshLambertMaterial({ map: tex(wallTex, false), emissive: '#ffffff', emissiveMap: tex(winGlow, false), emissiveIntensity: pal.lit }), H, true);
  inst(roof, new THREE.MeshLambertMaterial({ flatShading: true }), H.map(h => ({ ...h, y: h.sy, sy: 6, c: ['#8e4636', '#7a3f35', '#54565c'][h.s * 7 % 3 | 0] })), true);

  /* grandstands and crowd */
  const stand = new Geo(), fans = [], slab = lin('#9fa2a4'), steel = lin('#4c535c'), roofC = lin('#d5d9dc');
  const place = (i, s, len) => {
    const lim = Math.max(t.lr[i], t.ll[i]); if (t.h[i] > .3) return; const mid = at(i, s * (lim + 10), 0); if (near(mid[0], mid[2]) < 15) return; const back = at(i, s * (lim + 19), 0); if (near(back[0], back[2]) < 21) return;
    const m = new THREE.Matrix4().makeRotationY(Math.atan2(s * -t.tz[i], s * t.tx[i])).setPosition(...at(i, s * (lim + 3), 0)), P = new THREE.Vector3();
    for (let r = 0; r < 6; r++) { stand.box(0, .7 + r * .75, r * 1.5, len, 1.4 + r * 1.5 > 0 ? .75 : 0, 1.6, slab, m); for (let k = 0; k < len / .85; k++) if (R() < (low ? .4 : .78)) { P.set(-len / 2 + .5 + k * .85, 1.05 + r * .75, r * 1.5).applyMatrix4(m); fans.push({ x: P.x, y: P.y, z: P.z, r: Math.atan2(s * -t.tz[i], s * t.tx[i]), s: .9 + R() * .25, c: ['#b3282e', '#d8dadb', '#28406e', '#d9a520', '#2e2f34', '#e2e0d6', '#7b8a94', '#c8622d'][R() * 8 | 0] }); } }
    stand.box(0, 2.2, 9.4, len, 4.4, .3, steel, m); stand.box(0, 9, 5, len + 2, .3, 11, roofC, m); for (let k = 0; k <= 4; k++) stand.box(-len / 2 + k * len / 4, 5.6, 9.4, .3, 6.8, .3, steel, m); keep(mid[0], mid[2], len * .7 + 6);
  };
  place((n - Math.round(26 / t.ds)) % n, -1, 58); place((n - Math.round(30 / t.ds)) % n, 1, 40);
  { const slow = [...t.v.keys()].sort((a, b) => t.v[a] - t.v[b]), got = [0]; for (const i of slow) { if (got.length > 4) break; if (got.some(g => Math.min(Math.abs(g - i), n - Math.abs(g - i)) * t.ds < 160)) continue; got.push(i); place((i + n - 12) % n, curv[i] > 0 ? -1 : 1, 30); } }
  if (stand.p.length) add(stand.done(), mSolid, true);
  const fan = new Geo(); fan.box(0, .4, 0, .5, .8, .35, [1, 1, 1]); fan.add(new THREE.IcosahedronGeometry(.2, 0).translate(0, 1, 0), lin('#e8b48c'));
  const uT = { value: 0 }, mf = L(); mf.onBeforeCompile = s => { s.uniforms.uT = uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y+=max(0.,sin(uT*7.+instanceMatrix[3][0]*1.7+instanceMatrix[3][2]))*.22;'); };
  inst(fan.done(), mf, fans, false);


  /* gantry with the start lights */
  const gan = new Geo(), W0 = Math.max(t.ll[0], t.lr[0]) + .9, face = new THREE.Matrix4().makeRotationY(Math.atan2(t.tx[0], t.tz[0])).setPosition(...at(0, 0, 0)), lead = 7;
  for (const s of [-1, 1]) gan.box(s * W0, 3.9, lead, .5, 7.8, .5, steel, face); for (const y of [7.2, 8.9]) for (const z of [-.45, .45]) gan.box(0, y, lead + z, W0 * 2 + .5, .14, .14, steel, face); for (let k = 0; k < W0; k++) { const x = -W0 + 1 + k * 2; gan.box(x, 8.05, lead, .1, 1.7, .1, steel, face); gan.add(new THREE.BoxGeometry(.09, 2.55, .09).rotateZ(k & 1 ? .87 : -.87).translate(x + 1, 8.05, lead - .45).applyMatrix4(face), steel); } gan.box(0, 6.1, lead - .05, 6.4, .9, .35, lin('#22242b'), face);
  add(gan.done(), mSolid, true);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 1.5), new THREE.MeshBasicMaterial({ map: tex(canvas(1024, 134, (g, w, h) => { g.fillStyle = '#123a8c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = '700 104px "Barlow Condensed",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(race.name, w / 2, h / 2 + 8, w - 60); }), false) }));
  sign.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI)); sign.position.set(0, 8.05, lead - .56); sign.updateMatrix(); sign.applyMatrix4(face); scene.add(sign);
  const lamps = new THREE.InstancedMesh(new THREE.CircleGeometry(.36, 16).rotateY(Math.PI), new THREE.MeshBasicMaterial(), 5); for (let k = 0; k < 5; k++) { lamps.setMatrixAt(k, M.makeTranslation((k - 2) * -1.15, 6.1, lead - .26).premultiply(face)); lamps.setColorAt(k, C.set('#3b1d22')); } scene.add(lamps); lamps.computeBoundingSphere();

  /* pit building, light poles, marshals, tyre walls, braking boards */
  const pit = new Geo(), glass = lin('#1f2a36'), shell = lin('#d9dcdd'), accent = lin('#123a8c'), blockAt = (i, s, off) => new THREE.Matrix4().makeRotationY(Math.atan2(s * -t.tz[i], s * t.tx[i])).setPosition(...at(i, s * off, 0)), i0 = (n - Math.round(14 / t.ds)) % n;
  for (const len of [84, 60, 36]) { const off = t.lr[i0] + 12, ok = [-.5, -.25, 0, .25, .5].every(f => { const p = new THREE.Vector3(f * len, 0, 6).applyMatrix4(blockAt(i0, 1, off)); return near(p.x, p.z, 1) > t.lr[i0] + 5; }); if (!ok || env === 'none') continue;
    const m = blockAt(i0, 1, off), B = (...a) => pit.box(...a, m); B(0, 2, 5, len, 4, 10, shell); B(0, 5.6, 5.4, len - 2, 3.2, 9, glass); B(0, 7.5, 4.6, len + 3, .5, 12.5, shell); B(0, 4.1, -.6, len, .3, 2.4, accent); for (let k = 0; k < len / 6 - 1; k++) { const x = -len / 2 + 6 + k * 6; B(x, 1.6, -.03, 4.2, 3, .2, glass); B(x + 3, 5.6, .85, .25, 3.2, .2, shell); } B(-len / 2 + 6, 10, 6, 8, 5, 7, shell); B(-len / 2 + 6, 10.8, 6, 8.3, 2, 7.3, glass); B(-len / 2 + 6, 12.8, 6, 9.2, .4, 8.2, accent); for (let k = 0; k < len / 9; k++) B(-len / 2 + 5 + k * 9, .7, -7.5, 1.6, 1.4, .5, k & 1 ? accent : shell); { const c = new THREE.Vector3(0, 0, 5).applyMatrix4(m); keep(c.x, c.z, len * .56 + 4); } break; }
  const poles = []; if (wetDay) for (let i = 0, q = 0; i < n - 4; i += lampAt, q++) { const s = q & 1 ? 1 : -1, L = (s > 0 ? t.lr[i] : t.ll[i]) + 1.2, m = blockAt(i, s, L), P = new THREE.Vector3(0, 0, 3).applyMatrix4(m); if (near(P.x, P.z, 1) < L - 1) continue; pit.box(0, 6.5, .6, .24, 13, .24, steel, m); pit.box(0, 13, 0, 3.6, .9, .2, lin('#3b3f45'), m); for (const x of [-1.2, 0, 1.2]) poles.push(new THREE.Vector3(x, 13, -.35).applyMatrix4(m)); }
  else if (env === 'town' || race.time === 'dusk') for (let i = 6; i < n; i += Math.round(42 / t.ds)) { const s = (i / 14 | 0) & 1 ? 1 : -1, L = (s > 0 ? t.lr[i] : t.ll[i]) + .9, m = blockAt(i, s, L); if (t.h[i] > .3) continue; pit.box(0, 3.6, 0, .16, 7.2, .16, steel, m); pit.box(0, 7.2, -1.1, .14, .12, 2.4, steel, m); poles.push(new THREE.Vector3(0, 7.1, -2.1).applyMatrix4(m)); }
  const tyres = [], orange = lin('#e0661f'), zones = [];
  for (const [k, sg] of t.cn) { const s = sg > 0 ? -1 : 1; if (Math.abs(curv[k]) < 1 / 85 || t.h[k] > .3) continue; for (let o = -7; o <= 7; o++) { const i = (k + o + n) % n, L = (s > 0 ? t.lr[i] : t.ll[i]) - .42; if (L < HALF + 1.6) continue; for (let r = 0; r < 3; r++) { const p = at(i, s * L, .02 + r * .27); tyres.push({ x: p[0], y: p[1], z: p[2], c: (o + 8 >> 1) & 1 ? '#26272b' : r === 1 ? '#c4242f' : '#e6e4de' }, { x: p[0] + t.tx[i] * 1.1, y: p[1], z: p[2] + t.tz[i] * 1.1, c: (o + 8 >> 1) & 1 ? '#26272b' : r === 1 ? '#c4242f' : '#e6e4de' }); } } const i = (k + 11) % n, L = (s > 0 ? t.lr[i] : t.ll[i]) + 2.4, m = blockAt(i, s, L); if (near(...[0, 2].map(q => at(i, s * L, 0)[q]), 1) > HALF + 3 && t.h[i] < .3) { pit.box(0, 1.2, 0, 2.2, 2.4, 1.8, orange, m); pit.box(0, 1.6, -.92, 1.5, .8, .05, glass, m); } }
  if (tyres.length) inst(new THREE.CylinderGeometry(.42, .42, .26, 9).translate(0, .13, 0), new THREE.MeshLambertMaterial(), tyres, true);
  if (pit.p.length) add(pit.done(), mSolid, true);
  if (poles.length && pal.lit > .5) { const g = new THREE.BufferGeometry().setFromPoints(poles), c = tex(canvas(64, 64, (g, w) => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,240,205,1)'); q.addColorStop(wetDay ? .07 : .2, wetDay ? 'rgba(235,240,255,.3)' : 'rgba(255,214,140,.6)'); if (wetDay) q.addColorStop(.35, 'rgba(210,225,255,.06)'); q.addColorStop(1, wetDay ? 'rgba(200,220,255,0)' : 'rgba(255,200,120,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w); }), false); const p = new THREE.Points(g, new THREE.PointsMaterial({ map: c, size: wetDay ? 5.5 : 6, color: wetDay ? new THREE.Color(2.1, 2.3, 2.6) : '#ffffff', fog: !wetDay, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); p.layers.enable(1); p.renderOrder = 7; scene.add(p); }

  /* advertising boards, driver names and the 150 / 100 / 50 markers share one texture */
  const cheer = race.cars.filter(c => !c.bot).concat(race.cars.filter(c => c.bot)).slice(0, 5), rows = 16, atlas = tex(canvas(low ? 512 : 1024, low ? 1024 : 2048, (g, w, h) => { const H = h / rows; for (let k = 0; k < rows; k++) { const y = k * H; if (k >= 13) { g.fillStyle = '#f2f0ea'; g.fillRect(0, y, w, H); g.fillStyle = '#17181c'; g.font = `800 ${H * .95}px "Barlow Condensed",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(['150', '100', '50'][k - 13], w / 8, y + H * .56, w / 4 - 10); continue; } const q = k < 8 ? SPONSORS[k] : [cheer[(k - 8) % cheer.length].name.toUpperCase(), COLORS[cheer[(k - 8) % cheer.length].color], '#17181c']; g.fillStyle = q[1]; g.fillRect(0, y, w, H); g.fillStyle = q[2]; g.font = `800 ${H * .74}px "Barlow Condensed",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(q[0], w / 2, y + H * .55, w - 40); } }), false, 8), bb = new Geo();
  const board = (row, w, h, m, u1 = 1) => { const a = new THREE.PlaneGeometry(w, h).applyMatrix4(m), U = a.attributes.uv; for (let q = 0; q < 4; q++) U.setXY(q, U.getX(q) * u1, 1 - (row + 1 - U.getY(q)) / rows); bb.add(a, [1, 1, 1]); };
  const wallBoard = (i, s, row) => { i = (i + n) % n; const L = (s > 0 ? t.lr[i] : t.ll[i]) + .55, p = at(i, s * L, 0); if (t.h[i] > .3 || near(p[0], p[2], 1) < L - 1.2) return; board(row, 7.6, .95, new THREE.Matrix4().makeRotationY(Math.atan2(s * -t.tz[i], s * t.tx[i]) + Math.PI).setPosition(p[0], 1.36, p[2])); };
  const pitch = Math.round(8 / t.ds); let ad = R() * 8 | 0; for (let k = -10; k < 9; k++) { wallBoard(k * pitch, -1, (ad + (k + 10 >> 1)) % 8); if (Math.abs(k) > 5) wallBoard(k * pitch, 1, (ad + k + 12) % 13); }
  for (const [k, sg] of t.cn) for (let o = -3; o <= 3; o++) wallBoard(k + 6 + o * pitch, sg > 0 ? -1 : 1, (ad + k + (o >> 1) + 9) % 13);
  for (let i = 0; i < n; i++) if (t.brake[i] && !t.brake[(i + 1) % n]) { let j = i; while (t.brake[(j - 1 + n) % n] && i - j < 80) j--; if (t.v[(j + n) % n] - t.v[i] < 16) continue; [150, 100, 50].forEach((d, q) => { const k = ((i - Math.round(d / t.ds)) % n + n) % n, s = 1, L = t.lr[k] - .5, p = at(k, s * L, 0), m = new THREE.Matrix4().makeRotationY(Math.atan2(t.tx[k], t.tz[k]) + Math.PI).setPosition(p[0], p[1] + 1.55, p[2]); board(13 + q, 1.5, 1.05, m, .25); }); }
  if (bb.p.length) { const m = new THREE.Mesh(bb.done(), new THREE.MeshLambertMaterial({ map: atlas, side: THREE.DoubleSide })); m.matrixAutoUpdate = false; m.receiveShadow = hi; scene.add(m); }

  /* what makes each place itself */
  if (env === 'coast') { const sand = new THREE.Mesh(new THREE.PlaneGeometry(4200, 46).rotateX(-Math.PI / 2).translate(gx, -.045, seaZ + 6), new THREE.MeshLambertMaterial({ color: wetDay ? '#3c3b3b' : night ? '#6f6d70' : '#cdb98c', map: turf })); sand.geometry.attributes.uv.array.forEach((v, i, a) => { a[i] = v * (i & 1 ? 3 : 280); }); const sea = new THREE.Mesh(new THREE.PlaneGeometry(4200, 2000).rotateX(-Math.PI / 2).translate(gx, -.03, seaZ + 1024), new THREE.MeshPhongMaterial({ color: pal.sea, shininess: 90, specular: '#9fb4bd' })); scene.add(sand, sea);
    const boats = new Geo(); for (let k = 0; k < 9; k++) { const x = bx0 - 120 + R() * (bx1 - bx0 + 240), z = seaZ + 90 + R() * 240, m = new THREE.Matrix4().makeRotationY(R() * 6).setPosition(x, 0, z); boats.box(0, .5, 0, 2.2, 1.2, 7, white, m); boats.box(0, 5, 0, .15, 9, .15, steel, m); const a = new THREE.Vector3(0, 1.4, .3).applyMatrix4(m), b = new THREE.Vector3(0, 9, .2).applyMatrix4(m), c = new THREE.Vector3(0, 1.4, 3.4).applyMatrix4(m); for (const o of [[a, b, c], [a, c, b]]) boats.tri(...o.map(v => v.toArray()), [0, .4, .9], lin('#f3efe4'), [0, 0], [0, 0], [0, 0]); } add(boats.done(), mSolid); }
  if (env === 'hills' || env === 'coast') { const rk = []; for (let k = 0; k < 900 && rk.length < (low ? 40 : 110); k++) { const x = bx0 - 140 + R() * (bx1 - bx0 + 280), z = bz0 - 140 + R() * (bz1 - bz0 + 280); if (near(x, z) < 21 || (env === 'coast' && Math.abs(z - seaZ) > 22)) continue; const s = .8 + R() * R() * (env === 'hills' ? 7 : 2.5); rk.push({ x, z, y: s * .2, r: R() * 6, s, sy: s * (.6 + R() * .5), sz: s, c: ['#86827a', '#77756f', '#97917f'][R() * 3 | 0] }); } inst(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ flatShading: true }), rk, true); }
  if (env === 'country') { const hay = []; for (let k = 0; k < 400 && hay.length < 34; k++) { const x = bx0 - 60 + R() * (bx1 - bx0 + 120), z = bz0 - 60 + R() * (bz1 - bz0 + 120); if (near(x, z) < 26) continue; hay.push({ x, z, r: R() * 6, c: '#c9ad62' }); } inst(new THREE.CylinderGeometry(.75, .75, 1.3, 12).rotateZ(Math.PI / 2).translate(0, .75, 0), new THREE.MeshLambertMaterial(), hay, true); }

  T.forEach((l, k) => inst((k ? round : pine).done(), L(), l, true));
  if (wet) { sun.layers.enable(1); scene.traverse(o => { if (o.isLight || o.isMesh || o.isPoints || o.isInstancedMesh) if (o !== wet.rain) o.layers.enable(1); }); for (const o of scene.children) if (o.geometry === gp || o.renderOrder === 2 || o.renderOrder === 6) o.layers.disable(1); scene.children.forEach(o => { if (o.material?.map === asphalt || o.material?.map === rubber || o.material?.map === turf) o.layers.disable(1); }); }
  let litWas = -1;
  return {
    scene, sun, pal, aid, wet,
    follow(p, cam) { sky.position.set(cam.position.x, 0, cam.position.z); hm.position.set(cam.position.x * .9 , 0, cam.position.z * .9); clouds.position.copy(sky.position); if (hi) { const q = 130 / 2048; const x = Math.round(p.x / q) * q, z = Math.round(p.z / q) * q; sun.target.position.set(x, p.y, z); sun.position.set(x + dir.x * 150, p.y + dir.y * 150, z + dir.z * 150); } },
    time(s) { uT.value = s; },
    lights(k) { if (k === litWas) return; litWas = k; for (let i = 0; i < 5; i++) lamps.setColorAt(i, C.set(k === 9 ? '#46f08c' : i < k ? '#ff2a3c' : '#3b1d22')); lamps.instanceColor.needsUpdate = true; },
    shadows(on) { sun.castShadow = on && hi; },
    dispose() { wet?.dispose(); scene.traverse(o => { o.geometry?.dispose(); if (o.material) { for (const k of ['map', 'emissiveMap']) o.material[k]?.dispose(); o.material.dispose(); } o.shadow?.map?.dispose(); if (o.isInstancedMesh) o.dispose(); }); },
  };
}
