// Circuit plans in chalk: thumbnails, the lobby plan, the drawing board,
// the share card and challenge links.
import { buildTrack, readLine, closeLine, addHairpin, SHEET } from '../shared/track.js';
import { scratch, beep } from './audio.js';

const inks = {}; function ink(ctx, color) {
  if (!inks[color]) { const c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d'), d = g.createImageData(96, 96), v = parseInt(color.slice(1), 16); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = v >> 16; d.data[i + 1] = v >> 8 & 255; d.data[i + 2] = v & 255; d.data[i + 3] = Math.random() < .16 ? 70 : 190 + Math.random() * 65; } g.putImageData(d, 0, 0); inks[color] = c; }
  return ctx.createPattern(inks[color], 'repeat');
}
const line = (g, p, close) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); if (close) g.closePath(); };
export function car() { const N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), u = document.createElementNS(N, 'use'); u.setAttribute('href', '#car'); s.setAttribute('class', 'car'); s.setAttribute('viewBox', '0 0 86 40'); s.setAttribute('aria-hidden', 'true'); s.append(u); return s; }

const cache = new Map();
export function trackOf(w) { if (!cache.has(w.id)) { const b = buildTrack(w.pts, w.flip, w.start || 0, w.m); cache.set(w.id, b.ok ? b.track : null); if (cache.size > 120) cache.delete(cache.keys().next().value); } return cache.get(w.id); }
export function drawOutline(cv, pts, { size = [280, 168], color = '#ffffff', w } = {}) {
  if (!pts?.length) return; const [W, H] = size, pad = W * .08; let a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  for (const [x, y] of pts) { a = Math.min(a, x); c = Math.max(c, x); b = Math.min(b, y); d = Math.max(d, y); }
  const k = Math.min((W - pad * 2) / Math.max(1, c - a), (H - pad * 2) / Math.max(1, d - b)), ox = W / 2 - (a + c) / 2 * k, oy = H / 2 - (b + d) / 2 * k;
  cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.lineJoin = g.lineCap = 'round'; g.strokeStyle = ink(g, color); g.lineWidth = w || Math.max(2.5, W / 62);
  line(g, pts.map(p => [p[0] * k + ox, p[1] * k + oy]), true); g.stroke();
}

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
      if (id !== null || this.anim) return; e.preventDefault(); id = e.pointerId; try { cv.setPointerCapture(id); } catch {} const p = at(e);
      if (this.hp && this.res?.ok) { const from = this.nearestTrack(p, 34); if (!from) { id = null; return; } mode = 'hairpin'; this.hpFrom = from; this.hpPreview = null; this.paint(); return; }
      if (this.res?.ok && near(p, this.pt(0), 30)) { mode = 'start'; this.save(); return; }
      this.save(); mode = 'draw';
      if (this.open && near(p, this.raw[this.raw.length - 1], 34)) { this.res = null; } else { this.blank(); this.raw = [p]; } this.tip = p; this.read(true);   // carry on from the ring, or start afresh
      this.live = true; this.open = false; this.tell();
    });
    cv.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      if (mode === 'hairpin') { this.hpPreview = addHairpin(this.pts, this.hpFrom, this.toSheet(at(e)), this.m); this.queue(); return; }
      if (mode === 'start') { const p = at(e), t = this.res.track; let b = 0, m = 1e9; for (let i = 0; i < t.n; i++) { const q = this.pt(i), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < m) { m = d; b = i; } } const s = this.start; let k = s + b / t.n; if (k > .5) k -= 1; if (k < -.5) k += 1; const r = buildTrack(this.pts, this.flip, k, this.m); if (r.ok && r.track.startOk) { this.start = k; this.res = r; this.note = ''; } else this.note = 'The start line needs a flat, straight bit of track.'; this.tell(); return; }
      // the line trails the pen a little, which takes the shake out of a hand or a fingertip
      for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = at(q), l = this.raw[this.raw.length - 1], n = [l[0] + (p[0] - l[0]) * .55, l[1] + (p[1] - l[1]) * .55], d = Math.hypot(n[0] - l[0], n[1] - l[1]); this.tip = p; if (d > 1.4) { this.raw.push(n); scratch(d * 1.8); clearTimeout(this.hush); this.hush = setTimeout(() => scratch(0), 60); } } this.queue();
      if (e.timeStamp - (this.readAt || 0) > 80) { this.readAt = e.timeStamp; this.read(); }
    });
    for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, e => { if (e.pointerId !== id) return; id = null; this.live = false; scratch(0); if (mode === 'hairpin') { if (k === 'pointercancel') { this.hpFrom = this.hpPreview = null; this.paint(); } else this.commitHairpin(this.hpPreview); return; } if (mode === 'draw') { if (this.raw.length > 1 && this.tip) this.raw.push(this.tip); this.tip = null; this.read(); this.finish(false); } });
    addEventListener('resize', () => { if (document.body.dataset.screen === 'draw') { this.size(); this.frame(); } });
    cv.addEventListener('keydown', e => {
      if ((e.key === 'h' || e.key === 'H') && this.res?.ok) { e.preventDefault(); this.setHairpin(!this.hp); return; }
      if (e.key === 'Escape' && this.hp) { e.preventDefault(); this.setHairpin(false); return; }
      const s = e.shiftKey ? 40 : 10, m = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key]; this.cur ||= [this.w / 2, this.h / 2];
      if (this.hp) {
        if (m) { this.cur = [Math.max(0, Math.min(this.w, this.cur[0] + m[0])), Math.max(0, Math.min(this.h, this.cur[1] + m[1]))]; if (this.hpFrom) this.hpPreview = addHairpin(this.pts, this.hpFrom, this.toSheet(this.cur), this.m); }
        else if (e.key === ' ') { const from = this.nearestTrack(this.cur, 34); if (from) { this.hpFrom = from; this.hpPreview = addHairpin(this.pts, this.hpFrom, this.toSheet(this.cur), this.m); } else { this.note = 'Move the crosshair onto the track, then press Space.'; this.tell(); return; } }
        else if (e.key === 'Enter' && this.hpFrom) { e.preventDefault(); this.commitHairpin(this.hpPreview); return; }
        else return;
        e.preventDefault(); this.paint(); return;
      }
      if (m) { this.cur = [Math.max(0, Math.min(this.w, this.cur[0] + m[0])), Math.max(0, Math.min(this.h, this.cur[1] + m[1]))]; } else if (e.key === ' ') { if (!this.keys) { this.save(); this.blank(); this.keys = []; } this.keys.push(this.cur.slice()); this.raw = smoothKeys(this.keys); } else if (e.key === 'Enter' && this.keys?.length > 3) { this.finish(true); this.keys = null; } else return; e.preventDefault(); this.paint();
    });
  }
  blank() { this.raw = []; this.res = null; this.pts = null; this.flip = false; this.start = 0; this.m = SHEET; this.live = false; this.open = false; this.note = ''; this.keys = null; this.info = null; this.marks = []; this.rings = []; this.home = false; this.view = null; this.anim = this.mix = null; this.hp = false; this.hpFrom = null; this.hpPreview = null; }
  get k() { return 1000 / Math.max(this.w, this.h); }   // screen pixels to sheet units
  // Looks at the unfinished line a dozen times a second: numbers new corners, rings new crossings, says when the loop can close.
  read(quiet) {
    const k = this.k, I = this.info = readLine(this.raw.map(p => [p[0] * k, p[1] * k]), this.m), now = performance.now(), far = (a, b, r) => Math.hypot(a.x - b.x, a.y - b.y) > r;
    // a corner keeps its number once shown; the end of the line is still changing, so only settled corners count
    I.corners.forEach((c, i) => { const m = this.marks[i]; if (m) Object.assign(m, c); else { this.marks.push({ ...c, t: now }); if (!quiet && this.live) beep(520 + Math.min(12, i) * 35, .07, .1, 'triangle'); } }); this.marks.length = I.corners.length;
    let fresh = null; const rings = I.crossings.map(c => { const o = this.rings.find(r => !far(r, c, 30)); if (!o) fresh = c; return { ...c, t: o ? o.t : now }; }); this.rings = rings; if (fresh && !quiet && this.live) beep(fresh.bridge ? 392 : 220, .16, .14, 'triangle');
    const home = this.live && this.canClose(); if (fresh) this.said = now;
    if (home) this.note = 'Let go to close the loop.'; else if (fresh) this.note = fresh.bridge ? 'The line crosses itself here. It becomes a bridge.' : 'The line crosses itself here. This crossing will be untangled.'; else if (this.live && (this.home || now - (this.said || 0) > 2600)) this.note = '';
    this.home = home; this.tell();
  }
  span() { let L = 0; for (let i = 1; i < this.raw.length; i++) L += Math.hypot(this.raw[i][0] - this.raw[i - 1][0], this.raw[i][1] - this.raw[i - 1][1]); return L; }
  canClose() { const L = this.span(); if (L * this.k < 200 || this.raw.length < 8) return false; const a = this.raw[0], z = this.live && this.tip || this.raw[this.raw.length - 1]; return Math.hypot(a[0] - z[0], a[1] - z[1]) < Math.min(60, Math.max(30, L * .07)); }
  save() { this.past.push({ raw: this.raw.slice(), res: this.res, pts: this.pts, flip: this.flip, start: this.start, m: this.m, open: this.open, view: this.view }); if (this.past.length > 30) this.past.shift(); }
  undo() { const p = this.past.pop(); if (p) { this.blank(); Object.assign(this, p, { raw: p.raw.slice() }); if (this.open) { this.read(true); this.note = 'Keep going from the ring, or close the loop.'; } else if (this.res) this.note = this.res.ok ? explain(this.res.notes) : this.res.msg; this.tell(); } }
  clear() { if (!this.raw.length && !this.pts) return; this.save(); this.blank(); this.note = 'Cleared. Undo brings it back.'; this.tell(); }
  load(w) { this.blank(); this.pts = w.pts; this.flip = w.flip; this.start = w.start || 0; this.m = w.m; this.raw = []; this.check(); }
  size() { const d = Math.min(2, devicePixelRatio || 1), r = this.cv.getBoundingClientRect(); this.cv.width = r.width * d; this.cv.height = r.height * d; this.g = this.cv.getContext('2d'); this.g.setTransform(d, 0, 0, d, 0, 0); this.w = r.width; this.h = r.height; this.paint(); }
  queue() { if (this.q) return; this.q = true; requestAnimationFrame(() => { this.q = false; this.paint(); }); }
  tell() { this.paint(); this.onChange(this); }
  // Pen lifted. Near the start (or past it) the loop closes by itself; otherwise the line waits, with a ring to pick it up from.
  finish(force) {
    const a = this.raw[0], L = this.raw.length > 1 ? this.span() : 0; if (this.raw.length < 8 || L * this.k < 160) { const p = this.past.pop(); this.blank(); if (p) Object.assign(this, p); this.note = 'Draw a bigger loop.'; return this.tell(); }
    let cut = -1; if (!force) { let m = Math.min(46, Math.max(24, L * .05)); for (let i = Math.floor(this.raw.length * .7); i < this.raw.length; i++) { const d = Math.hypot(this.raw[i][0] - a[0], this.raw[i][1] - a[1]); if (d < m) { m = d; cut = i; } } if (cut < 0 && !this.canClose()) { this.open = true; this.note = 'Keep going from the ring, or close the loop.'; return this.tell(); } }
    const from = cut > 0 ? this.raw.slice(0, cut + 1) : this.raw, whole = this.keys ? from : closeLine(from), extra = whole.slice(from.length); this.open = false; this.raw = from; this.marks = this.info?.corners.length ? this.marks : []; this.note = '';
    const build = () => {
      this.raw = whole; const k = this.k, p = whole.map(q => [q[0] * k, q[1] * k]); let tol = 1.1, s = simplify(p, tol); while (s.length > 360) s = simplify(p, tol *= 1.5);
      this.pts = s.map(q => [Math.round(q[0]), Math.round(q[1])]); this.flip = false; this.start = 0; this.check(); if (this.res.ok) { beep(660, .18, .16, 'triangle'); this.morph(whole); }
    };
    if (!extra.length || calm()) return build();
    this.play(180, u => { this.raw = from.concat(extra.slice(0, Math.ceil(u * extra.length))); }, build); this.onChange(this);
  }
  play(ms, step, done) { const t0 = performance.now(), me = this.anim = {}; const f = () => { if (this.anim !== me) return; const u = Math.min(1, (performance.now() - t0) / ms); step(u); if (u >= 1) { this.anim = null; done?.(); this.paint(); } else { this.paint(); requestAnimationFrame(f); } }; f(); }
  // Slides the drawn line onto the road that was built from it, so every repair can be seen.
  morph(drawn) {
    if (calm()) return; const N = 240, t = this.res.track, B = even(Array.from({ length: t.n }, (_, i) => this.pt(i)), N), A0 = even(drawn, N); let best = 1e18, A = A0;
    for (const src of [A0, A0.slice().reverse()]) for (let o = 0; o < N; o += 4) { let d = 0; for (let i = 0; i < N; i += 6) { const p = src[(i + o) % N], q = B[i]; d += (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; } if (d < best) { best = d; A = src.map((_, i) => src[(i + o) % N]); } }
    this.play(420, u => { const e = u * u * (3 - 2 * u); this.mix = A.map((p, i) => [p[0] + (B[i][0] - p[0]) * e, p[1] + (B[i][1] - p[1]) * e]); }, () => { this.mix = null; });
  }
  check() { this.anim = this.mix = null; this.res = buildTrack(this.pts, this.flip, this.start, this.m); this.note = this.res.ok ? explain(this.res.notes) : this.res.msg; this.marks = []; this.rings = []; this.view = null; this.tell(); this.frame(); }
  // On a small screen the buttons can cover the finished circuit, so it is fitted into the space that is left.
  frame() {
    this.view = null; if (!this.res?.ok || !this.room) return; const [top, end] = this.room(), m = 34, t = this.res.track; let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < t.n; i += 2) { const p = this.pt(i); a = Math.min(a, p[0]); c = Math.max(c, p[0]); b = Math.min(b, p[1]); d = Math.max(d, p[1]); }
    if (a > m * .6 && c < this.w - m * .6 && b > top + 14 && d < end - 14) return this.paint(); const H = Math.max(80, end - top - m * 2), k = Math.min(1, (this.w - m * 2) / (c - a), H / (d - b)), x = Math.max(m - a * k, Math.min(this.w - m - c * k, (a + c) / 2 * (1 - k))); this.view = [k, x, Math.max(top + m - b * k, Math.min(end - m - d * k, (b + d) / 2 * (1 - k)))]; this.paint();
  }
  toCanvas(q) { const k = this.k, v = this.view || [1, 0, 0]; return [q[0] / k * v[0] + v[1], q[1] / k * v[0] + v[2]]; }
  toSheet(p) { const k = this.k, v = this.view || [1, 0, 0]; return [(p[0] - v[1]) / v[0] * k, (p[1] - v[2]) / v[0] * k]; }
  nearestTrack(p, maxPx = 34) {
    const t = this.res?.track; if (!t) return null; let best = -1, m = maxPx;
    for (let i = 0; i < t.n; i++) { const q = this.pt(i), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < m) { m = d; best = i; } }
    return best < 0 ? null : this.res.map(t.x[best], t.z[best]);
  }
  setHairpin(on) {
    this.hp = !!on && !!this.res?.ok; this.hpFrom = null; this.hpPreview = null;
    this.note = this.hp ? 'Drag from the track to where the hairpin should end.' : (this.res?.ok ? explain(this.res.notes) : '');
    this.tell();
  }
  commitHairpin(h) {
    this.hpFrom = null; this.hpPreview = null;
    if (!h) { this.note = 'No room for a hairpin there.'; return this.tell(); }
    const prevU = this.res.notes.untangled.length, prev = { pts: this.pts, start: this.start, res: this.res, view: this.view };
    this.save();
    let tol = 1.1, s = simplify(h.pts, tol); while (s.length > 360) s = simplify(h.pts, tol *= 1.5);
    const nextPts = s.map(q => [Math.round(q[0]), Math.round(q[1])]), r = buildTrack(nextPts, this.flip, 0, this.m);
    if (!r.ok || r.notes.untangled.length > prevU) { this.past.pop(); Object.assign(this, prev); this.note = 'No room for a hairpin there.'; return this.tell(); }
    this.pts = nextPts; this.start = 0; this.res = r; this.marks = []; this.rings = []; this.view = null;
    this.note = 'Drag from the track to where the hairpin should end.';
    beep(660, .14, .14, 'triangle'); this.tell(); this.frame();
  }
  // canvas position of track sample i
  pt(i) { const t = this.res.track, k = 1000 / Math.max(this.w, this.h), q = this.res.map(t.x[i], t.z[i]); const v = this.view || [1, 0, 0]; return [q[0] / k * v[0] + v[1], q[1] / k * v[0] + v[2]]; }
  paint() {
    const g = this.g; if (!g) return; g.clearRect(0, 0, this.w, this.h); g.lineJoin = g.lineCap = 'round'; const r = this.res, u = Math.max(.72, Math.min(1.1, this.h / 620));
    const k = this.k; if (this.mix) { g.strokeStyle = ink(g, '#ffffff'); g.lineWidth = 5.5 * u; line(g, this.mix, true); g.stroke(); }
    else if (r?.ok) { plan(g, r.track, i => this.pt(i), { u, w: 5.5 * u }); const p = this.pt(0); g.strokeStyle = 'rgba(255,210,31,.55)'; g.lineWidth = 2; g.setLineDash([5, 5]); g.beginPath(); g.arc(p[0], p[1], 26, 0, 7); g.stroke(); g.setLineDash([]); if (this.hpFrom) { const f = this.toCanvas(this.hpFrom); g.fillStyle = '#ffd21f'; g.beginPath(); g.arc(f[0], f[1], 6, 0, 7); g.fill(); } if (this.hpPreview?.pts) { g.strokeStyle = '#ffd21f'; g.lineWidth = 3.5 * u; g.setLineDash([10, 7]); line(g, this.hpPreview.pts.map(q => this.toCanvas(q)), true); g.stroke(); g.setLineDash([]); } }
    else if (this.raw.length) {
      g.strokeStyle = ink(g, '#ffffff'); g.lineWidth = 6; line(g, this.live && this.tip ? [...this.raw, this.tip] : this.raw, !!r); g.stroke(); const a = this.raw[0], z = this.raw[this.raw.length - 1], now = performance.now(), pop = t => { const q = Math.min(1, (now - t) / 160); if (q < 1) this.queue(); return calm() ? 1 : q * (2 - q); };
      for (const c of this.rings) { const x = c.x / k, y = c.y / k; g.strokeStyle = c.bridge ? '#ffd21f' : '#ffffff'; g.lineWidth = 2.5; g.setLineDash(c.bridge ? [] : [5, 5]); g.beginPath(); g.arc(x, y, 20 * u * (1.6 - .6 * pop(c.t)), 0, 7); g.stroke(); g.setLineDash([]); }
      g.textAlign = 'center'; g.textBaseline = 'middle'; this.marks.forEach((c, i) => { const q = pop(c.t), x = c.x / k + c.ox * 24 * u, y = c.y / k + c.oy * 24 * u; g.beginPath(); g.arc(x, y, 12 * u * q, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.font = `700 ${16 * u * q}px "Barlow Condensed",sans-serif`; g.fillStyle = '#0c2a6b'; g.fillText(i + 1, x, y + u); });
      if (this.live || this.open) { g.strokeStyle = '#ffd21f'; g.lineWidth = 3; for (const p of this.open ? [a, z] : [a]) { g.beginPath(); g.arc(p[0], p[1], this.home ? 24 : 15, 0, 7); if (this.home) { g.fillStyle = 'rgba(255,210,31,.3)'; g.fill(); } g.stroke(); } }
    }
    if (this.keys) for (const p of this.keys) { g.fillStyle = '#ffd21f'; g.beginPath(); g.arc(p[0], p[1], 5, 0, 7); g.fill(); }
    if (this.cur && document.activeElement === this.cv) { const [x, y] = this.cur; g.strokeStyle = '#ffd21f'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 16, y); g.lineTo(x + 16, y); g.moveTo(x, y - 16); g.lineTo(x, y + 16); g.stroke(); }
  }
}
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function even(p, N) { const n = p.length, c = [0]; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; c.push(c[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); } const o = []; let i = 0; for (let k = 0; k < N; k++) { const d = c[n] * k / N; while (c[i + 1] < d) i++; const t = (d - c[i]) / (c[i + 1] - c[i] || 1), a = p[i], b = p[(i + 1) % n]; o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } return o; }
// One or two sentences on what was changed between the drawing and the road.
function explain(n) {
  const o = [], u = n.untangled.length, e = n.eased; if (n.bridges) o.push(`The line crosses itself, so there ${n.bridges > 1 ? `are ${n.bridges} bridges` : 'is a bridge'}.`);
  if (u) o.push(`${u > 1 ? `${u} crossings` : 'One crossing'} had no room for a bridge and ${u > 1 ? 'were' : 'was'} untangled.`);
  if (e.length) o.push(e.length === 1 ? `Corner ${e[0]} is as tight as a car can turn.` : 'The tightest corners are as tight as a car can turn.');
  if (n.scaled) o.push(n.scaled > 0 ? 'The loop was short, so it is scaled up.' : 'The loop was long for one lap, so it is scaled down.'); return o.slice(0, 2).join(' ');
}
function smoothKeys(p) { if (p.length < 3) return p; const o = [], n = p.length; for (let i = 0; i < n; i++) for (let t = 0; t < 1; t += .1) { const [a, b, c, d] = [-1, 0, 1, 2].map(k => p[(i + k + n) % n]); o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3))); } return o; }

