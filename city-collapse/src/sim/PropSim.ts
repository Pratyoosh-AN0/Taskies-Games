import { MaterialId } from '../data/materials';
import { COLLAPSE } from '../data/physics';
import { MAX_PROPS, PROP_SPECS, type PropKind } from '../data/props';
import type { VoxelGrid } from './VoxelGrid';

export interface PropEntity {
  readonly id: number;
  active: boolean;
  kind: PropKind;
  tier: number;
  hp: number;
  score: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rotY: number;
  rx: number;
  rz: number;
  vrx: number;
  vry: number;
  sx: number;
  sy: number;
  sz: number;
  colorHex: number;
  accentHex: number;
  knockbackScale: number;
  isCar: boolean;
  sleeping: boolean;
}

export interface PropImpactResult {
  destroyedCount: number;
  scoreGained: number;
  clinked: boolean;
  knockedCount: number;
}

export class PropSim {
  readonly props: PropEntity[] = [];
  activeCount = 0;

  constructor() {
    for (let i = 0; i < MAX_PROPS; i += 1) {
      this.props.push({
        id: i,
        active: false,
        kind: 'crate',
        tier: 1,
        hp: 1,
        score: 5,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rotY: 0,
        rx: 0,
        rz: 0,
        vrx: 0,
        vry: 0,
        sx: 1,
        sy: 1,
        sz: 1,
        colorHex: 0xffffff,
        accentHex: 0xffffff,
        knockbackScale: 1,
        isCar: false,
        sleeping: true,
      });
    }
  }

  clear(): void {
    for (let i = 0; i < this.props.length; i += 1) {
      this.props[i].active = false;
    }
    this.activeCount = 0;
  }

  spawn(kind: PropKind, x: number, z: number, rotY = 0): PropEntity | null {
    if (this.activeCount >= MAX_PROPS) return null;
    const spec = PROP_SPECS[kind];
    const slot = this.props[this.activeCount];
    this.activeCount += 1;

    slot.active = true;
    slot.kind = kind;
    slot.tier = spec.tier;
    slot.hp = spec.hp;
    slot.score = spec.score;
    slot.x = x;
    slot.y = spec.sy * 0.5;
    slot.z = z;
    slot.vx = 0;
    slot.vy = 0;
    slot.vz = 0;
    slot.rotY = rotY;
    slot.rx = 0;
    slot.rz = 0;
    slot.vrx = 0;
    slot.vry = 0;
    slot.sx = spec.sx;
    slot.sy = spec.sy;
    slot.sz = spec.sz;
    slot.colorHex = spec.colorHex;
    slot.accentHex = spec.accentHex;
    slot.knockbackScale = spec.knockbackScale;
    slot.isCar = spec.isCar;
    slot.sleeping = true;
    return slot;
  }

  applyRadialImpact(
    wx: number,
    wy: number,
    wz: number,
    radius: number,
    baseDamage: number,
    toolTier: number,
    knockbackMult = 1,
  ): PropImpactResult {
    let destroyedCount = 0;
    let scoreGained = 0;
    let clinked = false;
    let knockedCount = 0;

    for (let i = 0; i < this.activeCount; i += 1) {
      const p = this.props[i];
      if (!p.active) continue;

      const dx = p.x - wx;
      const dy = p.y - wy;
      const dz = p.z - wz;
      const effR = radius + Math.max(p.sx, p.sz) * 0.45;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > effR) continue;

      if (toolTier < p.tier) {
        clinked = true;
        continue;
      }

      const falloff = Math.max(0.25, 1 - dist / (effR + 0.5));
      const dmg = Math.max(1, Math.round(baseDamage * falloff));
      p.hp -= dmg;

      // Apply knockback / skid velocity (even if destroyed, or especially when skidding)
      const inv = dist > 0.05 ? 1 / dist : 1;
      const impulse = (7.5 + baseDamage * 0.35) * p.knockbackScale * knockbackMult * falloff;
      p.vx += dx * inv * impulse;
      p.vy = Math.max(p.vy, 1.8 * falloff);
      p.vz += dz * inv * impulse;
      p.vry += (dx >= 0 ? 1 : -1) * 2.5;
      p.vrx += (dz >= 0 ? 1 : -1) * 1.6;
      p.sleeping = false;
      knockedCount += 1;

      if (p.hp <= 0) {
        p.active = false;
        destroyedCount += 1;
        scoreGained += p.score;
      }
    }

    return { destroyedCount, scoreGained, clinked, knockedCount };
  }

  step(
    dt: number,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number,
    onGlassSmashed?: (score: number) => void,
  ): void {
    for (let i = 0; i < this.activeCount; i += 1) {
      const p = this.props[i];
      if (!p.active || p.sleeping) continue;

      p.vy -= COLLAPSE.toppleGravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.rotY += p.vry * dt;
      p.rx += p.vrx * dt;

      const minY = p.sy * 0.5;
      if (p.y <= minY) {
        p.y = minY;
        p.vy = Math.abs(p.vy) * 0.2;
        p.vx *= 0.88;
        p.vz *= 0.88;
        p.vry *= 0.84;
        p.vrx *= 0.72;
        p.rx *= 0.72;
      }

      const speed = Math.hypot(p.vx, p.vz);
      if (speed > 2.5) {
        // Skidding props smash Tier-1 Glass cells on contact across prop height/front
        const invSpd = 1 / speed;
        const probeX = p.x + p.vx * invSpd * (Math.max(p.sx, p.sz) * 0.4);
        const probeZ = p.z + p.vz * invSpd * (Math.max(p.sx, p.sz) * 0.4);
        for (let b = 0; b < activeBuildingCount; b += 1) {
          const g = buildings[b];
          if (
            probeX < g.minX - 0.5 ||
            probeX > g.maxX + 0.5 ||
            probeZ < g.minZ - 0.5 ||
            probeZ > g.maxZ + 0.5
          ) {
            continue;
          }
          const lx = g.worldToLocalX(probeX);
          const lz = g.worldToLocalZ(probeZ);
          for (let dy = 0; dy <= 1; dy += 1) {
            const ly = g.worldToLocalY(p.y + dy * 0.9);
            if (!g.inBounds(lx, ly, lz)) continue;
            const idx = g.cellIndex(lx, ly, lz);
            if (g.material[idx] === MaterialId.GLASS) {
              g.destroyCellByIndex(idx);
              p.vx *= 0.72;
              p.vz *= 0.72;
              onGlassSmashed?.(1);
            } else if (g.material[idx] !== MaterialId.AIR && dy === 0) {
              p.vx *= -0.35;
              p.vz *= -0.35;
            }
          }
        }
      }

      if (p.y <= minY + 0.02 && Math.hypot(p.vx, p.vy, p.vz) < 0.25) {
        p.vx = 0;
        p.vy = 0;
        p.vz = 0;
        p.vrx = 0;
        p.vry = 0;
        p.rx = 0;
        p.sleeping = true;
      }
    }
  }
}
