// Trees, bushes and long grass. Leaves are small cards cut from one painted sheet, lit as if the
// whole crown were round, so a tree costs about a hundred triangles and still looks full.
import * as THREE from 'three';
import { leaves } from './tex.js';
let seed = 3; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
class Cards {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
  // A card at (x,y,z), size w by h, turned by yaw and tilt, using sheet cell (cx, cy); `o` is the crown centre for lighting
  add(x, y, z, w, h, yaw, tilt, cx, cy, o, shade = 1) {
    const M = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(tilt, yaw, 0, 'YXZ')).setPosition(x, y, z), q = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]].map(([a, b]) => ({ v: new THREE.Vector3(a * w, b * h, 0).applyMatrix4(M), u: [(cx + .012 + (a + .5) * .976) / 2, (cy + .012 + (.5 - b) * .976) / 2] }));
    for (const i of [0, 1, 2, 0, 2, 3]) { const { v, u } = q[i], n = new THREE.Vector3(v.x - o[0], (v.y - o[1]) * 1.15 + .25, v.z - o[2]).normalize(); this.p.push(v.x, v.y, v.z); this.n.push(n.x, n.y, n.z); this.u.push(...u); this.c.push(shade, shade, shade); }
  }
  done() { const g = new THREE.BufferGeometry(); for (const [k, a, s] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.u, 2], ['color', this.c, 3]]) g.setAttribute(k, new THREE.Float32BufferAttribute(a, s)); return g; }
}
function limb(list, a, b, r0, r1, seg = 6) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r1, r0, d.length(), seg, 1, true).translate(0, d.length() / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate(...a).toNonIndexed(); list.push(g); }
function weld(l) { const p = [], n = []; for (const g of l) { p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); return g; }
const KINDS = {
  oak(k) { const c = new Cards(), w = []; limb(w, [0, 0, 0], [.1, 2.6, 0], .32, .2); for (const [x, y, z] of [[1.5, 4.6, .3], [-1.4, 4.4, .6], [.1, 5.2, -1.4], [.2, 5.8, .8]]) limb(w, [.1, 2.4, 0], [x, y, z], .16, .06, 4); const lobes = [[0, 5.9, 0, 2], [1.7, 4.8, .3, 1.55], [-1.6, 4.7, .7, 1.6], [.2, 4.9, -1.7, 1.5], [.3, 4.6, 1.8, 1.45]]; for (const [x, y, z, r] of lobes) for (let i = 0; i < k; i++) { const a = R() * 6.28, e = Math.acos(1 - 1.75 * R()) - 1.57, q = r * (.55 + R() * .4), s = r * (.95 + R() * .5); c.add(x + Math.cos(a) * Math.cos(e) * q, y - Math.sin(e) * q * .85, z + Math.sin(a) * Math.cos(e) * q, s, s, R() * 6.28, (R() - .5) * 1.2, 0, 0, [0, 4.4, 0], .55 + .45 * Math.min(1, Math.max(0, (y - Math.sin(e) * q - 3) / 3.6))); } return [weld(w), c.done()]; },
  pine(k) { const c = new Cards(), w = []; limb(w, [0, 0, 0], [.35, 4.2, .1], .27, .2); limb(w, [.35, 4.2, .1], [.2, 7.3, 0], .2, .12); for (const [x, y, z] of [[2, 8, .4], [-1.9, 8.1, .7], [.4, 8.3, -1.9], [.3, 8.2, 1.9]]) limb(w, [.25, 6.3, 0], [x, y, z], .11, .05, 4); for (let i = 0; i < k * 5; i++) { const a = R() * 6.28, q = Math.sqrt(R()) * 3.1, y = 8.2 + (1 - (q / 3.1) ** 2) * 1.25 + (R() - .5) * .4, s = 1.7 + R() * .9; c.add(.2 + Math.cos(a) * q, y, Math.sin(a) * q, s * 1.25, s * .85, R() * 6.28, (R() - .5) * 1.5, i & 1, 0, [.2, 6.4, 0], .6 + .4 * Math.min(1, Math.max(0, (y - 7.9) / 1.3))); } return [weld(w), c.done()]; },
  fir(k) { const c = new Cards(), w = []; limb(w, [0, 0, 0], [0, 10.6, 0], .24, .03); const L = 9; for (let l = 0; l < L; l++) { const y = 1.5 + l * 1.02, r = 2.35 * (1 - l / (L + .4)); for (let i = 0; i < Math.max(4, k * .72 | 0); i++) { const a = R() * 6.28, q = r * .52; c.add(Math.cos(a) * q, y + (R() - .5) * .5, Math.sin(a) * q, r * 1.35 + .5, r * .95 + .7, a + 1.57 + (R() - .5) * .5, .75, 1, 0, [0, y - .7, 0], .45 + .5 * l / L); } } c.add(0, 10.4, 0, .9, 1.7, 0, 0, 1, 0, [0, 9, 0]); c.add(0, 10.4, 0, .9, 1.7, 1.57, 0, 1, 0, [0, 9, 0]); return [weld(w), c.done()]; },
  poplar(k) { const c = new Cards(), w = []; limb(w, [0, 0, 0], [0, 8, 0], .2, .05); for (let i = 0; i < k * 4; i++) { const f = i / (k * 4), y = 1.5 + f * 8, r = .95 * Math.sin(Math.PI * (.12 + f * .82)), a = R() * 6.28, s = 1.3 + R() * .8; c.add(Math.cos(a) * r * .6, y, Math.sin(a) * r * .6, s, s * 1.3, R() * 6.28, (R() - .5) * .6, 0, 0, [0, y - .4, 0], .6 + .4 * f); } return [weld(w), c.done()]; },
  bush() { const c = new Cards(); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, s = 1.3 + R() * .5; c.add(Math.cos(a) * .42, .5 + (i % 3) * .16, Math.sin(a) * .42, s, s * .85, a, (R() - .5) * .5, 0, i & 1, [0, .1, 0], .75 + (i % 3) * .12); } return [null, c.done()]; },
  reed() { const c = new Cards(); for (let i = 0; i < 3; i++) c.add(0, .47, 0, 1.5, 1.0, i * 1.05, 0, 1, 1, [0, -.6, 0], .95); return [null, c.done()]; },
};
export function flora(scene, tier, uT) {
  const low = tier === 'low', map = leaves(low ? 512 : 1024), leaf = new THREE.MeshLambertMaterial({ map, vertexColors: true, alphaTest: .42, side: THREE.DoubleSide }), bark = new THREE.MeshLambertMaterial({ color: '#6a5847' });
  leaf.onBeforeCompile = s => { s.uniforms.uT = uT; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat wq=uT*1.5+instanceMatrix[3][0]*.31+instanceMatrix[3][2]*.17;transformed.x+=sin(wq+position.y)*.014*position.y;transformed.z+=cos(wq*.8+position.x)*.011*position.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>\n{vec2 e=vMapUv*${low ? '512.' : '1024.'};float l=max(0.,.5*log2(max(dot(dFdx(e),dFdx(e)),dot(dFdy(e),dFdy(e)))));diffuseColor.a*=1.+l*.42;}`).replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);').replace('#include <opaque_fragment>', 'outgoingLight+=diffuseColor.rgb*directLightColor()*pow(max(dot(normalize(vFogV),sunV()),0.),3.)*.55;\n#include <opaque_fragment>').replace('void main() {', '#if NUM_DIR_LIGHTS > 0\nvec3 directLightColor(){return directionalLights[0].color*.32;}vec3 sunV(){return directionalLights[0].direction;}\n#else\nvec3 directLightColor(){return vec3(0.);}vec3 sunV(){return vec3(0.);}\n#endif\nvoid main() {'); };
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), C = new THREE.Color(), CELL = 400;
  // list: { x, y, z, r, s, c }
  return (kind, list, shadow) => {
    if (!list.length) return; seed = 17; const [w, l] = KINDS[kind](low ? 5 : tier === 'mid' ? 7 : 11);
    w?.computeBoundingSphere(); l?.computeBoundingSphere();
    const cells = new Map();
    for (const o of list) { const key = `${Math.floor(o.x / CELL)},${Math.floor(o.z / CELL)}`; let b = cells.get(key); if (!b) cells.set(key, b = []); b.push(o); }
    for (const sub of cells.values()) for (const [g, m] of [[w, bark], [l, leaf]]) {
      if (!g) continue; const q = new THREE.InstancedMesh(g, m, sub.length);
      sub.forEach((o, i) => { q.setMatrixAt(i, M.compose(V.set(o.x, o.y || 0, o.z), Q.setFromAxisAngle(Y, o.r || 0), S.set(o.s, o.s * (o.t || 1), o.s))); if (m === leaf) q.setColorAt(i, C.set(o.c || '#ffffff')); });
      q.computeBoundingSphere(); q.castShadow = !!shadow && tier === 'high'; q.matrixAutoUpdate = false; scene.add(q);
    }
  };
}