/* ---------- sharing ---------- */
const b64 = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), un = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));
export function toLink(base, w, rec) { let p = w.pts, tol = 1.5; while (p.length > 110) p = simplify(w.pts, tol *= 1.4); const d = []; let x = 0, y = 0; for (const q of p) { d.push(q[0] - x, q[1] - y); [x, y] = q; } const a = [2, w.name, w.env, w.flip ? 1 : 0, +(w.start || 0).toFixed(4), d, rec ? [rec.name, rec.ms] : 0]; if (w.m != null) a.push(+w.m.toFixed(4)); return `${base}?c=${b64(JSON.stringify(a))}`; }
export function fromLink(c) { try { const [v, name, env, f, start, d, r, rawM] = JSON.parse(un(c)); if ((v !== 1 && v !== 2) || !Array.isArray(d) || d.length < 16) return null; const pts = []; let x = 0, y = 0; for (let i = 0; i + 1 < d.length; i += 2) pts.push([x += +d[i], y += +d[i + 1]]); const m = v === 2 && Number.isFinite(rawM) && rawM >= .5 && rawM <= 2 ? rawM : undefined; return buildTrack(pts, !!f, start, m).ok ? { name: String(name), env, flip: !!f, start, pts, ...(m !== undefined ? { m } : {}), rec: r ? { name: String(r[0]), ms: +r[1] } : null } : null; } catch { return null; } }
export function shareCard(cv, t, info, tall) {
  const W = tall ? 1080 : 1200, H = tall ? 1350 : 630; cv.width = W; cv.height = H; const g = cv.getContext('2d'), F = (s, x, y, z, w = 700, c = '#fff', al = 'left') => { g.font = `${w} ${z}px "Barlow Condensed",sans-serif`; g.fillStyle = c; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(s, x, y, W - 100); };
  g.fillStyle = '#14409b'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.09)'; g.lineWidth = 1; for (let x = 0; x < W; x += 30) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  const c = document.createElement('canvas'), w = tall ? 1000 : 640, h = tall ? 760 : 560; drawPlan(c, t, { size: [w, h], u: tall ? 1.7 : 1.3, w: tall ? 9 : 7 }); g.drawImage(c, tall ? 40 : 530, tall ? 250 : 35);
  F('CHALK GP', 50, 78, 40, 800, '#ffd21f'); F(info.name, 50, tall ? 190 : 175, tall ? 116 : 92, 800); const y = tall ? 1080 : 300; F(info.head, 50, y, tall ? 84 : 66, 800, '#ffd21f'); info.lines.forEach((l, i) => F(l, 50, y + (tall ? 62 : 48) * (i + 1), tall ? 46 : 36, 600, '#dfe9ff'));
}
