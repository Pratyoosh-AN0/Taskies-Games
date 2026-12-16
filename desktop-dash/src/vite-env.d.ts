/// <reference types="vite/client" />

interface ThreeGameDiagnostics {
  frame: number;
  elapsed: number;
  fixedSteps: number;
  paused: boolean;
  player: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    boostVx: number;
    grounded: boolean;
    airJumpsLeft: number;
    coyoteTimer: number;
    bufferTimer: number;
    jumpCutApplied: boolean;
    slamming: boolean;
    justSlammed: boolean;
  };
  input: {
    jumpHeld: boolean;
    slamHeld: boolean;
  };
  camera: {
    x: number;
    baseX: number;
    y: number;
    z: number;
    lead: number;
    leadTarget: number;
  };
  world: {
    centerX: number;
    seamSpacing: number;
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
}

declare global {
  interface Window {
    __THREE_GAME_DIAGNOSTICS__?: ThreeGameDiagnostics;
    __THREE_GAME_TEST_HOOKS__?: ThreeGameTestHooks;
  }
}

export {};
