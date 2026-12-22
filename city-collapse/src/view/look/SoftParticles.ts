import * as THREE from 'three';
import { ART } from './artDirection';

/**
 * Soft lit billboards for dust, smoke, fire and sparks in one draw call. Premultiplied alpha lets
 * smoke (glow 0) and fire (glow 1) share a blend mode. Pooled: nothing is allocated per frame.
 */
export class SoftParticles {
  readonly mesh: THREE.InstancedMesh;
  private readonly cap: number;
  private cursor = 0;
  private readonly st: Float32Array; // x y z vx vy vz life maxLife size0 size1 alpha glow r g b drag gravity seed
  private readonly aPos: THREE.InstancedBufferAttribute;
  private readonly aLook: THREE.InstancedBufferAttribute;
  private readonly aCol: THREE.InstancedBufferAttribute;
  private readonly order: { i: number; d: number }[] = [];
  private readonly col = new THREE.Color();
  private transientCount = 0;
  private static readonly S = 18;

  constructor(capacity: number, transientCap: number) {
    this.cap = capacity;
    const total = capacity + transientCap;
    this.st = new Float32Array(capacity * SoftParticles.S);
    for (let i = 0; i < total; i += 1) this.order.push({ i: -1, d: 0 });
    const geo = new THREE.PlaneGeometry(1, 1);
    this.aPos = new THREE.InstancedBufferAttribute(new Float32Array(total * 4), 4).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
    this.aLook = new THREE.InstancedBufferAttribute(new Float32Array(total * 3), 3).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
    this.aCol = new THREE.InstancedBufferAttribute(new Float32Array(total * 3), 3).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
    geo.setAttribute('aPos', this.aPos);
    geo.setAttribute('aLook', this.aLook);
    geo.setAttribute('aCol', this.aCol);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      uniforms: { uSun: { value: new THREE.Vector3(...ART.sunDir).normalize() } },
      vertexShader: `attribute vec4 aPos; attribute vec3 aLook, aCol; uniform vec3 uSun;
        varying vec2 vUv; varying vec3 vCol, vLook; varying vec2 vSun;
        void main(){ vUv = uv; vCol = aCol; vLook = aLook;
          vec4 mv = viewMatrix * vec4(aPos.xyz, 1.0); mv.xy += position.xy * aPos.w;
          vSun = (viewMatrix * vec4(uSun, 0.0)).xy; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec2 vUv; varying vec3 vCol, vLook; varying vec2 vSun;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){
          vec2 p = vUv * 2.0 - 1.0; float s = vLook.z * 31.0;
          float nz = n(p * 1.7 + s) * 0.62 + n(p * 4.1 - s) * 0.38;
          float body = smoothstep(1.0, 0.12, length(p) + (nz - 0.42) * 0.95);
          float a = body * vLook.x; if (a < 0.004) discard;
          float lit = clamp(0.60 + 0.42 * dot(p, vSun) + (nz - 0.5) * 0.7, 0.45, 1.25);
          vec3 c = mix(vCol * lit * vec3(1.08, 1.0, 0.92), vCol * (0.8 + body * 1.5), vLook.y);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - vLook.y * 0.75));
        }`,
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, total);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 5;
  }

  clear(): void {
    this.st.fill(0);
    this.mesh.count = 0;
  }

  emit(
    x: number, y: number, z: number, vx: number, vy: number, vz: number,
    life: number, size0: number, size1: number, alpha: number, glow: number, hex: number, drag: number, gravity: number,
  ): void {
    const o = this.cursor * SoftParticles.S;
    this.cursor = (this.cursor + 1) % this.cap;
    this.col.setHex(hex);
    this.st.set([x, y, z, vx, vy, vz, life, life, size0, size1, alpha, glow, this.col.r, this.col.g, this.col.b, drag, gravity, Math.random()], o);
  }

  /** Rolling ground-hugging cloud: the thing that sells a building's weight. */
  dustBurst(x: number, y: number, z: number, count: number, radius: number, speed: number, hex = 0xf0d8b6): void {
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const k = Math.sqrt(Math.random());
      const sp = speed * (0.35 + Math.random() * 0.8);
      const size = 2.6 + Math.random() * 3.0;
      this.emit(x + Math.cos(a) * radius * k, y + Math.random() * 1.4, z + Math.sin(a) * radius * k,
        Math.cos(a) * sp, 0.6 + Math.random() * 2.4, Math.sin(a) * sp,
        2.0 + Math.random() * 1.8, size, size * (2.1 + Math.random()), 0.55, 0, hex, 1.7, 0.15);
    }
  }

  explosion(x: number, y: number, z: number, r: number): void {
    this.emit(x, y, z, 0, 0, 0, 0.16, r * 2.2, r * 4.6, 0.95, 1, 0xfff0c0, 0, 0);
    for (let i = 0; i < 16; i += 1) {
      const a = Math.random() * 6.283, u = Math.random() * 1.6 - 0.5, sp = r * (1.4 + Math.random() * 2.2);
      const dx = Math.cos(a), dz = Math.sin(a);
      this.emit(x + dx * r * 0.3, y + u * 0.5, z + dz * r * 0.3, dx * sp, u * sp, dz * sp, 0.35 + Math.random() * 0.35, r * 0.7, r * 1.7, 0.9, 0.85, i % 3 ? 0xff7a1f : 0xffc044, 3.2, 1.2);
      this.emit(x + dx * r * 0.4, y + 0.3, z + dz * r * 0.4, dx * sp * 0.5, 1.4 + Math.random() * 2, dz * sp * 0.5, 1.3 + Math.random() * 1.2, r * 0.6, r * 2.0, 0.6, 0, 0x5a5150, 1.8, 0.5);
      this.emit(x, y, z, dx * sp * 3.4, (u + 0.7) * sp * 2.2, dz * sp * 3.4, 0.5 + Math.random() * 0.5, 0.26, 0.05, 1, 1, 0xffd070, 0.6, -14);
    }
  }

  /** Particles owned by the sim (fire, flamethrower) are pushed fresh each frame. */
  beginTransient(): void { this.transientCount = 0; }

  pushTransient(x: number, y: number, z: number, size: number, alpha: number, glow: number, hex: number, seed: number): void {
    if (this.cap + this.transientCount >= this.aPos.count) return;
    this.tr(this.transientCount, x, y, z, size, alpha, glow, hex, seed);
    this.transientCount += 1;
  }

  private readonly trBuf: number[] = [];
  private tr(i: number, x: number, y: number, z: number, size: number, alpha: number, glow: number, hex: number, seed: number): void {
    this.col.setHex(hex);
    const o = i * 10, t = this.trBuf;
    t[o] = x; t[o + 1] = y; t[o + 2] = z; t[o + 3] = size; t[o + 4] = alpha; t[o + 5] = glow; t[o + 6] = seed;
    t[o + 7] = this.col.r; t[o + 8] = this.col.g; t[o + 9] = this.col.b;
  }

  update(dt: number, cam: THREE.Vector3): void {
    const S = SoftParticles.S, st = this.st;
    let n = 0;
    for (let i = 0; i < this.cap; i += 1) {
      const o = i * S;
      if (st[o + 6] <= 0) continue;
      st[o + 6] -= dt;
      if (st[o + 6] <= 0) continue;
      const k = Math.exp(-st[o + 15] * dt);
      st[o + 3] *= k; st[o + 5] *= k; st[o + 4] = st[o + 4] * k + st[o + 16] * dt;
      st[o] += st[o + 3] * dt; st[o + 1] = Math.max(0.15, st[o + 1] + st[o + 4] * dt); st[o + 2] += st[o + 5] * dt;
      const e = this.order[n++]; e.i = i;
      e.d = (st[o] - cam.x) ** 2 + (st[o + 1] - cam.y) ** 2 + (st[o + 2] - cam.z) ** 2;
    }
    for (let i = 0; i < this.transientCount; i += 1) {
      const o = i * 10, t = this.trBuf, e = this.order[n++]; e.i = -1 - i;
      e.d = (t[o] - cam.x) ** 2 + (t[o + 1] - cam.y) ** 2 + (t[o + 2] - cam.z) ** 2;
    }
    for (let i = n; i < this.order.length; i += 1) this.order[i].d = -1;
    this.order.sort((a, b) => b.d - a.d);
    const P = this.aPos.array as Float32Array, L = this.aLook.array as Float32Array, C = this.aCol.array as Float32Array;
    for (let j = 0; j < n; j += 1) {
      const e = this.order[j];
      if (e.i >= 0) {
        const o = e.i * S, age = 1 - st[o + 6] / st[o + 7];
        const grow = 1 - (1 - age) * (1 - age);
        const near = Math.min(1, Math.max(0, (Math.sqrt(e.d) - 1.2) / 4)); // never white-out the player
        P[j * 4] = st[o]; P[j * 4 + 1] = st[o + 1]; P[j * 4 + 2] = st[o + 2];
        P[j * 4 + 3] = st[o + 8] + (st[o + 9] - st[o + 8]) * grow;
        L[j * 3] = st[o + 10] * Math.min(1, age * 12 + 0.25) * (1 - age) ** 1.3 * near; L[j * 3 + 1] = st[o + 11]; L[j * 3 + 2] = st[o + 17];
        C[j * 3] = st[o + 12]; C[j * 3 + 1] = st[o + 13]; C[j * 3 + 2] = st[o + 14];
      } else {
        const o = (-1 - e.i) * 10, t = this.trBuf;
        for (let q = 0; q < 4; q += 1) P[j * 4 + q] = t[o + q];
        L[j * 3] = t[o + 4]; L[j * 3 + 1] = t[o + 5]; L[j * 3 + 2] = t[o + 6];
        C[j * 3] = t[o + 7]; C[j * 3 + 1] = t[o + 8]; C[j * 3 + 2] = t[o + 9];
      }
    }
    this.mesh.count = n;
    this.aPos.needsUpdate = this.aLook.needsUpdate = this.aCol.needsUpdate = true;
  }
}
