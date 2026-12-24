// The dash: speed sweep, shift lights, gear, pedals, battery and four tyres. Built once as SVG,
// then only the parts that changed are touched, so it can run every frame.
const N = 'http://www.w3.org/2000/svg', S = (t, a, p, x) => { const e = document.createElementNS(N, t); for (const k in a) e.setAttribute(k, a[k]); if (x !== undefined) e.textContent = x; p?.append(e); return e; };
const C = 130, A0 = 144, SW = 252, TOP = 340, P = (r, a) => [C + r * Math.cos(a * Math.PI / 180), C + r * Math.sin(a * Math.PI / 180)];
const arc = (r, a, b) => { const [x0, y0] = P(r, a), [x1, y1] = P(r, b); return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 1 : 0} ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
export class Dial {
  constructor(root) {
    const v = this.v = S('svg', { viewBox: '0 0 260 226', 'aria-hidden': 'true' }); root.append(v); this.m = {};
    const sweep = (r, a, b, w, cls) => { S('path', { d: arc(r, a, b), class: 'trk', 'stroke-width': w }, v); return S('path', { d: arc(r, a, b), class: cls, 'stroke-width': w, pathLength: 100, 'stroke-dasharray': '0 200' }, v); };
    S('circle', { cx: C, cy: C, r: 126, class: 'face' }, v); this.speed = sweep(103, A0, A0 + SW, 9, 'spd');
    for (let k = 0; k <= TOP; k += 20) { const a = A0 + k / TOP * SW, big = k % 100 === 0, [x0, y0] = P(97, a), [x1, y1] = P(big ? 88 : 93, a); S('line', { x1: x0, y1: y0, x2: x1, y2: y1, class: big ? 'tk b' : 'tk' }, v); if (big) { const [x, y] = P(77, a); S('text', { x, y: y + 5, class: 'num' }, v, k); } }
    this.leds = Array.from({ length: 15 }, (_, i) => S('path', { d: arc(119, 198 + i * 9.7, 198 + i * 9.7 + 7.4), class: 'led ' + (i < 5 ? 'g' : i < 10 ? 'r' : 'b'), 'stroke-width': 8 }, v));
    this.gas = sweep(64, 158, 262, 7, 'gas'); this.brk = sweep(64, 382, 278, 7, 'brk');
    this.gear = S('text', { x: C, y: 128, class: 'gear' }, v, 'N'); this.kmh = S('text', { x: C, y: 171, class: 'kmh' }, v, '0'); S('text', { x: C, y: 187, class: 'unit' }, v, 'km/h');
    S('rect', { x: 82, y: 203, width: 96, height: 11, rx: 2, class: 'cell' }, v); this.ers = S('rect', { x: 84, y: 205, width: 92, height: 7, class: 'ers' }, v); this.et = S('text', { x: C, y: 224, class: 'unit' }, v, '');
  }
  set(k, v, f) { if (this.m[k] !== v) { this.m[k] = v; f(v); } }
  draw({ u, rpm, gear, gas, brk, ers, boost, flash }) {
    const d = (e, k, v) => this.set(k, Math.round(Math.max(0, Math.min(1, v)) * 250), q => e.setAttribute('stroke-dasharray', `${q / 2.5} 200`)), km = Math.abs(u) * 3.6;
    d(this.speed, 's', km / TOP); d(this.gas, 'g', gas); d(this.brk, 'b', brk); this.set('n', Math.round(rpm * 15), n => this.leds.forEach((e, i) => e.classList.toggle('on', i < n))); this.set('fl', flash, v => this.v.classList.toggle('shift', v));
    this.set('k', Math.round(km), v => this.kmh.textContent = v); this.set('ge', gear, v => this.gear.textContent = v); this.set('e', Math.round(ers * 92), v => this.ers.setAttribute('width', v)); this.set('bo', !!boost, v => this.v.classList.toggle('boost', v));
  }
}
const heat = T => T < 80 ? '#5aa9ff' : T < 112 ? '#3ddc84' : T < 124 ? '#ffb020' : '#ff3b4e', worn = w => w < .5 ? '#3ddc84' : w < .78 ? '#ffd21f' : '#ff3b4e';
export class Tyres {
  constructor(root) {
    const v = this.v = S('svg', { viewBox: '0 0 96 112', role: 'img', 'aria-label': 'Tyre condition' }); root.append(v); S('path', { d: 'M48 8l6 16v24l8 10v26l-8 12H42l-8-12V58l8-10V24z', class: 'chassis' }, v);
    this.t = [[4, 10], [66, 10], [4, 66], [66, 66]].map(([x, y]) => { S('rect', { x, y, width: 26, height: 36, rx: 5, class: 'tb' }, v); return { x, y, fill: S('rect', { x: x + 2, y: y + 2, width: 22, height: 32, rx: 3 }, v), rim: S('rect', { x: x + .5, y: y + .5, width: 25, height: 35, rx: 5, class: 'rim' }, v), n: S('text', { x: x + 13, y: y + 23.5 }, v, '') }; });
    this.ring = S('circle', { cx: 48, cy: 57, r: 12, class: 'ring' }, v); this.k = S('text', { x: 48, y: 62.5, class: 'kind' }, v, ''); this.key = '';
  }
  // wt: wear per tyre, T: temperature, ty: {k, color}
  draw(wt, T, ty) {
    const key = wt.map(w => Math.round(w * 100)).join() + (T / 3 | 0) + ty.k; if (key === this.key) return; this.key = key; this.ring.setAttribute('stroke', ty.color); this.k.textContent = ty.k;
    wt.forEach((w, i) => { const q = this.t[i], left = Math.max(0, Math.min(1, 1 - w)); q.fill.setAttribute('height', 32 * left); q.fill.setAttribute('y', q.y + 2 + 32 * (1 - left)); q.fill.setAttribute('fill', worn(w)); q.rim.setAttribute('stroke', heat(T)); q.n.textContent = Math.round(left * 100); });
  }
}
