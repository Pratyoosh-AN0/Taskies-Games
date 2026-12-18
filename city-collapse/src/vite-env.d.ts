/// <reference types="vite/client" />
import type { ToolId } from '../data/tools';

declare global {
  interface CityDiagnostics {
    frame: number;
    paused: boolean;
    portraitPaused: boolean;
    pointerLocked: boolean;
    isMobile: boolean;
    seed: number;
    isDaily: boolean;
    cityHash: number;
    activeBuildings: number;
    propCount: number;
    rebuildMs: number;
    toolId: string;
    toolName: string;
    toolCount: number;
    unlockedTools: string[];
    activeThrowables: number;
    activeBurningCells: number;
    maxBurningCells: number;
    activeRockets: number;
    activeNpcs: number;
    activeRagdolls: number;
    viewmodelActive: boolean;
    slowMoActive: boolean;
    hitStopActive: boolean;
    sledgeCharge: number;
    timeLeftSec: number;
    score: number;
    meterScore: number;
    comboMult: number;
    demolitionPct: number;
    stars: number;
    nextStarPctRemaining: number;
    bestScore: number;
    totalStars: number;
    resultsVisible: boolean;
    muted: boolean;
    solidCells: number;
    exposedCells: number;
    exposedCellCount: number;
    staticInstanceCount: number;
    activeChunks: number;
    debrisCount: number;
    toppleCount: number;
    towerACells: number;
    towerBCells: number;
    towerBCellsDestroyed: number;
    towerBLoadBearingDestroyed: number;
    towerBChunksSpawned: number;
    lastSolveMs: number;
    playerX: number;
    playerY: number;
    playerZ: number;
    calls: number;
    geometries: number;
    textures: number;
    dpr: number;
  }

  interface CityTestHooks {
    reset(): void;
    rebuildCity(seed: number, isMobile?: boolean): number;
    loadSeed(seed: number): number;
    startDaily(): number;
    getNpcSpawnHash(): number;
    cutTallestTower(): number;
    setPlayerPose(x: number, y: number, z: number, yaw: number, pitch: number): void;
    selectTool(id: ToolId): boolean;
    fire(chargeNorm?: number): boolean;
    beginCharge(): void;
    releaseCharge(): boolean;
    setFlameStreaming(active: boolean): void;
    cutTowerBase(buildingIndex: number, minLocalX: number, maxLocalX: number, maxLocalY: number): number;
    simulate(seconds: number): void;
    setTimeLeft(seconds: number): void;
  }

  interface Window {
    __CITY_DIAGNOSTICS__?: CityDiagnostics;
    __CITY_HOOKS__?: CityTestHooks;
  }
}

export {};
