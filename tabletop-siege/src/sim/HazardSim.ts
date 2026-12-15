import type { EnemySim } from './EnemySim';
import type { GameEvents } from './GameEvents';

const MAX_HAZARDS = 64;

export interface HazardRecord {
  slot: number;
  active: boolean;
  x: number;
  z: number;
  radius: number;
  dps: number;
  remaining: number;
  duration: number;
}

export class HazardSim {
  readonly records: HazardRecord[] = [];

  constructor() {
    for (let i = 0; i < MAX_HAZARDS; i += 1) {
      this.records.push({
        slot: i,
        active: false,
        x: 0,
        z: 0,
        radius: 1,
        dps: 0,
        remaining: 0,
        duration: 3,
      });
    }
  }

  spawn(x: number, z: number, radius: number, dps: number, duration: number): void {
    let slot = this.records.findIndex((r) => !r.active);
    if (slot === -1) {
      // Recycle oldest patch if pool saturated
      let minRem = Infinity;
      for (let i = 0; i < this.records.length; i += 1) {
        if (this.records[i].remaining < minRem) {
          minRem = this.records[i].remaining;
          slot = i;
        }
      }
    }
    const rec = this.records[slot];
    rec.active = true;
    rec.x = x;
    rec.z = z;
    rec.radius = radius;
    rec.dps = dps;
    rec.remaining = duration;
    rec.duration = duration;
  }

  update(
    dt: number,
    enemies: EnemySim,
    _events?: GameEvents,
    _currentWave?: number,
    _onKill?: (bounty: number) => void,
  ): void {
    for (let i = 0; i < this.records.length; i += 1) {
      const rec = this.records[i];
      if (!rec.active) continue;

      if (rec.remaining > 0) {
        // Napalm is ground-only (includeAir = false); applies/refreshes burn status instead of double-dipping
        enemies.forEachInRadius(rec.x, rec.z, rec.radius, false, (uid) => {
          enemies.applyBurn(uid, rec.dps, rec.duration);
        });
      }

      rec.remaining -= dt;
      if (rec.remaining <= 0) {
        rec.active = false;
      }
    }
  }

  reset(): void {
    for (let i = 0; i < this.records.length; i += 1) {
      this.records[i].active = false;
    }
  }
}
