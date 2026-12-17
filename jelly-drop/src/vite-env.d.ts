/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare global {
  interface JellyStats {
    runsPlayed: number;
    totalMerges: number;
    totalSupernovas: number;
    lifetimeBestScore: number;
    dailyBestScore: number;
    highestLevel: number;
  }

  interface JellyDiagnostics {
  frame: number;
  state: 'playing' | 'paused' | 'dead';
  paused: boolean;
  loadingDone: boolean;
  muted: boolean;
  audioInitialized: boolean;
  audioUnlocked: boolean;
  hapticsEnabled: boolean;
  score: number;
  bestScore: number;
  dailyBestScore: number;
  dailyMode: boolean;
  seed: number;
  selectedSet: string;
  unlockedSets: string[];
  stats: JellyStats;
  highestLevel: number;
  blobCount: number;
  mergeCount: number;
  dropsCount: number;
  chainCount: number;
  shakesLeft: number;
  heldLevel: number;
  nextLevel: number;
  heldX: number;
  dangerTimer: number;
  geometries: number;
  textures: number;
  calls: number;
  dpr: number;
}

interface JellyTestHooks {
  reset(seed?: number): void;
  setHeldX(x: number): void;
  drop(): boolean;
  spawnBlob(level: number, x: number, y: number): void;
  simulate(seconds: number): void;
}

  interface Window {
    __JELLY_DIAGNOSTICS__?: JellyDiagnostics;
    __JELLY_HOOKS__?: JellyTestHooks;
  }
}

export {};
