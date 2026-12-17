import * as THREE from 'three';
import { InstancedBatchManager } from '@shell/three';

interface Particle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  age: number;
  life: number;
  colorHex: number;
  gravity: number;
}

interface Shockwave {
  active: boolean;
  x: number;
  y: number;
  startRadius: number;
  age: number;
  life: number;
  colorHex: number;
}

const MAX_PARTICLES = 160;
const MAX_SHOCKWAVES = 16;
const CONFETTI_COLORS = [0xff6b8b, 0xffc83d, 0x5fd4a6, 0x5db7ff, 0xe05ad6, 0xfff3b0];

export class ParticlePool {
  private readonly batches = new InstancedBatchManager();
  private readonly particles: Particle[] = [];
  private readonly shockwaves: Shockwave[] = [];
  private cursor = 0;
  private shockCursor = 0;

  constructor(scene: THREE.Scene) {
    const geo = new THREE.SphereGeometry(1, 8, 6);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.batches.register('particles', geo, mat, MAX_PARTICLES, {
      hasColor: true,
      ownsGeometry: true,
      ownsMaterial: true,
    });

    const ringGeo = new THREE.RingGeometry(0.76, 1.0, 28);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.batches.register('shockwaves', ringGeo, ringMat, MAX_SHOCKWAVES, {
      hasColor: true,
      ownsGeometry: true,
      ownsMaterial: true,
    });
    scene.add(this.batches.group);

    for (let i = 0; i < MAX_PARTICLES; i += 1) {
      this.particles.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        size: 0.08,
        age: 0,
        life: 0.5,
        colorHex: 0xffffff,
        gravity: -14,
      });
    }

    for (let i = 0; i < MAX_SHOCKWAVES; i += 1) {
      this.shockwaves.push({
        active: false,
        x: 0,
        y: 0,
        startRadius: 0.4,
        age: 0,
        life: 0.28,
        colorHex: 0xffffff,
      });
    }
  }

  spawnShockwave(x: number, y: number, startRadius: number, colorHex: number): void {
    const sw = this.shockwaves[this.shockCursor];
    this.shockCursor = (this.shockCursor + 1) % this.shockwaves.length;
    sw.active = true;
    sw.x = x;
    sw.y = y;
    sw.startRadius = startRadius;
    sw.age = 0;
    sw.life = 0.28;
    sw.colorHex = colorHex;
  }

  spawnMergeBurst(x: number, y: number, colorHex: number, count = 12): void {
    for (let i = 0; i < count; i += 1) {
      const p = this.acquire();
      const angle = (i / count) * Math.PI * 2 + (i % 2) * 0.22;
      const spd = 2.2 + (i % 3) * 1.1;
      p.x = x;
      p.y = y;
      p.z = 0.25;
      p.vx = Math.cos(angle) * spd;
      p.vy = Math.sin(angle) * spd + 1.1;
      p.size = 0.065 + (i % 3) * 0.02;
      p.age = 0;
      p.life = 0.42 + (i % 3) * 0.08;
      p.colorHex = colorHex;
      p.gravity = -12;
    }
  }

  spawnDropPuff(x: number, y: number, colorHex: number): void {
    const hex = colorHex;
    for (let i = 0; i < 6; i += 1) {
      const p = this.acquire();
      const side = i < 3 ? -1 : 1;
      p.x = x + side * 0.14;
      p.y = y;
      p.z = 0.15;
      p.vx = side * (1.2 + (i % 3) * 0.6);
      p.vy = 0.8 + (i % 2) * 0.6;
      p.size = 0.05;
      p.age = 0;
      p.life = 0.32;
      p.colorHex = hex;
      p.gravity = -6;
    }
  }

  spawnConfetti(x: number, y: number): void {
    for (let i = 0; i < 36; i += 1) {
      const p = this.acquire();
      const angle = (i / 36) * Math.PI * 2;
      const spd = 3.2 + (i % 5) * 1.15;
      p.x = x;
      p.y = y;
      p.z = 0.4;
      p.vx = Math.cos(angle) * spd;
      p.vy = Math.sin(angle) * spd + 2.4;
      p.size = 0.09;
      p.age = 0;
      p.life = 0.95;
      p.colorHex = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      p.gravity = -9;
    }
  }

  update(dt: number): void {
    this.batches.beginFrame();
    for (let i = 0; i < this.particles.length; i += 1) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.active = false;
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const s = p.size * (1 - p.age / p.life);
      this.batches.push('particles', p.x, p.y, p.z, s, s, s, 0, p.colorHex);
    }
    for (let i = 0; i < this.shockwaves.length; i += 1) {
      const sw = this.shockwaves[i];
      if (!sw.active) continue;
      sw.age += dt;
      if (sw.age >= sw.life) {
        sw.active = false;
        continue;
      }
      const t = sw.age / sw.life;
      const radius = sw.startRadius * (0.9 + t * 1.25);
      this.batches.push('shockwaves', sw.x, sw.y, 0.35, radius, radius, 1, 0, sw.colorHex);
    }
    this.batches.endFrame();
  }

  reset(): void {
    for (let i = 0; i < this.particles.length; i += 1) {
      this.particles[i].active = false;
    }
    for (let i = 0; i < this.shockwaves.length; i += 1) {
      this.shockwaves[i].active = false;
    }
    this.batches.beginFrame();
    this.batches.endFrame();
  }

  dispose(): void {
    this.batches.dispose();
  }

  private acquire(): Particle {
    const p = this.particles[this.cursor];
    this.cursor = (this.cursor + 1) % this.particles.length;
    p.active = true;
    return p;
  }
}
