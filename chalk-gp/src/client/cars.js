// The open-wheel cars, their wheels, name tags, tyre marks and dust.
import * as THREE from 'three';
import { Geo, lin } from './world.js';
import { COLORS, F_BRAKE, F_SLIDE, F_LOCK, F_OFF } from '../shared/const.js';
import { inGravel } from '../shared/sim.js';
import { shape, livery, wheelShape, bandTexture } from './model.js';

// Rounded tube through a list of [z, halfWidth, bottom, top] sections.
function loft(sec, seg = 14, pow = .62, dx = 0) {
  const p = [], idx = [];
  sec.forEach(([z, w, b, t]) => { for (let k = 0; k < seg; k++) { const a = k / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); p.push(dx + Math.sign(c) * Math.abs(c) ** pow * w, (b + t) / 2 + Math.sign(s) * Math.abs(s) ** pow * (t - b) / 2, z); } });
  for (let i = 0; i < sec.length - 1; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + (k + 1) % seg, c = a + seg, d = b + seg; idx.push(a, b, c, b, d, c); }
  const cap = (i, f) => { const z = sec[i], c = p.length / 3; p.push(dx, (z[2] + z[3]) / 2, z[0]); for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + (k + 1) % seg; f ? idx.push(c, b, a) : idx.push(c, a, b); } }; cap(0, true); cap(sec.length - 1, false);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
