export const PHYSICS = {
  fixedHz: 120,
  maxFrameDeltaSeconds: 0.1,
  maxSubSteps: 5,
  ballRadius: 0.2,
  maxPull: 3.0,
  deadZone: 0.2,
  maxLaunchSpeed: 14.0,
  rollingSlowdown: 2.2,
  stopSpeed: 0.15,
  wallBounceRestitution: 0.75,
  holeCaptureRadius: 0.35,
  holeCaptureSpeed: 6.0,
} as const;

export type PhysicsConfig = typeof PHYSICS;
