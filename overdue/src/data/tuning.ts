/** Every number that decides how the game feels. Change these first; the solver does not need touching. */
export const TUNING = {
  hz: 240,
  gravity: 21,

  bodyRadius: 0.5,
  bodyMass: 1,
  bodyFriction: 0.38,
  bodyBounce: 0.12,

  tipRadius: 0.17,
  tipMass: 0.28,
  tipFriction: 1.25,

  /** Reach of the pencil from the duck's centre. The whole level is measured against this. */
  armMax: 2.35,
  armMin: 0.55,
  /** How hard the arm can push. About 3.6x the duck's weight: enough to vault, not enough to fly. */
  armForce: 76,
  /** How fast the tip chases the pointer, and its top speed. */
  armGain: 24,
  armSpeed: 11.5,

  iterations: 14,
  slop: 0.006,
  maxSpeed: 26,
} as const;
