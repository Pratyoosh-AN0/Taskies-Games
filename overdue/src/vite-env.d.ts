/// <reference types="vite/client" />
interface Window {
  __OVERDUE__?: {
    sim: import('./sim/ClimbSim').ClimbSim;
    stats(): { height: number; best: number; falls: number; time: number; calls: number; triangles: number; fps: number; state: string };
    teleport(x: number, y: number): void;
    play(moves: number[], until?: number): void;
    freeze(on: boolean): void;
  };
}
