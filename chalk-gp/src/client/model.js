// The detailed open-wheel car. One shape is shared by every car; each car gets its own painted
// skin (colours, stripes, invented sponsors, number, name), so ten cars cost little more than one.
import * as THREE from 'three';
import { Geo, lin } from './world.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), Z0 = 2.7, ZL = 5.2, H = 1024;
// skin layout, in pixels: right side, left side, top, rear-wing text, plain swatches
const SIDE = [0, 300], TOPC = 740, PY = 236, PX = 150, SW = { c: 690, a: 770, k: 850, w: 930 }, SWY = 985;

/* ---------- shapes ---------- */
// Smooth body from cross-sections [z, halfWidth, bottom, top, squareness, xOffset], rounded between them.
function skin(sec, seg, sub) {
  const S = sec.map(s => [s[0], s[1], s[2], s[3], s[4] ?? .7, s[5] ?? 0]), rows = [], cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
  for (let i = 0; i < S.length - 1; i++) for (let k = 0; k < sub; k++) { const q = [S[Math.max(0, i - 1)], S[i], S[i + 1], S[Math.min(S.length - 1, i + 2)]]; rows.push(S[0].map((_, j) => cr(q[0][j], q[1][j], q[2][j], q[3][j], k / sub))); } rows.push(S[S.length - 1]);
  const p = [], ix = [], up = rows[0][0] < rows[rows.length - 1][0]; for (const [z, w, b, t, e, x] of rows) for (let k = 0; k < seg; k++) { const a = k / seg * 6.283185, c = Math.cos(a), s = Math.sin(a); p.push(x + Math.sign(c) * Math.abs(c) ** e * w, (b + t) / 2 + Math.sign(s) * Math.abs(s) ** e * (t - b) / 2, z); }
  const f = (a, b, c) => up ? ix.push(a, b, c) : ix.push(a, c, b); for (let i = 0; i < rows.length - 1; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + (k + 1) % seg; f(a, b, a + seg); f(b, b + seg, a + seg); }
  for (const [i, o] of [[0, true], [rows.length - 1, false]]) { const r = rows[i], c = p.length / 3; p.push(r[5], (r[2] + r[3]) / 2, r[0]); for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + (k + 1) % seg; o ? f(c, b, a) : f(c, a, b); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
// A wing element. pts run across the car: [x, y, z of the leading edge, chord, angle].
const FOIL = [[0, 0], [.04, .055], [.16, .1], [.38, .105], [.68, .06], [1, .008], [1, -.004], [.62, .004], [.3, -.012], [.08, -.03]];
function foil(pts) {
  const p = [], ix = [], m = FOIL.length; for (const [x, y, z, c, a] of pts) { const s = Math.sin(a), k = Math.cos(a); for (const [u, v] of FOIL) p.push(x, y + (v * -1 * k + u * s) * c, z - (u * k + v * s) * c); }
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < m; k++) { const a = i * m + k, b = i * m + (k + 1) % m; ix.push(a, b, a + m, b, b + m, a + m); } for (const [i, o] of [[0, 1], [pts.length - 1, 0]]) for (let k = 1; k < m - 1; k++) o ? ix.push(i * m, i * m + k + 1, i * m + k) : ix.push(i * m, i * m + k, i * m + k + 1);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); const flat = g.toNonIndexed(); flat.computeVertexNormals(); return flat;
}
// Flattened tube from a to b: wishbones, pushrods, mirror stalks.
function strut(a, b, w, t, seg) { const d = b.clone().sub(a), l = d.length(); d.normalize(); const x = V(0, 0, 1).addScaledVector(d, -d.z).normalize(), z = x.clone().cross(d), g = new THREE.CylinderGeometry(1, 1, l, seg, 1).scale(w, 1, t); return g.applyMatrix4(new THREE.Matrix4().makeBasis(x, d, z).setPosition(a.clone().add(b).multiplyScalar(.5))); }
const tube = (pts, r, n, seg) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n, r, seg);
// A thin plate cut to an outline of [z, y], standing upright at x.
function plate(out, x, th, lean = 0) { const s = new THREE.Shape(out.map(([z, y]) => new THREE.Vector2(z, y))), g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false, curveSegments: 6 }); g.rotateY(-Math.PI / 2); g.translate(x + th / 2, 0, 0); if (lean) { const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setX(i, P.getX(i) + (P.getY(i) - out[0][1]) * lean); } g.computeVertexNormals(); return g; }
// A flat plate lying down, outline of [x, z].
function slab(out, y, th) { const s = new THREE.Shape(out.map(([x, z]) => new THREE.Vector2(x, -z))), g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); return g; }

