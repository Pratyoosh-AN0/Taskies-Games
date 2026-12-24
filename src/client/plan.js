// Circuit plans in chalk: thumbnails, the lobby plan, the drawing board, the opening
// screen, the share card, and challenge links.
import { buildTrack } from '../shared/track.js';
import { COLORS } from '../shared/const.js';
import { scratch } from './audio.js';

const inks = {}; function ink(ctx, color) {
  if (!inks[color]) { const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'), d = g.createImageData(96, 96), v = parseInt(color.slice(1), 16); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = v >> 16; d.data[i + 1] = v >> 8 & 255; d.data[i + 2] = v & 255; d.data[i + 3] = Math.random() < .16 ? 70 : 190 + Math.random() * 65; } g.putImageData(d, 0, 0); inks[color] = c; }
  return ctx.createPattern(inks[color], 'repeat');
}
const line = (g, p, close) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); if (close) g.closePath(); };
export function car() { const N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), u = document.createElementNS(N, 'use'); u.setAttribute('href', '#car'); s.setAttribute('class', 'car'); s.setAttribute('viewBox', '0 0 86 40'); s.setAttribute('aria-hidden', 'true'); s.append(u); return s; }

const cache = new Map();
export function trackOf(w) { if (!cache.has(w.id)) { const b = buildTrack(w.pts, w.flip, w.start || 0); cache.set(w.id, b.ok ? b.track : null); if (cache.size > 60) cache.delete(cache.keys().next().value); } return cache.get(w.id); }

// Draws a built track. pt(i) gives canvas pixels for sample i. Labels only when `full`.
function plan(g, t, pt, { color = '#ffffff', w = 4, full = true, u = 1, trace } = {}) {
  const n = t.n, P = []; for (let i = 0; i < n; i += 2) P.push(pt(i)); g.save(); g.lineJoin = g.lineCap = 'round';
  if (full && t.bridges) { g.lineWidth = w * 3; g.strokeStyle = 'rgba(255,255,255,.2)'; for (let i = 0; i < n; i++) if (t.h[i] > 4) { line(g, [pt(i), pt((i + 1) % n)]); g.stroke(); } }
  g.strokeStyle = ink(g, color); g.lineWidth = w; line(g, P, true); g.stroke();
  if (trace) { g.strokeStyle = '#ffd21f'; g.lineWidth = w * .6; line(g, trace); g.stroke(); }
  const dir = i => { const a = pt((i - 2 + n) % n), b = pt((i + 2) % n), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const tick = (i, r, lw, col) => { const p = pt(i), d = dir(i); g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'butt'; g.beginPath(); g.moveTo(p[0] - d[1] * r, p[1] + d[0] * r); g.lineTo(p[0] + d[1] * r, p[1] - d[0] * r); g.stroke(); };
  tick(0, w * 2.6, Math.max(3, w * 1.3), '#ffd21f');
  if (full) {
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const p = pt(0), d = dir(0), o = [p[0] + d[1] * 25 * u, p[1] - d[0] * 25 * u]; g.lineCap = 'round'; g.strokeStyle = '#ffd21f'; g.lineWidth = 2.5 * u; g.beginPath(); g.moveTo(o[0] - d[0] * 15 * u, o[1] - d[1] * 15 * u); g.lineTo(o[0] + d[0] * 15 * u, o[1] + d[1] * 15 * u); for (const s of [-1, 1]) { g.moveTo(o[0] + d[0] * 15 * u, o[1] + d[1] * 15 * u); g.lineTo(o[0] + d[0] * 7 * u - d[1] * 6 * u * s, o[1] + d[1] * 7 * u + d[0] * 6 * u * s); } g.stroke();
    const spots = t.cn.map(([i, s]) => { const p = pt(i), d = dir(i), r = 24 * u * -s; return [p[0] - d[1] * r, p[1] + d[0] * r]; }).concat([o]);
    g.font = `600 ${15 * u}px "Barlow Condensed",sans-serif`; for (const [i, s] of [[Math.round(n / 3), 'S1'], [Math.round(n * 2 / 3), 'S2'], [t.trap, 'Trap']]) { const p = pt(i), d = dir(i); tick(i, 9 * u, 2 * u, '#ffffff'); g.fillStyle = '#cfe0ff'; const at = k => [p[0] + d[1] * k * u, p[1] - d[0] * k * u], room = q => Math.min(...spots.map(z => Math.hypot(z[0] - q[0], z[1] - q[1]))), A = at(22), B = at(-22), q = room(A) > 26 * u || room(A) >= room(B) ? A : B; g.fillText(s, q[0], q[1]); }
    g.font = `700 ${16 * u}px "Barlow Condensed",sans-serif`; t.cn.forEach(([i, s], k) => { const p = pt(i), d = dir(i), r = 24 * u * -s, x = p[0] - d[1] * r, y = p[1] + d[0] * r; g.beginPath(); g.arc(x, y, 12 * u, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.fillStyle = '#0c2a6b'; g.fillText(k + 1, x, y + u); });
  }
  g.restore();
}
function fit(t, W, H, pad) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < t.n; i++) { a = Math.min(a, t.x[i]); c = Math.max(c, t.x[i]); b = Math.min(b, t.z[i]); d = Math.max(d, t.z[i]); } const k = Math.min((W - pad * 2) / (c - a), (H - pad * 2) / (d - b)); return { k, x: W / 2 - (a + c) / 2 * k, y: H / 2 - (b + d) / 2 * k }; }
export function drawPlan(cv, t, o = {}) {
  const r = cv.getBoundingClientRect(), d = o.size ? 1 : Math.min(2, devicePixelRatio || 1), W = o.size ? o.size[0] : r.width, H = o.size ? o.size[1] : r.height; if (W < 4 || H < 4) return; cv.width = W * d; cv.height = H * d; const g = cv.getContext('2d'); g.scale(d, d);
  const u = o.u || Math.max(.62, Math.min(1.05, H / 420)), f = fit(t, W, H, o.full === false ? W * .07 : 46 * u); plan(g, t, i => [t.x[i] * f.k + f.x, t.z[i] * f.k + f.y], { u, w: o.full === false ? Math.max(2.5, W / 62) : 5 * u, ...o, trace: o.trace?.map(q => [q[0] * f.k + f.x, q[1] * f.k + f.y]) });
}

