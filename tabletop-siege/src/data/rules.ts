import { deepFreeze } from './freeze';

export const RULES = deepFreeze({
  startCoins: 200,
  startLives: 20,
  buildCountdown: 20,
  earlyCallCoinsPerSec: 2,
  waveClearBonusBase: 20,
  waveClearBonusPerWave: 5,
  sellRefund: 0.7,
  stars: [
    { minLives: 18, stars: 3 },
    { minLives: 10, stars: 2 },
    { minLives: 1, stars: 1 },
  ],
} as const);

export const DIFFICULTY = deepFreeze({
  min: 0.75,
  max: 1.5,
  step: 0.05,
  default: 1.0,
  speedSlope: 0.2,
} as const);

export const MERGE_RULES = deepFreeze({
  maxMergeRank: 2,
  damageMultPerRank: 1.45,
  rateMultPerRank: 1.15,
  rangeAddPerRank: 0.3,
} as const);

export function clampDifficulty(val: number): number {
  if (!Number.isFinite(val)) return DIFFICULTY.default;
  const clamped = Math.max(DIFFICULTY.min, Math.min(DIFFICULTY.max, val));
  const snapped = Math.round(clamped / DIFFICULTY.step) * DIFFICULTY.step;
  return Math.round(snapped * 100) / 100;
}

export function difficultyLabel(val: number): string {
  const d = clampDifficulty(val);
  if (d <= 0.85) return 'Relaxed';
  if (d <= 1.1) return 'Normal';
  if (d <= 1.35) return 'Hard';
  return 'Nightmare';
}

export function computeStars(livesLeft: number): number {
  for (const tier of RULES.stars) {
    if (livesLeft >= tier.minLives) return tier.stars;
  }
  return 0;
}
