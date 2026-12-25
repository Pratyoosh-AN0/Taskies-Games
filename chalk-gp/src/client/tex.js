// Every surface in the game, drawn from maths when the page first needs it. Nothing here downloads.
import * as THREE from 'three';
const store = new Map(), once = (k, f) => { if (!store.has(k)) store.set(k, f()); return store.get(k); };
let seed = 1; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export const keepers = new Set();   // shared between races, so a world must not throw them away
function data(px, w, h, srgb, aniso = 8) { const t = new THREE.DataTexture(px, w, h, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; keepers.add(t); return t; }
function pic(c, rep = true, aniso = 8) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; keepers.add(t); return t; }
// Layers of smooth noise that tile. bands: [cells across, strength].
export function field(n, bands) {
  const o = new Float32Array(n * n); let sum = 0; for (const [f, a] of bands) { sum += a; const g = new Float32Array(f * f); for (let i = 0; i < g.length; i++) g[i] = R(); const X = new Int32Array(n), W = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i / n * f; X[i] = p | 0; const q = p - X[i]; W[i] = q * q * (3 - 2 * q); } for (let y = 0; y < n; y++) { const y0 = X[y] * f, y1 = (X[y] + 1) % f * f, wy = W[y]; for (let x = 0; x < n; x++) { const x0 = X[x], x1 = (x0 + 1) % f, wx = W[x], p = g[y0 + x0] + (g[y0 + x1] - g[y0 + x0]) * wx, q = g[y1 + x0] + (g[y1 + x1] - g[y1 + x0]) * wx; o[y * n + x] += a * (p + (q - p) * wy); } } }
  for (let i = 0; i < o.length; i++) o[i] /= sum; return o;
}
// Bumps from a height field.
function bumps(h, n, k) { const p = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = h[y * n + (x + n - 1) % n] - h[y * n + (x + 1) % n], b = h[((y + n - 1) % n) * n + x] - h[((y + 1) % n) * n + x], l = 1 / Math.hypot(a * k, b * k, 1), i = (y * n + x) * 4; p[i] = 127.5 + 127.5 * a * k * l; p[i + 1] = 127.5 + 127.5 * b * k * l; p[i + 2] = 127.5 + 127.5 * l; p[i + 3] = 255; } return p; }
// Round stones dropped on a tile, biggest first.
function stones(n, list, h, tone) { for (const [count, r0, r1] of list) for (let k = 0; k < count; k++) { const cx = R() * n, cy = R() * n, r = r0 + R() * (r1 - r0), top = .45 + R() * .55, t = R(), q = Math.ceil(r); for (let y = -q; y <= q; y++) for (let x = -q; x <= q; x++) { const d = (x * x + y * y) / (r * r); if (d > 1) continue; const i = ((cy + y | 0) + n) % n * n + ((cx + x | 0) + n) % n, z = top * Math.sqrt(1 - d); if (z > h[i]) { h[i] = z; tone[i] = t; } } } }

export const macro = () => once('macro', () => { seed = 9; const n = 256, a = field(n, [[3, 1], [7, .6], [17, .35], [41, .2]]), b = field(n, [[8, 1], [19, .6], [47, .4], [90, .25]]), c = field(n, [[5, 1], [11, .55], [23, .32], [48, .2], [97, .12]]), d = field(n, [[64, 1], [128, .7]]), p = new Uint8Array(n * n * 4), s = (v, k) => clamp((v - .5) * k + .5, 0, 1) * 255; for (let i = 0; i < n * n; i++) { p[i * 4] = s(a[i], 2.6); p[i * 4 + 1] = s(b[i], 2.6); p[i * 4 + 2] = s(c[i], 2.4); p[i * 4 + 3] = s(d[i], 1.8); } return data(p, n, n, false, 4); });

