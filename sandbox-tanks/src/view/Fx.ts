import * as THREE from 'three';
import { T, WEAPONS, type Shape } from '../data/tuning.ts';
import type { Shell } from '../sim/TankSim.ts';
import { toonRamp } from './World.ts';

const MAX_PARTS = 900;
const RAMP = toonRamp();
const OUTLINE = new THREE.MeshBasicMaterial({ color: '#1d1a17', side: THREE.BackSide });

/** Soft round camera-facing points. One system draws normally (smoke, dust), one adds light (fire, sparks, flashes). */
class Puffs {
  readonly points: THREE.Points;
  private readonly geo = new THREE.BufferGeometry();
  private readonly p: Float32Array; private readonly v: Float32Array; private readonly c: Float32Array;
  private readonly a: Float32Array; private readonly s: Float32Array;
  private readonly life: Float32Array; private readonly max: Float32Array; private readonly size: Float32Array;
  private readonly grow: Float32Array; private readonly rise: Float32Array; private readonly alpha: Float32Array; private readonly drag: Float32Array;
  private next = 0;
  readonly mat: THREE.ShaderMaterial;
  private readonly col = new THREE.Color();

  constructor(private readonly n: number, additive: boolean) {
    this.p = new Float32Array(n * 3); this.v = new Float32Array(n * 3); this.c = new Float32Array(n * 3);
    this.a = new Float32Array(n); this.s = new Float32Array(n);
    this.life = new Float32Array(n); this.max = new Float32Array(n); this.size = new Float32Array(n);
    this.grow = new Float32Array(n); this.rise = new Float32Array(n); this.alpha = new Float32Array(n); this.drag = new Float32Array(n);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.c, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('alpha', new THREE.BufferAttribute(this.a, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute('size', new THREE.BufferAttribute(this.s, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 400 } },
      vertexShader: `attribute float alpha; attribute float size; attribute vec3 color; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = alpha; vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: additive
        ? `varying float vA; varying vec3 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0; if (r > 1.0) discard; float a = vA * pow(1.0 - r, 1.6); gl_FragColor = vec4(vC * a, a); }`
        // Smoke and dust: soft but with a darker rim, so they read as cartoon puffs
        : `varying float vA; varying vec3 vC; void main(){ vec2 d = gl_PointCoord - 0.5; float r = dot(d, d) * 4.0; if (r > 1.0) discard; float a = vA * smoothstep(1.0, 0.75, r); vec3 c = vC * mix(1.08, 0.82, smoothstep(0.2, 0.95, r)); gl_FragColor = vec4(c, a);
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 6 : 4;
  }

  add(x: number, y: number, z: number, vx: number, vy: number, life: number, size: number, grow: number, colour: string, alpha: number, rise: number, drag = 2.5): void {
    const i = this.next;
    this.next = (this.next + 1) % this.n;
    this.p.set([x, y, z], i * 3);
    this.v.set([vx, vy, 0], i * 3);
    this.col.set(colour);
    this.c.set([this.col.r, this.col.g, this.col.b], i * 3);
    this.life[i] = this.max[i] = life;
    this.size[i] = size; this.grow[i] = grow; this.rise[i] = rise; this.alpha[i] = alpha; this.drag[i] = drag;
  }

  update(dt: number): void {
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) { if (this.a[i] !== 0) this.a[i] = 0; continue; }
      this.life[i] -= dt;
      const k = i * 3, d = Math.exp(-this.drag[i] * dt);
      this.v[k] *= d;
      this.v[k + 1] = this.v[k + 1] * d + this.rise[i] * dt;
      this.p[k] += this.v[k] * dt; this.p[k + 1] += this.v[k + 1] * dt;
      const f = Math.max(0, this.life[i] / this.max[i]);
      this.s[i] = this.size[i] * (1 + (1 - f) * this.grow[i]);
      this.a[i] = this.alpha[i] * Math.min(1, f * 1.6) * Math.min(1, (1 - f) * 14 + 0.25);
    }
    for (const n of ['position', 'color', 'alpha', 'size']) (this.geo.attributes[n] as THREE.BufferAttribute).needsUpdate = true;
  }

  clear(): void { this.life.fill(0); }
}

const toon = (c: string) => new THREE.MeshToonMaterial({ color: c, gradientMap: RAMP });

