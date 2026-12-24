// The chalk: drawing a loop, and showing loops as thumbnails.
import { buildTrack } from '../shared/track.js';
import { COLORS } from '../shared/const.js';
import { scratch } from './audio.js';

const grain = {}; export function chalkInk(ctx, color) {
  const k = color; if (!grain[k]) { const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'), d = g.createImageData(96, 96), v = parseInt(color.slice(1), 16); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = v >> 16; d.data[i + 1] = v >> 8 & 255; d.data[i + 2] = v & 255; d.data[i + 3] = Math.random() < .24 ? 40 : 175 + Math.random() * 80; } g.putImageData(d, 0, 0); grain[k] = c; }
  return ctx.createPattern(grain[k], 'repeat');
}
export function trace(g, p, close) { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); if (close) g.closePath(); }
export function thumb(cv, w, color) {
  const W = cv.width, H = cv.height, g = cv.getContext('2d'); g.clearRect(0, 0, W, H); let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of w.pts) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }
  const k = Math.min((W - 44) / (c - a || 1), (H - 44) / (d - b || 1)), p = w.pts.map(([x, y]) => [W / 2 + (x - (a + c) / 2) * k, H / 2 + (y - (b + d) / 2) * k]); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = chalkInk(g, COLORS[color]); g.lineWidth = W / 36; trace(g, p, true); g.stroke();
}
function simplify(p, tol) { if (p.length < 3) return p; const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1; const st = [[0, p.length - 1]]; while (st.length) { const [a, b] = st.pop(), [ax, ay] = p[a], dx = p[b][0] - ax, dy = p[b][1] - ay, l = Math.hypot(dx, dy); let m = tol, k = -1; for (let i = a + 1; i < b; i++) { const d = l ? Math.abs((p[i][0] - ax) * dy - (p[i][1] - ay) * dx) / l : Math.hypot(p[i][0] - ax, p[i][1] - ay); if (d > m) { m = d; k = i; } } if (k > 0) { keep[k] = 1; st.push([a, k], [k, b]); } } return p.filter((_, i) => keep[i]); }

export class Sketch {
  constructor(cv, onChange) {
    this.cv = cv; this.onChange = onChange; this.color = '#f4f1e8'; this.reset(); let id = null;
    const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    cv.addEventListener('pointerdown', e => { if (id !== null) return; e.preventDefault(); id = e.pointerId; try { cv.setPointerCapture(id); } catch {} this.reset(); this.raw = [at(e)]; this.live = true; this.onChange(this); this.paint(); });
    cv.addEventListener('pointermove', e => { if (e.pointerId !== id) return; for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = at(q), l = this.raw[this.raw.length - 1]; const d = Math.hypot(p[0] - l[0], p[1] - l[1]); if (d > 2.5) { this.raw.push(p); scratch(d); clearTimeout(this.hush); this.hush = setTimeout(() => scratch(0), 60); } } this.queue(); });
    for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, e => { if (e.pointerId !== id) return; id = null; this.live = false; scratch(0); this.finish(); });
    addEventListener('resize', () => { if (document.body.dataset.screen === 'draw') { this.size(); this.reset(); this.onChange(this); } });
  }
  reset() { this.raw = []; this.res = null; this.pts = null; this.flip = false; this.live = false; if (this.g) this.paint(); }
  size() { const d = Math.min(2, devicePixelRatio || 1), r = this.cv.getBoundingClientRect(); this.cv.width = r.width * d; this.cv.height = r.height * d; this.g = this.cv.getContext('2d'); this.g.setTransform(d, 0, 0, d, 0, 0); this.w = r.width; this.h = r.height; this.paint(); }
  queue() { if (this.q) return; this.q = true; requestAnimationFrame(() => { this.q = false; this.paint(); }); }
  finish() {
    if (this.raw.length < 12) { this.reset(); this.onChange(this); return; }
    const k = 1000 / Math.max(this.w, this.h); this.k = k; let p = this.raw.map(q => [q[0] * k, q[1] * k]), tol = 1.2, s = simplify(p, tol); while (s.length > 360) s = simplify(p, tol *= 1.5);
    // Overshot the start? Trim the tail back to where the loop closes.
    const n = s.length, from = Math.floor(n * .75); let b = -1, m = 45; for (let i = from; i < n; i++) { const d = Math.hypot(s[i][0] - s[0][0], s[i][1] - s[0][1]); if (d < m) { m = d; b = i; } } if (b > 0) s = s.slice(0, b);
    this.pts = s.map(q => [Math.round(q[0]), Math.round(q[1])]); this.check();
  }
  check() { this.res = buildTrack(this.pts, this.flip); this.paint(); this.onChange(this); }
  paint() {
    const g = this.g; if (!g) return; g.clearRect(0, 0, this.w, this.h); g.lineJoin = g.lineCap = 'round'; const r = this.res;
    if (r?.ok) {
      const t = r.track, k = this.k, P = [], wd = (() => { const a = r.map(0, 0), b = r.map(10, 0); return (b[0] - a[0]) / k / 10; })(); for (let i = 0; i < t.n; i += 2) { const q = r.map(t.x[i], t.z[i]); P.push([q[0] / k, q[1] / k]); }
      g.strokeStyle = '#33363d'; g.lineWidth = Math.max(11, 17 * wd); trace(g, P, true); g.stroke(); g.strokeStyle = chalkInk(g, this.color); g.lineWidth = 4; trace(g, P, true); g.stroke();
      // bridges, start line and direction
      const a = P[0], x = t.tx[0], y = t.tz[0]; g.strokeStyle = '#ffd23f'; g.lineWidth = 6; g.beginPath(); g.moveTo(a[0] - y * 15, a[1] + x * 15); g.lineTo(a[0] + y * 15, a[1] - x * 15); g.stroke();
      const o = [a[0] + y * 32, a[1] - x * 32]; g.lineWidth = 4; g.beginPath(); g.moveTo(o[0] - x * 14, o[1] - y * 14); g.lineTo(o[0] + x * 16, o[1] + y * 16); g.lineTo(o[0] + x * 7 - y * 8, o[1] + y * 7 + x * 8); g.moveTo(o[0] + x * 16, o[1] + y * 16); g.lineTo(o[0] + x * 7 + y * 8, o[1] + y * 7 - x * 8); g.stroke();
    } else if (this.raw.length) {
      g.strokeStyle = chalkInk(g, this.color); g.lineWidth = 7; trace(g, this.raw, !!r); g.stroke();
      if (this.live) { const a = this.raw[0]; g.strokeStyle = '#ffd23f'; g.lineWidth = 3; g.beginPath(); g.arc(a[0], a[1], 16, 0, 7); g.stroke(); }
      if (r?.at) { g.strokeStyle = '#ff2f55'; g.lineWidth = 5; g.beginPath(); g.arc(r.at.x / this.k, r.at.y / this.k, 26, 0, 7); g.stroke(); }
    }
  }
}
