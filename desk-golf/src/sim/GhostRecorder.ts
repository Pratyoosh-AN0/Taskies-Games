import { PHYSICS } from '../data/physics';

export class GhostRecorder {
  private readonly frames: number[] = [];
  private accumSec = 0;
  private readonly sampleInterval = 1 / PHYSICS.ghostSampleHz;

  reset(): void {
    this.frames.length = 0;
    this.accumSec = 0;
  }

  recordStep(dt: number, x: number, z: number, moving: boolean): void {
    if (!moving) return;
    if (this.frames.length >= PHYSICS.maxGhostPoints * 2) return;

    this.accumSec += dt;
    if (this.frames.length === 0 || this.accumSec >= this.sampleInterval) {
      if (this.accumSec >= this.sampleInterval) {
        this.accumSec -= this.sampleInterval;
      }
      this.frames.push(Math.round(x * 100), Math.round(z * 100));
    }
  }

  getFrames(): number[] {
    return this.frames.slice();
  }
}

export function sampleGhost(
  frames: readonly number[],
  elapsedSec: number,
): { x: number; z: number } | null {
  const count = Math.floor(frames.length / 2);
  if (count <= 0) return null;

  const exactIdx = Math.max(0, elapsedSec * PHYSICS.ghostSampleHz);
  const idx0 = Math.min(count - 1, Math.floor(exactIdx));
  const idx1 = Math.min(count - 1, idx0 + 1);
  const alpha = exactIdx - idx0;

  const x0 = frames[idx0 * 2] / 100;
  const z0 = frames[idx0 * 2 + 1] / 100;
  const x1 = frames[idx1 * 2] / 100;
  const z1 = frames[idx1 * 2 + 1] / 100;

  return {
    x: x0 + (x1 - x0) * alpha,
    z: z0 + (z1 - z0) * alpha,
  };
}
