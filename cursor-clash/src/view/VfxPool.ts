import * as THREE from 'three';
import { ObjectPool } from '@shell/headless';
import { InstancedBatchManager } from '@shell/three';

interface ShardParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  size: number;
  rot: number;
  rotSpeed: number;
  color: number;
}

interface RingWave {
  x: number;
  y: number;
  z: number;
  life: number;
  maxLife: number;
  startScale: number;
  endScale: number;
  color: number;
}

export class VfxPool {
  public readonly manager: InstancedBatchManager;

  private readonly shardPool: ObjectPool<ShardParticle>;
  private readonly ringPool: ObjectPool<RingWave>;
  private readonly activeShards: ShardParticle[] = [];
  private readonly activeRings: RingWave[] = [];

  constructor() {
    this.manager = new InstancedBatchManager();

    const shardGeo = new THREE.OctahedronGeometry(0.18, 0);
    const shardMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
    });
    this.manager.register('shards', shardGeo, shardMat, 160, {
      hasColor: true,
      ownsGeometry: true,
      ownsMaterial: true,
    });

    const ringGeo = new THREE.RingGeometry(0.75, 1.0, 32);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    this.manager.register('rings', ringGeo, ringMat, 32, {
      hasColor: true,
      ownsGeometry: true,
      ownsMaterial: true,
    });

    this.shardPool = new ObjectPool<ShardParticle>(160, () => ({
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      life: 0,
      maxLife: 0.4,
      size: 1,
      rot: 0,
      rotSpeed: 0,
      color: 0xffffff,
    }));

    this.ringPool = new ObjectPool<RingWave>(32, () => ({
      x: 0,
      y: 0,
      z: 0,
      life: 0,
      maxLife: 0.3,
      startScale: 1,
      endScale: 3,
      color: 0xffffff,
    }));
  }

  public spawnShockwave(
    x: number,
    z: number,
    color: number,
    startScale = 0.8,
    endScale = 3.2,
    duration = 0.28,
  ): void {
    if (this.activeRings.length >= 32) return;
    const r = this.ringPool.acquire();
    r.x = x;
    r.y = 0.08;
    r.z = z;
    r.life = 0;
    r.maxLife = duration;
    r.startScale = startScale;
    r.endScale = endScale;
    r.color = color;
    this.activeRings.push(r);
  }

  public spawnShatter(x: number, z: number, color: number, count = 16): void {
    for (let i = 0; i < count; i++) {
      if (this.activeShards.length >= 160) break;
      const s = this.shardPool.acquire();
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.25;
      const speed = 5.0 + (i % 5) * 2.1;
      s.x = x;
      s.y = 0.45;
      s.z = z;
      s.vx = Math.cos(angle) * speed;
      s.vy = 2.5 + (i % 4) * 1.4;
      s.vz = Math.sin(angle) * speed;
      s.life = 0;
      s.maxLife = 0.38 + (i % 3) * 0.08;
      s.size = 0.85 + (i % 3) * 0.35;
      s.rot = angle;
      s.rotSpeed = (i % 2 === 0 ? 1 : -1) * 9.0;
      s.color = color;
      this.activeShards.push(s);
    }
  }

  public spawnDashBurst(fromX: number, fromZ: number, toX: number, toZ: number, color: number): void {
    for (let i = 0; i < 6; i++) {
      if (this.activeShards.length >= 160) break;
      const t = i / 5;
      const s = this.shardPool.acquire();
      s.x = fromX + (toX - fromX) * t;
      s.y = 0.35;
      s.z = fromZ + (toZ - fromZ) * t;
      s.vx = (fromX - toX) * 0.4;
      s.vy = 0.8;
      s.vz = (fromZ - toZ) * 0.4;
      s.life = 0;
      s.maxLife = 0.22;
      s.size = 0.9;
      s.rot = t * Math.PI;
      s.rotSpeed = 6.0;
      s.color = color;
      this.activeShards.push(s);
    }
  }

  public clear(): void {
    while (this.activeShards.length > 0) {
      this.shardPool.release(this.activeShards.pop()!);
    }
    while (this.activeRings.length > 0) {
      this.ringPool.release(this.activeRings.pop()!);
    }
  }

  public update(dt: number): void {
    this.manager.beginFrame();

    for (let i = this.activeShards.length - 1; i >= 0; i--) {
      const s = this.activeShards[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        this.activeShards[i] = this.activeShards[this.activeShards.length - 1];
        this.activeShards.pop();
        this.shardPool.release(s);
        continue;
      }
      s.vy -= 14.0 * dt;
      s.x += s.vx * dt;
      s.y = Math.max(0.1, s.y + s.vy * dt);
      s.z += s.vz * dt;
      s.rot += s.rotSpeed * dt;
      const fade = 1 - s.life / s.maxLife;
      const scale = s.size * fade;
      this.manager.push('shards', s.x, s.y, s.z, scale, scale, scale, s.rot, s.color);
    }

    for (let i = this.activeRings.length - 1; i >= 0; i--) {
      const r = this.activeRings[i];
      r.life += dt;
      if (r.life >= r.maxLife) {
        this.activeRings[i] = this.activeRings[this.activeRings.length - 1];
        this.activeRings.pop();
        this.ringPool.release(r);
        continue;
      }
      const t = r.life / r.maxLife;
      const scale = r.startScale + (r.endScale - r.startScale) * (1 - (1 - t) * (1 - t));
      this.manager.push('rings', r.x, r.y, r.z, scale, 1, scale, 0, r.color);
    }

    this.manager.endFrame();
  }

  public dispose(): void {
    this.clear();
    this.manager.dispose();
  }
}
