export const PHYSICS = {
  fixedHz: 60,
  maxFrameDeltaSeconds: 0.1,
  maxSubSteps: 5,
  gravity: -42,
  jumpVelocity: 13.8,
  doubleJumpVelocity: 11.6,
  jumpCutMultiplier: 0.42,
  slamVelocity: -26,
  runSpeed: 8.0,
  boostDrag: 10,
  playerWidth: 0.8,
  playerHeight: 0.8,
  coyoteTime: 0.08,
  jumpBufferTime: 0.10,
  nearGroundWindow: 0.05,

  // Phase 2
  runSpeedMin: 8.0,
  runSpeedMax: 14.0,
  speedRampDurationSec: 90,
  lipForgiveness: 0.14,
  pitFallY: -6.0,
  deathInputGuardMs: 120,
  validatorSafetyMargin: 0.75,
  minLandingPadWidth: 2.2,
  maxMovingPlatformHorizSpeed: 3.0,
  /** Swept-collision tolerance (units). */
  sweepEpsilon: 0.04,
  /** Max upward speed at which a lip step-up is still allowed. */
  lipMaxRisingSpeed: 2.0,
} as const;

export type PhysicsConfig = typeof PHYSICS;
