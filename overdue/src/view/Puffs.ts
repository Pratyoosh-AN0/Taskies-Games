import * as THREE from 'three';

const N = 160;

/** Dust, eraser crumbs and confetti: one instanced draw call, no allocation while playing. */
export class Puffs {
  readonly mesh: THREE.InstancedMesh;
  private readonly p = new Float32Array(N * 9); // x y z vx vy vz age life size
  private readonly kind = new Uint8Array(N);
  private readonly o = new THREE.Object3D();
  private readonly c = new THREE.Color();
  private next = 0;

  constructor() {
    this.mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshLambertMaterial(), N);
    this.mesh.frustumCulled = false;
    this.p.fill(0);
    for (let i = 0; i < N; i++) { this.p[i * 9 + 6] = 1; this.mesh.setColorAt(i, this.c.set('#fff')); }
    this.update(0);
  }

  private spawn(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, size: number, hex: string, kind: number): void {
    const i = this.next;
    this.next = (this.next + 1) % N;
    this.p.set([x, y, z, vx, vy, vz, 0, life, size], i * 9);
    this.kind[i] = kind;
    this.mesh.setColorAt(i, this.c.set(hex));
    this.mesh.instanceColor!.needsUpdate = true;
  }

  dust(x: number, y: number, power: number): void {
    const n = Math.min(12, 3 + Math.floor(power));
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI, s = (0.4 + Math.random()) * Math.min(3.5, power * 0.4);
      this.spawn(x, y, 0.4 + Math.random() * 0.4, Math.cos(a) * s, Math.sin(a) * s * 0.6, Math.random() * 0.6, 0.35 + Math.random() * 0.35, 0.03 + Math.random() * 0.06, '#d9c7a8', 0);
    }
  }

  crumb(x: number, y: number): void {
    this.spawn(x, y, 0.7, (Math.random() - 0.5) * 2, 0.6 + Math.random() * 1.4, 0.3, 0.5, 0.03 + Math.random() * 0.03, '#ff9fad', 1);
  }

  confetti(x: number, y: number): void {
    const hues = ['#ffcf4a', '#ff6f7d', '#5fd0b0', '#6fb7ff', '#ffffff', '#c79bff'];
    for (let i = 0; i < 90; i++) {
      const a = Math.PI * (0.15 + Math.random() * 0.7), s = 5 + Math.random() * 9;
      this.spawn(x, y, Math.random() * 1.5, Math.cos(a) * s, Math.sin(a) * s, (Math.random() - 0.3) * 3, 2.2 + Math.random() * 1.6, 0.07 + Math.random() * 0.07, hues[i % 6], 2);
    }
  }

  update(dt: number): void {
    const p = this.p;
    for (let i = 0; i < N; i++) {
      const j = i * 9, k = this.kind[i];
      p[j + 6] += dt;
      const t = p[j + 6] / (p[j + 7] || 1);
      if (t >= 1) { this.o.scale.setScalar(0); this.o.position.set(0, -99, 0); }
      else {
        const drag = Math.exp(-dt * (k === 0 ? 5 : k === 2 ? 1.6 : 0.5));
        p[j + 3] *= drag; p[j + 5] *= drag;
        p[j + 4] = p[j + 4] * drag - dt * (k === 0 ? -0.4 : k === 2 ? 7 : 14);
        p[j] += p[j + 3] * dt; p[j + 1] += p[j + 4] * dt; p[j + 2] += p[j + 5] * dt;
        const s = p[j + 8] * (k === 0 ? Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.2)) * 1.5 : 1 - t * t);
        this.o.position.set(p[j], p[j + 1], p[j + 2]);
        this.o.rotation.set(p[j + 6] * 9, p[j + 6] * 7 + i, 0);
        this.o.scale.set(s, s, k === 2 ? s * 0.15 : s);
      }
      this.o.updateMatrix();
      this.mesh.setMatrixAt(i, this.o.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}
