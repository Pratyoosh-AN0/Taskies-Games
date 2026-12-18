import * as THREE from 'three';
import { InstancedBatchManager } from '@shell/three';

interface Particle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  size: number;
  color: number;
}

const CAPACITY = 64;

/**
 * Pooled InstancedMesh particle emitter with zero per-frame allocations.
 */
export class ParticlePool {
  readonly batches = new InstancedBatchManager();
  private readonly particles: Particle[] = [];
  private readonly boxGeo = new THREE.BoxGeometry(1, 1, 1);
  private readonly material = new THREE.MeshBasicMaterial({ color: 0xffffff });
  private cursor = 0;

  constructor() {
    this.batches.register('particles', this.boxGeo, this.material, CAPACITY, {
      hasColor: true,
      ownsGeometry: true,
      ownsMaterial: true,
    });
    for (let i = 0; i < CAPACITY; i += 1) {
      this.particles.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 0.35,
        size: 0.14,
        color: 0xffffff,
      });
    }
  }

  emitBurst(
    x: number,
    y: number,
    count: number,
    color: number,
    speed = 2.6,
    size = 0.15,
    life = 0.32,
  ): void {
    for (let i = 0; i < count; i += 1) {
      const p = this.particles[this.cursor];
      this.cursor = (this.cursor + 1) % CAPACITY;
      const angle = (i / Math.max(1, count)) * Math.PI * 2 + (i % 2) * 0.35;
      p.active = true;
      p.x = x;
      p.y = y;
      p.z = (i % 3 - 1) * 0.15;
      p.vx = Math.cos(angle) * speed * 0.7;
      p.vy = Math.abs(Math.sin(angle)) * speed + 0.8;
      p.vz = ((i % 2) - 0.5) * 0.6;
      p.life = life;
      p.maxLife = life;
      p.size = size;
      p.color = color;
    }
  }

  clear(): void {
    for (let i = 0; i < CAPACITY; i += 1) {
      this.particles[i].active = false;
    }
    this.batches.beginFrame();
    this.batches.endFrame();
  }

  update(dt: number): void {
    this.batches.beginFrame();
    for (let i = 0; i < CAPACITY; i += 1) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.vy -= 14 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      const s = p.size * (p.life / p.maxLife);
      this.batches.push('particles', p.x, p.y, p.z, s, s, s, p.life * 6, p.color);
    }
    this.batches.endFrame();
  }

  dispose(): void {
    this.batches.dispose();
  }
}
