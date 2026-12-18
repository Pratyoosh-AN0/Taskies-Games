/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

interface ThreeGameDiagnostics {
  frame: number;
  elapsed: number;
  fixedSteps: number;
  paused: boolean;
  pauseReasons: string[];
  portraitPaused: boolean;
  loadingComplete: boolean;
  audioUnlocked: boolean;
  muted: boolean;
  hapticsEnabled: boolean;
  mode: 'flat' | 'course';
  flowState: 'playing' | 'paused' | 'dead';
  seed: number;
  dailyMode: boolean;
  dailyDateKey: string;
  deathReason: 'pit' | 'wall' | 'error-popup' | 'loading-circle' | 'swinging-cursor' | null;
  secondWindCharge: boolean;
  secondWindCount: number;
  activeChunks: number;
  poolActive: number;
  poolCapacity: number;
  lastRestartMs: number | null;
  score: number;
  distance: number;
  bestDistance: number;
  checkmarks: number;
  totalCheckmarks: number;
  flowMultiplier: number;
  nearMissCount: number;
  overdriveCharge: number;
  overdriveActive: boolean;
  ghostActive: boolean;
  slowMoActive: boolean;
  selectedSkin: string;
  cameraShakeOffset: { x: number; y: number };
  debugPanelOpen: boolean;
  dailyGoals: Array<{ id: string; label: string; progress: number; target: number; completed: boolean }>;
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
  setSeed?(seed: number): void;
  forceDeath?(reason?: 'pit' | 'wall' | 'error-popup' | 'loading-circle' | 'swinging-cursor'): void;
  teleportToCheckpoint?(): { x: number; y: number; hasSecondWindCharge: boolean };
}

declare global {
  interface Window {
    __THREE_GAME_DIAGNOSTICS__?: ThreeGameDiagnostics;
    __THREE_GAME_TEST_HOOKS__?: ThreeGameTestHooks;
  }
}

export {};