/* ---------- the car ---------- */
const made = {};
export function shape(fine) {
  if (made[fine]) return made[fine]; const P = new Geo(), D = new Geo(), seg = fine ? 28 : 14, sub = fine ? 5 : 2, ts = fine ? 10 : 6;
  const ink = lin('#0d0e11'), carbon = lin('#1b1d21'), carb2 = lin('#2a2d33'), metal = lin('#8f959d'), dark = lin('#050608'), gold = lin('#a8874a');
  // Painted parts take their skin position from where they are on the car, seen from the side or from above.
  const paint = (g, swatch) => { g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position.array, n = g.attributes.normal.array, u = new Float32Array(p.length / 3 * 2); for (let i = 0; i < p.length; i += 9) { let nx = 0, ny = 0; for (let k = 0; k < 9; k += 3) { nx += n[i + k]; ny += n[i + k + 1]; } const s = Math.abs(nx) > Math.abs(ny) * .8 ? Math.sign(nx) : 0; for (let k = 0; k < 9; k += 3) { const x = p[i + k], y = p[i + k + 1], z = p[i + k + 2], j = (i + k) / 3 * 2; let a, b; if (swatch) { a = SW[swatch] / H; b = SWY; } else if (s) { a = s > 0 ? (Z0 - z) / ZL : (z + ZL - Z0) / ZL; b = (s > 0 ? SIDE[0] : SIDE[1]) + 298 - y * PY; } else { a = (z + ZL - Z0) / ZL; b = TOPC - x * PX; } u[j] = Math.min(.999, Math.max(.001, a)); u[j + 1] = 1 - b / H; } } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); P.add(g, [1, 1, 1]); };
  const both = f => { for (const s of [-1, 1]) f(s); }, d = (g, c) => D.add(g, c);

  /* nose, tub, engine cover */
  paint(skin([[2.56, .05, .255, .315, .8], [2.5, .1, .235, .345, .75], [2.3, .135, .235, .385, .7], [1.95, .175, .24, .445, .62], [1.55, .215, .22, .52, .55], [1.1, .27, .19, .6, .52], [.72, .315, .165, .655, .5], [.4, .35, .15, .68, .5], [0, .375, .14, .7, .52], [-.45, .375, .14, .76, .56], [-.95, .33, .15, .74, .62], [-1.45, .22, .2, .62, .7], [-1.95, .1, .29, .47, .8]], seg, sub));
  paint(skin([[-.5, .135, .72, 1.12, .8], [-.62, .165, .66, 1.135, .78], [-.85, .19, .56, 1.09, .74], [-1.15, .175, .5, .99, .74], [-1.5, .125, .46, .85, .78], [-1.85, .075, .43, .7, .85], [-2.08, .045, .42, .58, .9]], seg, sub));
  d(skin([[-.555, .105, .86, 1.095, .85], [-.47, .118, .845, 1.108, .85]], seg, 1), ink); d(skin([[-.5, .09, .87, 1.08, .85], [-.462, .1, .86, 1.09, .85]], seg, 1), dark);                                      // airbox mouth
  paint(plate([[-.82, 1.05], [-1.0, 1.12], [-1.85, 1.0], [-2.02, .93], [-2.0, .55], [-1.4, .78]], 0, .016));                                                                                                    // fin
  d(new THREE.BoxGeometry(.2, .045, .09).translate(0, 1.165, -.6), gold); d(new THREE.BoxGeometry(.03, .06, .05).translate(0, 1.13, -.6), carbon);                                                             // roof camera
  d(strut(V(0, .5, 1.62), V(0, .6, 1.64), .008, .008, 5), metal); d(strut(V(0, .6, 1.64), V(0, .6, 1.72), .006, .006, 5), metal); d(strut(V(.09, .62, .98), V(.09, .74, .95), .004, .004, 4), ink);              // speed probe, aerial

  both(s => {
    /* sidepods: high mouth, cut away underneath, sloping down to the gearbox */
    paint(skin([[.5, .2, .4, .635, .6, s * .56], [.44, .235, .36, .66, .56, s * .56], [.2, .275, .28, .672, .55, s * .565], [-.2, .29, .22, .66, .58, s * .555], [-.65, .26, .18, .6, .62, s * .51], [-1.1, .19, .16, .47, .7, s * .42], [-1.5, .1, .16, .32, .8, s * .32], [-1.72, .05, .17, .25, .9, s * .27]], seg, sub));
    d(skin([[.46, .17, .43, .615, .62, s * .56], [.512, .182, .417, .622, .62, s * .56]], seg, 1), dark); for (const x of [-.06, .06]) d(new THREE.BoxGeometry(.012, .17, .02).translate(s * .56 + x, .52, .512), carbon);        // mouth
    if (fine) for (let k = 0; k < 7; k++) d(new THREE.BoxGeometry(.17, .012, .035).rotateX(-.5).rotateZ(-s * .1).translate(s * (.55 - k * .006), .672 - k * .013, -.12 - k * .085), ink);                                        // cooling gills
    /* floor, edge wing, fences */
    d(slab([[0, .62], [s * .34, .62], [s * .56, .5], [s * .76, .3], [s * .8, .02], [s * .79, -.55], [s * .74, -.8], [s * .8, -.95], [s * .74, -1.12], [s * .56, -1.2], [s * .5, -1.95], [0, -1.95]].sort(() => 0), .085, .022), carbon);
    d(new THREE.BoxGeometry(.05, .008, 1.25).rotateZ(s * .5).translate(s * .815, .125, -.3), carb2); for (const z of [.15, -.25, -.65]) d(new THREE.BoxGeometry(.05, .03, .02).translate(s * .795, .108, z), carb2);
    for (let k = 0; k < 4; k++) d(plate([[.72 - k * .05, .09], [.6 - k * .05, .24 - k * .018], [.36 - k * .04, .2 - k * .012], [.24, .09]], s * (.42 + k * .1), .01, s * .28), carbon);
    paint(plate([[.62, .1], [.7, .26], [.5, .34], [.28, .3], [.3, .1]], s * .79, .012, s * .1), 'k');
    /* mirrors */
    paint(skin([[.45, .1, .765, .855, .6, s * .66], [.5, .112, .755, .865, .62, s * .66], [.56, .1, .765, .855, .7, s * .655], [.6, .05, .79, .835, .8, s * .65]], fine ? 16 : 10, 2), 'a'); d(new THREE.BoxGeometry(.18, .076, .006).translate(s * .66, .81, .446), lin('#a9bccb')); d(strut(V(s * .56, .79, .53), V(s * .33, .66, .55), .035, .006, 6), carbon); d(strut(V(s * .7, .77, .52), V(s * .66, .66, .3), .03, .006, 6), carbon);
    /* suspension: two wishbones, pushrod and steering arm at each corner */
    const F = (a, b, w = .034, t = .009) => d(strut(V(s * a[0], a[1], a[2]), V(s * b[0], b[1], b[2]), w, t, ts), carbon), hf = [.68, .47, 1.62], lf = [.7, .21, 1.62], hr = [.62, .52, -1.5], lr = [.64, .2, -1.5];
    F([.2, .5, 1.86], hf); F([.24, .53, 1.36], hf); F([.19, .27, 1.9], lf); F([.25, .24, 1.3], lf); F([.22, .47, 1.5], [.68, .25, 1.6], .016, .011); F([.18, .4, 1.8], [.7, .39, 1.76], .022, .008);
    F([.2, .57, -1.1], hr); F([.1, .55, -1.72], hr); F([.27, .24, -1.02], lr); F([.12, .27, -1.75], lr); F([.18, .38, -1.42], [.62, .48, -1.44], .016, .011); F([.08, .34, -1.5], [.62, .35, -1.5], .024, .02); F([.1, .31, -1.86], [.64, .33, -1.7], .02, .008);
    /* brake drums and uprights inside the wheels */
    for (const [x, z, r] of [[.745, 1.62, .215], [.7, -1.5, .22]]) { d(new THREE.CylinderGeometry(r, r * .94, .16, fine ? 24 : 12).rotateZ(Math.PI / 2).translate(s * x, .345, z), carbon); d(plate([[z + .12, .24], [z + .2, .34], [z + .14, .5], [z - .02, .53], [z - .1, .4], [z - .06, .22]], s * (x - .1), .02), carb2); }
    /* front wing ends */
    paint(plate([[2.62, .1], [2.6, .2], [2.42, .3], [2.12, .335], [2.06, .3], [2.08, .1]], s * .955, .014, s * .12)); d(new THREE.BoxGeometry(.13, .01, .5).translate(s * .92, .1, 2.33), carbon); d(plate([[2.5, .22], [2.3, .34], [2.14, .35], [2.2, .25]], s * .99, .01, s * .5), carbon);
    /* rear wing ends, curved into the wing */
    paint(plate([[-1.9, .98], [-1.86, 1.12], [-1.92, 1.2], [-2.42, 1.23], [-2.47, 1.16], [-2.47, .84], [-2.36, .62], [-2.3, .36], [-2.16, .34], [-2.06, .66], [-1.98, .82]], s * .69, .02));
    if (fine) for (let k = 0; k < 4; k++) d(new THREE.BoxGeometry(.026, .008, .13).rotateX(.25).translate(s * .69, 1.16 - k * .035, -2.38), ink);
    /* halo legs, driver's arms, seat belts */
    d(strut(V(s * .1, .72, .06), V(s * .17, .66, -.12), .045, .045, 8), lin('#23252b')); d(new THREE.SphereGeometry(.042, 8, 6).translate(s * .105, .735, .1), lin('#e8e6df')); d(skin([[-.36, .1, .6, .74, .9, s * .16], [-.12, .11, .56, .7, .9, s * .15]], 10, 1), lin('#23252b')); d(new THREE.BoxGeometry(.035, .012, .2).rotateX(-.35).translate(s * .08, .742, -.13), gold);
  });

  /* cockpit: opening, padded collar, screen and wheel */
  { const ring = []; for (let k = 0; k <= 24; k++) { const a = k / 24 * 6.2832, c = Math.cos(a), q = Math.sin(a); ring.push(V(q * .245 * (c > 0 ? 1 - .28 * c : 1), .7 - .03 * c, .1 + c * (c > 0 ? .5 : .42))); } const hole = new THREE.Shape(ring.map(v => new THREE.Vector2(v.x, -v.z))); d(new THREE.ShapeGeometry(hole).rotateX(-Math.PI / 2).translate(0, .709, 0), dark); d(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring.slice(0, 24), true), fine ? 40 : 20, .022, 6), ink);
    const pad = []; for (let k = 0; k <= 10; k++) { const a = (k / 10 - .5) * 3.5 + Math.PI; pad.push(V(Math.sin(a) * .235, .755, .06 + Math.cos(a) * .4)); } d(tube(pad, .05, fine ? 24 : 12, 8), lin('#1f2126'));
    d(new THREE.BoxGeometry(.2, .11, .025).rotateX(-.5).translate(0, .725, .235), carbon); d(new THREE.BoxGeometry(.085, .05, .004).rotateX(-.5).translate(0, .735, .218), lin('#58c8ff')); if (fine) for (const [x, y, c] of [[-.07, .75, '#ff4b4b'], [.07, .75, '#3ddc84'], [-.07, .71, '#ffd21f'], [.07, .71, '#4ea1ff']]) d(new THREE.SphereGeometry(.008, 6, 5).translate(x, y, .21), lin(c));
    paint(new THREE.SphereGeometry(.152, fine ? 28 : 14, fine ? 20 : 10).scale(.95, 1.04, 1.14).translate(0, .87, -.12), 'a'); d(new THREE.SphereGeometry(.156, fine ? 28 : 14, 8, 0, 6.2832, 1.22, .46).scale(.95, 1.04, 1.14).translate(0, .872, -.118), lin('#101824')); paint(new THREE.TorusGeometry(.149, .008, 6, fine ? 28 : 14).rotateX(Math.PI / 2).scale(.95, 1, 1.14).translate(0, .945, -.12), 'c'); d(new THREE.BoxGeometry(.05, .015, .05).translate(0, 1.03, -.17), ink); }
  { const L = s => [V(s * .3, .75, -.5), V(s * .33, .9, -.36), V(s * .325, .985, -.12), V(s * .27, .995, .16), V(s * .14, .985, .4)]; const all = [...L(-1), V(0, .98, .47), ...L(1).reverse()]; d(tube(all, .033, fine ? 60 : 26, fine ? 12 : 7), carb2); d(skin([[.5, .03, .93, 1.0, .9], [.62, .024, .78, .9, .9], [.72, .022, .66, .8, .9]], 10, 2), carb2); paint(tube([V(-.17, 1.012, .36), V(0, 1.014, .455), V(.17, 1.012, .36)], .016, 12, 6), 'w'); }

  /* front wing: four curved elements hung from the nose */
  const arch = [-1, -.82, -.6, -.36, -.16, 0, .16, .36, .6, .82, 1], fw = (y, z, c, a, lift, cut, sweep) => arch.filter(k => cut ? Math.abs(k) >= cut : true).map(k => { const q = Math.abs(k), mid = Math.max(0, 1 - q / .36); return [k * .95, y + lift * Math.sin(Math.PI * Math.min(1, q * 1.02)) * .6 + mid * .02, z - q * sweep, c * (1 - .25 * mid - .15 * q), a * (1 - .4 * mid)]; });
  const lay = (y, z, c, a, l, cut, sw, sk) => { const f = fw(y, z, c, a, l, cut, sw); if (!cut) return paint(foil(f), sk); const h = f.length / 2; paint(foil(f.slice(0, h)), sk); paint(foil(f.slice(h)), sk); };
  lay(.125, 2.68, .3, .06, .035, 0, .1, 'k'); lay(.165, 2.5, .2, .24, .05, 0, .1); lay(.215, 2.37, .165, .42, .06, .16, .09, 'a'); lay(.27, 2.27, .13, .6, .06, .16, .08); for (const x of [-.085, .085]) paint(plate([[2.52, .16], [2.5, .28], [2.28, .28], [2.36, .15]], x, .012), 'k');
  /* rear wing: main plane, flap, swan necks, lower beam wings */
  const rw = (y, z, c, a, dip) => [-1, -.88, -.6, -.25, 0, .25, .6, .88, 1].map(k => [k * .69, y - dip * (1 - Math.abs(k) ** 3), z, c, a]); d(foil(rw(1.0, -1.93, .34, .16, .045)), carbon); d(foil(rw(.5, -1.98, .2, .3, .03)), carbon); d(foil(rw(.58, -2.12, .15, .55, .03)), carbon);
  for (const x of [-.09, .09]) d(plate([[-1.86, .5], [-1.9, .95], [-1.98, 1.11], [-2.12, 1.12], [-2.13, 1.08], [-2.02, 1.06], [-1.97, .92], [-1.98, .5]], x, .014), carb2); d(new THREE.CapsuleGeometry(.022, .12, 4, 8).rotateX(Math.PI / 2).translate(0, 1.13, -2.12), carb2);
  /* diffuser, exhaust, crash structure, rain light housing */
  { const q = [[-1.5, .095], [-1.8, .14], [-2.05, .23], [-2.24, .34]]; for (let i = 0; i < 3; i++) { const [z0, y0] = q[i], [z1, y1] = q[i + 1]; D.quad([-.52, y0, z0], [.52, y0, z0], [.52, y1, z1], [-.52, y1, z1], carbon); D.quad([-.52, y1, z1], [.52, y1, z1], [.52, y0, z0], [-.52, y0, z0], carbon); } for (const x of [-.52, -.36, -.2, .2, .36, .52]) d(plate([[-1.5, .085], [-1.8, .13], [-2.05, .22], [-2.24, .33], [-2.24, .2], [-1.9, .1]], x, .012), carb2); }
  d(new THREE.CylinderGeometry(.062, .072, .34, fine ? 20 : 10, 1, true).rotateX(Math.PI / 2 - .12).translate(0, .6, -2.08), gold); d(new THREE.CylinderGeometry(.055, .055, .02, fine ? 20 : 10).rotateX(Math.PI / 2 - .12).translate(0, .61, -2.16), dark); d(skin([[-1.9, .07, .3, .43, .7], [-2.2, .06, .3, .4, .6]], 12, 1), carb2); d(new THREE.BoxGeometry(.11, .15, .03).translate(0, .35, -2.205), ink);
  // the flap carries a sponsor that reads the right way round from in front and from behind
  { const g = foil(rw(1.09, -2.2, .24, .62, .03)), p = g.attributes.position, N = g.attributes.normal, u = g.attributes.uv = new THREE.BufferAttribute(new Float32Array(p.count * 2), 2); for (let i = 0; i < p.count; i++) { const t = i - i % 3, back = N.getZ(t) + N.getZ(t + 1) + N.getZ(t + 2) < 0; u.setXY(i, (8 + (.69 - p.getX(i) * (back ? 1 : -1)) / 1.38 * 620) / H, 1 - (884 + Math.max(0, Math.min(1, (1.232 - p.getY(i)) / .165)) * 92) / H); } P.add(g, [1, 1, 1]); }
  return made[fine] = { paint: P.done(), parts: D.done() };
}