export const asphalt = n => once('asphalt' + n, () => {
  seed = 21; const h = new Float32Array(n * n), tone = new Float32Array(n * n).fill(.5), k = n / 512; stones(n, [[1500 * k * k, 4 * k, 6.5 * k], [9000 * k * k, 2 * k, 3.6 * k], [22000 * k * k, 1, 2 * k]], h, tone); const w = field(n, [[4, 1], [9, .7], [128, .5]]), p = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) { const g = 74 + h[i] * 26 + (tone[i] - .5) * 40 * (tone[i] > .9 ? 1.9 : .7) + (w[i] - .5) * 26, warm = (tone[i] * 7 % 1 - .5) * 9; p[i * 4] = clamp(g + warm + 2, 0, 255); p[i * 4 + 1] = clamp(g, 0, 255); p[i * 4 + 2] = clamp(g - warm, 0, 255); p[i * 4 + 3] = 255; }
  return { map: data(p, n, n, true, 16), nrm: data(bumps(h, n, 1.5 * k), n, n, false, 16) };
});
// One big sheet of road history: seams, patches, cracks, oil and old tyre marks. 13 m wide, 52 m long. Mid grey changes nothing.
export const history = low => once('hist' + low, () => {
  seed = 33; const W = low ? 256 : 512, H = W * 4, c = cv(W, H), g = c.getContext('2d'), m = W / 13; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9; i++) { const y = R() * H, w = (2 + R() * 4) * m, h = (3 + R() * 9) * m, x = R() * (W - w), v = R() < .5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},${.04 + R() * .07})`; g.fillRect(x, y, w, h); g.strokeStyle = 'rgba(12,12,14,.35)'; g.lineWidth = m * .05; g.strokeRect(x, y, w, h); }
  g.fillStyle = 'rgba(10,10,12,.34)'; g.fillRect(W * .499, 0, m * .045, H); g.fillRect(W * .25, 0, m * .02, H); for (let k = 0; k < 6; k++) g.fillRect(0, (k + .5) / 6 * H + R() * 30, W, m * .035);
  const crack = (x, y, a, n) => { g.beginPath(); g.moveTo(x, y); for (let k = 0; k < n; k++) { a += (R() - .5) * .9; x += Math.cos(a) * m * .28; y += Math.sin(a) * m * .28; g.lineTo(x, y); if (R() < .06 && n > 12) { g.stroke(); crack(x, y, a + (R() < .5 ? 1 : -1), n / 2 | 0); g.beginPath(); g.moveTo(x, y); } } g.stroke(); }; g.lineCap = 'round'; for (let i = 0; i < 13; i++) { g.strokeStyle = `rgba(8,8,10,${.35 + R() * .3})`; g.lineWidth = m * (.018 + R() * .03); crack(R() * W, R() * H, R() < .6 ? R() * .6 : 1.57 + R(), 10 + R() * 34 | 0); }
  for (let i = 0; i < 12; i++) { g.strokeStyle = `rgba(14,14,16,${.35 + R() * .3})`; g.lineWidth = m * .075; crack(R() * W, R() * H, R() < .7 ? 0 : 1.57, 8 + R() * 16 | 0); }   // tar repairs
  for (let i = 0; i < 26; i++) { const x = R() * W, y = R() * H, r = (.15 + R() * .7) * m, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(12,12,14,${.1 + R() * .2})`); q.addColorStop(1, 'rgba(12,12,14,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); }
  for (let i = 0; i < 15; i++) { const x = (.14 + R() * .7) * W, y = R() * H, l = (4 + R() * 22) * m, b = (R() - .5) * m * 1.4, a = .1 + R() * .2; for (const o of [0, 1.62 * m]) { const q = g.createLinearGradient(0, y, 0, y + l); q.addColorStop(0, 'rgba(8,8,9,0)'); q.addColorStop(.3, `rgba(8,8,9,${a})`); q.addColorStop(1, `rgba(8,8,9,${a * .4})`); g.strokeStyle = q; g.lineWidth = m * .3; g.beginPath(); g.moveTo(x + o, y); g.quadraticCurveTo(x + o, y + l / 2, x + o + b, y + l); g.stroke(); } }
  const t = pic(c, true, 16); t.colorSpace = THREE.NoColorSpace; return t;
});
export const turf = n => once('turf' + n, () => {
  seed = 5; const c = cv(n, n), g = c.getContext('2d'), k = n / 512; g.fillStyle = '#5b5f3a'; g.fillRect(0, 0, n, n); const hues = [[86, 96, 50], [104, 108, 58], [74, 84, 44], [128, 120, 74], [96, 92, 54], [62, 74, 38], [150, 138, 92]];
  for (let i = 0; i < 26000 * k * k; i++) { const q = hues[R() * R() * 7 | 0], v = .62 + i / (26000 * k * k) * .5 + (R() - .5) * .22, x = R() * n, y = R() * n, a = R() * 6.28, l = (3 + R() * 8) * k; g.strokeStyle = `rgb(${q[0] * v | 0},${q[1] * v | 0},${q[2] * v | 0})`; g.lineWidth = (.8 + R() * .9) * k; for (const [ox, oy] of [[0, 0], [x < 12 ? n : x > n - 12 ? -n : 0, y < 12 ? n : y > n - 12 ? -n : 0]]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); g.stroke(); } }
  const d = g.getImageData(0, 0, n, n).data, h = new Float32Array(n * n); for (let i = 0; i < n * n; i++) h[i] = (d[i * 4] + d[i * 4 + 1]) / 510; return { map: pic(c, true, 8), nrm: data(bumps(h, n, 2.4), n, n, false, 8) };
});
// Raked gravel: stones, with the ridges the tractor leaves across the trap.
export const gravel = n => once('gravel' + n, () => {
  seed = 77; const h = new Float32Array(n * n), tone = new Float32Array(n * n).fill(.5), k = n / 512; stones(n, [[2600 * k * k, 4 * k, 8 * k], [9000 * k * k, 2.4 * k, 4.5 * k], [12000 * k * k, 1.2 * k, 2.6 * k]], h, tone); const p = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, rib = .5 + .5 * Math.sin(y / n * 6.2832 * 5), g = .42 + h[i] * .34 + (tone[i] - .5) * .36 + rib * .2; h[i] += rib * 1.9; p[i * 4] = clamp(g * 204, 0, 255); p[i * 4 + 1] = clamp(g * (184 + tone[i] * 8), 0, 255); p[i * 4 + 2] = clamp(g * (150 + tone[i] * 24), 0, 255); p[i * 4 + 3] = 255; }
  return { map: data(p, n, n, true, 8), nrm: data(bumps(h, n, 1.25), n, n, false, 8) };
});
export const concrete = n => once('conc' + n, () => {
  seed = 41; const a = field(n, [[4, 1], [11, .7], [37, .5], [90, .4], [n / 2, .5]]), s = field(n, [[23, 1], [61, .7]]), h = new Float32Array(n * n), p = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const pit = s[i] > .72 ? -.25 : 0, g = 176 + (a[i] - .5) * 120 + pit * 90; h[i] = a[i] + pit; p[i * 4] = clamp(g + 3, 0, 255); p[i * 4 + 1] = clamp(g, 0, 255); p[i * 4 + 2] = clamp(g - 6, 0, 255); p[i * 4 + 3] = 255; }
  return { map: data(p, n, n, true, 8), nrm: data(bumps(h, n, 1.6), n, n, false, 8) };
});
// Galvanised steel: long scratches, dull patches, dirt towards the bottom.
export const steel = () => once('steel', () => { seed = 14; const n = 256, a = field(n, [[5, 1], [13, .7], [40, .4]]), p = new Uint8Array(n * n * 4), row = Float32Array.from({ length: n }, R); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, g = 178 + (a[i] - .5) * 88 + (row[y] - .5) * 26 + (R() - .5) * 10; p[i * 4] = p[i * 4 + 1] = clamp(g, 0, 255); p[i * 4 + 2] = clamp(g + 4, 0, 255); p[i * 4 + 3] = 255; } return data(p, n, n, true, 8); });
export const mesh = () => once('mesh', () => { const n = 128, c = cv(n, n), g = c.getContext('2d'); g.strokeStyle = 'rgba(176,184,190,.95)'; g.lineWidth = 2.6; for (let k = -n; k < n * 2; k += 32) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + n, n); g.moveTo(k + n, 0); g.lineTo(k, n); g.stroke(); } return pic(c, true, 8); });