function simplify(p, tol) { if (p.length < 3) return p; const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1; const st = [[0, p.length - 1]]; while (st.length) { const [a, b] = st.pop(), [ax, ay] = p[a], dx = p[b][0] - ax, dy = p[b][1] - ay, l = Math.hypot(dx, dy); let m = tol, k = -1; for (let i = a + 1; i < b; i++) { const d = l ? Math.abs((p[i][0] - ax) * dy - (p[i][1] - ay) * dx) / l : Math.hypot(p[i][0] - ax, p[i][1] - ay); if (d > m) { m = d; k = i; } } if (k > 0) { keep[k] = 1; st.push([a, k], [k, b]); } } return p.filter((_, i) => keep[i]); }

/* ---------- drawing board ---------- */
export class Board {
  constructor(cv, onChange) {
    this.cv = cv; this.onChange = onChange; this.color = '#ffffff'; this.past = []; this.blank(); let id = null, mode = '';
    const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }, near = (a, b, r) => Math.hypot(a[0] - b[0], a[1] - b[1]) < r;
    cv.addEventListener('pointerdown', e => {
      if (id !== null) return; e.preventDefault(); id = e.pointerId; try { cv.setPointerCapture(id); } catch {} const p = at(e);
      if (this.res?.ok && near(p, this.pt(0), 30)) { mode = 'start'; this.save(); return; }
      this.save(); mode = 'draw';
      if (this.open && near(p, this.raw[this.raw.length - 1], 34)) { this.res = null; } else { this.blank(); this.raw = [p]; }   // carry on from the ring, or start afresh
      this.live = true; this.open = false; this.tell();
    });
    cv.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      if (mode === 'start') { const p = at(e), t = this.res.track; let b = 0, m = 1e9; for (let i = 0; i < t.n; i++) { const q = this.pt(i), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < m) { m = d; b = i; } } const s = this.start; let k = s + b / t.n; if (k > .5) k -= 1; if (k < -.5) k += 1; const r = buildTrack(this.pts, this.flip, k); if (r.ok && r.track.startOk) { this.start = k; this.res = r; this.note = ''; } else this.note = 'The start line needs a flat, straight bit of track.'; this.tell(); return; }
      for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = at(q), l = this.raw[this.raw.length - 1], d = Math.hypot(p[0] - l[0], p[1] - l[1]); if (d > 2.5) { this.raw.push(p); scratch(d); clearTimeout(this.hush); this.hush = setTimeout(() => scratch(0), 60); } } this.queue();
    });
    for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, e => { if (e.pointerId !== id) return; id = null; this.live = false; scratch(0); if (mode === 'draw') this.finish(false); });
    addEventListener('resize', () => { if (document.body.dataset.screen === 'draw') { this.size(); } });
    cv.addEventListener('keydown', e => {
      const s = e.shiftKey ? 40 : 10, m = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key]; this.cur ||= [this.w / 2, this.h / 2];
      if (m) { this.cur = [Math.max(0, Math.min(this.w, this.cur[0] + m[0])), Math.max(0, Math.min(this.h, this.cur[1] + m[1]))]; } else if (e.key === ' ') { if (!this.keys) { this.save(); this.blank(); this.keys = []; } this.keys.push(this.cur.slice()); this.raw = smoothKeys(this.keys); } else if (e.key === 'Enter' && this.keys?.length > 3) { this.finish(true); this.keys = null; } else return; e.preventDefault(); this.paint();
    });
  }
  blank() { this.raw = []; this.res = null; this.pts = null; this.flip = false; this.start = 0; this.live = false; this.open = false; this.note = ''; this.keys = null; }
  save() { this.past.push({ raw: this.raw, res: this.res, pts: this.pts, flip: this.flip, start: this.start, open: this.open }); if (this.past.length > 30) this.past.shift(); }
  undo() { const p = this.past.pop(); if (p) { this.blank(); Object.assign(this, p, { raw: p.raw.slice() }); this.tell(); } }
  clear() { if (!this.raw.length && !this.pts) return; this.save(); this.blank(); this.note = 'Cleared. Undo brings it back.'; this.tell(); }
  load(w) { this.blank(); this.pts = w.pts; this.flip = w.flip; this.start = w.start || 0; this.raw = []; this.check(); }
  size() { const d = Math.min(2, devicePixelRatio || 1), r = this.cv.getBoundingClientRect(); this.cv.width = r.width * d; this.cv.height = r.height * d; this.g = this.cv.getContext('2d'); this.g.setTransform(d, 0, 0, d, 0, 0); this.w = r.width; this.h = r.height; this.paint(); }
  queue() { if (this.q) return; this.q = true; requestAnimationFrame(() => { this.q = false; this.paint(); }); }
  tell() { this.paint(); this.onChange(this); }
  finish(force) {
    const a = this.raw[0], z = this.raw[this.raw.length - 1]; if (this.raw.length < 10) { const p = this.past.pop(); if (p) Object.assign(this, p); return this.tell(); }
    let L = 0; for (let i = 1; i < this.raw.length; i++) L += Math.hypot(this.raw[i][0] - this.raw[i - 1][0], this.raw[i][1] - this.raw[i - 1][1]); const reach = Math.max(46, L * .07);
    let b = -1, m = reach; for (let i = Math.floor(this.raw.length * .7); i < this.raw.length; i++) { const d = Math.hypot(this.raw[i][0] - a[0], this.raw[i][1] - a[1]); if (d < m) { m = d; b = i; } }
    if (b < 0 && !force) { this.open = true; this.note = 'Keep going from the ring, or close the loop.'; return this.tell(); }
    let r = b > 0 ? this.raw.slice(0, b + 1) : this.raw; const k = 1000 / Math.max(this.w, this.h); let p = r.map(q => [q[0] * k, q[1] * k]), tol = 1.1, s = simplify(p, tol); while (s.length > 360) s = simplify(p, tol *= 1.5);
    this.pts = s.map(q => [Math.round(q[0]), Math.round(q[1])]); this.flip = false; this.start = 0; this.open = false; this.check();
  }
  check() { this.res = buildTrack(this.pts, this.flip, this.start); this.note = this.res.ok ? (this.res.track.bridges ? `The track crosses itself, so it gets ${this.res.track.bridges > 1 ? this.res.track.bridges + ' bridges' : 'a bridge'}.` : '') : this.res.msg; this.tell(); }
  // canvas position of track sample i
  pt(i) { const t = this.res.track, k = 1000 / Math.max(this.w, this.h), q = this.res.map(t.x[i], t.z[i]); return [q[0] / k, q[1] / k]; }
  paint() {
    const g = this.g; if (!g) return; g.clearRect(0, 0, this.w, this.h); g.lineJoin = g.lineCap = 'round'; const r = this.res, u = Math.max(.72, Math.min(1.1, this.h / 620));
    if (r?.ok) { plan(g, r.track, i => this.pt(i), { u, w: 5.5 * u }); const p = this.pt(0); g.strokeStyle = 'rgba(255,210,31,.55)'; g.lineWidth = 2; g.setLineDash([5, 5]); g.beginPath(); g.arc(p[0], p[1], 26, 0, 7); g.stroke(); g.setLineDash([]); }
    else if (this.raw.length) {
      g.strokeStyle = ink(g, '#ffffff'); g.lineWidth = 6; line(g, this.raw, !!r); g.stroke(); const a = this.raw[0], z = this.raw[this.raw.length - 1];
      if (this.live || this.open) { g.strokeStyle = '#ffd21f'; g.lineWidth = 3; for (const p of this.open ? [a, z] : [a]) { g.beginPath(); g.arc(p[0], p[1], 15, 0, 7); g.stroke(); } }
      if (r?.at) { const k = 1000 / Math.max(this.w, this.h); g.strokeStyle = '#ff5a6b'; g.lineWidth = 5; g.beginPath(); g.arc(r.at.x / k, r.at.y / k, 28, 0, 7); g.stroke(); }
    }
    if (this.keys) for (const p of this.keys) { g.fillStyle = '#ffd21f'; g.beginPath(); g.arc(p[0], p[1], 5, 0, 7); g.fill(); }
    if (this.cur && document.activeElement === this.cv) { const [x, y] = this.cur; g.strokeStyle = '#ffd21f'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x + 16, y); g.moveTo(x, y - 16); g.lineTo(x, y + 16); g.stroke(); }
  }
}
function smoothKeys(p) { if (p.length < 3) return p; const o = [], n = p.length; for (let i = 0; i < n; i++) for (let t = 0; t < 1; t += .1) { const [a, b, c, d] = [-1, 0, 1, 2].map(k => p[(i + k + n) % n]); o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))); } return o; }