// Six liveries: which part takes the driver's colour, and which takes white or black.
const LIVERY = [['c', 'w', 'c', 'w'], ['w', 'c', 'c', 'k'], ['k', 'c', 'c', 'k'], ['c', 'c', 'k', 'w'], ['w', 'w', 'c', 'c'], ['c', 'k', 'w', 'c']];
function body(hex, num, low) {
  const g = new Geo(), C = { c: lin(hex), w: lin('#eeece6'), k: lin('#1c1e23') }, [nose, tub, pods, cover] = LIVERY[num % 6].map(q => C[q]), paint = C.c, ink = lin('#17181c'), carbon = lin('#23252b'), grey = lin('#6f747c'), seg = low ? 10 : 18;
  g.add(loft([[1.0, .3, .19, .58], [1.5, .235, .22, .51], [2.0, .175, .25, .42], [2.35, .13, .26, .36], [2.58, .085, .27, .33]], seg, .7), nose);
  g.add(loft([[-1.98, .13, .3, .5], [-1.6, .27, .2, .7], [-.9, .41, .14, .82], [-.35, .42, .13, .74], [.1, .4, .13, .68], [.55, .35, .15, .645], [1.02, .3, .19, .58]], seg, .66), tub);
  g.add(loft([[-1.98, .035, .55, .66], [-1.4, .1, .58, .92], [-.85, .17, .6, 1.1], [-.55, .185, .62, 1.17], [-.44, .15, .74, 1.14]], seg, .75), cover);
  g.add(loft([[-.47, .115, .86, 1.09], [-.42, .1, .88, 1.07]], 10), ink); g.box(0, 1.02, -1.3, .025, .36, .9, cover);                                 // intake, fin
  for (const s of [-1, 1]) {
    g.add(loft([[-1.75, .05, .17, .3], [-1.3, .17, .15, .43], [-.8, .27, .13, .55], [-.2, .33, .13, .63], [.2, .31, .17, .63], [.34, .25, .24, .6]], seg - 4, .6, s * .58), pods);
    g.box(s * .6, .43, .35, .38, .2, .03, ink); g.box(s * .6, .655, -.15, .3, .02, .4, ink);                                                      // inlet, louvres
    g.box(s * .8, .2, .55, .03, .28, .5, carbon); g.box(s * .87, .09, -.2, .05, .06, 2.7, paint);                                                   // bargeboard, floor edge
    g.add(new THREE.BoxGeometry(.2, .11, .09).rotateY(s * -.12).translate(s * .63, .8, .5), nose); g.box(s * .63, .8, .452, .17, .085, .01, lin('#8fa3b5')); g.box(s * .47, .75, .5, .22, .025, .04, carbon);   // mirrors
    for (const [z, y0, y1] of [[1.62, .22, .4], [-1.5, .24, .46]]) for (const [dz, y] of [[.26, y0], [-.26, y0], [.18, y1], [-.18, y1]]) { const m = new THREE.Matrix4().makeRotationY(s * (dz > 0 ? -.3 : .3)).setPosition(s * .46, y, z + dz * .55); g.box(0, 0, 0, .66, .03, .055, carbon, m); }
    g.box(s * .96, .24, 2.36, .025, .26, .6, paint); g.box(s * .9, .3, 2.22, .2, .025, .24, paint);                                                // front wing ends
    g.add(new THREE.BoxGeometry(.035, .82, .66).translate(s * .7, .78, -2.17), ink); g.box(s * .722, .98, -2.17, .012, .32, .6, paint);           // rear wing ends
  }
  g.box(0, .095, -.3, 1.72, .04, 3.1, carbon); g.add(new THREE.BoxGeometry(1.3, .03, .62).rotateX(.42).translate(0, .24, -2.02), carbon); for (const x of [-.45, -.15, .15, .45]) g.box(x, .22, -2.05, .025, .22, .55, ink);   // floor, diffuser
  g.box(0, .15, 2.5, 1.9, .03, .28, paint); g.add(new THREE.BoxGeometry(1.84, .022, .17).rotateX(.24).translate(0, .21, 2.33), C.w); g.add(new THREE.BoxGeometry(1.8, .022, .15).rotateX(.42).translate(0, .28, 2.18), paint);   // front wing
  g.add(new THREE.BoxGeometry(1.38, .045, .4).rotateX(-.12).translate(0, 1.02, -2.12), paint); g.add(new THREE.BoxGeometry(1.38, .035, .22).rotateX(-.62).translate(0, 1.14, -2.35), C.w); g.box(0, .52, -2.16, 1.34, .03, .24, carbon); for (const x of [-.11, .11]) g.box(x, .76, -2.06, .035, .52, .2, ink);   // rear wing
  g.add(new THREE.CylinderGeometry(.075, .09, .34, 10, 1, true).rotateX(Math.PI / 2).translate(0, .58, -2.06), grey);                               // exhaust
  g.add(new THREE.SphereGeometry(.34, 14, 6, 0, 6.3, 0, 1.2).scale(.82, .28, 1.35).translate(0, .62, .12), ink);                                    // cockpit
  g.add(new THREE.SphereGeometry(.165, 14, 10).scale(1, 1.05, 1.12).translate(0, .84, -.1), num % 2 ? C.w : paint); g.add(new THREE.SphereGeometry(.17, 12, 6, 0, 6.3, 1.25, .5).scale(1, 1, 1.12).translate(0, .85, -.095), lin('#1a2434'));
  { const h = new THREE.TorusGeometry(.33, .032, 7, 18, Math.PI); h.rotateX(-Math.PI / 2); h.rotateY(Math.PI); h.scale(1, 1, 1.55); h.translate(0, .99, -.02); g.add(h, carbon); g.add(new THREE.BoxGeometry(.045, .36, .05).rotateX(-.5).translate(0, .84, .57), carbon); for (const s of [-1, 1]) g.add(new THREE.BoxGeometry(.05, .3, .1).rotateX(.35).translate(s * .33, .86, -.08), carbon); }
  return g.done();
}
function wheel(low) {
  const n = low ? 16 : 26, g = new Geo(), rub = lin('#1b1c1f'), rim = lin('#8d939b'), dark = lin('#303339'), prof = [[.6, -.5], [.93, -.5], [.985, -.44], [1, -.34], [1, .34], [.985, .44], [.93, .5], [.6, .5]];
  g.add(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(...p)), n).rotateZ(-Math.PI / 2), rub);
  for (const s of [-1, 1]) { g.add(new THREE.RingGeometry(.74, .8, n).rotateY(s * Math.PI / 2).translate(s * .505, 0, 0), lin('#26272b')); g.add(new THREE.CircleGeometry(.6, n).rotateY(s * Math.PI / 2).translate(s * .3, 0, 0), dark); g.add(new THREE.RingGeometry(.52, .61, n).rotateY(s * Math.PI / 2).translate(s * .49, 0, 0), rim); for (let k = 0; k < (low ? 5 : 9); k++) g.add(new THREE.BoxGeometry(.05, .56, .1).translate(s * .43, .3, 0).rotateX(k / (low ? 5 : 9) * 6.2832), rim); g.add(new THREE.CylinderGeometry(.13, .13, .1, 8).rotateZ(Math.PI / 2).translate(s * .46, 0, 0), dark); }
  return g.done();
}
// Number, name and wing lettering, one small texture per car.
function decals(c, num, low, slot) {
  const w = low ? 256 : 512, cv = document.createElement('canvas'); cv.width = w; cv.height = w / 2; const q = cv.getContext('2d'), h = w / 2, F = (s, z, x, y, m, f) => { q.fillStyle = f; q.font = `800 ${z}px "Barlow Condensed",sans-serif`; q.fillText(s, x, y, m); }; q.textAlign = 'center'; q.textBaseline = 'middle';
  F('CHALK GP', h * .3, w * .5, h * .16, w * .94, '#17181c'); F(String(num), h * .56, w * .25, h * .67, w * .4, '#17181c'); F(String(num), h * .56, w * .75, h * .67, w * .4, '#ffffff');
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const g = new Geo(), P = (geo, u0, v0, u1, v1) => { const U = geo.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, u0 + (u1 - u0) * U.getX(i), v0 + (v1 - v0) * U.getY(i)); g.add(geo, [1, 1, 1]); }, dark = LIVERY[slot % 6];
  P(new THREE.PlaneGeometry(1.24, .2).rotateY(Math.PI).rotateX(.95).translate(0, 1.158, -2.363), 0, .68, 1, 1);
  const n0 = dark[0] === 'k' ? [.5, 1] : [0, .5], c0 = dark[3] === 'k' ? [.5, 1] : [0, .5]; P(new THREE.PlaneGeometry(.3, .34).rotateX(-Math.PI / 2 + .13).rotateY(Math.PI).translate(0, .572, 1.32), n0[0], 0, n0[1], .64);
  for (const s of [-1, 1]) P(new THREE.PlaneGeometry(.42, .3).rotateY(s * Math.PI / 2).translate(s * .024, 1.03, -1.27), c0[0], 0, c0[1], .64);
  return new THREE.Mesh(g.done(), new THREE.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
}
function tag(name, color) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 56; const g = c.getContext('2d'); g.font = '700 38px "Barlow Condensed",sans-serif'; const w = Math.min(240, g.measureText(name).width + 30);
  g.fillStyle = 'rgba(11,30,74,.88)'; g.fillRect(128 - w / 2, 4, w, 44); g.fillStyle = COLORS[color]; g.fillRect(128 - w / 2, 44, w, 6); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, 128, 28, 226);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthWrite: false, transparent: true, fog: false })); s.renderOrder = 20; return s;
}

