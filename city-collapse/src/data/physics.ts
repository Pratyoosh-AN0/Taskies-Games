export interface SphereOffsetTable {
  readonly radius: number;
  readonly count: number;
  readonly dx: Int8Array;
  readonly dy: Int8Array;
  readonly dz: Int8Array;
  readonly dist: Float32Array;
}

function buildSphereOffsets(radius: number): SphereOffsetTable {
  const rCeil = Math.ceil(radius);
  const r2 = radius * radius;
  const coords: { x: number; y: number; z: number; d: number }[] = [];
  for (let dy = -rCeil; dy <= rCeil; dy += 1) {
    for (let dz = -rCeil; dz <= rCeil; dz += 1) {
      for (let dx = -rCeil; dx <= rCeil; dx += 1) {
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 <= r2) {
          coords.push({ x: dx, y: dy, z: dz, d: Math.sqrt(d2) });
        }
      }
    }
  }
  const count = coords.length;
  const dxArr = new Int8Array(count);
  const dyArr = new Int8Array(count);
  const dzArr = new Int8Array(count);
  const distArr = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    dxArr[i] = coords[i].x;
    dyArr[i] = coords[i].y;
    dzArr[i] = coords[i].z;
    distArr[i] = coords[i].d;
  }
  return Object.freeze({
    radius,
    count,
    dx: dxArr,
    dy: dyArr,
    dz: dzArr,
    dist: distArr,
  });
}

const PRECOMPUTED_OFFSETS = new Map<number, SphereOffsetTable>([
  [0.8, buildSphereOffsets(0.8)],
  [1.5, buildSphereOffsets(1.5)],
  [2.0, buildSphereOffsets(2.0)],
  [2.5, buildSphereOffsets(2.5)],
  [3.0, buildSphereOffsets(3.0)],
]);

export function getSphereOffsets(radius: number): SphereOffsetTable {
  const existing = PRECOMPUTED_OFFSETS.get(radius);
  if (existing) return existing;
  const created = buildSphereOffsets(radius);
  PRECOMPUTED_OFFSETS.set(radius, created);
  return created;
}

export const PLAYER = Object.freeze({
  height: 1.7,
  eyeHeight: 1.52,
  radius: 0.35,
  moveSpeed: 9.0,
  gravity: -22.0,
  jumpSpeed: 7.5,
  lookSensitivity: 0.0022,
  maxPitchRad: 1.48,
} as const);

export const SOLVER = Object.freeze({
  fixedHz: 60,
  maxOverhang: 2,
  maxAttachDist: 2,
  maxSolveMsPerFrame: 2.0,
  maxChunksPerSolve: 3,
  chunkPoolCapacity: 16,
  chunkPoolMobile: 12,
  maxCellsPerBuilding: 4096,
  minSliceSupportRatio: 0.55,
  maxSupportCentroidOffset: 1.2,
  slenderSpireMaxLb: 3,
  slenderSpireMinLayers: 8,
} as const);

export const COLLAPSE = Object.freeze({
  telegraphSec: 0.4,
  telegraphShakeAmp: 0.14,
  smallFragmentMaxCells: 180,
  smallFragmentTelegraphSec: 0.06,
  toppleGravity: 18.0,
  pivotTorqueScale: 1.75,
  minInitialAngVel: 0.35,
  hingeReleaseAngleRad: 0.52,
  heavyImpactReleaseCells: 4,
  freeFallSpinRadPerSec: 0.85,
  stallSpeedThreshold: 0.25,
  stallMaxSec: 0.5,
  maxChunkLifetimeSec: 4.5,
  blastImpulseScale: 10.5,
  blastSpinScale: 2.8,
  minImpactSpeed: 2.5,
  kineticCrushBaseDamage: 34,
  maxCarvedCellsPerStep: 24,
  selfCollisionGraceSec: 0.35,
  impactDamageDecay: 0.6,
  impactEnergyPerCell: 0.35,
  impactRadius: 3.0,
  carveRadius: 2.0,
  contactDragFactor: 0.94,
  contactChipRadius: 2.2,
  shatterDurationSec: 0.38,
  debrisCapDesktop: 320,
  debrisCapMobile: 160,
  debrisBounce: 0.25,
  debrisBounceMin: 0.15,
  debrisBounceMax: 0.35,
  debrisFriction: 0.72,
  debrisFrictionMin: 0.62,
  debrisFrictionMax: 0.84,
  debrisSleepSec: 1.8,
  towerToppleMinCells: 400,
} as const);

export const PALETTE = Object.freeze({
  skyHex: 0xcfe9f0,
  groundHex: 0x4b5d67,
  rocketHex: 0xff7a3d,
  accentHex: 0x2fae7a,
  warningHex: 0xffc83d,
} as const);
