import type { RampDef, Vec3 } from './rampGeometry';

export interface StagePadDef {
  id: string;
  stage: number;
  name: string;
  center: Vec3;
  size: Vec3; // full width, height, depth
  spawnOffset: Vec3;
  spawnYaw: number;
  speedBoost?: number;
  isFinish?: boolean;
}

export interface BoostRingDef {
  id: string;
  stage?: number;
  center: Vec3;
  forward: Vec3;
  radius: number;
  halfThickness: number;
  forwardBoost: number;
  upBoost: number;
}

export interface StageGateDef {
  id: string;
  stage: number;
  center: Vec3;
  width: number;
  height: number;
}

export interface CoursePalette {
  id: string;
  name: string;
  skyTop: number;
  skyHorizon: number;
  skyBottom: number;
  fogColor: number;
  chevronHex: string;
  rampBaseHex: string;
  spineTrim: number;
  padTrim: number;
  boostColor: number;
  gateColor: number;
}

export interface MedalTargets {
  author: number;
  gold: number;
  silver: number;
  bronze: number;
}

export type StageArchetype =
  | 'straight-drop'
  | 's-curve-switch'
  | 'split-air-transfer'
  | 'spiral-bank'
  | 'double-boost-canyon'
  | 'apex-kicker-climb';

export interface StageAnchor {
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export interface GeneratedStage {
  stage: number;
  archetype: StageArchetype;
  pads: StagePadDef[];
  ramps: (RampDef & { stage: number })[];
  boostRings: BoostRingDef[];
  gates: StageGateDef[];
  minY: number;
  nextAnchor: StageAnchor;
}

export type CourseMode = 'curated' | 'daily' | 'custom' | 'endless';

export interface CourseDef {
  id: string;
  name: string;
  killY: number;
  tier?: number;
  seed?: number;
  mode?: CourseMode;
  palette?: CoursePalette;
  medals?: MedalTargets;
  pads: StagePadDef[];
  ramps: (RampDef & { stage?: number })[];
  boostRings: BoostRingDef[];
  gates?: StageGateDef[];
  stages?: GeneratedStage[];
}

/**
 * Legacy Phase 1 3-stage test course (kept for Phase 1/2 unit tests).
 * Forward direction is -Z (yaw = 0 faces -Z).
 */
export const PHASE1_COURSE: CourseDef = {
  id: 'sky-utopia-01',
  name: 'Sky Utopia',
  killY: -32,
  pads: [
    {
      id: 'pad-stage-1',
      stage: 1,
      name: 'First Glide',
      center: { x: 0, y: 18, z: 0 },
      size: { x: 8, y: 1.5, z: 10 },
      spawnOffset: { x: 0, y: 1.5, z: 2.5 },
      spawnYaw: 0,
    },
    {
      id: 'pad-stage-2',
      stage: 2,
      name: 'Sky Switch',
      center: { x: 0, y: 6.5, z: -70 },
      size: { x: 10, y: 1.5, z: 12 },
      spawnOffset: { x: 0, y: 1.5, z: 2.5 },
      spawnYaw: 0,
    },
    {
      id: 'pad-stage-3',
      stage: 3,
      name: 'Apex Curve',
      center: { x: 0, y: -3.5, z: -158 },
      size: { x: 10, y: 1.5, z: 12 },
      spawnOffset: { x: 0, y: 1.5, z: 2.5 },
      spawnYaw: 0,
    },
    {
      id: 'pad-finish',
      stage: 4,
      name: 'Finish',
      center: { x: 0, y: -6.0, z: -268 },
      size: { x: 14, y: 2.0, z: 16 },
      spawnOffset: { x: 0, y: 1.8, z: 0 },
      spawnYaw: 0,
      isFinish: true,
    },
  ],
  ramps: [
    {
      id: 's1-ramp-1',
      start: { x: 0, y: 17.5, z: -8 },
      end: { x: 0, y: 9.0, z: -56 },
      height: 5.2,
      slopeDeg: 50,
    },
    {
      id: 's2-ramp-left',
      start: { x: -3.2, y: 6.0, z: -79 },
      end: { x: -5.5, y: 0.0, z: -112 },
      height: 4.8,
      slopeDeg: 52,
    },
    {
      id: 's2-ramp-right',
      start: { x: 5.5, y: 1.5, z: -116 },
      end: { x: 2.5, y: -3.0, z: -148 },
      height: 4.8,
      slopeDeg: 52,
    },
    {
      id: 's3-ramp-1',
      start: { x: 2.5, y: -4.0, z: -167 },
      end: { x: 6.0, y: -11.0, z: -202 },
      height: 5.0,
      slopeDeg: 54,
    },
    {
      id: 's3-ramp-2',
      start: { x: -5.5, y: -9.5, z: -205 },
      end: { x: -2.0, y: -13.0, z: -234 },
      height: 5.0,
      slopeDeg: 54,
    },
    {
      id: 's3-kicker',
      start: { x: 0, y: -12.5, z: -236 },
      end: { x: 0, y: -6.5, z: -254 },
      height: 4.6,
      slopeDeg: 52,
    },
  ],
  boostRings: [
    {
      id: 'boost-1',
      center: { x: 0, y: 8.8, z: -60 },
      forward: { x: 0, y: 0.15, z: -1 },
      radius: 3.4,
      halfThickness: 0.9,
      forwardBoost: 14,
      upBoost: 5.5,
    },
    {
      id: 'boost-2',
      center: { x: 0, y: 2.2, z: -114 },
      forward: { x: 0.25, y: 0.2, z: -1 },
      radius: 3.6,
      halfThickness: 0.9,
      forwardBoost: 16,
      upBoost: 6.2,
    },
    {
      id: 'boost-3',
      center: { x: 0, y: -8.5, z: -203.5 },
      forward: { x: -0.2, y: 0.18, z: -1 },
      radius: 3.8,
      halfThickness: 1.0,
      forwardBoost: 18,
      upBoost: 6.5,
    },
  ],
};
