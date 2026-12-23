/// <reference types="vite/client" />
interface Window {
  __TANKS__?: {
    readonly sim: import('./sim/TankSim').TankSim;
    state(): string;
    start(level?: import('./data/tuning').Difficulty, tank?: string): void;
    settle(): void;
    shoot(angle: number, power: number, weapon?: string): void;
    stats(): { aspect: number; view: { x: number; y: number; half: number }; goal: { x: number; y: number; half: number }; calls: number; triangles: number; fps: number };
  };
}
