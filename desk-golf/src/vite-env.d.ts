/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

export type DeskGolfMode = 'infinite' | 'course' | 'survival' | 'daily';

interface ThreeGameDiagnostics {
  frame: number;
  elapsed: number;
  fixedSteps: number;
  loadingComplete: boolean;
  muted: boolean;
  hapticsEnabled: boolean;
  paused: boolean;
  mode: DeskGolfMode;
  state: 'aiming' | 'rolling' | 'holed';
  strokes: number;
  holeIndex: number;
  holeCount: number;
  holeName: string;
  par: number;
  stars: number;
  runSeed: number;
  holeArchetype: string;
  holeFingerprint: string;
  wallCount: number;
  obstacleSummary: string;
  inkResets: number;
  inSticky: boolean;
  inRamp: boolean;
  simTime: number;
  timeScale: number;
  sinking: boolean;
  cameraMode: 'follow' | 'overview';
  themeId: string;
  biomeTour: boolean;
  scorecardOpen: boolean;
  modesOpen: boolean;
  survivalBank: number;
  survivalCleared: number;
  survivalBest: number;
  survivalGameOver: boolean;
  dailyDateKey: string;
  dailyLocked: boolean;
  ghostActive: boolean;
  totalStrokes: number;
  totalPar: number;
  totalStars: number;
  ball: {
    x: number;
    y: number;
    z: number;
    vx: number;
    vz: number;
    speed: number;
    moving: boolean;
    holed: boolean;
  };
  aim: {
    active: boolean;
    inDeadZone: boolean;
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
  loadHole(index: number): void;
  openScorecard(open: boolean): void;
  startMode(mode: DeskGolfMode, dateKey?: string): void;
  toggleCamera(): 'follow' | 'overview';
  setTheme(id: string): void;
  skipIntro(): void;
  nextRandomHole(): void;
  /** Rolls the ball into the cup as one stroke. */
  sinkBall(): void;
  /** A shot without the pointer. Returns false unless the game is waiting for a shot. */
  shoot(dirX: number, dirZ: number, speed: number, club?: 'putter' | 'chip'): boolean;
  ballOnScreen(): { x: number; y: number };
  getModeState(): {
    mode: DeskGolfMode;
    survivalBank: number;
    survivalCleared: number;
    survivalGameOver: boolean;
    dailyDateKey: string;
    dailyLocked: boolean;
  };
}

declare global {
  interface Window {
    __THREE_GAME_DIAGNOSTICS__?: ThreeGameDiagnostics;
    __THREE_GAME_TEST_HOOKS__?: ThreeGameTestHooks;
  }
}

export {};
