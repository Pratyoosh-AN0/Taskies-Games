// The ground everything is painted on, and the little race on the opening screen.
import { chalkInk, trace } from './draw.js';
import { COLORS } from '../shared/const.js';

export function car() { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#car'); s.setAttribute('class', 'car'); s.setAttribute('viewBox', '0 0 86 40'); s.setAttribute('aria-hidden', 'true'); s.append(u); return s; }

// --tarmac: a tile of stones in bitumen. --wear: holes that make paint look driven over.
export function paintTarmac(style) {
  const make = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); return `url(${c.toDataURL()})`; }, R = Math.random;
  style.setProperty('--tarmac', make(384, (g, n) => { for (let i = 0; i < 15000; i++) { const l = R(), r = .4 + R() * 1.1; g.fillStyle = l < .5 ? `rgba(28,30,36,${.08 + R() * .22})` : `rgba(226,228,232,${.03 + R() * .13})`; g.beginPath(); g.arc(R() * n, R() * n, r, 0, 7); g.fill(); } }));
  style.setProperty('--wear', make(256, (g, n) => { g.fillStyle = '#000'; g.fillRect(0, 0, n, n); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 2600; i++) { g.globalAlpha = .25 + R() * .6; g.beginPath(); g.arc(R() * n, R() * n, .3 + R() * R() * 1.7, 0, 7); g.fill(); } }));
}

// A loop chalks itself around the title, then cars set off along it.
export class Demo {
  constructor(cv) { this.cv = cv; this.on = false; this.t = 0; this.cars = [0, 2, 3, 4].map((c, i) => ({ c: COLORS[c], s: -.028 * i, v: .058 - i * .0022, w: i * 2 })); addEventListener('resize', () => this.on && this.size()); }
  run(on) { if (on === this.on) return; this.on = on; if (!on) return; this.size(); this.last = performance.now(); this.t = matchMedia('(prefers-reduced-motion:reduce)').matches ? 99 : 0; this.still = this.t > 9; const f = ts => { if (!this.on) return; if (!document.hidden) this.draw(ts); if (!this.still) requestAnimationFrame(f); }; requestAnimationFrame(f); }
  size() {
    const d = Math.min(1.5, devicePixelRatio || 1), w = innerWidth, h = innerHeight, m = Math.min(w, h), cx = w / 2, cy = h / 2, a = w / 2 - m * .085, b = h / 2 - m * .085; this.cv.width = w * d; this.cv.height = h * d; this.d = d; this.m = m; this.p = []; const n = 360;
    for (let i = 0; i < n; i++) { const t = i / n * 6.28318, c = Math.cos(t), s = Math.sin(t), q = 1 - .035 * (1 + Math.sin(t * 3 + 1)) - .025 * (1 + Math.sin(t * 7)); this.p.push([cx + Math.sign(c) * Math.abs(c) ** .5 * a * q, cy + Math.sign(s) * Math.abs(s) ** .5 * b * q]); }
    // even spacing, so the cars keep a steady speed
    const cum = [0]; for (let i = 0; i < n; i++) { const e = this.p[(i + 1) % n]; cum.push(cum[i] + Math.hypot(e[0] - this.p[i][0], e[1] - this.p[i][1])); } const o = []; for (let i = 0, k = 0; i < 400; i++) { const s = i / 400 * cum[n]; while (cum[k + 1] < s) k++; const f = (s - cum[k]) / (cum[k + 1] - cum[k] || 1), A = this.p[k], B = this.p[(k + 1) % n]; o.push([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]); } this.p = o; this.len = cum[n];
    if (this.still && this.on) this.draw(performance.now());
  }
  at(s) { const n = this.p.length, k = ((s % 1) + 1) % 1 * n, i = Math.floor(k), f = k - i, a = this.p[i], b = this.p[(i + 1) % n]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; }
  draw(ts) {
    const dt = Math.min(.05, (ts - this.last) / 1000); this.last = ts; this.t += dt; const g = this.cv.getContext('2d'), k = Math.min(1, this.t / 1.7), e = k * k * (3 - 2 * k); g.setTransform(this.d, 0, 0, this.d, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight);
    g.lineJoin = g.lineCap = 'round'; g.lineWidth = this.m * .014; g.strokeStyle = chalkInk(g, '#f6f3ea'); trace(g, e < 1 ? this.p.slice(0, Math.max(2, e * this.p.length | 0)) : this.p, e >= 1); g.stroke(); if (e < 1) return;
    const L = this.m * .115; for (const c of this.cars) { if (!this.still) c.s += c.v * dt * 1500 / this.len * Math.min(1, (this.t - 1.7) / 1.2); const [x, y, r] = this.at(c.s + .1), o = Math.sin(this.t * .7 + c.w) * L * .13; g.save(); g.translate(x - Math.sin(r) * o, y + Math.cos(r) * o); g.rotate(r); g.scale(L / 86, L / 86); this.car(g, c.c); g.restore(); }
  }
  car(g, c) {
    const b = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x - 43, y - 20, w, h); }; g.fillStyle = 'rgba(20,22,27,.3)'; g.fillRect(-40, -14, 80, 34); for (const [x, y, w, h] of [[8, 1, 17, 9], [8, 30, 17, 9], [59, 2.5, 14, 7.5], [59, 30, 14, 7.5], [0, 8, 8, 24], [15, 9, 3, 22], [65, 9, 2.4, 22]]) b(x, y, w, h, '#1d1f24');
    g.fillStyle = c; g.beginPath(); for (const [x, y] of [[5, 16.5], [17, 16.5], [26, 11], [43, 11], [51, 16], [76, 18.2], [76, 21.8], [51, 24], [43, 29], [26, 29], [17, 23.5], [5, 23.5]]) g.lineTo(x - 43, y - 20); g.fill(); b(74, 7, 7, 26, c); b(2, 8.5, 3, 23, '#f6f3ea'); b(12, 17, 22, 6, '#f6f3ea'); g.fillStyle = '#1d1f24'; g.beginPath(); g.ellipse(-1, 0, 7.5, 4.2, 0, 0, 7); g.fill();
  }
}
