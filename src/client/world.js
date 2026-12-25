// Builds the 3D circuit. Everything static is merged or instanced so a whole
// race is roughly 60 draw calls, which is what keeps phones smooth.
import * as THREE from 'three';
import { HALF, COLORS } from '../shared/const.js';
import { Wet } from './wet.js';
import * as T3 from './tex.js';
import { air, sky as skyDome, horizon } from './sky.js';
import { flora } from './flora.js';

// top/low: sky overhead and at the horizon. cover: how much cloud. glow: how hard the haze burns towards the sun.
const PAL = {
  day:      { top: '#2a68b8', low: '#b9cfdc', tint: '#fff8e6', road: '#ffffff', sun: '#fff0d4', sunI: 4.3, hemi: '#bcd2ee', gnd: '#6d6a52', hemiI: .95, dir: [-.62, .56, .42], hill: ['#64786c', '#7f97a6'], grove: '#4d5f3c', fog: [60, 1250], cloud: '#ffffff', cloudD: '#8fa3b8', cover: .5, glow: .22, glowC: '#ffe9c4', disc: 1, lit: 0, sea: '#2c6f86', exp: .92 },
  sunset:   { top: '#2f66a8', low: '#dcc8b0', tint: '#fff6de', road: '#ffffff', sun: '#ffcf9c', sunI: 5.2, hemi: '#a9c0ea', gnd: '#7b6a52', hemiI: .85, dir: [-.86, .27, .43], hill: ['#6d6a6c', '#a08c8a'], grove: '#5f6240', fog: [40, 1000], cloud: '#ffe3c8', cloudD: '#8d8ea6', cover: .52, glow: .62, glowC: '#ffbd7c', disc: 1, lit: .7, sea: '#5b7688', exp: .9 },
  overcast: { top: '#75828d', low: '#b9c1c4', tint: '#eaf0ea', road: '#eef2f6', sun: '#e4ebf0', sunI: 1.1, hemi: '#d0dae2', gnd: '#6a6a60', hemiI: 1.9, dir: [-.3, .85, .3], hill: ['#717f7e', '#96a1a4'], grove: '#4c5a46', fog: [40, 800], cloud: '#d6dce0', cloudD: '#7c8890', cover: .93, glow: .06, glowC: '#ffffff', disc: 0, lit: .35, sea: '#56707a', exp: 1 },
  dusk:     { top: '#0e1738', low: '#6d5f8e', tint: '#8f9fc8', road: '#aab2cc', sun: '#a9b8f5', sunI: 1.5, hemi: '#8f99c4', gnd: '#474b5a', hemiI: 1.5, dir: [.5, .55, -.5], hill: ['#2d3354', '#4b456f'], grove: '#27324a', fog: [60, 1000], cloud: '#9d86ad', cloudD: '#2c3258', cover: .55, glow: .25, glowC: '#ff9d7d', disc: 0, lit: 1.6, sea: '#2a3f66', exp: 1.2 },
  rain:     { top: '#0b0e12', low: '#2b3138', tint: '#6f7f78', road: '#8b929c', sun: '#dfe9f7', sunI: 2.1, hemi: '#93a2b6', gnd: '#3a3e43', hemiI: 1.25, dir: [-.35, .85, .3], hill: ['#1b2025', '#22282e'], grove: '#141a18', fog: [10, 380], cloud: '#2a3037', cloudD: '#14181d', cover: .95, glow: .05, glowC: '#9fb2c8', disc: 0, lit: 2.2, sea: '#141c22', exp: 1.5 },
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
  const N = low ? 256 : 512, std = !low, hiN = hi, gl = new THREE.Color(pal.glowC), dirV = new THREE.Vector3(...pal.dir).normalize(); air(dirV.toArray(), [gl.r, gl.g, gl.b], pal.glow);
  const uMac = { value: T3.macro() }, uHist = { value: T3.history(low) };
  // Ground of any kind: a close-up texture, the same one again much bigger, and slow drifts of tone, so nothing repeats in sight.
  // uv is in metres. tile: metres per repeat. amt: how patchy. hist: use the road's own history sheet.
  const ground = (T, tile, { amt = 1, rough = .95, hist = false, bump = 1, ...o } = {}) => {
    const m = hiN ? new THREE.MeshStandardMaterial({ vertexColors: true, map: T.map, normalMap: T.nrm, normalScale: new THREE.Vector2(bump, bump), roughness: rough, metalness: 0, envMapIntensity: .55, ...o }) : new THREE.MeshLambertMaterial({ vertexColors: true, map: T.map, ...o });
    m.onBeforeCompile = s => { s.uniforms.uMac = uMac; s.uniforms.uHist = uHist; const k = (1 / tile).toFixed(5);
      s.vertexShader = s.vertexShader.replace('#include <uv_vertex>', `#include <uv_vertex>\nvM=uv;vMapUv=uv*${k};${hiN ? `vNormalMapUv=uv*${k};` : ''}`).replace('void main() {', 'varying vec2 vM;\nvoid main() {');
      s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform sampler2D uMac,uHist;varying vec2 vM;\nvoid main() {').replace('#include <map_fragment>', `{vec3 a=texture2D(map,vMapUv).rgb;${low ? '' : 'a=mix(a,texture2D(map,vMapUv*.31+vec2(.37,.11)).rgb,.3+.35*smoothstep(8.,70.,length(vFogV)));'}
        ${low ? `a*=mix(1.,.55+.9*texture2D(uMac,vM*.013).b,${amt.toFixed(2)});` : `vec4 p=texture2D(uMac,vM*.0061),q=texture2D(uMac,vM*.043+.4);a*=mix(1.,(.58+.84*p.r)*(.72+.56*q.g),${amt.toFixed(2)});`}${hist ? 'a*=pow(texture2D(uHist,vec2(vM.x/16.5+.5,vM.y/52.)).rgb*1.98,vec3(1.35));' : ''}diffuseColor.rgb*=a;}`); if (hiN && bump) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nonPerturbedNormal,smoothstep(10.,90.,length(vFogV))));'); };
    m.customProgramCacheKey = () => 'g' + tile + amt + hist + bump; return m;
  };
  const solidMat = (T, o = {}) => { const m = hiN ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85, envMapIntensity: .6, ...o }) : new THREE.MeshLambertMaterial({ vertexColors: true, side: o.side || THREE.FrontSide }); if (T) { m.map = T.map; if (hiN && T.nrm) m.normalMap = T.nrm; } return m; };
  const rubber = tex(canvas(64, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x / w, lane = Math.exp(-(((u - .3) / .12) ** 2)) + Math.exp(-(((u - .7) / .12) ** 2)), k = (y * w + x) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 9; d.data[k + 3] = Math.min(150, lane * 92 * (.8 + Math.random() * .4) + 46 * Math.sin(Math.PI * u) ** 2); } g.putImageData(d, 0, 0); }));
  const chalk = tex(canvas(64, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = Math.min(x, w - 1 - x) / w, a = Math.min(1, e * 7) * (Math.random() < .2 ? .12 : .6 + Math.random() * .4), k = (y * w + x) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = a * 235; } g.putImageData(d, 0, 0); }));

  /* road, runoff, kerbs, walls — split into ~400 m chunks so long circuits cull what is behind you */
  const chunks = Math.max(1, Math.round(t.len / 400)), ch = i => Math.min(chunks - 1, Math.floor(i * chunks / n)), geos = () => Array.from({ length: chunks }, () => new Geo());
  const road = geos(), grass = geos(), trap = geos(), pave = geos(), solid = geos(), paintG = geos(), fence = geos(), white = lin('#eceae4'), dark = lin('#7d7f85'), conc = lin('#a9a8a2'), kerbA = lin('#f3f1ea'), kerbB = lin(race.color === 7 ? '#ff6b5e' : COLORS[race.color] || '#ff6b5e'), tintBy = q => lin('#' + new THREE.Color(pal.tint).multiply(new THREE.Color(q)).getHexString()), g1 = tintBy({ country: '#e9f2d8', town: '#e2e8d0', forest: '#c3d6ae', coast: '#fff3d2', hills: '#f1e6cc' }[env]), one = lin(pal.road), under = lin('#5f6066'), g2 = g1, gravel = tintBy('#ffffff'), metal = lin(night ? '#8c939c' : '#c3c8cc'), metalD = lin(night ? '#4e545b' : '#777d83'), kred = lin('#c4242f'), town = env === 'town';
  const open = new Uint8Array(n); for (let i = 0; i < n; i++) if (t.h[i] > 4) for (let j = 0; j < n; j++) if (t.h[i] - t.h[j] > 4 && (t.x[i] - t.x[j]) ** 2 + (t.z[i] - t.z[j]) ** 2 < 260) { open[i] = 1; break; }
  const up = [0, 1, 0], E = HALF - .3, KW = 1.25, kerbAt = i => Math.abs(curv[(i + n) % n]) > 1 / 120 || Math.abs(curv[(i + 4) % n]) > 1 / 120, sideOf = i => curv[i] > 0 ? 1 : -1;
  const tarW = lin(wetDay ? '#767c85' : '#ffffff'), rust = .0; void rust;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, c = ch(i), v0 = i * t.ds, v1 = (i + 1) * t.ds, lp0 = pool(i), lp1 = pool(j), kerb = kerbAt(i);
    // a ring segment between two offsets, uv in metres (across, along)
    const seg = (g, a0, y0, a1, y1, b0, z0, b1, z1, col, nn = up) => { const A = at(i, a0, y0), B = at(i, b0, z0), C = at(j, b1, z1), D = at(j, a1, y1), c0 = wetDay ? col.map(c => c * lp0) : col; if (b0 > a0 || b1 > a1) g.quad(A, B, C, D, c0, [[a0, v0], [b0, v0], [b1, v1], [a1, v1]], nn); else g.quad(B, A, D, C, c0, [[b0, v0], [a0, v0], [a1, v1], [b1, v1]], nn); };
    const W0 = t.w[i], W1 = t.w[j], E0 = W0 - .3, E1 = W1 - .3; seg(road[c], -E0, 0, -E1, 0, 0, 0, 0, 0, one); seg(road[c], 0, 0, 0, 0, E0, 0, E1, 0, one);
    for (const s of [-1, 1]) {
      const L0 = s > 0 ? t.lr[i] : t.ll[i], L1 = s > 0 ? t.lr[j] : t.ll[j], wallish = town || t.h[i] > .5 || t.h[j] > .5, kx = kerb ? KW : .12, k = W0 + kx, k1 = W1 + kx; void lp1;
      seg(paintG[c], s * E0, 0, s * E1, 0, s * (W0 - .1), 0, s * (W1 - .1), 0, white);
      if (kerb) { const kc = i & 1 ? white : kred, m = W0 + .62, m1 = W1 + .62; seg(paintG[c], s * (W0 - .1), 0, s * (W1 - .1), 0, s * m, .055, s * m1, .055, kc, [0, 1, 0]); seg(paintG[c], s * m, .055, s * m1, .055, s * k, .035, s * k1, .035, kc, [0, 1, 0]); if (!wallish) seg(paintG[c], s * k, .035, s * k1, .035, s * (k + .02), -.05, s * (k1 + .02), -.05, conc); }
      else seg(road[c], s * (W0 - .1), 0, s * (W1 - .1), 0, s * k, 0, s * k1, 0, one);
      if (wallish) seg(pave[c], s * k, 0, s * k1, 0, s * L0, 0, s * L1, 0, tarW);
      else {
        const g0 = t.gs[i] === s ? t.gk[i] : 0, g1k = t.gs[j] === s ? t.gk[j] : 0;
        if (g0 > .02 || g1k > .02) { const a0 = L0 - .7 - (L0 - .7 - W0 - 3) * g0, a1 = L1 - .7 - (L1 - .7 - W1 - 3) * g1k; seg(grass[c], s * k, 0, s * k1, 0, s * a0, 0, s * a1, 0, g1); seg(trap[c], s * a0, -.015, s * a1, -.015, s * (L0 - .7), -.015, s * (L1 - .7), -.015, gravel); seg(grass[c], s * (L0 - .7), 0, s * (L1 - .7), 0, s * (L0 + 1.2), 0, s * (L1 + 1.2), 0, g1); }
        else seg(grass[c], s * k, 0, s * k1, 0, s * (L0 + 1.2), 0, s * (L1 + 1.2), 0, g1);
      }
      const H = 1.0, o = open[i] || open[j], b0 = o ? -1.3 : -t.h[i] - .1, b1 = o ? -1.3 : -t.h[j] - .1;
      const up2 = (g, a0, y0, a1, y1, b0q, z0, b1q, z1, col) => { const A = at(i, s * a0, y0), B = at(i, s * b0q, z0), C = at(j, s * b1q, z1), D = at(j, s * a1, y1), u = [[v0, y0], [v0, z0 + Math.abs(b0q - a0)], [v1, z1 + Math.abs(b1q - a1)], [v1, y1]]; s > 0 ? g.quad(A, B, C, D, col, u.map(q => [q[0] / 3, q[1] / 3])) : g.quad(D, C, B, A, col, [u[3], u[2], u[1], u[0]].map(q => [q[0] / 3, q[1] / 3])); };
      if (wallish) { const pc = kerb && !town ? ((i >> 1) & 1 ? white : kred) : conc; up2(solid[c], L0, 0, L1, 0, L0, H, L1, H, pc); up2(solid[c], L0, H, L1, H, L0 + .35, H, L1 + .35, H, white); }
      if (wallish || o) up2(solid[c], L0 + .35, H, L1 + .35, H, L0 + .35, b0, L1 + .35, b1, conc);
    }
    const strip = (g, o0, u0, o1, u1, p0, q0, p1, q1, col) => g.quad(at(i, o0, u0), at(i, p0, q0), at(j, p1, q1), at(j, o1, u1), col);
    if (open[i] || open[j]) strip(solid[c], t.lr[i] + .35, -1.3, t.lr[j] + .35, -1.3, -t.ll[i] - .35, -1.3, -t.ll[j] - .35, -1.3, under);
    if (open[i] !== open[j]) { const k = open[i] ? j : i, a = at(k, -t.ll[k] - .35, -1.3), b = at(k, t.lr[k] + .35, -1.3), c2 = [b[0], -.1, b[2]], d = [a[0], -.1, a[2]]; solid[c].quad(a, b, c2, d, conc); solid[c].quad(b, a, d, c2, conc); }
  }
  /* steel barriers: two or three pressed beams on posts, with real curves in them so they catch the light */
  const railChunks = [], posts = [], beam = [[0, 0], [.03, .035], [.075, .085], [.12, .085], [.155, .03], [.17, .02], [.185, .03], [.22, .085], [.265, .085], [.31, .035], [.34, 0]].filter((_, k) => !low || k % 2 === 0), beams = low ? [.3] : [.12, .5, .88], solidAt = i => town || t.h[i] > .5;
  for (let c = 0; c < chunks; c++) {
    const railG = { p: [], n: [], c: [], u: [], x: [] }, q0 = Math.floor(c * n / chunks), q1 = Math.floor((c + 1) * n / chunks);
    for (const s of [-1, 1]) for (const b of low ? [.32, .68] : beams) { let prev = -1; for (let q = q0; q <= q1; q++) { const i = q % n; if (solidAt(i) || solidAt((i + 1) % n) && solidAt((i + n - 1) % n)) { prev = -1; continue; } const L = s > 0 ? t.lr[i] : t.ll[i], base = railG.p.length / 3, lp = wetDay ? pool(i) : 1; beam.forEach(([y, out], k) => { const p = at(i, s * (L + .09 - out), b + y); railG.p.push(...p); const a = beam[Math.max(0, k - 1)], z = beam[Math.min(beam.length - 1, k + 1)], dy = z[0] - a[0], dz = z[1] - a[1], l = Math.hypot(dy, dz); railG.n.push(t.tz[i] * s * dy / l, -dz / l * 1, -t.tx[i] * s * dy / l); const e = .72 + .28 * Math.min(1, (b + y) / .5); railG.c.push(metal[0] * e * lp, metal[1] * e * lp, metal[2] * e * lp); railG.u.push(q * t.ds / 4, (b + y) * .9); }); if (prev >= 0) for (let k = 0; k < beam.length - 1; k++) { const a = prev + k, c2 = base + k; s > 0 ? railG.x.push(a, c2, a + 1, c2, c2 + 1, a + 1) : railG.x.push(a, a + 1, c2, c2, a + 1, c2 + 1); } prev = base; } }
    if (railG.p.length) railChunks.push(railG);
  }
  for (let i = 0; i < n; i++) if (!solidAt(i) && (!low || i % 2 === 0)) for (const s of [-1, 1]) { const p = at(i, s * ((s > 0 ? t.lr[i] : t.ll[i]) + .2), 0); posts.push({ x: p[0], y: p[1], z: p[2], r: Math.atan2(t.tx[i], t.tz[i]), s: 1 }); }
  /* catch fencing: posts that lean in at the top, wherever cars leave the road fastest and along the start */
  const fpost = [], fenced = (i, s) => { if (open[i] || t.h[i] > .5) return false; const b = i * t.ds; return town || b < 170 || b > t.len - 260 || (t.gs[i] === s && t.gk[i] > .1); };
  if (!low) for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const j = (i + 1) % n, c = ch(i); if (!fenced(i, s) || !fenced(j, s)) continue; const L0 = (s > 0 ? t.lr[i] : t.ll[i]) + .55, L1 = (s > 0 ? t.lr[j] : t.ll[j]) + .55, u0 = i * t.ds / .55, u1 = (i + 1) * t.ds / .55; for (const [a, ya, b, yb, va, vb] of [[0, .3, 0, 3.7, 0, 6.2], [0, 3.7, -.75, 4.6, 6.2, 8.3]]) fence[c].quad(at(i, s * (L0 + a), ya), at(i, s * (L0 + b), yb), at(j, s * (L1 + b), yb), at(j, s * (L1 + a), ya), [1, 1, 1], [[u0, va], [u0, vb], [u1, vb], [u1, va]]); if (i % 2 === 0) { const p = at(i, s * L0, 0); fpost.push({ x: p[0], y: p[1], z: p[2], r: Math.atan2(s * -t.tz[i], s * t.tx[i]), s: 1 }); } }
  /* start line, grid boxes */
  const paint = new Geo();
  for (let r = 0; r < 2; r++) for (let k = 0; k < 12; k++) { const w = (E * 2) / 12, o = -E + k * w, f = r * .7, P = (off, a) => { const p = at(0, off, .02); return [p[0] + t.tx[0] * a, p[1], p[2] + t.tz[0] * a]; }; paint.quad(P(o, f), P(o + w, f), P(o + w, f + .7), P(o, f + .7), (k + r) & 1 ? white : lin('#2a2b30'), null, up); }
  for (let s = 0; s < 10; s++) {
    const back = 9 + s * 8 - 3, i = ((Math.round(-back / t.ds) % n) + n) % n, side = s % 2 ? 2.6 : -2.6, P = (o, a) => { const p = at(i, side + o, .02); return [p[0] + t.tx[i] * a, p[1], p[2] + t.tz[i] * a]; };
    paint.quad(P(-1.3, 0), P(1.3, 0), P(1.3, .16), P(-1.3, .16), white, null, up); for (const q of [-1.3, 1.14]) paint.quad(P(q, -1.3), P(q + .16, -1.3), P(q + .16, 0), P(q, 0), white, null, up);
  }
  /* the chalk line itself: ideal path, red where you should be braking */
  const wear = geos(); for (let i = 0; i < n; i++) { const j = (i + 1) % n, c = ch(i), w = 1.9, C = [1, 1, 1], q = k => Math.max(-t.w[k] + 2.1, Math.min(t.w[k] - 2.1, t.line[k])); wear[c].quad(at(i, q(i) - w, .012), at(i, q(i) + w, .012), at(j, q(j) + w, .012), at(j, q(j) - w, .012), C, [[0, i * .12], [1, i * .12], [1, i * .12 + .12], [0, i * .12 + .12]], up); }
  const line = geos(), lc = lin('#ffffff'), bc = lin('#ff3048');
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, c = ch(i), w = .13; if (i % 4 > 1) continue; line[c].quad(at(i, t.line[i] - w, .02), at(i, t.line[i] + w, .02), at(j, t.line[j] + w, .02), at(j, t.line[j] - w, .02), lc, [[0, i * .4], [1, i * .4], [1, i * .4 + .4], [0, i * .4 + .4]], up); }

  /* braking zones: a bar where to start, then arrows until you should be off the pedal */
  const stop = geos(), gap = Math.max(2, Math.round(7 / t.ds));
  for (let i = 0; i < n; i++) if (t.brake[(i + 1) % n] && !t.brake[i]) {
    let m = 1; while (t.brake[(i + m + 1) % n] && m < n / 2) m++; if (t.v[i] - t.v[(i + m) % n] < 7) continue;
    const early = Math.round(12 / t.ds), quad = (k, o0, a0, o1, a1, d) => { k = (k % n + n) % n; const f = Math.floor, P = (o, a) => { const q = k + a / t.ds, e = ((f(q) % n) + n) % n, x = q - f(q), A = at(e, o, .024), B = at((e + 1) % n, o, .024); return A.map((v, z) => v + (B[z] - v) * x); }; stop[ch(k)].quad(P(o0, a0), P(o1, a1), P(o1, a1 + d), P(o0, a0 + d), bc, [[0, 0], [1, 0], [1, 1], [0, 1]], up); };
    for (let q = -early; q < m; q += gap) { const k = ((i + q) % n + n) % n, l = Math.max(-t.w[k] + 2, Math.min(t.w[k] - 2, t.line[k])); if (q === -early) { quad(k, -t.w[k] + .5, 0, 0, 0, .7); quad(k, 0, 0, t.w[k] - .5, 0, .7); continue; } quad(k, l - 1.5, 0, l, 1.5, .8); quad(k, l, 1.5, l + 1.5, 0, .8); }
  }

  /* ground: one coarse grid with gentle colour drift */
  let bx0 = 1e9, bz0 = 1e9, bx1 = -1e9, bz1 = -1e9; for (let i = 0; i < n; i++) { bx0 = Math.min(bx0, t.x[i]); bx1 = Math.max(bx1, t.x[i]); bz0 = Math.min(bz0, t.z[i]); bz1 = Math.max(bz1, t.z[i]); }
  const gx = (bx0 + bx1) / 2, gz = (bz0 + bz1) / 2, gp = new THREE.PlaneGeometry(4600, 4600, 1, 1); gp.rotateX(-Math.PI / 2); gp.translate(gx, -.09, gz);
  { const P = gp.attributes.position, U = gp.attributes.uv, C = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { U.setXY(i, P.getX(i), P.getZ(i)); C.set(g1, i * 3); } gp.setAttribute('color', new THREE.BufferAttribute(C, 3)); }
  const L = o => new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
  const TA = T3.asphalt(N), TG = T3.turf(N), TC = T3.concrete(N), mGrass = ground(TG, 3.1, { bump: .8 }), mSolid = solidMat(null), mWall = solidMat(TC, { roughness: .92 }), mPaint = L({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const add = (g, m, shadow, parent = scene) => { const q = new THREE.Mesh(g, m); q.matrixAutoUpdate = false; if (hi) { q.receiveShadow = true; q.castShadow = !!shadow; } parent.add(q); return q; };
  const addChunks = (list, m, shadow, order, parent = scene) => { for (const g of list) if (g.p.length) { const q = add(g.done(), m, shadow, parent); if (order) q.renderOrder = order; } };
  const wet = wetDay ? new Wet(scene, tier, mirror) : null, soak = (m, a) => wet ? wet.soak(m, a) : m;
  add(gp, mGrass); addChunks(grass, mGrass);
  if (trap.some(g => g.p.length)) addChunks(trap, ground(T3.gravel(N), 3.4, { amt: .55, bump: 1 }));
  addChunks(road, soak(ground(TA, 2.3, { hist: true, rough: .86, amt: .8, bump: wetDay ? .3 : .5 }), 1.9));
  if (pave.some(g => g.p.length)) addChunks(pave, soak(ground(TA, 2.3, { rough: .9, amt: 1.1, bump: .5 })));
  addChunks(paintG, soak(ground(TC, 2.2, { amt: .55, rough: .7, bump: .5 }), .8));
  addChunks(solid, mWall, true); add(paint.done(), mPaint).renderOrder = 2;
  if (railChunks.length) { const mRail = hi ? new THREE.MeshStandardMaterial({ vertexColors: true, map: T3.steel(), roughness: wetDay ? .3 : .46, metalness: .72, envMapIntensity: 1.1, side: THREE.DoubleSide }) : new THREE.MeshLambertMaterial({ vertexColors: true, map: T3.steel(), side: THREE.DoubleSide }); for (const railG of railChunks) { const g = new THREE.BufferGeometry(); for (const [k, a, z] of [['position', railG.p, 3], ['normal', railG.n, 3], ['color', railG.c, 3], ['uv', railG.u, 2]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, z)); g.setIndex(railG.x); g.computeBoundingSphere(); add(g, mRail, true); } }
  addChunks(wear, new THREE.MeshLambertMaterial({ map: rubber, opacity: wetDay ? .3 : .85, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
  if (fence.some(g => g.p.length)) { const mFence = new THREE.MeshLambertMaterial({ map: T3.mesh(), color: night ? '#8d949c' : '#ffffff', transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: .8 }); for (const g of fence) if (g.p.length) { const q = add(g.done(), mFence); q.receiveShadow = false; q.renderOrder = 6; } }
  const aid = new THREE.Group(); scene.add(aid); aid.visible = race.showLine !== false; const brk = new THREE.Group(); scene.add(brk); brk.visible = race.showBrake === true;
  addChunks(stop, new THREE.MeshBasicMaterial({ opacity: .7, vertexColors: true, map: chalk, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), false, 2, brk);
  addChunks(line, new THREE.MeshBasicMaterial({ opacity: .62, vertexColors: true, map: chalk, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), false, 2, aid);

  /* light */
  const SH = 72;
  const sun = new THREE.DirectionalLight(pal.sun, pal.sunI), dir = dirV; sun.position.copy(dir).multiplyScalar(120); scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(pal.hemi, pal.gnd, pal.hemiI * (hi ? .55 : low ? 2.1 : 1.55)));
  if (hi) { sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); const c = sun.shadow.camera; c.left = c.bottom = -SH; c.right = c.top = SH; c.near = 1; c.far = 420; sun.shadow.bias = -.0004; sun.shadow.normalBias = .035; sun.shadow.radius = 2.2; }

  /* sky, hills, clouds */
  const sky = skyDome(pal, dir, [gl.r, gl.g, gl.b], tier); scene.add(sky); const hm = horizon(pal, env, wetDay); scene.add(hm);

  /* trees */
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), W = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color();
  const inst = (geo, mat, list, shadow) => { if (!list.length) return null; geo.computeBoundingSphere(); const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((o, i) => { m.setMatrixAt(i, M.compose(V.set(o.x, o.y || 0, o.z), Q.setFromAxisAngle(Y, o.r || 0), W.set(o.s || 1, o.sy || o.s || 1, o.sz || o.s || 1))); if (o.c) m.setColorAt(i, C.set(o.c)); }); m.computeBoundingSphere(); if (hi) { m.castShadow = shadow; m.receiveShadow = false; } m.matrixAutoUpdate = false; scene.add(m); return m; };
  const instChunked = (geo, mat, list, shadow, cell = 400) => {
    if (!list.length) return; geo.computeBoundingSphere(); const cells = new Map();
    for (const o of list) { const key = `${Math.floor(o.x / cell)},${Math.floor(o.z / cell)}`; let b = cells.get(key); if (!b) cells.set(key, b = []); b.push(o); }
    for (const sub of cells.values()) inst(geo, mat, sub, shadow);
  };
  const dense = { country: 1, town: .5, forest: 2, coast: .7, hills: 1 }[env], T = [[], [], []], want = (low ? 200 : hi ? 620 : 380) * dense | 0, uT = { value: 0 }, plant = flora(scene, tier, uT);
  const greens = (wetDay ? ['#39463c', '#333f37', '#414e44'] : race.time === 'dusk' ? ['#56688a', '#4c5d7c', '#5f7090'] : race.time === 'sunset' ? ['#e0cf9a', '#cfc48c', '#efd79c', '#b9b880'] : env === 'forest' ? ['#9fb48a', '#8aa37c', '#b2c096'] : ['#c4cf9e', '#aebf8c', '#d6d4a4', '#9db184']);
  const seaZ = bz1 + 74, spots = [], cut = env === 'forest' ? -1.5 : -.1; for (let k = 0; k < 12000 && T[0].length + T[1].length + T[2].length < want; k++) { let x = bx0 - 170 + R() * (bx1 - bx0 + 340), z = bz0 - 170 + R() * (bz1 - bz0 + 340); const side = R() < .62; if (side) { const i = R() * n | 0, q = R() < .5 ? -1 : 1, p = at(i, q * ((q > 0 ? t.lr[i] : t.ll[i]) + 7 + R() * R() * 60), 0); x = p[0]; z = p[2]; } if (env === 'coast' && z > seaZ - 26) continue; if (!side && Math.sin(x * .021 + 2) + Math.sin(z * .024 + 1) + Math.sin((x + z) * .012) < cut + R() * .8) continue; const d = near(x, z); if (d < 17.5) continue; const mix = { forest: [.84, .97], hills: [.8, .95], coast: [.08, .8], town: [.1, .45], country: [.12, .3] }[env], q = R(), p = q < mix[0] ? 0 : q < mix[1] ? 1 : 2; T[p].push({ x, z, r: R() * 6.28, s: .8 + R() * .65, t: .9 + R() * .25, c: greens[R() * greens.length | 0] }); }
  const busy = [], keep = (x, z, r) => (busy.push([x, z, r]), T.forEach((l, k) => { T[k] = l.filter(o => (o.x - x) ** 2 + (o.z - z) ** 2 > r * r); }));

  /* houses with lit windows */
  const wallTex = canvas(512, 512, (g, w) => { g.fillStyle = '#ece8e0'; g.fillRect(0, 0, w, w); for (let i = 0; i < 2600; i++) { const v = Math.random() < .5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},.03)`; g.fillRect(Math.random() * w, Math.random() * w, 4 + Math.random() * 30, 3 + Math.random() * 12); } const q = g.createLinearGradient(0, 0, 0, w); q.addColorStop(.55, 'rgba(70,58,44,0)'); q.addColorStop(1, 'rgba(70,58,44,.34)'); g.fillStyle = q; g.fillRect(0, 0, w, w); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { const X = 60 + x * 156, Y = 48 + y * 160; g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(X - 5, Y - 6, 90, 116); g.fillStyle = '#f4f1ea'; g.fillRect(X - 4, Y - 4, 88, 108); const k = g.createLinearGradient(X, Y, X + 60, Y + 100); k.addColorStop(0, '#2a3440'); k.addColorStop(.5, '#5d7183'); k.addColorStop(1, '#1d252e'); g.fillStyle = k; g.fillRect(X, Y, 80, 100); g.fillStyle = '#f4f1ea'; g.fillRect(X + 37, Y, 6, 100); g.fillRect(X, Y + 44, 80, 5); g.fillStyle = '#d6d0c4'; g.fillRect(X - 10, Y + 100, 100, 10); g.fillStyle = '#4e6458'; for (const e of [-34, 84]) { g.fillRect(X + e, Y - 2, 30, 104); g.fillStyle = 'rgba(0,0,0,.18)'; for (let l = 0; l < 12; l++) g.fillRect(X + e, Y + 2 + l * 8.5, 30, 3); g.fillStyle = '#4e6458'; } } });
  const winGlow = canvas(128, 128, (g, w) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, w); g.fillStyle = '#ffce7a'; [[0, 0], [2, 0], [1, 1], [2, 1], [0, 2]].forEach(([x, y]) => g.fillRect(15 + x * 39, 12 + y * 40, 20, 25)); });
  const nH = { country: 16, town: 120, forest: 5, coast: 34, hills: 10 }[env] * (low ? .5 : 1), H = []; for (let k = 0; k < 4000 && H.length < nH; k++) { const i = R() * n | 0, s = R() < .5 ? -1 : 1, lim = s > 0 ? t.lr[i] : t.ll[i], o = env === 'town' ? lim + 9 + R() * 5 : 34 + R() * 26, p = at(i, s * o, 0), sz = 7 + R() * 4; if ((env === 'town' && (i * t.ds < 70 || i * t.ds > t.len - 110)) || (env === 'coast' && p[2] > seaZ - 20) || near(p[0], p[2]) < (env === 'town' ? lim + 6.5 : 30) || H.some(h => (h.x - p[0]) ** 2 + (h.z - p[2]) ** 2 < 150)) continue; H.push({ x: p[0], z: p[2], r: Math.atan2(t.tx[i], t.tz[i]), s: sz, sy: env === 'town' ? 8 + R() * 6 : 5 + R() * 4, sz: sz + 2, c: (env === 'coast' ? ['#eae6da', '#f0ece2', '#dfe3e2', '#e9dcc6'] : ['#cdb893', '#bd8f76', '#cfc6b3', '#a9907a', '#c9ad78', '#b7a99a'])[R() * 4 | 0] }); keep(p[0], p[2], 9); }
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), roof = new THREE.ConeGeometry(.82, .5, 4, 1).rotateY(Math.PI / 4).translate(0, .25, 0);
  inst(box, new THREE.MeshLambertMaterial({ map: tex(wallTex, false, 8), emissive: '#ffffff', emissiveMap: tex(winGlow, false), emissiveIntensity: pal.lit }), H, true);
  inst(roof, new THREE.MeshLambertMaterial({ flatShading: true }), H.map(h => ({ ...h, y: h.sy, sy: 6, c: ['#8e4636', '#7a3f35', '#54565c'][h.s * 7 % 3 | 0] })), true);

  /* grandstands and crowd */
  const stand = new Geo(), fans = new Geo(), slab = lin(night ? '#6d7075' : '#a9abab'), steel = lin('#4c535c'), roofC = lin(night ? '#4b515b' : '#59636b');
  const place = (i, s, len) => {
    const lim = Math.max(t.lr[i], t.ll[i]); if (t.h[i] > .3) return; const mid = at(i, s * (lim + 10), 0); if (near(mid[0], mid[2]) < 15) return; const back = at(i, s * (lim + 16), 0); if (near(back[0], back[2]) < 19) return;
    const m = new THREE.Matrix4().makeRotationY(Math.atan2(s * -t.tz[i], s * t.tx[i])).setPosition(...at(i, s * (lim + 3), 0)), P = new THREE.Vector3();
    const rows = 11, W1 = 9.2, S = (x, y, z) => P.set(x, y, z).applyMatrix4(m).toArray(), nn = new THREE.Vector3(0, .35, -1).transformDirection(m).toArray();
    for (let r = 0; r < rows; r++) { const y = .9 + r * .62, z = r * .86; stand.box(0, y / 2, z, len, y, .88, slab, m); if (r === 0) stand.box(0, 1.35, -.48, len, .9, .06, lin('#e9e7e0'), m); const o = R(), h = 1.18, gap = len * .012, a = -len / 2 + .4, b = len / 2 - .4, sh = .62 + .38 * (1 - r / rows); void gap; fans.quad(S(b, y - .1, z + .12), S(a, y - .1, z + .12), S(a, y - .1 + h, z + .2), S(b, y - .1 + h, z + .2), [sh, sh, sh], [[o, 0], [o + len / W1, 0], [o + len / W1, 1], [o, 1]], nn); }
    const D = rows * .86; for (const e of [-1, 1]) stand.box(e * (len / 2 + .1), 3.4, D / 2 - .4, .2, 7.2, D, steel, m); stand.box(0, 4.4, D + .1, len, 8.8, .3, steel, m); stand.box(0, 10.9, D / 2 - 1.6, len + 3, .28, D + 5, roofC, m); stand.box(0, 10.7, -3.6 + .1, len + 3, .7, .2, lin('#e9e7e0'), m); for (let k = 0; k <= Math.round(len / 9); k++) { const x = -len / 2 + k * len / Math.round(len / 9); stand.box(x, 9.7, D, .32, 2.6, .32, steel, m); stand.box(x, 10.45, D / 2 - 1.6, .16, .5, D + 4, steel, m); } keep(mid[0], mid[2], len * .7 + 6);
  };
  place((n - Math.round(26 / t.ds)) % n, -1, 62); place((n - Math.round(98 / t.ds)) % n, -1, 62); place(Math.round(62 / t.ds) % n, -1, 54); place((n - Math.round(104 / t.ds)) % n, 1, 48);
  { const slow = [...t.v.keys()].sort((a, b) => t.v[a] - t.v[b]), got = [0]; for (const i of slow) { if (got.length > 6) break; if (got.some(g => Math.min(Math.abs(g - i), n - Math.abs(g - i)) * t.ds < 160)) continue; got.push(i); place((i + n - 12) % n, curv[i] > 0 ? -1 : 1, 40); } }
  if (stand.p.length) { add(stand.done(), solidMat(null), true); const m = new THREE.MeshLambertMaterial({ map: T3.crowd(low), vertexColors: true, alphaTest: .5, side: THREE.DoubleSide, color: night ? '#9aa0aa' : '#ffffff' }); m.onBeforeCompile = s => { s.uniforms.uT = uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y+=uv.y*(sin(uT*5.+position.x*.9+position.z*.7+position.y*3.)*.05+sin(uT*3.1+position.y*2.)*.04);'); }; add(fans.done(), m); }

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
  for (const [k, sg] of t.cn) { const s = sg > 0 ? -1 : 1; if (Math.abs(curv[k]) < 1 / 85 || t.h[k] > .3) continue; for (let o = -7; o <= 7; o++) { const i = (k + o + n) % n, L = (s > 0 ? t.lr[i] : t.ll[i]) - .42; if (L < t.w[i] + 1.6) continue; for (let r = 0; r < 3; r++) { const p = at(i, s * L, .02 + r * .27); tyres.push({ x: p[0], y: p[1], z: p[2], c: (o + 8 >> 1) & 1 ? '#26272b' : r === 1 ? '#c4242f' : '#e6e4de' }, { x: p[0] + t.tx[i] * 1.1, y: p[1], z: p[2] + t.tz[i] * 1.1, c: (o + 8 >> 1) & 1 ? '#26272b' : r === 1 ? '#c4242f' : '#e6e4de' }); } } const i = (k + 11) % n, L = (s > 0 ? t.lr[i] : t.ll[i]) + 2.4, m = blockAt(i, s, L); if (near(...[0, 2].map(q => at(i, s * L, 0)[q]), 1) > t.w[i] + 3 && t.h[i] < .3) { pit.box(0, 1.2, 0, 2.2, 2.4, 1.8, orange, m); pit.box(0, 1.6, -.92, 1.5, .8, .05, glass, m); } }
  if (tyres.length) instChunked(new THREE.CylinderGeometry(.42, .42, .26, 9).translate(0, .13, 0), new THREE.MeshLambertMaterial(), tyres, true);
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
  if (env === 'coast') { const sand = new THREE.Mesh(new THREE.PlaneGeometry(4200, 46).rotateX(-Math.PI / 2).translate(gx, -.045, seaZ + 6), new THREE.MeshLambertMaterial({ color: wetDay ? '#3c3b3b' : night ? '#6f6d70' : '#cdb98c', map: TG.map })); sand.geometry.attributes.uv.array.forEach((v, i, a) => { a[i] = v * (i & 1 ? 3 : 280); }); const sea = new THREE.Mesh(new THREE.PlaneGeometry(4200, 2000).rotateX(-Math.PI / 2).translate(gx, -.03, seaZ + 1024), new THREE.MeshPhongMaterial({ color: pal.sea, shininess: 90, specular: '#9fb4bd' })); scene.add(sand, sea);
    const boats = new Geo(); for (let k = 0; k < 9; k++) { const x = bx0 - 120 + R() * (bx1 - bx0 + 240), z = seaZ + 90 + R() * 240, m = new THREE.Matrix4().makeRotationY(R() * 6).setPosition(x, 0, z); boats.box(0, .5, 0, 2.2, 1.2, 7, white, m); boats.box(0, 5, 0, .15, 9, .15, steel, m); const a = new THREE.Vector3(0, 1.4, .3).applyMatrix4(m), b = new THREE.Vector3(0, 9, .2).applyMatrix4(m), c = new THREE.Vector3(0, 1.4, 3.4).applyMatrix4(m); for (const o of [[a, b, c], [a, c, b]]) boats.tri(...o.map(v => v.toArray()), [0, .4, .9], lin('#f3efe4'), [0, 0], [0, 0], [0, 0]); } add(boats.done(), mSolid); }
  if (env === 'hills' || env === 'coast') { const rk = []; for (let k = 0; k < 900 && rk.length < (low ? 40 : 110); k++) { const x = bx0 - 140 + R() * (bx1 - bx0 + 280), z = bz0 - 140 + R() * (bz1 - bz0 + 280); if (near(x, z) < 21 || (env === 'coast' && Math.abs(z - seaZ) > 22)) continue; const s = .8 + R() * R() * (env === 'hills' ? 7 : 2.5); rk.push({ x, z, y: s * .2, r: R() * 6, s, sy: s * (.6 + R() * .5), sz: s, c: ['#86827a', '#77756f', '#97917f'][R() * 3 | 0] }); } inst(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ flatShading: true }), rk, true); }
  if (env === 'country') { const hay = []; for (let k = 0; k < 400 && hay.length < 34; k++) { const x = bx0 - 60 + R() * (bx1 - bx0 + 120), z = bz0 - 60 + R() * (bz1 - bz0 + 120); if (near(x, z) < 26) continue; hay.push({ x, z, r: R() * 6, c: '#c9ad62' }); } inst(new THREE.CylinderGeometry(.75, .75, 1.3, 12).rotateZ(Math.PI / 2).translate(0, .75, 0), new THREE.MeshLambertMaterial(), hay, true); }

  plant('fir', T[0], true); plant('pine', T[1], true); { const o = T[2]; plant('oak', o.filter((_, k) => k % 5), true); plant('poplar', o.filter((_, k) => !(k % 5)), true); }
  /* scrub along the barriers: this is what gives speed something to rush past */
  { const bush = [], reed = [], nB = low ? 90 : hi ? 1100 : 320, nR = low ? 0 : hi ? 3600 : 700, dry = env === 'town' ? 0 : 1; for (let k = 0; k < (nB + nR) * 2 * dry; k++) { const i = R() * n | 0, s = R() < .5 ? -1 : 1, L = s > 0 ? t.lr[i] : t.ll[i]; if (t.h[i] > .3) continue; const b = k % 4 === 0, o = L + (b ? 2 + R() * R() * 16 : .75 + R() * R() * 9), p = at(i, s * o, 0), a = (R() - .5) * t.ds, x = p[0] + t.tx[i] * a, z = p[2] + t.tz[i] * a; if (b ? bush.length >= nB : reed.length >= nR) continue; if (env === 'coast' && z > seaZ - 8) continue; if (Math.sin(x * .05) + Math.cos(z * .043) < -.5 + R() * .7 || near(x, z, 2) < (s > 0 ? t.lr[i] : t.ll[i]) + .6) continue; const c = wetDay ? '#4a5148' : race.time === 'dusk' ? '#6b7795' : null; b ? bush.push({ x, z, r: R() * 6, s: .8 + R() * 1.1, c: c || greens[R() * greens.length | 0] }) : reed.push({ x, z, r: R() * 6, s: .55 + R() * .75, c: c || (R() < .5 ? '#e6dcb4' : '#c9cc98') }); } const clear = l => l.filter(o => !busy.some(q => (o.x - q[0]) ** 2 + (o.z - q[1]) ** 2 < q[2] * q[2])); plant('bush', clear(bush), true); plant('reed', clear(reed), false); }
  if (posts.length) instChunked(new THREE.BoxGeometry(.13, 1.25, .1).translate(0, .6, 0), solidMat(null, { roughness: .6, metalness: .5 }), posts.map(o => ({ ...o, c: night ? '#4b5158' : '#7a8086' })), true);
  if (fpost.length) instChunked((() => { const g = new Geo(); g.box(0, 1.85, 0, .1, 3.7, .1, [1, 1, 1]); g.add(new THREE.BoxGeometry(.08, 1.2, .08).rotateX(-.69).translate(0, 4.14, -.38), [1, 1, 1]); return g.done(); })(), solidMat(null, { roughness: .5, metalness: .6 }), fpost.map(o => ({ ...o, c: night ? '#555b63' : '#8b9197' })), true);
  if (wet) { sun.layers.enable(1); scene.traverse(o => { if (o.isLight || o.isMesh || o.isPoints || o.isInstancedMesh) if (o !== wet.rain) o.layers.enable(1); }); scene.traverse(o => { if (o.geometry === gp || o.renderOrder === 2 || o.renderOrder === 6) o.layers.disable(1); if ([TA.map, TG.map, rubber].includes(o.material?.map)) o.layers.disable(1); }); }
  let litWas = -1;
  return {
    scene, sun, pal, aid, brk, wet,
    follow(p, cam) { sky.position.set(cam.position.x, 0, cam.position.z); hm.position.set(cam.position.x * .9 , 0, cam.position.z * .9); if (hi) { const q = SH * 2 / 4096; const x = Math.round(p.x / q) * q, z = Math.round(p.z / q) * q; sun.target.position.set(x, p.y, z); sun.position.set(x + dir.x * 180, p.y + dir.y * 180, z + dir.z * 180); } },
    time(s) { uT.value = s; },
    lights(k) { if (k === litWas) return; litWas = k; for (let i = 0; i < 5; i++) lamps.setColorAt(i, C.set(k === 9 ? '#46f08c' : i < k ? '#ff2a3c' : '#3b1d22')); lamps.instanceColor.needsUpdate = true; },
    shadows(on) { sun.castShadow = on && hi; },
    dispose() { wet?.dispose(); const gs = new Set(), ms = new Set(); scene.traverse(o => { if (o.geometry && !gs.has(o.geometry)) { gs.add(o.geometry); o.geometry.dispose(); } if (o.material && !ms.has(o.material)) { ms.add(o.material); for (const k of ['map', 'emissiveMap']) !T3.keepers.has(o.material[k]) && o.material[k]?.dispose(); o.material.dispose(); } o.shadow?.map?.dispose(); if (o.isInstancedMesh) o.dispose(); }); },
  };
}
