export interface BlobLevelSpec {
  readonly level: number;
  readonly name: string;
  readonly radius: number;
  readonly colorHex: number;
  readonly cssColor: string;
}

export const JAR = Object.freeze({
  width: 6,
  height: 8,
  left: -3,
  right: 3,
  bottom: 0,
  top: 8,
  dangerY: 7,
  spawnY: 8.55,
  wallThickness: 1.0,
  wallMarginEps: 0.04,
} as const);

const LEVEL_PALETTE: readonly { name: string; hex: number; css: string }[] = Object.freeze([
  { name: 'Drop', hex: 0xff6b8b, css: '#FF6B8B' }, // 0: pink
  { name: 'Berry', hex: 0xff8a5b, css: '#FF8A5B' }, // 1: coral
  { name: 'Citrus', hex: 0xffc83d, css: '#FFC83D' }, // 2: amber
  { name: 'Lime', hex: 0xa6e05a, css: '#A6E05A' }, // 3: lime
  { name: 'Mint', hex: 0x5fd4a6, css: '#5FD4A6' }, // 4: mint
  { name: 'Bubble', hex: 0x5db7ff, css: '#5DB7FF' }, // 5: sky
  { name: 'Cobalt', hex: 0x6e7cff, css: '#6E7CFF' }, // 6: blue
  { name: 'Plum', hex: 0xa66bff, css: '#A66BFF' }, // 7: violet
  { name: 'Star', hex: 0xe05ad6, css: '#E05AD6' }, // 8: magenta
  { name: 'Sun', hex: 0xfff3b0, css: '#FFF3B0' }, // 9: gold
]);

export const BLOB_LEVELS: readonly BlobLevelSpec[] = Object.freeze(
  LEVEL_PALETTE.map((c, level) =>
    Object.freeze({
      level,
      name: c.name,
      radius: Number((0.312 * Math.pow(1.198, level)).toFixed(4)),
      colorHex: c.hex,
      cssColor: c.css,
    }),
  ),
);

export const MAX_BLOB_LEVEL = BLOB_LEVELS.length - 1;

export const DROP_WEIGHTS: readonly number[] = Object.freeze([0.34, 0.27, 0.2, 0.12, 0.07]);

export const PHYSICS = Object.freeze({
  fixedHz: 60,
  gravity: -20,
  velocityThreshold: 0.2,
  densityBase: 1.0,
  densityRadiusExponent: 0.55,
  friction: 0.12,
  wallFriction: 0.4,
  restitution: 0.22,
  linearDamping: 0.08,
  angularDamping: 0.14,
  velocityIterations: 16,
  positionIterations: 6,
  allowSleep: true,
  mergeContactSec: 0,
  mergePopVy: 1.8,
  mergeNudgeRadius: 1.35,
  mergeNudgeImpulse: 1.05,
  dropCooldownSec: 0.45,
  keyboardMoveSpeed: 4.5,
} as const);

export function densityForRadius(radius: number): number {
  return PHYSICS.densityBase / Math.pow(Math.max(0.1, radius), PHYSICS.densityRadiusExponent);
}

export const CHAIN = Object.freeze({
  windowSec: 1.0,
  stepBonus: 0.5,
} as const);

export const SHAKE = Object.freeze({
  maxPerRun: 1,
  durationSec: 0.4,
  freqHz: 18,
  impulseX: 3.4,
  impulseY: 1.4,
  postShakeDangerGraceSec: 0.8,
} as const);

export const SLOW_MO = Object.freeze({
  supernovaScale: 0.4,
  supernovaDurationSec: 0.6,
  nearMissScale: 0.55,
  nearMissDurationSec: 0.25,
  nearMissMinDangerSec: 0.6,
  nearMissCooldownSec: 4.5,
} as const);

export const RULES = Object.freeze({
  supernovaBonus: 2000,
  supernovaImpulseRadius: 3.5,
  supernovaImpulseStrength: 7.5,
  dangerHoldSec: 2.0,
  dangerSpeedThreshold: 0.5,
  freshDropGraceSec: 1.0,
  deathInputGuardMs: 150,
  maxBlobs: 120,
} as const);

