// Builds the 3D circuit. Everything static is merged or instanced so a whole
// race is roughly 60 draw calls, which is what keeps phones smooth.
import * as THREE from 'three';
import { HALF, COLORS } from '../shared/const.js';

const PAL = {
  day:    { top: '#3f95e0', low: '#cdeaf4', grass: '#86c763', grass2: '#74b757', road: '#55585f', sun: '#fff3d8', sunI: 2.5, hemi: '#cfe8ff', gnd: '#a9b89a', hemiI: 1.5, dir: [-.55, .75, .35], hill: ['#8fbdb0', '#a9d0d3'], fog: [260, 1700], cloud: '#ffffff', lit: 0 },
  sunset: { top: '#5a6bbd', low: '#ffc596', grass: '#b0ab58', grass2: '#9c9a4e', road: '#575057', sun: '#ffb066', sunI: 3, hemi: '#e2c5dd', gnd: '#a5834f', hemiI: 1.25, dir: [-.8, .32, .5], hill: ['#a8808f', '#d3a093'], fog: [220, 1500], cloud: '#ffd9c2', lit: .5 },
  dusk:   { top: '#1b2452', low: '#8d78b8', grass: '#4a7d78', grass2: '#40706f', road: '#4d4f5e', sun: '#a9b8ff', sunI: 1.3, hemi: '#9aa3d6', gnd: '#3d5568', hemiI: 1.7, dir: [.5, .6, -.5], hill: ['#454a7d', '#6a629c'], fog: [180, 1300], cloud: '#a294cf', lit: 1 },
};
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

