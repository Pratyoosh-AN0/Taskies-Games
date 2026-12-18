import { SeededRng } from '@shell/headless';
import { MaterialId } from '../data/materials';
import type { VoxelGrid } from './VoxelGrid';

export type ThrowableKind = 'firecracker' | 'dynamite';

export interface ThrowableEntity {
  active: boolean;
  kind: ThrowableKind;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  stuck: boolean;
  stuckBuildingIdx: number;
  stuckCellIdx: number;
  fuseTimer: number;
  beepTimer: number;
  tier: number;
  damage: number;
  radius: number;
  isExplosion: boolean;
}

export interface ClinkSpark {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  ttl: number;
}

export interface ThrowableCallbacks {
  onDetonate: (
    x: number,
    y: number,
    z: number,
    radius: number,
    damage: number,
    tier: number,
    isExplosion: boolean,
    kind: ThrowableKind,
  ) => void;
  onBeep: (x: number, y: number, z: number, urgency: number) => void;
}

const MAX_THROWABLES = 32;
const MAX_SPARKS = 16;
const GRAVITY = 22.0;

export class ThrowableSim {
  readonly items: ThrowableEntity[] = [];
  readonly sparks: ClinkSpark[] = [];
  activeCount = 0;
  activeSparkCount = 0;
  private sparkCursor = 0;

