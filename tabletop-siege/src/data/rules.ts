import { deepFreeze } from './freeze';

export const RULES = deepFreeze({
  startCoins: 200,
  startLives: 20,
  buildCountdown: 20,
  earlyCallCoinsPerSec: 2,
  waveClearBonusBase: 20,
  waveClearBonusPerWave: 5,
  sellRefund: 0.6,
  stars: [
    { minLives: 18, stars: 3 },
    { minLives: 10, stars: 2 },
    { minLives: 1, stars: 1 },
  ],
} as const);

export const MERGE_RULES = deepFreeze({
  maxMergeRank: 2,
  damageMultPerRank: 1.45,
  rateMultPerRank: 1.15,
  rangeAddPerRank: 0.3,
} as const);

export function computeStars(livesLeft: number): number {
  for (const tier of RULES.stars) {
    if (livesLeft >= tier.minLives) return tier.stars;
  }
  return 0;
}
