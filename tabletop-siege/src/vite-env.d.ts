/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

import type { EnemyId } from './data/enemies';
import type { TutorialId } from './data/tutorials';

export type GameStateName = 'build' | 'wave' | 'won' | 'lost';

interface ThreeGameDiagnostics {
  frame: number;
  elapsed: number;
  screen: 'title' | 'playing';
  paused: boolean;
  tutorialPaused: boolean;
  activeTutorial: TutorialId | null;
  tutorialAnimating: boolean;
  showNudge: boolean;
  gameSpeed: 1 | 2;
  muted: boolean;
  bestStars: number;
  difficulty: number;
  endlessMode: boolean;
  endlessBestWave: number;
  mergePicking: boolean;
  dropInActive: boolean;
  dropInProgress: number;
  cakeSlicesVisible: number;
  audioUnlocked: boolean;
  activeVfxParticles: number;
  activeFlyingCoins: number;
  cameraShake: number;
  mobileLite: boolean;
  perf: {
    fps: number;
    avgFrameMs: number;
    p95FrameMs: number;
  };
  orientation: 'portrait' | 'landscape';
  runSeed: number;
  mapSignature: string;
  mapFallback: boolean;
  state: GameStateName;
  wave: number;
  totalWaves: number;
  wavePhase: 'awaitStart' | 'spawning' | 'clearing' | 'intermission' | 'countdown';
  countdownLeft: number;
  coins: number;
  lives: number;
  cakeHp: number;
  cakeMax: number;
  bossActive: boolean;
  bossId: EnemyId | null;
  bossName: string;
  bossHpFrac: number;
  visibleHealthBars: number;
  enemiesAlive: number;
  towers: number;
  pathCells: number;
  safePad: { top: number; bottom: number };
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
  /** Re-seed combat/gameplay RNG; all gameplay randomness flows through RunState. */
  seed(value: number): void | Promise<void>;
  /** Acknowledge after setup/assets are ready; throw for unknown states. */
  setState(name: string): { state: string } | Promise<{ state: string }>;
  /** Stop simulation/state transitions immediately; keep rendering. */
  setPausedForScreenshot(paused: boolean): void | Promise<void>;
  /** Stabilize ambient/idle visuals without requiring an unpaused simulation tick. */
  setReducedMotion(enabled: boolean): void | Promise<void>;
  /** Hide debug UI (lil-gui) before capturing. */
  hideDebugUi(hidden: boolean): void | Promise<void>;

  /** Dev-only helpers */
  startRun?(seed: number): void;
  setDifficulty?(difficulty: number): void;
  grantCoins?(amount: number): void;
  placeTower?(towerId: 'dart' | 'mortar' | 'frost' | 'tesla', c: number, r: number): number | null;
  upgradeTower?(id: number): boolean;
  chooseBranch?(id: number, branch: 'A' | 'B'): boolean;
  mergeTowers?(targetId: number, partnerId: number): boolean;
  sellTower?(id: number): number;
  continueEndless?(): boolean;
  skipDropIn?(): void;
  getBuildableTiles?(range?: number): { c: number; r: number; coverage: number }[];
  simulate?(seconds: number): void;
  jumpToWave?(wave: number): void;
  spawnStressTest?(enemyCount?: number): void;
  winRun?(livesLeft?: number): void;
  setTimeScale?(scale: number): void;
  tileScreenPosition?(c: number, r: number): { x: number; y: number };
}

declare global {
  interface Window {
    __THREE_GAME_DIAGNOSTICS__?: ThreeGameDiagnostics;
    __THREE_GAME_TEST_HOOKS__?: ThreeGameTestHooks;
  }
}