/* ---------- opening screen: a plan with cars lapping it ---------- */
export class Demo {
  constructor(cv, w) { this.cv = cv; this.t = trackOf(w); this.on = false; this.cars = [0, 2, 3, 4, 1].map((c, i) => ({ c: COLORS[c], s: this.t.n - 5 - i * 9 })); addEventListener('resize', () => this.on && this.size()); }
  run(on) { if (on === this.on) return; this.on = on; if (!on) return; this.still = matchMedia('(prefers-reduced-motion:reduce)').matches; this.T = this.still ? 9 : 0; this.size(); this.last = performance.now(); const f = ts => { if (!this.on) return; if (!document.hidden) this.draw(ts); if (!this.still) requestAnimationFrame(f); }; requestAnimationFrame(f); document.fonts?.ready.then(() => { this.bg = null; }); }
  size() { const r = this.cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); this.d = d; this.W = r.width; this.H = r.height; this.cv.width = r.width * d; this.cv.height = r.height * d; this.u = Math.max(.6, Math.min(1.15, Math.min(r.width / 760, r.height / 520))); this.f = fit(this.t, r.width, r.height, 48 * this.u); this.bg = null; }
  p(k) { const t = this.t, i = Math.floor(k) % t.n, j = (i + 1) % t.n, q = k - Math.floor(k); return [(t.x[i] + (t.x[j] - t.x[i]) * q) * this.f.k + this.f.x, (t.z[i] + (t.z[j] - t.z[i]) * q) * this.f.k + this.f.y]; }
  draw(ts) {
    const dt = Math.min(.05, (ts - this.last) / 1000), g = this.cv.getContext('2d'), t = this.t, k = Math.min(1, this.T / 1.6); this.last = ts; this.T += dt; g.setTransform(this.d, 0, 0, this.d, 0, 0); g.clearRect(0, 0, this.W, this.H);
    if (k < 1) { const e = k * k * (3 - 2 * k), P = []; for (let i = 0; i < e * t.n; i += 2) P.push(this.p(i)); g.lineCap = g.lineJoin = 'round'; g.strokeStyle = ink(g, '#ffffff'); g.lineWidth = 5.5 * this.u; if (P.length > 1) { line(g, P); g.stroke(); } return; }
    if (!this.bg) { this.bg = document.createElement('canvas'); this.bg.width = this.cv.width; this.bg.height = this.cv.height; const b = this.bg.getContext('2d'); b.scale(this.d, this.d); plan(b, t, i => this.p(i), { u: this.u, w: 5.5 * this.u }); } g.drawImage(this.bg, 0, 0, this.W, this.H);
    for (const c of this.cars) { if (!this.still) c.s = (c.s + t.v[Math.floor(c.s) % t.n] * .8 * dt / t.ds) % t.n; const a = this.p(c.s), b = this.p(c.s + 1.5), r = Math.atan2(b[1] - a[1], b[0] - a[0]), z = this.u * .5; g.save(); g.translate(a[0], a[1]); g.rotate(r); g.scale(z, z); chip(g, c.c); g.restore(); }
  }
}
function chip(g, c) { const b = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x - 43, y - 20, w, h); }; for (const [x, y, w, h] of [[8, 1, 17, 9], [8, 30, 17, 9], [59, 2.5, 14, 7.5], [59, 30, 14, 7.5], [0, 8, 8, 24], [15, 9, 3, 22], [65, 9, 2.4, 22]]) b(x, y, w, h, '#071a45'); g.fillStyle = c; g.beginPath(); for (const [x, y] of [[5, 16.5], [17, 16.5], [26, 10], [43, 10], [51, 15.5], [76, 18], [76, 22], [51, 24.5], [43, 30], [26, 30], [17, 23.5], [5, 23.5]]) g.lineTo(x - 43, y - 20); g.fill(); b(74, 7, 7, 26, c); b(2, 8.5, 3, 23, '#fff'); g.fillStyle = '#071a45'; g.beginPath(); g.ellipse(-1, 0, 7.5, 4.2, 0, 0, 7); g.fill(); }