/* foliage: four cells on one sheet: leaves, needles, bush, dry grass */
export const leaves = n => once('leaf' + n, () => {
  seed = 63; const c = cv(n, n), g = c.getContext('2d'), H = n / 2, k = n / 1024, cell = (cx, cy, f) => { g.save(); g.beginPath(); g.rect(cx * H, cy * H, H, H); g.clip(); g.translate(cx * H + H / 2, cy * H + H / 2); f(); g.restore(); }, tone = (v, a, b) => { const q = i => a[i] + (b[i] - a[i]) * R(); return `rgb(${q(0) * v | 0},${q(1) * v | 0},${q(2) * v | 0})`; };
  const spray = (count, rx, ry, size, thin, a, b, ang) => { for (let i = 0; i < count; i++) { const t = R() * 6.28, r = Math.sqrt(R()) * (.86 + .08 * Math.sin(t * 4 + 1) + .09 * Math.sin(t * 9) + .07 * Math.sin(t * 17 + 2)), x = Math.cos(t) * r * rx * H, y = Math.sin(t) * r * ry * H, d = i / count, v = .4 + .5 * d + .25 * (-y / H) + R() * .12, s = size * (0.7 + R() * .7) * k; g.fillStyle = tone(v, a, b); g.save(); g.translate(x, y); g.rotate(ang ? ang(x, y) : R() * 6.28); g.beginPath(); g.ellipse(0, 0, s, s * thin, 0, 0, 7); g.fill(); g.restore(); } };
  cell(0, 0, () => { spray(1500, .43, .41, 15, .52, [150, 168, 84], [196, 206, 120]); });
  cell(1, 0, () => { spray(2200, .45, .38, 22, .085, [132, 158, 98], [178, 196, 128]); });
  cell(0, 1, () => { spray(1300, .46, .4, 12, .5, [168, 160, 90], [206, 196, 128]); });
  cell(1, 1, () => { for (let i = 0; i < 620; i++) { const x = (R() - .5) * H * .84, l = H * (.3 + R() * .58) * (1 - Math.abs(x / H) * .9), b = (R() - .5) * H * .34, v = .5 + R() * .55; g.strokeStyle = tone(v, [196, 176, 112], [226, 208, 150]); g.lineWidth = (2.2 + R() * 2.6) * k; g.beginPath(); g.moveTo(x, H / 2); g.quadraticCurveTo(x + b * .2, H / 2 - l * .6, x + b, H / 2 - l); g.stroke(); } });
  const d = g.getImageData(0, 0, n, n), p = d.data; for (let i = 0; i < p.length; i += 4) if (p[i + 3] < 40) { p[i] = 118; p[i + 1] = 124; p[i + 2] = 70; } const t = data(new Uint8Array(p.buffer.slice(0)), n, n, true, 4); t.flipY = false; return t;
});
// A row of spectators, packed shoulder to shoulder. Tiles sideways.
export const crowd = low => once('crowd' + low, () => {
  seed = 88; const W = low ? 512 : 2048, H = W / 8, c = cv(W, H), g = c.getContext('2d'), shirts = ['#b3282e', '#d9d9d6', '#28406e', '#cf9a26', '#33343a', '#e6e3d8', '#7d8a94', '#bf5a2c', '#35694f', '#8f2f4b', '#4a78a8', '#f0f0ee'], skin = ['#e0b08c', '#c99672', '#9a6a48', '#6d482f', '#eec6a4'], hair = ['#241a14', '#3d2a1c', '#6b4a2b', '#171717', '#8c8b88'];
  for (let row = 0; row < 2; row++) { const n = 58; for (let i = 0; i < n; i++) { if (R() < .06) continue; const w = W / n, x = (i + .5 + row * .5 + (R() - .5) * .3) * w, s = w * (.9 + R() * .25), y = H * (.44 + row * .16) - R() * H * .07, v = row ? 1 : .72, col = new THREE.Color(shirts[R() * shirts.length | 0]).multiplyScalar(v).getStyle(); for (const o of [0, -W]) { const X = x + o; g.fillStyle = col; g.beginPath(); g.ellipse(X, y + s * 1.25, s * .62, s * 1.1, 0, 0, 7); g.fill(); g.fillRect(X - s * .6, y + s * 1.2, s * 1.2, H); const sk = skin[R() * 5 | 0]; if (R() < .16) { g.strokeStyle = sk; g.lineWidth = s * .24; g.beginPath(); g.moveTo(X - s * .5, y + s * .8); g.lineTo(X - s * .75, y - s * .55); g.moveTo(X + s * .5, y + s * .8); g.lineTo(X + s * .7, y - s * .6); g.stroke(); } g.fillStyle = sk; g.beginPath(); g.ellipse(X, y, s * .33, s * .42, 0, 0, 7); g.fill(); g.fillStyle = R() < .3 ? shirts[R() * 12 | 0] : hair[R() * 5 | 0]; g.beginPath(); g.ellipse(X, y - s * .12, s * .36, s * .34, 0, 3.05, 6.4); g.fill(); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(X - s * .62, y + s * 1.7, s * .22, H); } } }
  return pic(c, true, 4);
});
