/// <reference types="vite/client" />

declare global {
  interface CityDiagnostics {
    frame: number;
    paused: boolean;
    pointerLocked: boolean;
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
    lastSolveMs: number;
    playerX: number;
    playerY: number;
    playerZ: number;
    calls: number;
    geometries: number;
    dpr: number;
  }

  interface CityTestHooks {
    reset(): void;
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