export class Fleet {
  constructor(scene, cars, tier, pal, env, wet) {
    this.wet = wet;
    this.scene = scene; this.tier = tier; const n = cars.length, hi = tier === 'high';
    const lo = tier === 'low', mat = lo ? new THREE.MeshLambertMaterial({ vertexColors: true }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: wet ? .2 : .32, metalness: .12, envMap: env, envMapIntensity: wet ? 1.5 : .62 });
    this.mat = mat; if (!lo) this.parts = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: wet ? .3 : .48, metalness: .25, envMap: env, envMapIntensity: wet ? 1.2 : .6, side: THREE.DoubleSide }); this.items = new Map(); this.lampOn = new THREE.MeshBasicMaterial({ color: wet ? new THREE.Color(5, .2, .18) : '#ff2a3c' }); this.lampOff = new THREE.MeshBasicMaterial({ color: '#5a1a22' }); const lg = new THREE.BoxGeometry(.16, .16, .05);
    cars.forEach((c, k) => {
      const root = new THREE.Group(), shell = new THREE.Group(), l = new THREE.Mesh(lg, this.lampOff); l.position.set(0, .34, -2.08); let skin = null; if (lo) shell.add(new THREE.Mesh(body(COLORS[c.color], c.slot, lo), mat), l, decals(c, c.id % 99 + 1, lo, c.slot));
      else { const o = { map: livery(c, COLORS[c.color], hi ? 1024 : 512), roughness: wet ? .22 : .34, metalness: .08, envMap: env, envMapIntensity: wet ? 1.5 : .7 }, pm = hi ? new THREE.MeshPhysicalMaterial({ ...o, clearcoat: 1, clearcoatRoughness: .05 }) : new THREE.MeshStandardMaterial(o); skin = new THREE.Mesh(shape(hi).paint, pm); const parts = new THREE.Mesh(shape(hi).parts, this.parts); skin.castShadow = parts.castShadow = skin.receiveShadow = parts.receiveShadow = hi; shell.add(skin, parts, l); l.position.z = -2.225; l.scale.set(.6, .8, .4); skin.userData.parts = parts; } root.add(shell); root.rotation.order = 'YXZ';
      const t = tag(c.name, c.color); scene.add(root, t); this.items.set(c.id, { skin, k, root, shell, lamp: l, tag: t, spin: 0, roll: 0, pitch: 0, u: 0, last: [null, null] });
    });
    this.wheels = new THREE.InstancedMesh(lo ? wheel(lo) : wheelShape(hi), lo ? new THREE.MeshLambertMaterial({ vertexColors: true }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: wet ? .45 : .72, metalness: .05, envMap: env, envMapIntensity: wet ? 1 : .5 }), n * 4); this.wheels.frustumCulled = false; this.wheels.castShadow = hi; scene.add(this.wheels);
    // painted sidewall lettering
    const bg = new Geo(); for (const s of [-1, 1]) bg.add(new THREE.RingGeometry(lo ? .7 : .66, lo ? .84 : .93, lo ? 16 : 26).rotateY(s * Math.PI / 2).translate(s * .512, 0, 0), [1, 1, 1]);
    this.bands = new THREE.InstancedMesh(bg.done(), new THREE.MeshLambertMaterial({ vertexColors: true, side: lo ? THREE.DoubleSide : THREE.FrontSide, map: lo ? null : bandTexture(), transparent: !lo, depthWrite: lo, polygonOffset: !lo, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), n * 4); this.bands.frustumCulled = false; scene.add(this.bands); this.C = new THREE.Color('#ffcf1f'); for (let i = 0; i < n * 4; i++) this.bands.setColorAt(i, this.C);
    const bc = document.createElement('canvas'); bc.width = bc.height = 64; const g = bc.getContext('2d'); g.filter = 'none'; const gr = g.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.62)'); gr.addColorStop(.6, 'rgba(0,0,0,.42)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    this.blob = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.7, 6).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bc), transparent: true, depthWrite: false, opacity: hi ? .55 : .95, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), n); this.blob.frustumCulled = false; this.blob.renderOrder = 4; scene.add(this.blob);
    // tyre marks: one ring buffer shared by everyone
    this.sn = tier === 'low' ? 300 : 1100; this.si = 0; this.sp = new Float32Array(this.sn * 12); const sg = new THREE.BufferGeometry(); this.sa = new THREE.BufferAttribute(this.sp, 3).setUsage(THREE.DynamicDrawUsage); sg.setAttribute('position', this.sa); const ix = []; for (let i = 0; i < this.sn; i++) ix.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2); sg.setIndex(ix);
    this.skids = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: '#17181c', transparent: true, opacity: .42, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); this.skids.frustumCulled = false; this.skids.renderOrder = 3; scene.add(this.skids);
    // dust and smoke
    this.dn = tier === 'low' ? 60 : 340; this.di = 0; this.dp = new Float32Array(this.dn * 3).fill(-99); this.dd = new Float32Array(this.dn * 4); this.dv = new Float32Array(this.dn * 3); const dg = new THREE.BufferGeometry(); this.pa = new THREE.BufferAttribute(this.dp, 3).setUsage(THREE.DynamicDrawUsage); this.qa = new THREE.BufferAttribute(this.dd, 4).setUsage(THREE.DynamicDrawUsage); dg.setAttribute('position', this.pa); dg.setAttribute('data', this.qa);
    this.uS = { value: 500 };
    this.dust = new THREE.Points(dg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { s: this.uS }, vertexShader: 'attribute vec4 data;varying vec4 v;uniform float s;void main(){v=data;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(420.,s*(.8+(1.-data.a)*3.6)/max(.5,-p.z));}', fragmentShader: 'varying vec4 v;void main(){float d=length(gl_PointCoord-.5)*2.;float a=v.a*(1.-smoothstep(.1,1.,d))*.36*(.55+.45*sin(v.r*90.+gl_PointCoord.x*7.)*sin(gl_PointCoord.y*8.+v.a*5.));if(a<.01)discard;gl_FragColor=vec4(v.rgb,a);\n#include <colorspace_fragment>\n}' })); this.dust.frustumCulled = false; this.dust.renderOrder = 8; scene.add(this.dust);
    this.cSmoke = lin('#eeeae4'); this.cDust = lin(pal.lit > 1 ? '#3c3b34' : '#8b7f5e'); this.cSand = lin(pal.lit > 1 ? '#54504a' : '#c9b48c'); this.M = new THREE.Matrix4(); this.W = new THREE.Matrix4(); this.E = new THREE.Euler(0, 0, 0, 'YXZ'); this.Q = new THREE.Quaternion(); this.V = new THREE.Vector3(); this.S = new THREE.Vector3();
  }
  /* sparks fly in straight lines and die fast; shards tumble, bounce and stay on the road for a while */
  kit() {
    const n = this.fn = this.tier === 'low' ? 90 : 420; this.fi = 0; this.fp = new Float32Array(n * 3); this.fv = new Float32Array(n * 3); this.fl = new Float32Array(n); const g = new THREE.BufferGeometry(); this.fa = new THREE.BufferAttribute(new Float32Array(n * 6).fill(-99), 3).setUsage(THREE.DynamicDrawUsage); this.fc = new THREE.BufferAttribute(new Float32Array(n * 6), 3).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.fa); g.setAttribute('color', this.fc);
    this.fm = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); this.fm.frustumCulled = false; this.fm.renderOrder = 11; this.scene.add(this.fm);
    const m = this.bn = this.tier === 'low' ? 16 : 70; this.bi = 0; this.bits = Array.from({ length: m }, () => null); const sh = new THREE.BufferGeometry(); sh.setAttribute('position', new THREE.Float32BufferAttribute([-.5, 0, -.3, .5, .02, -.4, .1, .05, .5, .5, .02, -.4, .7, 0, .2, .1, .05, .5], 3)); sh.computeVertexNormals(); this.bm = new THREE.InstancedMesh(sh, new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), m); this.bm.frustumCulled = false; this.bm.castShadow = this.tier === 'high'; const O = new THREE.Matrix4().makeScale(0, 0, 0); for (let k = 0; k < m; k++) { this.bm.setMatrixAt(k, O); this.bm.setColorAt(k, this.C); } this.scene.add(this.bm);
  }
  spark(x, y, z, vx, vy, vz, life = .35) { if (!this.fm) this.kit(); const i = this.fi = (this.fi + 1) % this.fn; this.fp.set([x, y, z], i * 3); this.fv.set([vx, vy, vz], i * 3); this.fl[i] = life * (.6 + Math.random() * .8); this.hot = true; }
  scrape(c, x, z, v) { const n = Math.min(9, 2 + Math.abs(c.speed) * .12); for (let k = 0; k < n; k++) this.spark(x, c.y + .25 + Math.random() * .5, z, c.vx * (.25 + Math.random() * .6) + (Math.random() - .5) * 5, Math.random() * 3.4, c.vz * (.25 + Math.random() * .6) + (Math.random() - .5) * 5, .4); void v; }
  // v: how hard. cars: whose paint is on the pieces.
  burst(x, y, z, vx, vz, v, cars) {
    const w = Math.min(1, v / 22), n = 6 + w * 46; for (let k = 0; k < n; k++) this.spark(x, y, z, vx * (.3 + Math.random() * .7) + (Math.random() - .5) * 15, Math.random() * 6, vz * (.3 + Math.random() * .7) + (Math.random() - .5) * 15, .5);
    if (v < 4) return; for (let k = 0; k < 2 + w * 12; k++) { const c = cars[k % cars.length], i = this.bi = (this.bi + 1) % this.bn, q = .5 + Math.random() * .3; this.bits[i] = { x, y: y + .1, z, vx: vx * q + (Math.random() - .5) * 9, vy: 1 + Math.random() * 5, vz: vz * q + (Math.random() - .5) * 9, a: Math.random() * 6, b: Math.random() * 6, wa: (Math.random() - .5) * 26, wb: (Math.random() - .5) * 26, s: .16 + Math.random() * .42, life: 9, g: c.y }; this.bm.setColorAt(i, new THREE.Color(k % 3 ? '#1a1b1f' : COLORS[c.color] || '#ffffff')); } this.bm.instanceColor.needsUpdate = true; for (let k = 0; k < 1 + w * 3; k++) this.puff(x + (Math.random() - .5), y, z + (Math.random() - .5), vx * .4 + (Math.random() - .5) * 4, vz * .4 + (Math.random() - .5) * 4, this.cSmoke);
  }
  fly(dt) {
    if (!this.fm) return; if (this.hot) { let live = false; const P = this.fa.array, K = this.fc.array; for (let i = 0; i < this.fn; i++) { if (this.fl[i] <= 0) { if (K[i * 6]) K.fill(0, i * 6, i * 6 + 6); continue; } live = true; this.fl[i] -= dt; const o = i * 3, v = this.fv; v[o + 1] -= 14 * dt; for (let k = 0; k < 3; k++) this.fp[o + k] += v[o + k] * dt; if (this.fp[o + 1] < .02 && v[o + 1] < 0) v[o + 1] *= -.4; const h = Math.max(0, Math.min(1, this.fl[i] * 4)), t = .022; for (let k = 0; k < 3; k++) { P[i * 6 + k] = this.fp[o + k]; P[i * 6 + 3 + k] = this.fp[o + k] - v[o + k] * t; } K[i * 6] = 6 * h; K[i * 6 + 1] = 3.1 * h * h; K[i * 6 + 2] = .8 * h * h * h; K[i * 6 + 3] = 1.6 * h; K[i * 6 + 4] = .4 * h; K[i * 6 + 5] = 0; } this.fa.needsUpdate = this.fc.needsUpdate = true; this.hot = live; }
    let any = false; this.bits.forEach((b, i) => { if (!b) return; any = true; b.life -= dt; if (b.life <= 0) { this.bits[i] = null; this.bm.setMatrixAt(i, this.M.makeScale(0, 0, 0)); return; } b.vy -= 15 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; if (b.y < b.g + .04) { b.y = b.g + .04; b.vy *= b.vy < -1 ? -.35 : 0; const k = Math.exp(-dt * 3.2); b.vx *= k; b.vz *= k; b.wa *= k; b.wb *= k; } b.a += b.wa * dt; b.b += b.wb * dt; this.bm.setMatrixAt(i, this.M.compose(this.V.set(b.x, b.y, b.z), this.Q.setFromEuler(this.E.set(b.a, b.b, 0)), this.S.setScalar(b.s))); }); if (any) this.bm.instanceMatrix.needsUpdate = true;
  }
  // rain lights: a red glow behind every car, blinking like the real ones, seen through the spray
  glow(cars) {
    if (!this.gl) { const c = document.createElement('canvas'); c.width = c.height = 64; const q = c.getContext('2d'), g = q.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,200,190,1)'); g.addColorStop(.12, 'rgba(255,60,50,.75)'); g.addColorStop(.45, 'rgba(255,20,20,.16)'); g.addColorStop(1, 'rgba(255,0,0,0)'); q.fillStyle = g; q.fillRect(0, 0, 64, 64); const b = new THREE.BufferGeometry(); this.ga = new THREE.BufferAttribute(new Float32Array(cars.length * 3), 3).setUsage(THREE.DynamicDrawUsage); b.setAttribute('position', this.ga); this.gl = new THREE.Points(b, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), size: 2, color: new THREE.Color(1.25, 1.25, 1.25), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); this.gl.frustumCulled = false; this.gl.renderOrder = 10; this.gl.layers.enable(1); this.scene.add(this.gl); this.scene.traverse(o => { if (o.isMesh && !o.isSprite && !(o === this.blob || o === this.skids || o === this.dust) && this.items.size) { let p = o; while (p && p !== this.scene) { for (const it of this.items.values()) if (p === it.root) o.layers.enable(1); p = p.parent; } } }); this.wheels.layers.enable(1); this.bands.layers.enable(1); }
    const on = performance.now() % 260 < 170; cars.forEach((c, i) => { const s = Math.sin(c.yaw), k = Math.cos(c.yaw), v = on || c.flags & F_BRAKE; this.ga.setXYZ(i, c.x - s * 2.22, v ? c.y + .36 : -99, c.z - k * 2.22); this.items.get(c.id).lamp.material = v ? this.lampOn : this.lampOff; }); this.ga.needsUpdate = true;
  }
  puff(x, y, z, vx, vz, col) { const i = this.di = (this.di + 1) % this.dn; this.dp.set([x, y, z], i * 3); this.dv.set([vx, .9, vz], i * 3); this.dd.set([col[0], col[1], col[2], 1], i * 4); }
  mark(it, w, x, y, z, rx, rz) {
    const p = it.last[w], q = it.last[w] = [x - rx * .19, y, z - rz * .19, x + rx * .19, y, z + rz * .19]; if (!p) return; const d = (p[0] - q[0]) ** 2 + (p[2] - q[2]) ** 2; if (d < .5) { it.last[w] = p; return; } if (d > 40) return;
    const i = this.si = (this.si + 1) % this.sn, o = i * 12; this.sp.set(p, o); this.sp.set(q, o + 6); this.sa.addUpdateRange(o, 12); this.sa.needsUpdate = true;
  }
  // p: {x,y,z,yaw,steer,speed,flags,slope}
  pose(id, p, dt, cam, mine) {
    const it = this.items.get(id); if (!it) return; const sn = Math.sin(p.yaw), cs = Math.cos(p.yaw), acc = (p.speed - it.u) / Math.max(dt, .004); it.u = p.speed;
    const k = Math.min(1, dt * 8), grade = -Math.atan(p.slope * (sn * p.cx + cs * p.cz)); it.pitch += (Math.max(-.045, Math.min(.045, -acc * .0018)) - it.pitch) * k; it.roll += (Math.max(-.05, Math.min(.05, p.r * p.speed * .0012)) - it.roll) * k; it.grade = (it.grade ?? grade) + (grade - (it.grade ?? grade)) * k;
    it.root.position.set(p.x, p.y, p.z); it.root.rotation.set(it.grade, p.yaw, 0); it.shell.rotation.set(it.pitch, 0, it.roll); it.shell.position.y = p.flags & F_OFF ? Math.random() * .035 : 0; it.lamp.material = p.flags & F_BRAKE ? this.lampOn : this.lampOff;
    it.spin += p.speed * dt / .35; it.root.updateMatrix();
    for (let w = 0; w < 4; w++) {
      const f = w < 2, s = w & 1 ? 1 : -1, r = f ? .335 : .36; this.E.set(it.spin % 6.2832, f ? -p.steer * .32 : 0, 0); this.W.compose(this.V.set(s * (f ? .82 : .8), r, f ? 1.62 : -1.5), this.Q.setFromEuler(this.E), this.S.set(f ? .33 : .44, r, r)); this.W.premultiply(it.root.matrix); this.wheels.setMatrixAt(it.k * 4 + w, this.W); this.bands.setMatrixAt(it.k * 4 + w, this.W);
    }
    this.M.copy(it.root.matrix).multiply(this.W.makeTranslation(0, .035, 0)); this.blob.setMatrixAt(it.k, this.M);
    const dist = Math.hypot(cam.position.x - p.x, cam.position.z - p.z), slide = p.flags & (F_SLIDE | F_LOCK), off = p.flags & F_OFF;
    if (it.skin && this.tier === 'high') { const g = shape(dist * Math.tan((cam.fov || 60) * .00873) < 24); if (it.skin.geometry !== g.paint) { it.skin.geometry = g.paint; it.skin.userData.parts.geometry = g.parts; } }   // far cars use the lighter shape
    if (slide && !off && dist < 120) { const e = p.flags & F_LOCK ? -1.6 : 1.5; for (let w = 0; w < 2; w++) { const s = w ? .79 : -.79; this.mark(it, w, p.x - sn * e - cs * s, p.y + .025, p.z - cs * e + sn * s, -cs, sn); } } else it.last[0] = it.last[1] = null;
    const sand = off && this.t && inGravel(this.t, p); if (!off && !this.wet && dist < 90 && p.speed > 74 && Math.random() < dt * 9) for (let k = 0; k < 7; k++) this.spark(p.x - sn * 1.9 + (Math.random() - .5) * .5, p.y + .05, p.z - cs * 1.9 + (Math.random() - .5) * .5, p.vx * .72 + (Math.random() - .5) * 5, .8 + Math.random() * 2.4, p.vz * .72 + (Math.random() - .5) * 5, .3);   // floor touching down
    if ((slide || off) && !(this.wet && !off) && Math.abs(p.speed) > 7 && dist < 110) for (let q = Math.random() + dt * (this.tier === 'low' ? 12 : sand ? 95 : 55); q > 1; q--) { const s = Math.random() < .5 ? .8 : -.8; this.puff(p.x - sn * 1.7 - cs * s, p.y + .3, p.z - cs * 1.7 + sn * s, p.vx * .25, p.vz * .25, sand ? this.cSand : off ? this.cDust : this.cSmoke); }
    it.tag.visible = !mine && dist < 110 && dist > 7; if (it.tag.visible) { const z = Math.max(1.5, dist * .075); it.tag.position.set(p.x, p.y + 1.7 + z * .14, p.z); it.tag.scale.set(z, z * .22, 1); it.tag.material.opacity = Math.min(1, (110 - dist) / 40 * .9); }
  }
  end(dt, px) {
    this.fly(dt);
    this.uS.value = px; this.bands.instanceMatrix.needsUpdate = this.wheels.instanceMatrix.needsUpdate = this.blob.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < this.dn; i++) { if (this.dd[i * 4 + 3] <= 0) continue; this.dd[i * 4 + 3] = Math.max(0, this.dd[i * 4 + 3] - dt * .85); this.dp[i * 3] += this.dv[i * 3] * dt; this.dp[i * 3 + 1] += this.dv[i * 3 + 1] * dt; this.dp[i * 3 + 2] += this.dv[i * 3 + 2] * dt; } this.pa.needsUpdate = this.qa.needsUpdate = true;
  }
  // The record lap, driven by a see-through car.
  ghost(p) {
    if (!this.gh) { const m = new THREE.Mesh(body('#ffffff', 4, true), new THREE.MeshBasicMaterial({ color: '#9fd0ff', transparent: true, opacity: .34, depthWrite: false })); m.renderOrder = 9; this.scene.add(m); this.gh = m; }
    this.gh.visible = !!p; if (p) { this.gh.position.set(p.x, p.y, p.z); this.gh.rotation.y = p.yaw; }
  }
  hide(id, on) { const it = this.items.get(id); if (it) it.root.visible = !on; }
}