/* ---------- sharing ---------- */
const b64 = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), un = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
export function toLink(base, w, rec) { let p = w.pts, tol = 1.5; while (p.length > 110) p = simplify(w.pts, tol *= 1.4); const d = []; let x = 0, y = 0; for (const q of p) { d.push(q[0] - x, q[1] - y); [x, y] = q; } return `${base}?c=${b64(JSON.stringify([1, w.name, w.env, w.flip ? 1 : 0, +(w.start || 0).toFixed(4), d, rec ? [rec.name, rec.ms] : 0]))}`; }
export function fromLink(c) { try { const [v, name, env, f, start, d, r] = JSON.parse(un(c)); if (v !== 1 || !Array.isArray(d) || d.length < 16) return null; const pts = []; let x = 0, y = 0; for (let i = 0; i + 1 < d.length; i += 2) pts.push([x += +d[i], y += +d[i + 1]]); return buildTrack(pts, !!f, start).ok ? { name: String(name), env, flip: !!f, start, pts, rec: r ? { name: String(r[0]), ms: +r[1] } : null } : null; } catch { return null; } }
export function shareCard(cv, t, info, tall) {
  const W = tall ? 1080 : 1200, H = tall ? 1350 : 630; cv.width = W; cv.height = H; const g = cv.getContext('2d'), F = (s, x, y, z, w = 700, c = '#fff', al = 'left') => { g.font = `${w} ${z}px "Barlow Condensed",sans-serif`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(s, x, y, W - 100); };
  g.fillStyle = '#14409b'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.09)'; g.lineWidth = 1; for (let x = 0; x < W; x += 30) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  const c = document.createElement('canvas'), w = tall ? 1000 : 640, h = tall ? 760 : 560; drawPlan(c, t, { size: [w, h], u: tall ? 1.7 : 1.3, w: tall ? 9 : 7 }); g.drawImage(c, tall ? 40 : 530, tall ? 250 : 35);
  F('CHALK GP', 50, 78, 40, 800, '#ffd21f'); F(info.name, 50, tall ? 190 : 175, tall ? 116 : 92, 800); const y = tall ? 1080 : 300; F(info.head, 50, y, tall ? 84 : 66, 800, '#ffd21f'); info.lines.forEach((l, i) => F(l, 50, y + (tall ? 62 : 48) * (i + 1), tall ? 46 : 36, 600, '#dfe9ff'));
}
