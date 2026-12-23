import * as THREE from 'three';

const CONFETTI_COUNT = 48;
const CONFETTI_COLORS = [0xffc83d, 0xe5484d, 0x2fae7a, 0x57c7ff, 0xffffff];

interface ConfettiPiece {
  active: boolean;
  life: number;
  maxLife: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
}

/**
 * Preallocated single-InstancedMesh confetti burst for Hole-in-One celebrations.
 */
export class ConfettiPool {
  readonly mesh: THREE.InstancedMesh;
  private readonly pieces: ConfettiPiece[] = [];
  private readonly mat = new THREE.Matrix4();
  private readonly pos = new THREE.Vector3();
  private readonly quat = new THREE.Quaternion();
  private readonly euler = new THREE.Euler();
  private readonly scale = new THREE.Vector3(1, 1, 1);
  private readonly color = new THREE.Color();

  constructor() {
    const geo = new THREE.PlaneGeometry(0.14, 0.09);
    const material = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
    });
    this.mesh = new THREE.InstancedMesh(geo, material, CONFETTI_COUNT);
    this.mesh.name = 'confetti-pool';
    this.mesh.frustumCulled = false;
    this.rest();

    for (let i = 0; i < CONFETTI_COUNT; i++) {
      this.pieces.push({
        active: false,
        life: 0,
        maxLife: 1.2,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
      });
      this.color.setHex(CONFETTI_COLORS[i % CONFETTI_COLORS.length]);
      this.mesh.setColorAt(i, this.color);
    }
    if (this.mesh.instanceColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }
  }

  trigger(originX: number, originZ: number): void {
    for (let i = 0; i < CONFETTI_COUNT; i++) {
      const p = this.pieces[i];
      const angle = (i / CONFETTI_COUNT) * Math.PI * 2 + (i % 5) * 0.23;
      const speed = 1.6 + (i % 7) * 0.45;
      p.active = true;
      p.life = 0;
      p.maxLife = 1.05 + (i % 4) * 0.18;
      p.x = originX;
      p.y = 0.25;
      p.z = originZ;
      p.vx = Math.cos(angle) * speed;
      p.vy = 3.6 + (i % 5) * 0.65;
      p.vz = Math.sin(angle) * speed;
      p.rx = i * 0.4;
      p.ry = i * 0.7;
    }
    this.update(0);
  }

  /** One zero-sized piece stays drawn, so a hole-in-one never waits for a GPU upload. */
  private rest(): void {
    this.mesh.setMatrixAt(0, this.mat.makeScale(0, 0, 0));
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.count = 1;
  }

  reset(): void {
    for (let i = 0; i < CONFETTI_COUNT; i++) {
      this.pieces[i].active = false;
    }
    this.rest();
  }

  update(dt: number): void {
    let activeCount = 0;
    for (let i = 0; i < CONFETTI_COUNT; i++) {
      const p = this.pieces[i];
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        continue;
      }
      p.vy -= 8.5 * dt;
      p.x += p.vx * dt;
      p.y = Math.max(0.02, p.y + p.vy * dt);
      p.z += p.vz * dt;
      p.rx += 7.5 * dt;
      p.ry += 5.2 * dt;

      const fade = p.life > p.maxLife * 0.75 ? 1 - (p.life - p.maxLife * 0.75) / (p.maxLife * 0.25) : 1;
      this.pos.set(p.x, p.y, p.z);
      this.euler.set(p.rx, p.ry, 0);
      this.quat.setFromEuler(this.euler);
      this.scale.set(fade, fade, fade);
      this.mat.compose(this.pos, this.quat, this.scale);
      this.mesh.setMatrixAt(activeCount, this.mat);
      activeCount++;
    }
    this.mesh.count = activeCount;
    if (activeCount === 0) {
      this.rest();
    } else {
      this.mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
