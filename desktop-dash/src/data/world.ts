export const WORLD = {
  groundLevel: 0,
  groundWidth: 320,
  groundHeight: 0.5,
  groundDepth: 14,
  seamSpacing: 4,
  seamCount: 64,
  seamWidth: 0.08,
  seamHeight: 0.02,
  seamDepth: 13.6,

  // Phase 2 chunk course
  platformDepth: 8,
  padDepth: 1.6,
  /** Streaming window around the player (world units). */
  windowBehind: 24,
  windowAhead: 70,
  /** Preallocated runtime chunk records. */
  chunkPoolCapacity: 10,
  maxSurfacesPerChunk: 8,
  maxPadsPerChunk: 4,
  maxSeesawsPerChunk: 2,
  maxRollingPropsPerChunk: 2,
  maxHazardsPerChunk: 4,
  maxCheckmarksPerChunk: 10,
  /** Visible instance caps (per InstancedMesh). */
  solidCap: 96,
  movingCap: 16,
  crumbleCap: 32,
  springCap: 16,
  boostCap: 16,
  checkpointCap: 4,
  seesawCap: 12,
  rollingPropCap: 12,
  hazardCap: 24,
  checkmarkCap: 48,
} as const;
