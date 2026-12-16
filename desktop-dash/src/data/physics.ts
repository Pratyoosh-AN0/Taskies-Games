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
} as const;

export type PhysicsConfig = typeof PHYSICS;
