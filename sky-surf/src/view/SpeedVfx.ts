import { ObjectPool } from '@shell/headless';
import { InstancedBatchManager } from '@shell/three';
import * as THREE from 'three';
import type { SurfSnapshot } from '../sim/SurfSim';

interface Spark {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  color: number;
  scale: number;
}

interface Streak {
  active: boolean;
  x: number;
  y: number;
  z: number;
  life: number;
  maxLife: number;
}

const SPARK_CAP = 64;
const STREAK_CAP = 24;

export class SpeedVfx {
  readonly group: THREE.Group;
  private readonly batches = new InstancedBatchManager();
  private readonly sparkPool: ObjectPool<Spark>;
  private readonly streakPool: ObjectPool<Streak>;
  private readonly activeSparks: Spark[] = [];
  private readonly activeStreaks: Streak[] = [];
  private sparkSpawnAccum = 0;
  private streakSpawnAccum = 0;

  constructor() {
    this.group = this.batches.group;

    this.batches.register(
      'sparks',
      new THREE.BoxGeometry(0.14, 0.14, 0.14),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      SPARK_CAP,
      { hasColor: true },
    );

    this.batches.register(
      'streaks',
      new THREE.BoxGeometry(0.04, 0.04, 1.4),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.65 }),
      STREAK_CAP,
      { hasColor: false },
    );

    this.sparkPool = new ObjectPool<Spark>(SPARK_CAP, () => ({
      active: false,
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      life: 0,
      maxLife: 0.3,
      color: 0x38bdf8,
      scale: 1,
    }));

    this.streakPool = new ObjectPool<Streak>(STREAK_CAP, () => ({
      active: false,
      x: 0,
      y: 0,
      z: 0,
      life: 0,
      maxLife: 0.25,
    }));
  }

  emitBoostBurst(x: number, y: number, z: number): void {
    for (let i = 0; i < 16; i += 1) {
      const s = this.sparkPool.acquire();
      if (!s) break;
      const angle = (i / 16) * Math.PI * 2;
      const speed = 5 + (i % 3) * 2.5;
      s.active = true;
      s.x = x;
      s.y = y;
      s.z = z;
      s.vx = Math.cos(angle) * speed;
      s.vy = Math.sin(angle) * speed + 2;
      s.vz = (Math.random() - 0.5) * 4;
      s.life = 0.35;
      s.maxLife = 0.35;
      s.color = i % 2 === 0 ? 0xfacc15 : 0x38bdf8;
      s.scale = 1.3;
      this.activeSparks.push(s);
    }
  }

  update(snap: SurfSnapshot, dt: number): void {
    this.batches.beginFrame();

    // Carve sparks when surfing fast
    if (snap.contactMode === 'surf' && snap.speedUnits > 420) {
      this.sparkSpawnAccum += dt * 36;
      while (this.sparkSpawnAccum >= 1) {
        this.sparkSpawnAccum -= 1;
        const s = this.sparkPool.acquire();
        if (s) {
          s.active = true;
          s.x = snap.pos.x - snap.surfNormal.x * 0.4;
          s.y = snap.pos.y - snap.surfNormal.y * 0.4;
          s.z = snap.pos.z - snap.surfNormal.z * 0.4;
          s.vx = (Math.random() - 0.5) * 3 + snap.surfNormal.x * 2;
          s.vy = Math.random() * 2.5 + 1;
          s.vz = (Math.random() - 0.5) * 3 + snap.surfNormal.z * 2;
          s.life = 0.24;
          s.maxLife = 0.24;
          s.color = snap.speedUnits > 850 ? 0xfacc15 : 0x22d3ee;
          s.scale = 0.85;
          this.activeSparks.push(s);
        }
      }
    }

    // Peripheral speed streaks above 650 u/s
    if (snap.speedUnits > 650) {
      this.streakSpawnAccum += dt * 28;
      while (this.streakSpawnAccum >= 1) {
        this.streakSpawnAccum -= 1;
        const st = this.streakPool.acquire();
        if (st) {
          const angle = Math.random() * Math.PI * 2;
          const radius = 3.2 + Math.random() * 2.2;
          const rightX = Math.cos(snap.yaw);
          const rightZ = -Math.sin(snap.yaw);
          const fwdX = -Math.sin(snap.yaw);
          const fwdZ = -Math.cos(snap.yaw);
          st.active = true;
          st.x = snap.pos.x + fwdX * 6 + rightX * Math.cos(angle) * radius;
          st.y = snap.pos.y + Math.sin(angle) * radius * 0.7;
          st.z = snap.pos.z + fwdZ * 6 + rightZ * Math.cos(angle) * radius;
          st.life = 0.22;
          st.maxLife = 0.22;
          this.activeStreaks.push(st);
        }
      }
    }

    // Update & push sparks
    for (let i = this.activeSparks.length - 1; i >= 0; i -= 1) {
      const s = this.activeSparks[i];
      s.life -= dt;
      if (s.life <= 0) {
        this.activeSparks.splice(i, 1);
        this.sparkPool.release(s);
        continue;
      }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      s.vy -= 12 * dt;
      const sc = s.scale * (s.life / s.maxLife);
      this.batches.push('sparks', s.x, s.y, s.z, sc, sc, sc, 0, s.color);
    }

    // Update & push streaks
    for (let i = this.activeStreaks.length - 1; i >= 0; i -= 1) {
      const st = this.activeStreaks[i];
      st.life -= dt;
      if (st.life <= 0) {
        this.activeStreaks.splice(i, 1);
        this.streakPool.release(st);
        continue;
      }
      const alpha = st.life / st.maxLife;
      this.batches.push('streaks', st.x, st.y, st.z, alpha, alpha, 1 + (1 - alpha) * 1.5);
    }

    this.batches.endFrame();
  }

  dispose(): void {
    this.batches.dispose();
  }

  applyOriginShift(dx: number, dy: number, dz: number): void {
    for (const s of this.activeSparks) {
      s.x += dx;
      s.y += dy;
      s.z += dz;
    }
    for (const st of this.activeStreaks) {
      st.x += dx;
      st.y += dy;
      st.z += dz;
    }
  }
}
