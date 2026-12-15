import type { BrittleSpec, DeepFreezeSpec, NapalmSpec, SlowSpec, TowerId } from '../data/towers';
import type { EnemySim } from './EnemySim';
import type { GameEvents } from './GameEvents';
import type { HazardSim } from './HazardSim';

const MAX_PROJECTILES = 96;

export interface ImpactSpec {
  towerId: TowerId;
  damage: number;
  splashRadius: number;
  hitsAir: boolean;
  slow: SlowSpec | null;
  deepFreeze: DeepFreezeSpec | null;
  brittle: BrittleSpec | null;
  napalm: NapalmSpec | null;
}

export interface ProjectileRecord {
  slot: number;
  active: boolean;
  kind: 'homing' | 'ballistic';
  x: number;
  y: number;
  z: number;
  startX: number;
  startY: number;
  startZ: number;
  targetUid: number | null;
  targetX: number;
  targetY: number;
  targetZ: number;
  speed: number;
  elapsed: number;
  flightTime: number;
  impact: ImpactSpec;
}

export interface SpawnProjectileParams {
  kind: 'homing' | 'ballistic';
  startX: number;
  startY: number;
  startZ: number;
  targetUid: number | null;
  targetX: number;
  targetY: number;
  targetZ: number;
  speed: number;
  flightTime: number;
  impact: ImpactSpec;
}

export class ProjectileSim {
  readonly records: ProjectileRecord[] = [];

  constructor() {
    for (let i = 0; i < MAX_PROJECTILES; i += 1) {
      this.records.push({
        slot: i,
        active: false,
        kind: 'homing',
        x: 0,
        y: 0,
        z: 0,
        startX: 0,
        startY: 0,
        startZ: 0,
        targetUid: null,
        targetX: 0,
        targetY: 0,
        targetZ: 0,
        speed: 12,
        elapsed: 0,
        flightTime: 0.75,
        impact: {
          towerId: 'dart',
          damage: 0,
          splashRadius: 0,
          hitsAir: true,
          slow: null,
          deepFreeze: null,
          brittle: null,
          napalm: null,
        },
      });
    }
  }

  spawn(params: SpawnProjectileParams): void {
    const slot = this.records.findIndex((r) => !r.active);
    if (slot === -1) return;

    const rec = this.records[slot];
    rec.active = true;
    rec.kind = params.kind;
    rec.x = params.startX;
    rec.y = params.startY;
    rec.z = params.startZ;
    rec.startX = params.startX;
    rec.startY = params.startY;
    rec.startZ = params.startZ;
    rec.targetUid = params.targetUid;
    rec.targetX = params.targetX;
    rec.targetY = params.targetY;
    rec.targetZ = params.targetZ;
    rec.speed = params.speed;
    rec.elapsed = 0;
    rec.flightTime = Math.max(0.1, params.flightTime);
    rec.impact = params.impact;
  }

  update(
    dt: number,
    enemies: EnemySim,
    hazards: HazardSim,
    events: GameEvents,
    combatRng: () => number,
    currentWave: number,
    onKill: (bounty: number) => void,
  ): void {
    for (let i = 0; i < this.records.length; i += 1) {
      const rec = this.records[i];
      if (!rec.active) continue;

      if (rec.kind === 'homing') {
        if (rec.targetUid !== null) {
          const target = enemies.getRecord(rec.targetUid);
          if (target) {
            rec.targetX = target.x;
            rec.targetY = target.y + 0.15;
            rec.targetZ = target.z;
          }
        }

        const dx = rec.targetX - rec.x;
        const dy = rec.targetY - rec.y;
        const dz = rec.targetZ - rec.z;
        const dist = Math.hypot(dx, dy, dz);
        const step = rec.speed * dt;

        if (dist <= Math.max(step, 0.14)) {
          this.resolveImpact(
            rec.targetX,
            rec.targetZ,
            rec.targetUid,
            rec.impact,
            enemies,
            hazards,
            events,
            combatRng,
            currentWave,
            onKill,
          );
          rec.active = false;
          continue;
        }

        const inv = step / dist;
        rec.x += dx * inv;
        rec.y += dy * inv;
        rec.z += dz * inv;
      } else {
        rec.elapsed += dt;
        const t = Math.min(1, rec.elapsed / rec.flightTime);
        rec.x = rec.startX + (rec.targetX - rec.startX) * t;
        rec.z = rec.startZ + (rec.targetZ - rec.startZ) * t;
        const baseY = rec.startY + (rec.targetY - rec.startY) * t;
        const arcHeight = 1.8;
        rec.y = baseY + 4 * arcHeight * t * (1 - t);

        if (t >= 1) {
          this.resolveImpact(
            rec.targetX,
            rec.targetZ,
            null,
            rec.impact,
            enemies,
            hazards,
            events,
            combatRng,
            currentWave,
            onKill,
          );
          rec.active = false;
        }
      }
    }
  }

  private resolveImpact(
    x: number,
    z: number,
    targetUid: number | null,
    impact: ImpactSpec,
    enemies: EnemySim,
    hazards: HazardSim,
    events: GameEvents,
    combatRng: () => number,
    currentWave: number,
    onKill: (bounty: number) => void,
  ): void {
    const applyHit = (uid: number) => {
      enemies.damage(uid, impact.damage, events, currentWave, onKill);
      const alive = enemies.getRecord(uid);
      if (!alive) return;

      if (impact.slow) {
        enemies.applySlow(uid, impact.slow.strength, impact.slow.duration);
      }
      if (impact.deepFreeze) {
        if (combatRng() < impact.deepFreeze.chance) {
          if (alive.isBoss) {
            enemies.applySlow(uid, impact.deepFreeze.bossSlowStrength, impact.deepFreeze.stunDuration);
          } else {
            enemies.applyStun(uid, impact.deepFreeze.stunDuration);
          }
        }
      }
      if (impact.brittle) {
        enemies.applyBrittle(uid, impact.brittle.duration);
      }
      if (impact.napalm) {
        enemies.applyBurn(uid, impact.napalm.dps, impact.napalm.duration);
      }
    };

    if (impact.splashRadius > 0) {
      enemies.forEachInRadius(x, z, impact.splashRadius, impact.hitsAir, applyHit);
    } else if (targetUid !== null) {
      if (impact.hitsAir || !enemies.isAir(targetUid)) {
        applyHit(targetUid);
      }
    }

    if (impact.napalm) {
      hazards.spawn(x, z, impact.napalm.radius, impact.napalm.dps, impact.napalm.duration);
    }

    events.emit('projectileImpact', {
      towerId: impact.towerId,
      x,
      y: impact.splashRadius > 0 ? 0.14 : impact.hitsAir ? 0.45 : 0.18,
      z,
      splashRadius: impact.splashRadius,
      isNapalm: Boolean(impact.napalm),
    });
  }

  reset(): void {
    for (let i = 0; i < this.records.length; i += 1) {
      this.records[i].active = false;
    }
  }
}
