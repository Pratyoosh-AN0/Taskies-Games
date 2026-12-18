export const FIXED_HZ = 120;
export const FIXED_DT = 1 / FIXED_HZ;

export const PLAYER_RADIUS = 0.55;
export const EYE_OFFSET_Y = 0.55;
export const SPEED_DISPLAY_SCALE = 25; // 1 m/s = 25 u/s

// Surfable normal bounds
export const SURF_NORMAL_MIN_Y = 0.15;
export const PAD_NORMAL_MIN_Y = 0.72;

// Boost ring defaults
export const BOOST_COOLDOWN_SEC = 0.6;

// Jump timing windows
export const JUMP_BUFFER_SEC = 0.12;
export const COYOTE_TIME_SEC = 0.12;

// Runtime-tunable physics & camera parameters (used by dev-only TuningPanel)
export const PHYSICS = {
  gravity: 20.0,
  airAccelerate: 115.0,
  airSpeedCap: 3.4,
  maxSpeed: 80.0, // 2000 u/s

  // Continuous forward flow + intuitive W/S controls
  minForwardSpeed: 14.0, // 350 u/s steady glide
  autoForwardAccel: 22.0,
  forwardTuckAccel: 15.0,
  tuckMaxSpeed: 32.0, // 800 u/s via W tuck
  airBrakeDecel: 16.0,
  minBrakeSpeed: 8.0,

  // Grounded StagePad walking & jumping
  padWalkSpeed: 14.0,
  padWalkAccel: 65.0,
  padFriction: 6.0,
  padJumpSpeed: 9.5,
  rampHopSpeed: 9.0,
  rampHopNormalLift: 2.6,

  // Steering & ramp-hug assist
  nonLockAirTurnRate: 2.15,
  nonLockPadTurnRate: 2.4,
  rampSpineAlignRate: 4.5,
  rampHugStrength: 4.5,
  steerCarveAccel: 16.0,

  // Boost & camera feel
  boostScale: 1.0,
  targetHfovMin: 92,
  targetHfovMax: 112,
  fovSpeedMin: 12, // 300 u/s
  fovSpeedMax: 48, // 1200 u/s
  rollMaxDeg: 15,
};
