export const ARENA_RADIUS = 12.0;
export const FIXED_HZ = 120;
export const FIXED_DT = 1 / FIXED_HZ;

export const CURSOR_COUNT = 6;
export const CURSOR_BODY_RADIUS = 0.55;
export const PARRY_RADIUS = 2.0;
export const PERFECT_PARRY_RADIUS = 1.8;
export const PARRY_ACTIVE_SEC = 0.22;
export const PARRY_WHIFF_LOCKOUT_SEC = 1.05;

export const ORB_RADIUS = 0.42;
export const ORB_START_SPEED = 9.0;
export const ORB_DEFLECT_MULT = 1.16;
export const ORB_PERFECT_MULT = 1.25;
export const ORB_MAX_SPEED = 48.0;
export const ORB_HUD_SPEED_SCALE = 45;
export const ORB_TURN_RATE = 9.5;

export const CLASH_DISTANCE_THRESHOLD = 5.0;
export const CLASH_WINDOW_SEC = 0.35;

export const CURVE_DURATION_SEC = 0.45;
export const CURVE_STRENGTH = 14.0;

export const DASH_COOLDOWN_SEC = 5.0;
export const DASH_DISTANCE = 4.5;
export const DASH_BURST_SEC = 0.15;

export const CURSOR_MAX_SPEED = 11.5;
export const CURSOR_ACCEL = 78.0;
export const CURSOR_DAMPING = 11.0;

export const COUNTDOWN_SEC = 1.5;
export const ELIMINATION_SLOWMO_SEC = 0.08;
export const RELAUNCH_DELAY_SEC = 0.55;

export type AiProfileId = 'rookie' | 'aggressor' | 'curver' | 'ace';

export interface AiProfile {
  readonly id: AiProfileId;
  readonly name: string;
  readonly reactionDist: number;
  readonly reactionJitter: number;
  readonly missChance: number;
  readonly maxSafeSpeed: number;
  readonly aggression: number;
  readonly curveBias: number;
  readonly dashChance: number;
}

export const AI_PROFILES: Record<AiProfileId, AiProfile> = {
  rookie: {
    id: 'rookie',
    name: 'Rookie',
    reactionDist: 2.35,
    reactionJitter: 0.45,
    missChance: 0.28,
    maxSafeSpeed: 16.0,
    aggression: 0.25,
    curveBias: 0.1,
    dashChance: 0.15,
  },
  aggressor: {
    id: 'aggressor',
    name: 'Aggressor',
    reactionDist: 2.2,
    reactionJitter: 0.28,
    missChance: 0.16,
    maxSafeSpeed: 22.0,
    aggression: 0.85,
    curveBias: 0.35,
    dashChance: 0.45,
  },
  curver: {
    id: 'curver',
    name: 'Curver',
    reactionDist: 2.15,
    reactionJitter: 0.24,
    missChance: 0.14,
    maxSafeSpeed: 26.0,
    aggression: 0.55,
    curveBias: 0.9,
    dashChance: 0.35,
  },
  ace: {
    id: 'ace',
    name: 'Ace',
    reactionDist: 2.05,
    reactionJitter: 0.18,
    missChance: 0.10,
    maxSafeSpeed: 30.0,
    aggression: 0.72,
    curveBias: 0.65,
    dashChance: 0.55,
  },
};

export const RIVAL_PROFILE_ORDER: readonly AiProfileId[] = [
  'rookie',
  'aggressor',
  'curver',
  'ace',
  'aggressor',
];

export const CURSOR_COLORS: readonly number[] = [
  0x00f0ff, // Player: Electric Cyan
  0xff3b7f, // AI 1: Neon Rose
  0xffa62b, // AI 2: Solar Amber
  0x7cff4d, // AI 3: Acid Lime
  0xb967ff, // AI 4: Cyber Violet
  0xff5e3a, // AI 5: Plasma Coral
];
