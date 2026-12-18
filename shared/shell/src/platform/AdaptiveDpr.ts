export interface AdaptiveDprOptions {
  maxDpr?: number;
  minDpr?: number;
  stepDownFps?: number;
  stepUpFps?: number;
  dropHoldSec?: number;
  riseHoldSec?: number;
  cooldownSec?: number;
}

/**
 * Hysteresis + cooldown DPR scaler capped at 2. Suspends sampling when paused
 * and clears its rolling window on resume.
 */
export class AdaptiveDpr {
  private readonly maxDprCap: number;
  private readonly minDpr: number;
  private readonly stepDownFps: number;
  private readonly stepUpFps: number;
  private readonly dropHoldSec: number;
  private readonly riseHoldSec: number;
  private readonly cooldownSec: number;

  private currentMaxDpr: number;
  private suspended = false;
  private lowFpsTimer = 0;
  private highFpsTimer = 0;
  private cooldownTimer = 0;

  constructor(options: AdaptiveDprOptions = {}) {
    this.maxDprCap = options.maxDpr ?? 2;
    this.minDpr = options.minDpr ?? 1;
    this.stepDownFps = options.stepDownFps ?? 45;
    this.stepUpFps = options.stepUpFps ?? 57;
    this.dropHoldSec = options.dropHoldSec ?? 2.5;
    this.riseHoldSec = options.riseHoldSec ?? 8.0;
    this.cooldownSec = options.cooldownSec ?? 4.0;
    this.currentMaxDpr = this.maxDprCap;
  }

  getMaxDpr(): number {
    return this.currentMaxDpr;
  }

  setSuspended(suspended: boolean): void {
    if (this.suspended === suspended) return;
    this.suspended = suspended;
    this.lowFpsTimer = 0;
    this.highFpsTimer = 0;
  }

  /** Returns true if currentMaxDpr changed. */
  sample(fps: number, dtSeconds: number): boolean {
    if (this.suspended || !Number.isFinite(fps) || dtSeconds <= 0) return false;
    if (this.cooldownTimer > 0) {
      this.cooldownTimer = Math.max(0, this.cooldownTimer - dtSeconds);
      return false;
    }

    if (fps < this.stepDownFps) {
      this.lowFpsTimer += dtSeconds;
      this.highFpsTimer = 0;
      if (this.lowFpsTimer >= this.dropHoldSec && this.currentMaxDpr > this.minDpr) {
        this.currentMaxDpr = Math.max(this.minDpr, this.currentMaxDpr - 0.5);
        this.lowFpsTimer = 0;
        this.cooldownTimer = this.cooldownSec;
        return true;
      }
    } else if (fps >= this.stepUpFps) {
      this.highFpsTimer += dtSeconds;
      this.lowFpsTimer = 0;
      if (this.highFpsTimer >= this.riseHoldSec && this.currentMaxDpr < this.maxDprCap) {
        this.currentMaxDpr = Math.min(this.maxDprCap, this.currentMaxDpr + 0.5);
        this.highFpsTimer = 0;
        this.cooldownTimer = this.cooldownSec;
        return true;
      }
    } else {
      this.lowFpsTimer = 0;
      this.highFpsTimer = 0;
    }
    return false;
  }
}
