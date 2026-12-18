/// <reference types="vite/client" />

declare global {
  interface CityDiagnostics {
    frame: number;
    paused: boolean;
    pointerLocked: boolean;
    isMobile: boolean;
    seed: number;
    cityHash: number;
    activeBuildings: number;
    propCount: number;
    rebuildMs: number;
    toolId: string;
    toolName: string;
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
    cutTallestTower(): number;
    setPlayerPose(x: number, y: number, z: number, yaw: number, pitch: number): void;
    selectTool(id: 'sledgehammer' | 'rpg'): void;
    fire(): boolean;
    cutTowerBase(buildingIndex: number, minLocalX: number, maxLocalX: number, maxLocalY: number): number;
    simulate(seconds: number): void;
  }

  interface Window {
    __CITY_DIAGNOSTICS__?: CityDiagnostics;
    __CITY_HOOKS__?: CityTestHooks;
  }
}

export {};
