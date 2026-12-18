export type ChunkDifficulty = 1 | 2 | 3 | 4 | 5;

export interface PlatformDef {
  /** Local left edge, 0 = chunk start. */
  x: number;
  /** Top surface Y (world ground = 0). */
  y: number;
  w: number;
  /** Thickness: bottom = y - h. */
  h: number;
  kind: 'solid' | 'crumble';
  /** Reward platform that is not part of the guaranteed route. */
  optional?: boolean;
}

export interface MovingPlatformDef {
  /** Base local left edge. */
  x: number;
  /** Base top Y. */
  y: number;
  w: number;
  h: number;
  axis: 'x' | 'y';
  /** Travel is base +/- amplitude. */
  amplitude: number;
  periodSec: number;
  /** Fraction of a cycle, 0..1. */
  phase: number;
}

export interface ObstacleDef {
  kind: 'springboard' | 'boost';
  /** Local center X. */
  x: number;
  /** Index into `platforms` of the host platform (the pad sits on its top). */
  platformIndex: number;
}

export interface SeesawDef {
  /** Local pivot center X. */
  x: number;
  /** Pivot top Y at angle = 0. */
  y: number;
  /** Full plank length (must be >= minLandingPadWidth). */
  w: number;
}

export interface RollingPropDef {
  platformIndex: number;
  minX: number;
  maxX: number;
  startX: number;
  dir: 1 | -1;
}

export type HazardKind = 'error-popup' | 'loading-circle' | 'swinging-cursor';

export interface HazardDef {
  kind: HazardKind;
  /** Local center X (pivot X for swinging-cursor). */
  x: number;
  /** Base Y (ground/platform top for error-popup, center Y for loading-circle, ignored for swinging-cursor). */
  y: number;
  phase?: number;
}

export interface CheckmarkDef {
  x: number;
  y: number;
}

export interface ChunkDef {
  id: string;
  /** 12..20 units. */
  width: number;
  difficulty: ChunkDifficulty;
  /** Only ever used as the first chunk. */
  startOnly?: boolean;
  hasCheckpoint?: boolean;
  /** Local X of the checkpoint flag. */
  flagX?: number;
  entryY: number;
  exitY: number;
  platforms: readonly PlatformDef[];
  movingPlatforms: readonly MovingPlatformDef[];
  obstacles: readonly ObstacleDef[];
  seesaws?: readonly SeesawDef[];
  rollingProps?: readonly RollingPropDef[];
  hazards?: readonly HazardDef[];
  checkmarks?: readonly CheckmarkDef[];
}

const GROUND_THICKNESS = 3;
const THIN = 0.4;

const ground = (x: number, w: number, y = 0, h = GROUND_THICKNESS): PlatformDef => ({
  x,
  y,
  w,
  h: y === 0 ? h : y + GROUND_THICKNESS,
  kind: 'solid',
});

const crumble = (x: number, w: number, y = 0): PlatformDef => ({
  x,
  y,
  w,
  h: THIN,
  kind: 'crumble',
});

const reward = (x: number, w: number, y: number, h = THIN): PlatformDef => ({
  x,
  y,
  w,
  h,
  kind: 'solid',
  optional: true,
});

const mover = (
  x: number,
  y: number,
  w: number,
  axis: 'x' | 'y',
  amplitude: number,
  periodSec: number,
  phase = 0,
): MovingPlatformDef => ({ x, y, w, h: THIN, axis, amplitude, periodSec, phase });

const arc = (startX: number, stepX: number, ys: readonly number[]): CheckmarkDef[] =>
  ys.map((y, i) => ({ x: startX + i * stepX, y }));

export const CHECKPOINT_CHUNK: ChunkDef = {
  id: 'checkpoint-runway',
  width: 18,
  difficulty: 1,
  hasCheckpoint: true,
  flagX: 9,
  entryY: 0,
  exitY: 0,
  platforms: [ground(0, 18)],
  movingPlatforms: [],
  obstacles: [],
  checkmarks: arc(4, 2.5, [0.7, 0.7, 0.7, 0.7, 0.7]),
};