/** Builds the model for one kind of shell, pointing along +x. */
function shellModel(shape: Shape, colour: string): THREE.Group {
  const g = new THREE.Group();
  const body = toon(colour), dark = toon('#2e2c30'), metal = toon('#c9ccd2'), brass = toon('#d9a441');
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, outline = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    g.add(m);
    if (outline) { const o = new THREE.Mesh(geo, OUTLINE); o.position.copy(m.position); o.scale.setScalar(1.18); g.add(o); }
    return m;
  };
  const along = (geo: THREE.BufferGeometry) => geo.rotateZ(-Math.PI / 2);
  switch (shape) {
    case 'shell':
    case 'heavy':
    case 'dart': {
      const r = shape === 'heavy' ? 0.2 : shape === 'dart' ? 0.07 : 0.13, len = shape === 'dart' ? 0.7 : shape === 'heavy' ? 0.45 : 0.36;
      add(along(new THREE.CylinderGeometry(r, r, len, 12)), body);
      add(along(new THREE.ConeGeometry(r, r * 2.2, 12)), shape === 'dart' ? metal : body, len / 2 + r * 1.1);
      add(along(new THREE.CylinderGeometry(r * 1.06, r * 1.06, 0.06, 12)), brass, -len * 0.2, 0, 0, false);
      if (shape === 'dart') for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.16, 0.02, 0.14), metal, -len / 2, s * 0.08, 0, false);
      break;
    }
    case 'nuke': {
      add(new THREE.SphereGeometry(0.28, 16, 12).scale(1.5, 1, 1), body);
      add(along(new THREE.CylinderGeometry(0.29, 0.29, 0.08, 16)), dark, 0.1, 0, 0, false);
      add(along(new THREE.CylinderGeometry(0.29, 0.29, 0.08, 16)), dark, -0.1, 0, 0, false);
      for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.22, 0.03, 0.34), dark, -0.42, s * 0.12, 0);
      break;
    }
    case 'missile':
      add(along(new THREE.CylinderGeometry(0.09, 0.09, 0.6, 10)), body);
      add(along(new THREE.ConeGeometry(0.09, 0.24, 10)), toon('#e5383b'), 0.42);
      for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.2, 0.18, 0.02), dark, -0.24, s * 0.1, 0);
      add(new THREE.BoxGeometry(0.2, 0.02, 0.28), dark, -0.24, 0, 0);
      break;
    case 'bomb':
      add(new THREE.SphereGeometry(0.22, 14, 10).scale(1.35, 1, 1), body);
      add(along(new THREE.CylinderGeometry(0.02, 0.12, 0.25, 8)), dark, -0.38, 0, 0, false);
      for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.16, 0.2, 0.02), dark, -0.42, s * 0.07, 0);
      break;
    case 'canister':
      add(along(new THREE.CylinderGeometry(0.17, 0.17, 0.42, 12)), body);
      for (const x of [-0.13, 0.13]) add(along(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 12)), dark, x, 0, 0, false);
      add(along(new THREE.SphereGeometry(0.17, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2)), body, 0.21);
      break;
    case 'ball': {
      add(new THREE.SphereGeometry(0.24, 16, 12), body);
      add(new THREE.TorusGeometry(0.24, 0.035, 6, 20), toon('#ffffff'), 0, 0, 0, false);
      break;
    }
    case 'wheel':
      add(new THREE.TorusGeometry(0.2, 0.1, 8, 18), dark);
      add(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 12).rotateX(Math.PI / 2), body, 0, 0, 0, false);
      break;
    case 'drill':
      add(along(new THREE.CylinderGeometry(0.13, 0.13, 0.3, 10)), body);
      add(along(new THREE.ConeGeometry(0.13, 0.42, 10)), metal, 0.36);
      add(along(new THREE.TorusGeometry(0.11, 0.03, 4, 14).rotateY(Math.PI / 2)), dark, 0.3, 0, 0, false);
      break;
    case 'fire':
      add(along(new THREE.CylinderGeometry(0.15, 0.15, 0.4, 12)), body);
      add(along(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 6)), dark, 0.26);
      break;
    case 'orb': {
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), new THREE.MeshBasicMaterial({ color: colour }));
      const glow = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 12), new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
      g.add(core, glow);
      break;
    }
    case 'clod':
      for (let k = 0; k < 4; k++) add(new THREE.IcosahedronGeometry(0.13 + k * 0.025, 0), body, Math.cos(k * 1.7) * 0.1, Math.sin(k * 2.3) * 0.08, 0);
      break;
    case 'pellet':
      add(new THREE.SphereGeometry(0.1, 10, 8), brass);
      break;
    case 'mine':
      add(new THREE.SphereGeometry(0.22, 14, 10), body);
      for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; add(new THREE.ConeGeometry(0.05, 0.14, 6).rotateZ(-a + Math.PI / 2), dark, Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0, false); }
      break;
    case 'kit':
    case 'warp': {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), new THREE.MeshBasicMaterial({ color: colour }));
      g.add(core);
      break;
    }
  }
  return g;
}

