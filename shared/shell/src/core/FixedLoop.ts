export interface FixedLoopOptions {
  fixedHz: number;
  maxFrameDeltaSeconds?: number;
  maxSubSteps?: number;
}

export interface PerfMetrics {
  fps: number;
  avgFrameMs: number;
  p95FrameMs: number;
}

const SAMPLE_CAP = 60;

/**
 * Fixed-timestep simulation loop with interpolated rendering.
 * The accumulator is advanced by scaled frame deltas and drained in fixed
 * steps. If a frame exceeds the substep cap, the remaining backlog is
 * discarded so the render alpha is always in [0, 1).
 */
export class FixedLoop {
  private readonly fixedStep: number;
  private readonly maxFrameDelta: number;
  private readonly maxSubSteps: number;
  private accumulator = 0;
  private timeScale = 1;
  private paused = false;
  private running = false;
  private lastTime = 0;
  private frameId = 0;
  private readonly frameSamples = new Float32Array(SAMPLE_CAP);
  private readonly sortedSamples = new Float32Array(SAMPLE_CAP);
  private sampleHead = 0;
  private sampleCount = 0;

  constructor(
    private readonly update: (fixedDt: number) => void,
    private readonly render: (alpha: number, rawFrameDt: number) => void,
    options: FixedLoopOptions,
  ) {
    if (!Number.isFinite(options.fixedHz) || options.fixedHz <= 0) {
      throw new Error('fixedHz must be a positive finite number');
    }
    const maxFrameDelta = options.maxFrameDeltaSeconds ?? 0.1;
    if (!Number.isFinite(maxFrameDelta) || maxFrameDelta <= 0) {
      throw new Error('maxFrameDeltaSeconds must be a positive finite number');
    }
    const maxSubSteps = Math.floor(options.maxSubSteps ?? 5);
    if (!Number.isFinite(maxSubSteps) || maxSubSteps < 1) {
      throw new Error('maxSubSteps must be at least 1');
    }
    this.fixedStep = 1 / options.fixedHz;
    this.maxFrameDelta = maxFrameDelta;
    this.maxSubSteps = maxSubSteps;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.paused = false;
    this.accumulator = 0;
    this.lastTime = performance.now();
    this.frameId = requestAnimationFrame(this.tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frameId);
  }

  pause(): void {
    this.paused = true;
  }

  resume(): void {
    if (!this.paused) return;
    this.paused = false;
    this.accumulator = 0;
    this.lastTime = performance.now();
  }

  setTimeScale(scale: number): void {
    if (!Number.isFinite(scale) || scale < 0) return;
    this.timeScale = scale;
  }

  isPaused(): boolean {
    return this.paused;
  }

  /**
   * Deterministic core used by the rAF tick and by unit tests.
   * Always invokes the render callback with alpha in [0, 1).
   */
  advanceFrame(deltaSeconds: number): void {
    const rawDt = Number.isFinite(deltaSeconds)
      ? Math.min(Math.max(deltaSeconds, 0), this.maxFrameDelta)
      : 0;

    this.recordFrameSample(rawDt);

    let alpha = 0;
    if (!this.paused) {
      this.accumulator += rawDt * this.timeScale;
      let steps = 0;
      while (this.accumulator >= this.fixedStep && steps < this.maxSubSteps) {
        this.update(this.fixedStep);
        this.accumulator -= this.fixedStep;
        steps += 1;
      }
      // Cap overflow: drop the whole-step backlog rather than spiral.
      if (this.accumulator >= this.fixedStep) {
        this.accumulator = 0;
      }
      alpha = this.accumulator / this.fixedStep;
      if (!(alpha >= 0 && alpha < 1)) {
        this.accumulator = 0;
        alpha = 0;
      }
    } else {
      alpha = this.accumulator / this.fixedStep;
      if (!(alpha >= 0 && alpha < 1)) {
        alpha = 0;
      }
    }

    this.render(alpha, rawDt);
  }

  getPerfMetrics(): PerfMetrics {
    if (this.sampleCount === 0) {
      return { fps: 60, avgFrameMs: 16.67, p95FrameMs: 16.67 };
    }
    let sum = 0;
    for (let i = 0; i < this.sampleCount; i += 1) {
      const value = this.frameSamples[i];
      sum += value;
      this.sortedSamples[i] = value;
    }
    const sorted = this.sortedSamples.subarray(0, this.sampleCount);
    sorted.sort();
    const avg = sum / this.sampleCount;
    const p95Index = Math.min(this.sampleCount - 1, Math.floor(this.sampleCount * 0.95));
    return {
      fps: avg > 0 ? Math.round(1000 / avg) : 60,
      avgFrameMs: Math.round(avg * 100) / 100,
      p95FrameMs: Math.round(sorted[p95Index] * 100) / 100,
    };
  }

  private recordFrameSample(deltaSeconds: number): void {
    const frameMs = Math.min(Math.max(deltaSeconds * 1000, 1), 100);
    this.frameSamples[this.sampleHead] = frameMs;
    this.sampleHead = (this.sampleHead + 1) % SAMPLE_CAP;
    if (this.sampleCount < SAMPLE_CAP) {
      this.sampleCount += 1;
    }
  }

  private readonly tick = (time: number) => {
    if (!this.running) return;
    const rawDt = (time - this.lastTime) / 1000;
    this.lastTime = time;
    this.advanceFrame(rawDt);
    this.frameId = requestAnimationFrame(this.tick);
  };
}