export const PALETTE = Object.freeze({
  bgTop: '#FFF5E4',
  bgBottom: '#B8E8FC',
  ink: 0x2b2338,
  jarWall: 0xffffff,
  jarInterior: 0xfffdf8,
  dangerIdle: 0xff5a5f,
  dangerWarn: 0xff2d2d,
  guideLine: 0x2b2338,
} as const);

export function scoreForMergeLevel(level: number): number {
  return 10 * level * level;
}

export function chainMultiplier(chainCount: number): number {
  return 1 + Math.max(0, chainCount - 1) * CHAIN.stepBonus;
}

export interface ColourSwatch {
  readonly hex: number;
  readonly css: string;
}

export interface ColourSetSpec {
  readonly id: string;
  readonly name: string;
  readonly unlockScore: number;
  readonly colors: readonly ColourSwatch[];
}

export const COLOUR_SETS: readonly ColourSetSpec[] = Object.freeze([
  Object.freeze({
    id: 'classic',
    name: 'Pastel Classic',
    unlockScore: 0,
    colors: Object.freeze(LEVEL_PALETTE.map((c) => Object.freeze({ hex: c.hex, css: c.css }))),
  }),
  Object.freeze({
    id: 'sorbet',
    name: 'Berry Sorbet',
    unlockScore: 5000,
    colors: Object.freeze([
      { hex: 0xff7aa2, css: '#FF7AA2' },
      { hex: 0xff9e7d, css: '#FF9E7D' },
      { hex: 0xffd275, css: '#FFD275' },
      { hex: 0xb8f2a6, css: '#B8F2A6' },
      { hex: 0x7be0ad, css: '#7BE0AD' },
      { hex: 0x7bdff2, css: '#7BDFF2' },
      { hex: 0x9b9bff, css: '#9B9BFF' },
      { hex: 0xc77dff, css: '#C77DFF' },
      { hex: 0xf15bb5, css: '#F15BB5' },
      { hex: 0xfff1a8, css: '#FFF1A8' },
    ]),
  }),
  Object.freeze({
    id: 'neon',
    name: 'Neon Arcade',
    unlockScore: 15000,
    colors: Object.freeze([
      { hex: 0xff2e88, css: '#FF2E88' },
      { hex: 0xff6b00, css: '#FF6B00' },
      { hex: 0xffe600, css: '#FFE600' },
      { hex: 0x39ff14, css: '#39FF14' },
      { hex: 0x00f5d4, css: '#00F5D4' },
      { hex: 0x00bbf9, css: '#00BBF9' },
      { hex: 0x4361ee, css: '#4361EE' },
      { hex: 0x9b5de5, css: '#9B5DE5' },
      { hex: 0xff00f5, css: '#FF00F5' },
      { hex: 0xffffff, css: '#FFFFFF' },
    ]),
  }),
  Object.freeze({
    id: 'sunset',
    name: 'Sunset Citrus',
    unlockScore: 30000,
    colors: Object.freeze([
      { hex: 0xff595e, css: '#FF595E' },
      { hex: 0xff924c, css: '#FF924C' },
      { hex: 0xffca3a, css: '#FFCA3A' },
      { hex: 0xc5ca30, css: '#C5CA30' },
      { hex: 0x8ac926, css: '#8AC926' },
      { hex: 0x36949d, css: '#36949D' },
      { hex: 0x1982c4, css: '#1982C4' },
      { hex: 0x6a4c93, css: '#6A4C93' },
      { hex: 0xb5179e, css: '#B5179E' },
      { hex: 0xffe5ec, css: '#FFE5EC' },
    ]),
  }),
]);

export function getColourSet(id: string): ColourSetSpec {
  return COLOUR_SETS.find((s) => s.id === id) ?? COLOUR_SETS[0];
}

export function dailyDateKey(date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function dailySeedFromDate(date = new Date()): number {
  const ymd =
    date.getUTCFullYear() * 10000 +
    (date.getUTCMonth() + 1) * 100 +
    date.getUTCDate();
  return Math.imul(ymd, 2654435761) >>> 0 || 1;
}
