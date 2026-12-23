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

/** The three climbers. Each shares the level and the duck-sized round body; only how it moves differs. */
export type Character = 'noodle' | 'hamster' | 'mouse';
export const CHARACTERS: readonly Character[] = ['noodle', 'hamster', 'mouse'];

/** Hamster in a ball: rolls, and jumps like a slingshot. No arm, no steering in the air. */
export const HAMSTER = {
  friction: 0.95,
  bounce: 0.28,
  /** Moment of inertia as a fraction of m r^2: a hollow ball is 2/3. */
  inertia: 0.66,
  torque: 5.2,
  /** Top rolling speed in units per second. */
  maxRoll: 5.5,
  /** Launch speed at full pull: about 4.4 units of height straight up (the coffee machine needs 4.1). */
  jumpSpeed: 13.6,
  minPower: 0.12,
  /** Seconds after leaving the ground in which a jump still counts. */
  coyote: 0.09,
} as const;

/** Computer mouse: scoots on its wheels, fires its cable at a ledge, reels in and swings. */
export const MOUSE = {
  friction: 0.75,
  driveSpeed: 3.6,
  cableMax: 6.2,
  cableMin: 0.65,
  reelSpeed: 4.6,
  swingAccel: 13,
} as const;