/** Which shells spin while flying, and which point along their path. */
const SPINS = new Set<Shape>(['ball', 'wheel', 'clod', 'mine', 'kit', 'warp']);

/** Shells with their models and trails, sand and soil, fire, smoke, sparks and shockwave rings. */
export class Fx {
  readonly group = new THREE.Group();
  private readonly shells = new Map<number, { obj: THREE.Group; shape: Shape; lastX: number; lastY: number; trail: number }>();
  private readonly parts: THREE.InstancedMesh;
  private readonly pos = new Float32Array(MAX_PARTS * 3);
  private readonly vel = new Float32Array(MAX_PARTS * 3);
  private readonly life = new Float32Array(MAX_PARTS);
  private readonly maxLife = new Float32Array(MAX_PARTS);
  private readonly size = new Float32Array(MAX_PARTS);
  private readonly spin = new Float32Array(MAX_PARTS);
  private next = 0;
  private readonly smokeP = new Puffs(700, false);
  private readonly glowP = new Puffs(700, true);
  private readonly rings: { mesh: THREE.Mesh; t: number; r: number }[] = [];
  private readonly light = new THREE.PointLight('#ffb35c', 0, 18, 1.5);
  private lightT = 0;
  private readonly dots: THREE.Mesh[] = [];
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly e = new THREE.Euler();
  private readonly v = new THREE.Vector3();
  private readonly s = new THREE.Vector3();
  private readonly c = new THREE.Color();