/* ---------- the skin ---------- */
const BRANDS = ['PEMBA COFFEE', 'HALDEN', 'KESTREL AIR', 'BRIGHTWELL', 'orla radio', 'VOLTA FOODS', 'NORRVIK'];
const mix = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
export function livery(car, hex, size) {
  const cv = document.createElement('canvas'); cv.width = cv.height = size; const g = cv.getContext('2d', { willReadFrequently: true }); g.scale(size / H, size / H); const S = car.slot, bright = new THREE.Color(hex).getHSL({}).l > .8, two = [['#f2f0ea', '#14161b'], ['#14161b', '#f2f0ea'], ['#1b2a57', '#f2f0ea'], ['#14161b', '#ffd21f'], ['#f2f0ea', '#1b2a57']][S % 5], sec = bright ? '#1b2a57' : two[0], acc = two[1], num = String(car.id % 99 + 1), b1 = BRANDS[S % 7], b2 = BRANDS[(S + 3) % 7], b3 = BRANDS[(S + 5) % 7], on = c => new THREE.Color(c).getHSL({}).l > .5 ? '#14161b' : '#ffffff';
  const T = (s, x, y, px, max, col, rot = 0, slant = 0) => { g.save(); g.translate(x, y); g.rotate(rot); if (slant) g.transform(1, 0, slant, 1, 0, 0); g.fillStyle = col; g.font = `800 ${px}px "Barlow Condensed",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 0, max); g.restore(); };
  g.fillStyle = hex; g.fillRect(0, 0, H, H);
  /* sides: X(z), Y(height), drawn once for each side so the lettering always reads forwards */
  for (const [k, top] of SIDE.entries()) {
    const X = z => (k ? z + ZL - Z0 : Z0 - z) / ZL * H, Y = y => top + 298 - y * PY, poly = (c, ...p) => { g.fillStyle = c; g.beginPath(); for (const [z, y] of p) g.lineTo(X(z), Y(y)); g.closePath(); g.fill(); }, f = k ? -1 : 1; g.save(); g.beginPath(); g.rect(0, top, H, 300); g.clip();
    if (S % 3 === 0) { poly(sec, [2.7, 0], [2.7, .4], [1.5, .47], [.2, .3], [-1.3, .22], [-1.3, 0]); poly(acc, [1.5, .47], [.2, .3], [-1.3, .22], [-1.3, .19], [.2, .255], [1.5, .435]); poly(sec, [-.9, 1.25], [-1.35, .4], [-1.8, .4], [-1.45, 1.25]); }
    else if (S % 3 === 1) { poly(sec, [2.7, 1.25], [1.05, 1.25], [.6, 0], [2.7, 0]); poly(acc, [1.05, 1.25], [.96, 1.25], [.51, 0], [.6, 0]); poly(sec, [-1.05, 1.25], [-1.55, 0], [-2.5, 0], [-2.5, 1.25]); }
    else { poly(sec, [2.7, 1.25], [2.7, 0], [-.1, 0], [.75, 1.25]); poly(sec, [-.62, 1.25], [-1.05, .62], [-2.5, .62], [-2.5, 1.25]); poly(acc, [.84, 1.25], [.75, 1.25], [-.1, 0], [-.01, 0]); }
    poly('rgba(8,9,12,.92)', [.55, .235], [-1.8, .2], [-1.8, 0], [.55, 0]); const sh = g.createLinearGradient(0, Y(.5), 0, Y(.16)); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.38)'); g.fillStyle = sh; g.fillRect(0, Y(.5), H, Y(.1) - Y(.5));
    const under = (z, y) => { const d = g.getImageData(Math.round(X(z) * size / H), Math.round(Y(y) * size / H), 1, 1).data; return on(`rgb(${d[0]},${d[1]},${d[2]})`); };
    T(b1, X(-.14), Y(.485), 46, 160, under(-.14, .485), 0, -.12 * f); T(b2, X(1.12), Y(.41), 24, 74, under(1.12, .41)); T(num, X(-1.02), Y(.93), 62, 70, under(-1.02, .93), 0, -.12 * f); T(car.name.toUpperCase(), X(-.14), Y(.335), 21, 96, under(-.14, .335), 0, -.12 * f); T(b3, X(-1.5), Y(.86), 20, 66, under(-1.5, .86));
    g.fillStyle = mix(hex, '#000000', .72); g.fillRect(Math.min(X(-1.84), X(-2.5)), Y(1.25), 66 * 2, Y(.3) - Y(1.25)); T(b2, X(-2.2), Y(.98), 26, 92, '#ffffff'); T(num, X(-2.2), Y(.74), 40, 60, hex);   // wing ends
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1.3; for (const z of [1.62, .98, -.42, -1.22]) { g.beginPath(); g.moveTo(X(z), Y(.7)); g.lineTo(X(z), Y(.12)); g.stroke(); } g.restore();                  // panel gaps
  }
  /* from above */
  const X = z => (z + ZL - Z0) / ZL * H, band = (c, z0, z1, a, b) => { g.fillStyle = c; g.beginPath(); g.moveTo(X(z0), TOPC - a * PX); g.lineTo(X(z1), TOPC - b * PX); g.lineTo(X(z1), TOPC + b * PX); g.lineTo(X(z0), TOPC + a * PX); g.fill(); }; g.save(); g.beginPath(); g.rect(0, 602, H, 276); g.clip(); g.fillStyle = hex; g.fillRect(0, 600, H, 280);
  if (S % 3 === 0) { band(sec, 2.7, .75, .07, .13); band(acc, 2.7, 2.46, .2, .2); } else if (S % 3 === 1) { g.fillStyle = sec; g.fillRect(X(.9), 600, H, 280); g.fillStyle = acc; g.fillRect(X(.86), 600, 9, 280); band(hex, 2.7, 1.0, .05, .09); g.fillStyle = sec; g.fillRect(0, 600, X(-1.2), 280); } else { g.fillStyle = sec; g.fillRect(X(.35), 600, H, 280); g.fillRect(0, 600, X(-1.05), 280); g.fillStyle = acc; g.fillRect(X(.35), 600, 10, 280); band(hex, 2.7, 1.15, .045, .07); }
  { const base = S % 3 === 1 ? hex : S % 3 === 0 ? sec : hex; g.fillStyle = base; g.beginPath(); g.arc(X(1.28), TOPC, 30, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = on(base); g.stroke(); T(num, X(1.28), TOPC, 42, 46, on(base), -Math.PI / 2); }
  T(b2, X(1.9), TOPC, 17, 44, S % 3 === 0 ? on(sec) : on(hex), -Math.PI / 2); g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 1.3; for (const z of [1.62, .98]) { g.beginPath(); g.moveTo(X(z), 600); g.lineTo(X(z), 880); g.stroke(); } g.restore();
  /* rear flap and swatches */
  g.fillStyle = sec; g.fillRect(0, 880, 640, 100); T(S % 2 ? 'CHALK GP' : b1, 320, 932, 88, 560, on(sec)); g.fillStyle = acc; g.fillRect(0, 880, 640, 6); g.fillRect(0, 974, 640, 6); for (const [k, c] of [['c', hex], ['a', sec], ['k', '#17191e'], ['w', '#f2f0ea']]) { g.fillStyle = c; g.fillRect(SW[k] - 40, 940, 80, 84); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = size > 600 ? 8 : 4; return t;
}

/* ---------- wheels ---------- */
export function wheelShape(fine) {
  const n = fine ? 44 : 24, g = new Geo(), rub = lin('#17181a'), wall = lin('#1f2023'), disc = lin('#33363c'), rim = lin('#5a6068'), nut = lin('#c9322f'), prof = [[.6, -.47], [.72, -.5], [.86, -.5], [.945, -.465], [.985, -.39], [1, -.28], [1, .28], [.985, .39], [.945, .465], [.86, .5], [.72, .5], [.6, .47]];
  g.add(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(...p)), n).rotateZ(-Math.PI / 2), rub); for (const x of [-.17, .17]) g.add(new THREE.CylinderGeometry(1.002, 1.002, .012, n, 1, true).rotateZ(Math.PI / 2).translate(x, 0, 0), wall);
  for (const s of [-1, 1]) {   // dished cover with a bright lip, vents and the wheel nut
    g.add(new THREE.LatheGeometry([[.001, .3], [.14, .3], [.2, .36], [.46, .42], [.57, .47], [.61, .485], [.63, .47]].map(([r, x]) => new THREE.Vector2(r, x)), n).rotateZ(-Math.PI / 2).scale(s, 1, 1), disc); g.add(new THREE.RingGeometry(.575, .62, n).rotateY(s * Math.PI / 2).translate(s * .492, 0, 0), rim); g.add(new THREE.CylinderGeometry(.075, .085, .12, 6).rotateZ(Math.PI / 2).translate(s * .34, 0, 0), nut); g.add(new THREE.RingGeometry(.12, .145, n).rotateY(s * Math.PI / 2).translate(s * .325, 0, 0), rim);
    for (let k = 0; k < (fine ? 10 : 5); k++) g.add(new THREE.BoxGeometry(.012, .2, .045).translate(s * .425, .36, 0).rotateX(k / (fine ? 10 : 5) * 6.2832), lin('#0c0d0f'));
  }
  const P = g; return P.done();
}
// The coloured tyre marking: maker's name and stripes round the sidewall, tinted per compound.
export function bandTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.translate(256, 256); g.strokeStyle = g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 40px "Barlow Condensed",sans-serif';
  for (const a0 of [0, Math.PI]) { [...'NORRVIK'].forEach((ch, i) => { g.save(); g.rotate(a0 + (i - 3) * .105); g.fillText(ch, 0, -228); g.restore(); }); for (const d of [-1, 1]) { g.lineWidth = 13; g.beginPath(); const m = a0 - Math.PI / 2 + d * .98; g.arc(0, 0, 228, m - .48, m + .48); g.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