  constructor() {
    for (let i = 0; i < MAX_THROWABLES; i += 1) {
      this.items.push({
        active: false,
        kind: 'firecracker',
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        stuck: false,
        stuckBuildingIdx: -1,
        stuckCellIdx: -1,
        fuseTimer: 0,
        beepTimer: 0,
        tier: 3,
        damage: 3,
        radius: 1.2,
        isExplosion: false,
      });
    }
    for (let i = 0; i < MAX_SPARKS; i += 1) {
      this.sparks.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        ttl: 0,
      });
    }
  }

  reset(): void {
    for (let i = 0; i < MAX_THROWABLES; i += 1) {
      this.items[i].active = false;
    }
    for (let i = 0; i < MAX_SPARKS; i += 1) {
      this.sparks[i].active = false;
    }
    this.activeCount = 0;
    this.activeSparkCount = 0;
    this.sparkCursor = 0;
  }

  private allocSlot(): ThrowableEntity | null {
    for (let i = 0; i < MAX_THROWABLES; i += 1) {
      if (!this.items[i].active) return this.items[i];
    }
    return null;
  }

  spawnFirecrackers(
    x: number,
    y: number,
    z: number,
    dirX: number,
    dirY: number,
    dirZ: number,
    speed: number,
    damage: number,
    radius: number,
    tier: number,
    fuseBaseSec: number,
    count: number,
    seed: number,
  ): number {
    const rng = new SeededRng((seed ^ Math.round((x + z) * 100)) >>> 0 || 1);
    let spawned = 0;
    for (let i = 0; i < count; i += 1) {
      const slot = this.allocSlot();
      if (!slot) break;
      const spreadX = rng.range(-0.22, 0.22);
      const spreadY = rng.range(0.08, 0.24);
      const spreadZ = rng.range(-0.22, 0.22);
      const spd = speed * rng.range(0.85, 1.15);
      slot.active = true;
      slot.kind = 'firecracker';
      slot.x = x;
      slot.y = y;
      slot.z = z;
      slot.vx = (dirX + spreadX) * spd;
      slot.vy = (dirY + spreadY) * spd + 3.2;
      slot.vz = (dirZ + spreadZ) * spd;
      slot.stuck = false;
      slot.stuckBuildingIdx = -1;
      slot.stuckCellIdx = -1;
      slot.fuseTimer = fuseBaseSec + (i - 2) * 0.06;
      slot.beepTimer = 0;
      slot.tier = tier;
      slot.damage = damage;
      slot.radius = radius;
      slot.isExplosion = false;
      spawned += 1;
    }
    this.recount();
    return spawned;
  }

  spawnDynamite(
    x: number,
    y: number,
    z: number,
    dirX: number,
    dirY: number,
    dirZ: number,
    speed: number,
    damage: number,
    radius: number,
    tier: number,
    fuseSec: number,
  ): boolean {
    const slot = this.allocSlot();
    if (!slot) return false;
    slot.active = true;
    slot.kind = 'dynamite';
    slot.x = x;
    slot.y = y;
    slot.z = z;
    slot.vx = dirX * speed;
    slot.vy = dirY * speed + 3.4;
    slot.vz = dirZ * speed;
    slot.stuck = false;
    slot.stuckBuildingIdx = -1;
    slot.stuckCellIdx = -1;
    slot.fuseTimer = fuseSec;
    slot.beepTimer = 0.28;
    slot.tier = tier;
    slot.damage = damage;
    slot.radius = radius;
    slot.isExplosion = true;
    this.recount();
    return true;
  }

  spawnClinkSpark(x: number, y: number, z: number): void {
    const offsets = [
      [-1.4, 2.2, 0.8],
      [1.3, 2.5, -0.9],
      [0.2, 3.0, 1.1],
    ];
    for (let i = 0; i < offsets.length; i += 1) {
      const s = this.sparks[this.sparkCursor];
      this.sparkCursor = (this.sparkCursor + 1) % MAX_SPARKS;
      s.active = true;
      s.x = x;
      s.y = y;
      s.z = z;
      s.vx = offsets[i][0];
      s.vy = offsets[i][1];
      s.vz = offsets[i][2];
      s.ttl = 0.22;
    }
    this.recount();
  }

  step(
    dt: number,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number,
    cb: ThrowableCallbacks,
  ): void {
    let itemsActive = 0;

    for (let i = 0; i < MAX_THROWABLES; i += 1) {
      const t = this.items[i];
      if (!t.active) continue;

      // Dynamite fuse beeps
      if (t.kind === 'dynamite') {
        t.beepTimer -= dt;
        if (t.beepTimer <= 0) {
          const urgent = t.fuseTimer <= 0.45;
          t.beepTimer = urgent ? 0.12 : 0.3;
          cb.onBeep(t.x, t.y, t.z, urgent ? 1 : 0);
        }
      }

      // If sticky dynamite's anchor cell vanished (destroyed or detached), fall under gravity!
      if (t.stuck && t.stuckBuildingIdx >= 0 && t.stuckBuildingIdx < activeBuildingCount) {
        const b = buildings[t.stuckBuildingIdx];
        if (t.stuckCellIdx < 0 || t.stuckCellIdx >= b.totalCells || b.material[t.stuckCellIdx] === MaterialId.AIR) {
          t.stuck = false;
          t.stuckBuildingIdx = -1;
          t.stuckCellIdx = -1;
          t.vy = -0.5;
        }
      }

      if (!t.stuck) {
        const subSteps = 2;
        const subDt = dt / subSteps;
        for (let s = 0; s < subSteps; s += 1) {
          t.vy -= GRAVITY * subDt;
          const nx = t.x + t.vx * subDt;
          const ny = t.y + t.vy * subDt;
          const nz = t.z + t.vz * subDt;

          // Ground collision
          if (ny <= 0.18) {
            t.y = 0.18;
            if (t.kind === 'dynamite') {
              t.stuck = true;
              t.vx = 0;
              t.vy = 0;
              t.vz = 0;
              break;
            } else {
              t.vy = Math.abs(t.vy) * 0.45;
              t.vx *= 0.72;
              t.vz *= 0.72;
              t.x = nx;
              t.z = nz;
              continue;
            }
          }

          // Building voxel collision
          let hitVoxel = false;
          for (let bIdx = 0; bIdx < activeBuildingCount; bIdx += 1) {
            const g = buildings[bIdx];
            if (nx < g.minX || nx >= g.maxX || ny < g.minY || ny >= g.maxY || nz < g.minZ || nz >= g.maxZ) {
              continue;
            }
            const lx = g.worldToLocalX(nx);
            const ly = g.worldToLocalY(ny);
            const lz = g.worldToLocalZ(nz);
            if (!g.inBounds(lx, ly, lz)) continue;
            const cIdx = g.cellIndex(lx, ly, lz);
            if (g.material[cIdx] !== MaterialId.AIR) {
              hitVoxel = true;
              if (t.kind === 'dynamite') {
                t.stuck = true;
                t.stuckBuildingIdx = bIdx;
                t.stuckCellIdx = cIdx;
                t.vx = 0;
                t.vy = 0;
                t.vz = 0;
              } else {
                // Bounce firecracker back slightly
                t.vx = -t.vx * 0.4;
                t.vz = -t.vz * 0.4;
                t.vy = Math.max(1.2, Math.abs(t.vy) * 0.3);
              }
              break;
            }
          }

          if (!hitVoxel) {
            t.x = nx;
            t.y = ny;
            t.z = nz;
          } else if (t.stuck) {
            break;
          }
        }
      }

      t.fuseTimer -= dt;
      if (t.fuseTimer <= 0) {
        t.active = false;
        cb.onDetonate(t.x, t.y, t.z, t.radius, t.damage, t.tier, t.isExplosion, t.kind);
      } else {
        itemsActive += 1;
      }
    }

    let sparksActive = 0;
    for (let i = 0; i < MAX_SPARKS; i += 1) {
      const s = this.sparks[i];
      if (!s.active) continue;
      s.ttl -= dt;
      if (s.ttl <= 0) {
        s.active = false;
        continue;
      }
      s.vy -= 12 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      sparksActive += 1;
    }

    this.activeCount = itemsActive;
    this.activeSparkCount = sparksActive;
  }

  private recount(): void {
    let a = 0;
    for (let i = 0; i < MAX_THROWABLES; i += 1) {
      if (this.items[i].active) a += 1;
    }
    this.activeCount = a;
    let sp = 0;
    for (let i = 0; i < MAX_SPARKS; i += 1) {
      if (this.sparks[i].active) sp += 1;
    }
    this.activeSparkCount = sp;
  }
}