export const CHUNKS: readonly ChunkDef[] = [
  // ---- Difficulty 1: safe / breathers -------------------------------------
  {
    id: 'start-flat',
    width: 16,
    difficulty: 1,
    startOnly: true,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 16)],
    movingPlatforms: [],
    obstacles: [],
    checkmarks: arc(6, 2, [0.7, 1.3, 1.6, 1.3, 0.7]),
  },
  {
    id: 'easy-step-up',
    width: 14,
    difficulty: 1,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 5), ground(5, 4, 0.8), ground(9, 5)],
    movingPlatforms: [],
    obstacles: [],
    checkmarks: arc(4.5, 1.6, [1.4, 1.8, 1.8, 1.4]),
  },
  {
    id: 'easy-small-gap',
    width: 14,
    difficulty: 1,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 5), ground(8, 6)],
    movingPlatforms: [],
    obstacles: [],
    checkmarks: arc(5, 1.2, [1.3, 1.9, 1.9, 1.3]),
  },
  // ---- Difficulty 2: one mechanic + Phase 3 intro -------------------------
  {
    id: 'boost-hop',
    width: 16,
    difficulty: 2,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 8), ground(13, 3)],
    movingPlatforms: [],
    obstacles: [{ kind: 'boost', x: 3, platformIndex: 0 }],
    checkmarks: arc(8, 1.4, [1.2, 1.8, 1.8, 1.2]),
  },
  {
    id: 'spring-loft',
    width: 16,
    difficulty: 2,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 16), reward(6.5, 4, 5.1, 0.2)],
    movingPlatforms: [],
    obstacles: [{ kind: 'springboard', x: 3, platformIndex: 0 }],
    checkmarks: arc(6.8, 1.1, [5.8, 5.8, 5.8, 5.8]),
  },
  {
    id: 'crumble-bridge',
    width: 16,
    difficulty: 2,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 4), crumble(4, 3.5), crumble(8, 3.5), ground(12, 4)],
    movingPlatforms: [],
    obstacles: [],
    checkmarks: arc(4.5, 2, [0.9, 1.4, 1.4, 0.9]),
  },
  {
    id: 'seesaw-catapult',
    width: 16,
    difficulty: 2,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 4.5), ground(11.5, 4.5)],
    movingPlatforms: [],
    obstacles: [],
    seesaws: [{ x: 8, y: 0.3, w: 5.2 }],
    checkmarks: arc(6.2, 1.2, [1.1, 1.6, 1.9, 1.6]),
  },
  {
    id: 'desk-roller-lane',
    width: 16,
    difficulty: 2,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 16)],
    movingPlatforms: [],
    obstacles: [],
    rollingProps: [{ platformIndex: 0, minX: 4, maxX: 12, startX: 9, dir: -1 }],
    checkmarks: arc(5.5, 1.5, [1.5, 2.0, 2.0, 1.5]),
  },
  // ---- Difficulty 3: split routes, moving platforms & hazards -------------
  {
    id: 'split-high-low',
    width: 18,
    difficulty: 3,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 4), ground(7, 11), reward(10.5, 4, 3.4, 0.3)],
    movingPlatforms: [],
    obstacles: [{ kind: 'springboard', x: 8, platformIndex: 1 }],
    checkmarks: arc(10.8, 1.1, [4.1, 4.1, 4.1, 4.1]),
  },
  {
    id: 'moving-ferry',
    width: 18,
    difficulty: 3,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 5), ground(13, 5)],
    movingPlatforms: [mover(8, 0, 3, 'x', 1.5, 4)],
    obstacles: [],
    checkmarks: arc(6.5, 1.8, [1.2, 1.4, 1.4, 1.2]),
  },
  {
    id: 'moving-elevator',
    width: 16,
    difficulty: 3,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 5), ground(12, 4)],
    movingPlatforms: [mover(7, 1.2, 3, 'y', 1.0, 3.5)],
    obstacles: [],
    checkmarks: arc(6.5, 1.8, [2.4, 2.8, 2.4]),
  },
  {
    id: 'popup-hop',
    width: 18,
    difficulty: 3,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 18)],
    movingPlatforms: [],
    obstacles: [],
    hazards: [
      { kind: 'error-popup', x: 6, y: 0 },
      { kind: 'error-popup', x: 12.5, y: 0 },
    ],
    checkmarks: [
      ...arc(4.8, 1.2, [1.6, 2.1, 1.6]),
      ...arc(11.3, 1.2, [1.6, 2.1, 1.6]),
    ],
  },
  {
    id: 'cursor-pendulum',
    width: 18,
    difficulty: 3,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 18)],
    movingPlatforms: [],
    obstacles: [],
    hazards: [{ kind: 'swinging-cursor', x: 9, y: 0, phase: 0 }],
    checkmarks: arc(6.5, 1.5, [0.65, 0.65, 0.65, 0.65]),
  },
  // ---- Difficulty 4: combinations -----------------------------------------
  {
    id: 'crumble-sprint',
    width: 18,
    difficulty: 4,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 6), crumble(6.5, 3), crumble(10, 3), ground(14, 4)],
    movingPlatforms: [],
    obstacles: [{ kind: 'boost', x: 2, platformIndex: 0 }],
    checkmarks: arc(6.5, 2, [1.0, 1.4, 1.4, 1.0]),
  },
  {
    id: 'slam-spring-chain',
    width: 18,
    difficulty: 4,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 18), reward(10, 4, 5.1, 0.2)],
    movingPlatforms: [],
    obstacles: [
      { kind: 'springboard', x: 2.5, platformIndex: 0 },
      { kind: 'springboard', x: 7, platformIndex: 0 },
    ],
    checkmarks: arc(10.3, 1.1, [5.8, 5.8, 5.8, 5.8]),
  },
  {
    id: 'spinner-corridor',
    width: 18,
    difficulty: 4,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 6), ground(8, 10)],
    movingPlatforms: [],
    obstacles: [],
    hazards: [{ kind: 'loading-circle', x: 12.5, y: 0.7 }],
    checkmarks: arc(10.8, 1.4, [1.9, 2.5, 1.9]),
  },
  // ---- Difficulty 5: high skill -------------------------------------------
  {
    id: 'gauntlet-split',
    width: 20,
    difficulty: 5,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 5), crumble(5.5, 3), ground(15, 5)],
    movingPlatforms: [mover(10, 0, 3, 'x', 1.0, 3.5)],
    obstacles: [],
    checkmarks: arc(6, 2.4, [1.2, 1.8, 1.8, 1.2]),
  },
  {
    id: 'sky-hops',
    width: 20,
    difficulty: 5,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 4), ground(11, 3, 2.5), ground(16, 4)],
    movingPlatforms: [mover(6, 1.5, 3, 'y', 0.6, 3)],
    obstacles: [],
    checkmarks: arc(6.5, 2.4, [2.8, 3.6, 3.4]),
  },
  {
    id: 'desktop-gauntlet',
    width: 20,
    difficulty: 5,
    entryY: 0,
    exitY: 0,
    platforms: [ground(0, 4.5), ground(12, 8), reward(14.5, 4.0, 4.6, 0.2)],
    movingPlatforms: [],
    obstacles: [{ kind: 'springboard', x: 12.6, platformIndex: 1 }],
    seesaws: [{ x: 8, y: 0.25, w: 5.0 }],
    checkmarks: [
      ...arc(6.5, 1.5, [1.2, 1.7, 1.2]),
      ...arc(13.5, 1.2, [4.2, 4.2, 4.2, 4.2]),
    ],
  },
];

/** Difficulty weights [d1..d5] by distance run (world units). */
export const DIFFICULTY_CURVE: readonly {
  fromX: number;
  weights: readonly [number, number, number, number, number];
}[] = [
  { fromX: 0, weights: [6, 4, 0, 0, 0] },
  { fromX: 160, weights: [3, 4, 3, 0, 0] },
  { fromX: 350, weights: [2, 3, 4, 2, 0] },
  { fromX: 650, weights: [1, 2, 4, 3, 1] },
  { fromX: 1000, weights: [1, 1, 3, 4, 3] },
];
