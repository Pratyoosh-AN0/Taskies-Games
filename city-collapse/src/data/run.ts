/**
 * Phase 3 Run Loop constants, combo rules, time extensions, bonuses, stars, and Daily seed helpers.
 */

export const RUN = {
  initialTimeSec: 90,
  maxTimeSec: 180,
  rebuildWipeSec: 0.3,
  resultsInputGraceSec: 0.6,
  maxStoredSeeds: 64,
  storagePrefix: 'city-collapse:v1:',
} as const;

export const COMBO = {
  minMult: 1.0,
  maxMult: 5.0,
  stepMult: 0.1,
  coalesceSec: 0.15,
  incrementWindowSec: 1.5,
  holdWindowSec: 2.5,
} as const;

export const TIME_EXT = {
  buildingCollapseSec: 4,
  towerToppleSec: 10,
  towerToppleMinCells: 400,
  towerToppleMinHeight: 16,
} as const;

export const BONUSES = {
  surgicalMaxLbCells: 12,
  surgicalBonus: 500,
  dominoBonusMult: 3,
} as const;

export const STARS = {
  oneStarPct: 35,
  twoStarPct: 65,
  threeStarPct: 90,
} as const;

export function dailyDateKey(date: Date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function dailySeedFromDate(dateKey: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < dateKey.length; i++) {
    h ^= dateKey.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return (h % 900000) + 100000;
}
