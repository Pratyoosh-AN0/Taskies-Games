export const OBSTACLES = {
  springboard: {
    normalVy: 17.5,
    slamSuperVy: 23.0,
    slamBoostVx: 2.5,
    triggerWidth: 1.4,
    triggerHeight: 0.4,
    cooldownSec: 0.15,
  },
  crumble: {
    telegraphSec: 0.35,
    fallGravity: -28,
    maxFallSpeed: -18,
    shakeAmplitude: 0.05,
    /** Falling tiles are deactivated below this Y. */
    despawnY: -14,
  },
  boost: {
    impulseVx: 7.5,
    impulseVy: 2.5,
    triggerWidth: 1.6,
    triggerHeight: 0.5,
    cooldownSec: 0.4,
  },
  checkpoint: {
    spacingUnits: 320,
    safeRunwayLength: 18,
    flagHeight: 2.4,
    respawnOffsetY: 0.02,
  },
} as const;
