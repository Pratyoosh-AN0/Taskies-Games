/// <reference types="vite/client" />

interface ThreeGameDiagnostics {
  frame: number;
  elapsed: number;
  fixedSteps: number;
  paused: boolean;
  state: 'aiming' | 'rolling' | 'holed';
  strokes: number;
  ball: {
    x: number;
    z: number;
    vx: number;
    vz: number;
    speed: number;
    moving: boolean;
    holed: boolean;
  };
  aim: {
    active: boolean;
    directionX: number;
    directionZ: number;
    pull: number;
  };
  camera: {
    x: number;
    y: number;
    z: number;
  };
  course: {
    halfWidth: number;
    halfDepth: number;
    teeX: number;
    teeZ: number;
    cupX: number;
    cupZ: number;
  };
  perf: {
    fps: number;
    avgFrameMs: number;
    p95FrameMs: number;
  };
  renderer: {
    calls: number;
    triangles: number;
    geometries: number;
    textures: number;
  };
  canvas: {
    clientWidth: number;
    clientHeight: number;
    width: number;
    height: number;
    dpr: number;
  };
}

interface ThreeGameTestHooks {
  setState(name: string): { state: string };
  setPausedForScreenshot(paused: boolean): void;
  screenPointOf(worldX: number, worldZ: number): { x: number; y: number };
}

declare global {
  interface Window {
    __THREE_GAME_DIAGNOSTICS__?: ThreeGameDiagnostics;
    __THREE_GAME_TEST_HOOKS__?: ThreeGameTestHooks;
  }
}

export {};