  constructor() {
    this.parts = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.5, 0), new THREE.MeshLambertMaterial({ flatShading: true }), MAX_PARTS);
    this.parts.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.parts.frustumCulled = false;
    for (let i = 0; i < MAX_PARTS; i++) { this.m.makeScale(0, 0, 0); this.parts.setMatrixAt(i, this.m); this.parts.setColorAt(i, this.c.set('#ffffff')); }
    this.group.add(this.parts, this.smokeP.points, this.glowP.points, this.light);
    const dotGeo = new THREE.CircleGeometry(0.1, 12), dotMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95, depthTest: false });
    const rimMat = new THREE.MeshBasicMaterial({ color: '#1d1a17', transparent: true, opacity: 0.6, depthTest: false });
    for (let i = 0; i < 14; i++) {
      const d = new THREE.Mesh(dotGeo, dotMat);
      const rim = new THREE.Mesh(new THREE.CircleGeometry(0.14, 12), rimMat);
      rim.position.z = -0.01;
      d.add(rim);
      d.renderOrder = 9; rim.renderOrder = 8;
      d.visible = false;
      this.dots.push(d);
      this.group.add(d);
    }
  }

  setScale(pixelsHigh: number, fovDeg: number): void {
    const v = pixelsHigh / (2 * Math.tan(THREE.MathUtils.degToRad(fovDeg / 2)));
    this.smokeP.mat.uniforms.uScale.value = v;
    this.glowP.mat.uniforms.uScale.value = v;
  }

  /** Draws every shell the sim has in the air, with its own trail. */
  syncShells(list: Shell[], dt: number): void {
    const seen = new Set<number>();
    for (const s of list) {
      seen.add(s.id);
      const wpn = WEAPONS[s.weapon];
      const shape: Shape = s.flame ? 'fire' : s.child && wpn.shape !== 'pellet' ? (wpn.mechanic === 'rain' || wpn.mechanic === 'airstrike' ? 'bomb' : 'shell') : wpn.shape;
      let e = this.shells.get(s.id);
      if (!e) {
        const obj = s.flame ? new THREE.Group() : shellModel(shape, wpn.colour);
        obj.traverse((o) => { if (o instanceof THREE.Mesh) o.castShadow = true; });
        e = { obj, shape, lastX: s.x, lastY: s.y, trail: 0 };
        this.shells.set(s.id, e);
        this.group.add(obj);
      }
      e.obj.visible = s.timer < 0 || wpn.mechanic === 'sticky';
      e.obj.position.set(s.x, s.y, 0.35);
      e.obj.scale.setScalar(s.child ? 0.75 : 1);
      if (SPINS.has(shape)) e.obj.rotation.z -= (s.rolling ? s.vx * 0.06 : 0.2) + dt * 3;
      else if (Math.hypot(s.vx, s.vy) > 0.5) e.obj.rotation.z = Math.atan2(s.vy, s.vx);
      if (shape === 'drill' && s.timer < 0) e.obj.rotation.x += dt * 20;
      // Trails: a puff every short stretch of flight, styled by what is flying
      const moved = Math.hypot(s.x - e.lastX, s.y - e.lastY);
      e.trail += moved;
      if (s.flame) {
        if (Math.random() < 0.6) this.glowP.add(s.x + (Math.random() - 0.5) * 0.3, s.y + 0.15, 0.6, (Math.random() - 0.5) * 0.5, 1.2, 0.35, 0.55 + Math.random() * 0.35, 1.2, Math.random() < 0.4 ? '#ffd27a' : '#ff6a1a', 0.9, 2);
        if (Math.random() < 0.15) this.smokeP.add(s.x, s.y + 0.6, 0.3, 0, 1, 1.2, 0.4, 2.4, '#4a4440', 0.35, 0.8);
      } else if (s.timer < 0 && !s.rolling) {
        const step = shape === 'missile' ? 0.18 : 0.3;
        while (e.trail > step) {
          e.trail -= step;
          const k = e.trail / Math.max(1e-6, moved);
          const tx = s.x - (s.x - e.lastX) * k, ty = s.y - (s.y - e.lastY) * k;
          if (shape === 'missile' || shape === 'fire') {
            this.glowP.add(tx, ty, 0.35, 0, 0, 0.18, 0.4, 0.6, '#ffb347', 0.9, 0);
            this.smokeP.add(tx, ty, 0.3, 0, 0, 0.9, 0.3, 2.6, '#d8d2c8', 0.6, 0.5);
          } else if (shape === 'orb' || shape === 'warp' || shape === 'kit') {
            this.glowP.add(tx, ty, 0.35, 0, 0, 0.4, 0.42, 0.3, wpn.colour, 0.6, 0);
          } else {
            this.smokeP.add(tx, ty, 0.3, 0, 0, 0.7, s.child ? 0.16 : 0.22, 2.2, '#f4efe6', 0.55, 0.3);
          }
        }
      }
      e.lastX = s.x; e.lastY = s.y;
    }
    for (const [id, e] of this.shells) {
      if (seen.has(id)) continue;
      this.group.remove(e.obj);
      e.obj.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); if (o.material !== OUTLINE) (o.material as THREE.Material).dispose(); } });
      this.shells.delete(id);
    }
  }

  private chunk(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, colour: string): void {
    const i = this.next;
    this.next = (this.next + 1) % MAX_PARTS;
    this.pos.set([x, y, z], i * 3);
    this.vel.set([vx, vy, vz], i * 3);
    this.life[i] = this.maxLife[i] = life;
    this.size[i] = size;
    this.spin[i] = (Math.random() - 0.5) * 14;
    this.parts.setColorAt(i, this.c.set(colour));
  }

  /** A blast. Each kind looks different: fire and soil for a shell, a dust cloud for dirt, flames for napalm. */
  boom(x: number, y: number, r: number, kind: 'blast' | 'dirt' | 'burn' | 'dig' | 'air' | 'quake', calm: boolean, colour = '#ffb347'): void {
    const g = this.glowP, sm = this.smokeP;
    if (kind === 'burn') {
      for (let k = 0; k < 7; k++) g.add(x + (Math.random() - 0.5) * r * 2, y + 0.2, 0.8, (Math.random() - 0.5) * 1.4, 1.4 + Math.random(), 0.45 + Math.random() * 0.3, 0.8 + Math.random() * 0.5, 1.4, Math.random() < 0.4 ? '#fff1b8' : '#ff7b29', 0.95, 2);
      for (let k = 0; k < 3; k++) sm.add(x, y + 0.6, 0.4, (Math.random() - 0.5) * 0.6, 1, 1.4, 0.6, 2.4, '#4a4440', 0.45, 0.8);
      return;
    }
    const dirt = kind === 'dirt' || kind === 'dig';
    const soil = ['#8a5a33', '#6b4325', '#a8774a', '#7fcf3f'];
    const n = kind === 'air' ? 0 : Math.round((dirt ? 34 : 26) * r * (calm ? 0.5 : 1));
    for (let k = 0; k < n; k++) {
      const a = Math.PI * (0.12 + 0.76 * Math.random()), sp = (3 + Math.random() * 7) * Math.sqrt(r);
      this.chunk(x + (Math.random() - 0.5) * r, y + 0.1, (Math.random() - 0.5) * 2.4, Math.cos(a) * sp, Math.sin(a) * sp, (Math.random() - 0.5) * 3, 0.9 + Math.random() * 0.9, 0.1 + Math.random() * 0.17, soil[Math.floor(Math.random() * (Math.random() < 0.25 ? 4 : 3))]);
    }
    if (dirt || kind === 'quake') {
      for (let k = 0; k < (kind === 'quake' ? 30 : 12) * Math.min(r, 3); k++) sm.add(x + (Math.random() - 0.5) * r * 2, y + 0.3, 1, (Math.random() - 0.5) * 3, 0.5 + Math.random(), 1.2 + Math.random() * 0.8, 1 + Math.random() * 0.8, 2.2, '#b48a5c', 0.6, 0.15);
      if (kind !== 'quake') return;
    }
    // The flash, a glowing fireball, sparks, then smoke and a ring along the ground
    g.add(x, y + 0.3, 1.2, 0, 0, 0.14, r * 3.6, 0.4, '#fff8e0', 1, 0, 0);
    for (let k = 0; k < 12 * r; k++) {
      const a = Math.random() * Math.PI * 2, sp = Math.random() * 2.6 * r;
      g.add(x, y + 0.3, 0.9, Math.cos(a) * sp, Math.abs(Math.sin(a)) * sp + 0.8, 0.3 + Math.random() * 0.3, 0.9 + Math.random() * 0.8 * r, 1.5, Math.random() < 0.35 ? '#fff1b8' : Math.random() < 0.5 ? colour : '#ff7a2a', 0.95, 1.2);
    }
    for (let k = 0; k < 10 * Math.min(r, 3); k++) {
      const a = Math.PI * (0.05 + 0.9 * Math.random()), sp = 8 + Math.random() * 10;
      g.add(x, y + 0.3, 1, Math.cos(a) * sp, Math.sin(a) * sp, 0.25 + Math.random() * 0.25, 0.16, 0, '#ffe27a', 1, -T.gravity * 0.6, 1.2);
    }
    for (let k = 0; k < 8 * r; k++) {
      sm.add(x + (Math.random() - 0.5) * r, y + 0.5, 0.4, (Math.random() - 0.5) * 1.4, 0.9 + Math.random() * 1.4, 1.6 + Math.random() * 1.2, 1.0 + Math.random() * 0.8, 2.2, Math.random() < 0.5 ? '#6d6862' : '#8a847b', 0.65, 0.6);
    }
    if (kind !== 'air') {
      for (let k = 0; k < 6 * r; k++) sm.add(x + (Math.random() - 0.5) * r * 1.6, y + 0.2, 1, (Math.random() - 0.5) * 3, 0.3 + Math.random(), 1.1 + Math.random() * 0.8, 0.9 + Math.random() * 0.6, 2.4, '#b48a5c', 0.55, 0.1);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 48), new THREE.MeshBasicMaterial({ color: '#fff4dc', transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, y + 0.08, 0);
      this.group.add(ring);
      this.rings.push({ mesh: ring, t: 0, r: r * 1.8 });
    }
    this.light.position.set(x, y + 1.2, 2);
    this.light.intensity = 50 * r;
    this.lightT = 0.35;
  }

  dust(x: number, y: number, n: number, speed = 2.5): void {
    for (let k = 0; k < n; k++) {
      const a = Math.PI * (0.15 + 0.7 * Math.random());
      this.chunk(x + (Math.random() - 0.5) * 0.6, y + 0.05, (Math.random() - 0.5) * 1.4, Math.cos(a) * speed, Math.sin(a) * speed, (Math.random() - 0.5), 0.5 + Math.random() * 0.4, 0.07 + Math.random() * 0.08, Math.random() < 0.4 ? '#7fcf3f' : '#8a5a33');
    }
    if (n > 2) this.smokeP.add(x, y + 0.2, 0.8, 0, 0.4, 0.8, 0.5, 2, '#c8a678', 0.45, 0.2);
  }

  muzzle(x: number, y: number, dx: number, dy: number): void {
    this.glowP.add(x + dx * 0.2, y + dy * 0.2, 0.6, 0, 0, 0.1, 1.6, 0.2, '#fff6d0', 1, 0, 0);
    for (let k = 0; k < 6; k++) this.glowP.add(x, y, 0.5, dx * (4 + k), dy * (4 + k), 0.12, 0.6 - k * 0.05, 0.4, '#ffc45a', 0.9, 0, 6);
    for (let k = 0; k < 8; k++) {
      const sp = 1.5 + Math.random() * 3, jx = (Math.random() - 0.5) * 0.9, jy = (Math.random() - 0.5) * 0.9;
      this.smokeP.add(x, y, 0.3, (dx + jx) * sp, (dy + jy) * sp, 0.6 + Math.random() * 0.5, 0.45 + Math.random() * 0.3, 2, '#d8d2c8', 0.6, 0.4);
    }
  }

  smoke(x: number, y: number): void {
    this.smokeP.add(x + (Math.random() - 0.5) * 0.4, y, 0.3, (Math.random() - 0.5) * 0.3, 0.8 + Math.random() * 0.5, 1.8, 0.45 + Math.random() * 0.3, 2.6, Math.random() < 0.5 ? '#3d3a36' : '#55504a', 0.55, 0.3);
    if (Math.random() < 0.3) this.glowP.add(x, y - 0.2, 0.4, 0, 0.6, 0.3, 0.35, 1, '#ff7a2a', 0.7, 0.5);
  }

  /** Healing sparkles and a teleport flash. */
  sparkle(x: number, y: number, colour: string): void {
    for (let k = 0; k < 24; k++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3;
      this.glowP.add(x, y, 0.8, Math.cos(a) * sp, Math.sin(a) * sp + 1, 0.6 + Math.random() * 0.5, 0.3, 0.5, colour, 1, 1, 2);
    }
    this.glowP.add(x, y, 1, 0, 0, 0.25, 3, 0.5, '#ffffff', 0.8, 0, 0);
  }

  aim(show: boolean, x: number, y: number, vx: number, vy: number, reach: number, gravity = 1): void {
    const n = this.dots.length;
    for (let i = 0; i < n; i++) {
      const d = this.dots[i];
      d.visible = show;
      if (!show) continue;
      const t = ((i + 1) / n) * reach;
      d.position.set(x + vx * t, y + vy * t - 0.5 * T.gravity * gravity * t * t, 1.3);
      d.scale.setScalar(1 - (i / n) * 0.55);
    }
  }

  faceDots(camera: THREE.Camera): void { for (const d of this.dots) d.quaternion.copy(camera.quaternion); }

  update(dt: number): void {
    for (let i = 0; i < MAX_PARTS; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      const k = i * 3, d = Math.exp(-0.6 * dt);
      this.vel[k] *= d; this.vel[k + 2] *= d;
      this.vel[k + 1] -= T.gravity * 0.85 * dt;
      this.pos[k] += this.vel[k] * dt; this.pos[k + 1] += this.vel[k + 1] * dt; this.pos[k + 2] += this.vel[k + 2] * dt;
      const f = Math.max(0, this.life[i] / this.maxLife[i]);
      this.s.setScalar(this.life[i] <= 0 ? 0 : this.size[i] * Math.min(1, f * 3));
      this.v.set(this.pos[k], this.pos[k + 1], this.pos[k + 2]);
      this.e.set(this.life[i] * this.spin[i], this.life[i] * this.spin[i] * 0.7, 0);
      this.q.setFromEuler(this.e);
      this.m.compose(this.v, this.q, this.s);
      this.parts.setMatrixAt(i, this.m);
    }
    this.parts.instanceMatrix.needsUpdate = true;
    if (this.parts.instanceColor) this.parts.instanceColor.needsUpdate = true;
    this.smokeP.update(dt);
    this.glowP.update(dt);
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.t += dt;
      const k = r.t / 0.45;
      r.mesh.scale.setScalar(0.3 + k * r.r);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - k);
      if (k >= 1) { this.group.remove(r.mesh); r.mesh.geometry.dispose(); (r.mesh.material as THREE.Material).dispose(); this.rings.splice(i, 1); }
    }
    if (this.lightT > 0) { this.lightT -= dt; this.light.intensity *= Math.exp(-dt * 9); } else this.light.intensity = 0;
  }

  clear(): void {
    for (const e of this.shells.values()) this.group.remove(e.obj);
    this.shells.clear();
    this.life.fill(0);
    this.smokeP.clear();
    this.glowP.clear();
  }
}
