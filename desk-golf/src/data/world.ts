export const WORLD = {
  halfWidth: 6,
  halfDepth: 4.5,
  feltThickness: 0.1,
  wallHeight: 0.35,
  wallThickness: 0.2,
  tee: { x: 0, z: 3.5 },
  cup: { x: 0, z: -3.5 },
  cupVisualRadius: 0.35,
} as const;

export type WorldConfig = typeof WORLD;