export function buildWorld(t, race, tier) {
  const pal = PAL[race.time] || PAL.day, R = rngFrom(t.len * 7 + t.n), n = t.n, scene = new THREE.Scene(), hi = tier === 'high', low = tier === 'low';
  scene.fog = new THREE.Fog(pal.low, pal.fog[0], pal.fog[1]);
  const at = (i, off, up) => { i = (i + n) % n; return [t.x[i] - t.tz[i] * off, t.h[i] + up, t.z[i] + t.tx[i] * off]; };
  const curv = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let o = -3; o < 3; o++) { const a = (i + o + n) % n, b = (a + 1) % n; s += t.tx[a] * t.tz[b] - t.tz[a] * t.tx[b]; } curv[i] = s / (6 * t.ds); }
  const near = (x, z, step = 3) => { let m = 1e9; for (let i = 0; i < n; i += step) { const a = t.x[i] - x, b = t.z[i] - z, d = a * a + b * b; if (d < m) m = d; } return Math.sqrt(m); };

  /* textures, all drawn here so nothing loads over the network */
  const S = low ? 256 : 512;
  const asphalt = tex(canvas(S, S, (g, w) => { g.fillStyle = '#ececec'; g.fillRect(0, 0, w, w); for (let i = 0; i < w * 26; i++) { const v = 185 + Math.random() * 70 | 0; g.fillStyle = `rgba(${v},${v},${v},.55)`; g.fillRect(Math.random() * w, Math.random() * w, 1.6, 1.6); } g.globalAlpha = .07; g.fillStyle = '#000'; g.fillRect(w * .16, 0, w * .13, w); g.fillRect(w * .68, 0, w * .13, w); }), true, low ? 2 : 8);
  const turf = tex(canvas(256, 256, (g, w) => { g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, w, w); for (let i = 0; i < 5200; i++) { const v = 195 + Math.random() * 60 | 0; g.fillStyle = `rgba(${v},${v},${v - 12},.6)`; g.fillRect(Math.random() * w, Math.random() * w, 1.5, 2 + Math.random() * 4); } }), true, low ? 2 : 4);
  const chalk = tex(canvas(64, 256, (g, w, h) => { const d = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const e = Math.min(x, w - 1 - x) / w, a = Math.min(1, e * 7) * (Math.random() < .2 ? .12 : .6 + Math.random() * .4), k = (y * w + x) * 4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = a * 235; } g.putImageData(d, 0, 0); }));

  /* road, runoff, kerbs, walls */
  const road = new Geo(), grass = new Geo(), solid = new Geo(), white = lin('#f3f1ea'), dark = lin('#8d8f97'), conc = lin('#c9c7c0'), kerbA = lin('#f3f1ea'), kerbB = lin(race.color === 7 ? '#ff6b5e' : COLORS[race.color] || '#ff6b5e'), g1 = lin(pal.grass), one = lin(pal.road), under = lin('#6f7079');
  const open = new Uint8Array(n); for (let i = 0; i < n; i++) if (t.h[i] > 4) for (let j = 0; j < n; j++) if (t.h[i] - t.h[j] > 4 && (t.x[i] - t.x[j]) ** 2 + (t.z[i] - t.z[j]) ** 2 < 260) { open[i] = 1; break; }
  const up = [0, 1, 0], E = HALF - .32;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, v0 = i * t.ds / 9, v1 = (i + 1) * t.ds / 9;
    const strip = (g, o0, u0, o1, u1, p0, q0, p1, q1, col, uv, nn) => g.quad(at(i, o0, u0), at(i, p0, q0), at(j, p1, q1), at(j, o1, u1), col, uv, nn);
    strip(road, -E, 0, -E, 0, 0, 0, 0, 0, one, [[0, v0], [.5, v0], [.5, v1], [0, v1]], up); strip(road, 0, 0, 0, 0, E, 0, E, 0, one, [[.5, v0], [1, v0], [1, v1], [.5, v1]], up);
    const kerb = Math.abs(curv[i]) > 1 / 120 || Math.abs(curv[(i + 4) % n]) > 1 / 120, kc = (i >> 1) & 1 ? kerbA : kerbB;
    for (const s of [-1, 1]) {
      const L0 = s > 0 ? t.lr[i] : t.ll[i], L1 = s > 0 ? t.lr[j] : t.ll[j];
      const ribbon = (g, a0, y0, a1, y1, b0, z0, b1, z1, col, uv, nn) => s > 0 ? strip(g, a0, y0, a1, y1, b0, z0, b1, z1, col, uv, nn) : strip(g, -b0, z0, -b1, z1, -a0, y0, -a1, y1, col, uv && [uv[1], uv[0], uv[3], uv[2]], nn);
      ribbon(solid, E, 0, E, 0, HALF - .1, 0, HALF - .1, 0, white, null, up);
      const k = HALF + .75;
      ribbon(solid, HALF - .1, 0, HALF - .1, 0, k, kerb ? .06 : 0, k, kerb ? .06 : 0, kerb ? kc : one, null, up);
      if (L0 > k + .05 || L1 > k + .05) { const a = at(i, s * k, 0), b = at(i, s * L0, 0), c = at(j, s * L1, 0), d = at(j, s * k, 0), uv = q => [q[0] / 14, q[2] / 14]; ribbon(grass, k, 0, k, 0, L0, 0, L1, 0, t.h[i] > .8 ? dark : g1, [uv(a), uv(b), uv(c), uv(d)], up); }
      const pc = kerb ? ((i >> 1) & 1 ? white : kerbB) : (Math.floor(i / 6) & 1 ? conc : lin('#dedcd4')), H = .85;
      ribbon(solid, L0, 0, L1, 0, L0, H, L1, H, pc); ribbon(solid, L0, H, L1, H, L0 + .35, H, L1 + .35, H, white, null, up);
      const o = open[i] || open[j], b0 = o ? -1.3 : -t.h[i] - .1, b1 = o ? -1.3 : -t.h[j] - .1;
      ribbon(solid, L0 + .35, H, L1 + .35, H, L0 + .35, b0, L1 + .35, b1, conc);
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
  /* the chalk line itself: ideal path, red where you should be braking */
  const line = new Geo(), lc = lin(COLORS[race.color] || '#f4f1e8'), bc = lin('#ff2f55');
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, w = .2; line.quad(at(i, t.line[i] - w, .02), at(i, t.line[i] + w, .02), at(j, t.line[j] + w, .02), at(j, t.line[j] - w, .02), t.brake[i] ? bc : lc, [[0, i * .4], [1, i * .4], [1, i * .4 + .4], [0, i * .4 + .4]], up); }

  /* ground: one coarse grid with gentle colour drift */
  let bx0 = 1e9, bz0 = 1e9, bx1 = -1e9, bz1 = -1e9; for (let i = 0; i < n; i++) { bx0 = Math.min(bx0, t.x[i]); bx1 = Math.max(bx1, t.x[i]); bz0 = Math.min(bz0, t.z[i]); bz1 = Math.max(bz1, t.z[i]); }
  const gx = (bx0 + bx1) / 2, gz = (bz0 + bz1) / 2, gp = new THREE.PlaneGeometry(4200, 4200, 70, 70); gp.rotateX(-Math.PI / 2); gp.translate(gx, -.07, gz);
  { const P = gp.attributes.position, U = gp.attributes.uv, C = new Float32Array(P.count * 3), a = new THREE.Color(pal.grass), b = new THREE.Color(pal.grass2), c = new THREE.Color(); for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); U.setXY(i, x / 14, z / 14); c.lerpColors(a, b, .5 + .5 * Math.sin(x * .013 + Math.sin(z * .009) * 2) * Math.cos(z * .011)); c.toArray(C, i * 3); } gp.setAttribute('color', new THREE.BufferAttribute(C, 3)); }
  const L = o => new THREE.MeshLambertMaterial({ vertexColors: true, ...o });
  const mGrass = L({ map: turf }), mSolid = L(), mPaint = L({ polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const add = (g, m, shadow) => { const q = new THREE.Mesh(g, m); q.matrixAutoUpdate = false; if (hi) { q.receiveShadow = true; q.castShadow = !!shadow; } scene.add(q); return q; };
  add(gp, mGrass); add(road.done(), L({ map: asphalt })); add(grass.done(), mGrass); add(solid.done(), mSolid); add(paint.done(), mPaint).renderOrder = 2;
  add(line.done(), new THREE.MeshLambertMaterial({ vertexColors: true, map: chalk, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })).renderOrder = 1;

  /* light */
  const sun = new THREE.DirectionalLight(pal.sun, pal.sunI), dir = new THREE.Vector3(...pal.dir).normalize(); sun.position.copy(dir).multiplyScalar(120); scene.add(sun, sun.target);
  scene.add(new THREE.HemisphereLight(pal.hemi, pal.gnd, pal.hemiI));
  if (hi) { sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const c = sun.shadow.camera; c.left = c.bottom = -65; c.right = c.top = 65; c.near = 1; c.far = 320; sun.shadow.bias = -.0006; sun.shadow.normalBias = .05; }

  /* sky, hills, clouds */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2600, 24, 14), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { a: { value: new THREE.Color(pal.top) }, b: { value: new THREE.Color(pal.low) }, s: { value: dir }, k: { value: new THREE.Color(pal.sun) } }, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a,b,s,k;varying vec3 d;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(b,a,pow(min(h*1.7,1.),.62));float q=max(dot(n,s),0.);c+=k*(pow(q,900.)*1.5+pow(q,14.)*.16);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' }));
  sky.renderOrder = -10; scene.add(sky);
  const hills = new Geo(); pal.hill.forEach((hc, k) => { const col = lin(hc), r = 1500 + k * 420, m = 90, y = q => 40 + k * 70 + 62 * Math.sin(q * 3 + k * 2) * Math.sin(q * 5 + k) + 34 * Math.sin(q * 11 + k * 4) + 14 * Math.sin(q * 23); for (let i = 0; i < m; i++) { const a = i / m * 6.2832, b = (i + 1) / m * 6.2832, p = (q, h) => [Math.cos(q) * r, h, Math.sin(q) * r]; hills.quad(p(a, -20), p(b, -20), p(b, y(b)), p(a, y(a)), col, null, up); } });
  const hm = new THREE.Mesh(hills.done(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); scene.add(hm); hm.renderOrder = -8;
  const puff = tex(canvas(256, 128, (g, w, h) => { for (let i = 0; i < 26; i++) { const x = 45 + Math.random() * 166, y = 84 - Math.random() * 42 * (1 - Math.abs(x - 128) / 110), r = 14 + Math.random() * 24, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); } }), false);
  const cg = new Geo(); for (let i = 0; i < 13; i++) { const a = R() * 6.283, r = 1900, y = 330 + R() * 620, w = 260 + R() * 260, h = w * .36, c = [Math.cos(a) * r, y, Math.sin(a) * r], s = [-Math.sin(a) * w, 0, Math.cos(a) * w]; cg.quad([c[0] - s[0], y - h, c[2] - s[2]], [c[0] + s[0], y - h, c[2] + s[2]], [c[0] + s[0], y + h, c[2] + s[2]], [c[0] - s[0], y + h, c[2] - s[2]], [1, 1, 1]); }
  const clouds = new THREE.Mesh(cg.done(), new THREE.MeshBasicMaterial({ map: puff, color: pal.cloud, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, opacity: .9 })); clouds.renderOrder = -9; scene.add(clouds);

  /* trees */
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), W = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color();
  const inst = (geo, mat, list, shadow) => { if (!list.length) return null; const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((o, i) => { m.setMatrixAt(i, M.compose(V.set(o.x, o.y || 0, o.z), Q.setFromAxisAngle(Y, o.r || 0), W.set(o.s || 1, o.sy || o.s || 1, o.sz || o.s || 1))); if (o.c) m.setColorAt(i, C.set(o.c)); }); m.computeBoundingSphere(); if (hi) { m.castShadow = shadow; m.receiveShadow = false; } m.matrixAutoUpdate = false; scene.add(m); return m; };
  const trunk = lin('#7d5b46'), leaf = [1, 1, 1], pine = new Geo(), round = new Geo();
  pine.add(new THREE.CylinderGeometry(.25, .35, 1.6, 5).translate(0, .8, 0), trunk); pine.add(new THREE.ConeGeometry(2.1, 3.6, 7).translate(0, 3, 0), [.8, .8, .8]); pine.add(new THREE.ConeGeometry(1.6, 3.2, 7).translate(0, 4.9, 0), leaf); pine.add(new THREE.ConeGeometry(1, 2.6, 7).translate(0, 6.6, 0), leaf);
  round.add(new THREE.CylinderGeometry(.25, .4, 2.4, 5).translate(0, 1.2, 0), trunk); round.add(new THREE.IcosahedronGeometry(2.2, 1).scale(1, .9, 1).translate(0, 4, 0), leaf); round.add(new THREE.IcosahedronGeometry(1.5, 1).translate(1.1, 3.1, .6), [.85, .85, .85]); round.add(new THREE.IcosahedronGeometry(1.4, 1).translate(-.8, 5.2, -.4), leaf);
  const T = [[], []], want = low ? 230 : hi ? 760 : 460, greens = race.time === 'dusk' ? ['#3f7a72', '#4d8a80', '#356a72', '#5a7f9a'] : race.time === 'sunset' ? ['#c98f4a', '#a69a48', '#8c8f45', '#d8a55a'] : ['#5fae5a', '#79bf5e', '#4b9a62', '#93c95f'];
  const spots = []; for (let k = 0; k < 9000 && T[0].length + T[1].length < want; k++) { const x = bx0 - 170 + R() * (bx1 - bx0 + 340), z = bz0 - 170 + R() * (bz1 - bz0 + 340); if (Math.sin(x * .021 + 2) + Math.sin(z * .024 + 1) + Math.sin((x + z) * .012) < -.1 + R() * .8) continue; const d = near(x, z); if (d < 19) continue; spots.push([x, z]); T[Math.sin(x * .006) + Math.cos(z * .007) > .1 ? 0 : 1].push({ x, z, r: R() * 6.28, s: .9 + R() * .9, c: greens[R() * 4 | 0] }); }
  const keep = (x, z, r) => T.forEach((l, k) => { T[k] = l.filter(o => (o.x - x) ** 2 + (o.z - z) ** 2 > r * r); });

  /* houses with lit windows */
  const wallTex = canvas(128, 128, (g, w) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { g.fillStyle = '#4b5a70'; g.fillRect(15 + x * 39, 12 + y * 40, 20, 25); g.fillStyle = '#e9e6dc'; g.fillRect(12 + x * 39, 37 + y * 40, 26, 3); } });
  const winGlow = canvas(128, 128, (g, w) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, w); g.fillStyle = '#ffce7a'; [[0, 0], [2, 0], [1, 1], [2, 1], [0, 2]].forEach(([x, y]) => g.fillRect(15 + x * 39, 12 + y * 40, 20, 25)); });
  const H = []; for (let k = 0; k < 1500 && H.length < (low ? 22 : 46); k++) { const i = R() * n | 0, s = R() < .5 ? -1 : 1, o = 34 + R() * 26, p = at(i, s * o, 0), sz = 7 + R() * 4; if (near(p[0], p[2]) < 30 || H.some(h => (h.x - p[0]) ** 2 + (h.z - p[2]) ** 2 < 220)) continue; H.push({ x: p[0], z: p[2], r: Math.atan2(t.tx[i], t.tz[i]), s: sz, sy: 6 + R() * 6, sz: sz + 2, c: ['#f6dfc0', '#f2b8a0', '#e9e2d2', '#c9d8dc', '#f3d27f', '#e6a9a9'][R() * 6 | 0] }); keep(p[0], p[2], 9); }
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), roof = new THREE.ConeGeometry(.82, .5, 4, 1).rotateY(Math.PI / 4).translate(0, .25, 0);
  inst(box, new THREE.MeshLambertMaterial({ map: tex(wallTex, false), emissive: '#ffffff', emissiveMap: tex(winGlow, false), emissiveIntensity: pal.lit }), H, true);
  inst(roof, new THREE.MeshLambertMaterial({ flatShading: true }), H.map(h => ({ ...h, y: h.sy, sy: 6, c: ['#c65f4a', '#a9574c', '#5f7288'][h.s * 7 % 3 | 0] })), true);

  /* grandstands and crowd */
  const stand = new Geo(), fans = [], slab = lin('#d9d6cd'), steel = lin('#6d7480'), roofC = lin(COLORS[race.color] || '#ffd84d');
  const place = (i, s, len) => {
    const lim = Math.max(t.lr[i], t.ll[i]); if (t.h[i] > .3) return; const mid = at(i, s * (lim + 10), 0); if (near(mid[0], mid[2]) < 15) return; const back = at(i, s * (lim + 19), 0); if (near(back[0], back[2]) < 21) return;
    const m = new THREE.Matrix4().makeRotationY(Math.atan2(s * -t.tz[i], s * t.tx[i])).setPosition(...at(i, s * (lim + 3), 0)), P = new THREE.Vector3();
    for (let r = 0; r < 6; r++) { stand.box(0, .7 + r * .75, r * 1.5, len, 1.4 + r * 1.5 > 0 ? .75 : 0, 1.6, slab, m); for (let k = 0; k < len / .85; k++) if (R() < (low ? .4 : .78)) { P.set(-len / 2 + .5 + k * .85, 1.05 + r * .75, r * 1.5).applyMatrix4(m); fans.push({ x: P.x, y: P.y, z: P.z, r: Math.atan2(s * -t.tz[i], s * t.tx[i]), s: .9 + R() * .25, c: COLORS[R() * 10 | 0] }); } }
    stand.box(0, 2.2, 9.4, len, 4.4, .3, steel, m); stand.box(0, 9, 5, len + 2, .3, 11, roofC, m); for (let k = 0; k <= 4; k++) stand.box(-len / 2 + k * len / 4, 5.6, 9.4, .3, 6.8, .3, steel, m); keep(mid[0], mid[2], len * .7 + 6);
  };
  place((n - Math.round(26 / t.ds)) % n, -1, 58); place((n - Math.round(30 / t.ds)) % n, 1, 40);
  { const slow = [...t.v.keys()].sort((a, b) => t.v[a] - t.v[b]), got = [0]; for (const i of slow) { if (got.length > 4) break; if (got.some(g => Math.min(Math.abs(g - i), n - Math.abs(g - i)) * t.ds < 160)) continue; got.push(i); place((i + n - 12) % n, curv[i] > 0 ? -1 : 1, 30); } }
  if (stand.p.length) add(stand.done(), mSolid, true);
  const fan = new Geo(); fan.box(0, .4, 0, .5, .8, .35, [1, 1, 1]); fan.add(new THREE.IcosahedronGeometry(.2, 0).translate(0, 1, 0), lin('#e8b48c'));
  const uT = { value: 0 }, mf = L(); mf.onBeforeCompile = s => { s.uniforms.uT = uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y+=max(0.,sin(uT*7.+instanceMatrix[3][0]*1.7+instanceMatrix[3][2]))*.22;'); };
  inst(fan.done(), mf, fans, false);
  T.forEach((l, k) => inst((k ? round : pine).done(), L({ flatShading: !k }), l, true));

  /* gantry with the start lights */
  const gan = new Geo(), W0 = Math.max(t.ll[0], t.lr[0]) + .9, face = new THREE.Matrix4().makeRotationY(Math.atan2(t.tx[0], t.tz[0])).setPosition(...at(0, 0, 0)), lead = 7;
  for (const s of [-1, 1]) gan.box(s * W0, 3.9, lead, .5, 7.8, .5, steel, face); gan.box(0, 7.6, lead, W0 * 2 + .5, .5, .5, steel, face); gan.box(0, 6.1, lead - .05, 6.4, .9, .35, lin('#22242b'), face);
  add(gan.done(), mSolid, true);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(13, 1.7), new THREE.MeshBasicMaterial({ map: tex(canvas(1024, 134, (g, w, h) => { g.fillStyle = COLORS[race.color]; g.fillRect(0, 0, w, h); g.fillStyle = '#23252c'; g.font = '900 92px Overpass,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(race.name, w / 2, h / 2 + 8, w - 60); }), false) }));
  sign.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.PI)); sign.position.set(0, 8.3, lead - .3); sign.updateMatrix(); sign.applyMatrix4(face); scene.add(sign);
  const lamps = new THREE.InstancedMesh(new THREE.CircleGeometry(.36, 16).rotateY(Math.PI), new THREE.MeshBasicMaterial(), 5); for (let k = 0; k < 5; k++) { lamps.setMatrixAt(k, M.makeTranslation((k - 2) * -1.15, 6.1, lead - .26).premultiply(face)); lamps.setColorAt(k, C.set('#3b1d22')); } scene.add(lamps); lamps.computeBoundingSphere();

  /* boards that cheer for whoever is in the room */
  const names = race.cars.filter(c => !c.bot).concat(race.cars.filter(c => c.bot)).slice(0, 8), rows = 8, atlas = tex(canvas(512, 1024, (g, w) => { for (let k = 0; k < rows; k++) { const c = names[k % names.length], y = k * 128; g.fillStyle = k % 2 ? COLORS[c.color] : '#2b2d35'; g.fillRect(0, y, w, 128); g.fillStyle = k % 2 ? '#23252c' : COLORS[c.color]; g.font = '900 78px Overpass,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((k % 3 ? 'GO ' : '') + c.name.toUpperCase() + (k % 3 ? '!' : ''), w / 2, y + 70, w - 40); } }), false), bb = new Geo();
  for (let k = 0, tries = 0; k < 10 && tries < 90; tries++) { const i = R() * n | 0, s = R() < .5 ? -1 : 1, lim = (s > 0 ? t.lr[i] : t.ll[i]) + 4.5, p = at(i, s * lim, 0); if (t.h[i] > .3 || near(p[0], p[2]) < lim - .8 || i * t.ds < 60 || i * t.ds > t.len - 110) continue; const m = new THREE.Matrix4().makeRotationY(Math.atan2(t.tx[i], t.tz[i]) + Math.PI + s * .35).setPosition(p[0], 2.6, p[2]), a = new THREE.PlaneGeometry(8, 2, 1, 1).applyMatrix4(m), v = k % rows; const U = a.attributes.uv; for (let q = 0; q < 4; q++) U.setY(q, 1 - (v + 1 - U.getY(q)) / rows); bb.add(a, [1, 1, 1]); keep(p[0], p[2], 14); k++; }
  if (bb.p.length) scene.add(new THREE.Mesh(bb.done(), new THREE.MeshLambertMaterial({ map: atlas, side: THREE.DoubleSide, emissive: '#fff', emissiveMap: atlas, emissiveIntensity: .25 })));

  let litWas = -1;
  return {
    scene, sun, pal,
    follow(p, cam) { sky.position.set(cam.position.x, 0, cam.position.z); hm.position.set(cam.position.x * .9 , 0, cam.position.z * .9); clouds.position.copy(sky.position); if (hi) { const q = 130 / 2048; const x = Math.round(p.x / q) * q, z = Math.round(p.z / q) * q; sun.target.position.set(x, p.y, z); sun.position.set(x + dir.x * 150, p.y + dir.y * 150, z + dir.z * 150); } },
    time(s) { uT.value = s; },
    lights(k) { if (k === litWas) return; litWas = k; for (let i = 0; i < 5; i++) lamps.setColorAt(i, C.set(k === 9 ? '#46f08c' : i < k ? '#ff2a3c' : '#3b1d22')); lamps.instanceColor.needsUpdate = true; },
    shadows(on) { sun.castShadow = on && hi; },
    dispose() { scene.traverse(o => { o.geometry?.dispose(); if (o.material) { for (const k of ['map', 'emissiveMap']) o.material[k]?.dispose(); o.material.dispose(); } o.shadow?.map?.dispose(); if (o.isInstancedMesh) o.dispose(); }); },
  };
}
