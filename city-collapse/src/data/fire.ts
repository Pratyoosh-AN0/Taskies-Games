/**
 * Phase 5 Fire & Heat constants (zero magic numbers in sim logic).
 */
export const FIRE = {
  maxBurningCells: 400,
  maxHeatedCells: 1024,
  maxFlamePuffs: 48,
  woodIgniteHeat: 2.0,
  structureIgniteHeat: 4.0,
  woodBurnSec: 8.0,
  structureBurnSec: 12.0,
  adjacentStructureDps: 0.5,
  selfStructureDps: 0.9,
  spreadHeatPerSec: 1.4,
  heatDecayPerSec: 0.35,
  coneRange: 9.5,
  coneHalfAngleRad: 0.34,
  coneHeatPerSec: 6.5,
  coneDps: 1.5,
  propIgniteRadius: 2.0,
  propDps: 2.0,
} as const;

