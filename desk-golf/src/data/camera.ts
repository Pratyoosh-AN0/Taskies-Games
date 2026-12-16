export const CAMERA = {
  fov: 45,
  near: 0.1,
  far: 100,
  position: { x: 0, y: 12, z: 9 },
  target: { x: 0, y: 0, z: 0 },
} as const;

export type CameraConfig = typeof CAMERA;
