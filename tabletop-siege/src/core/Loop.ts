const SAMPLE_CAP = 60;

export interface PerfMetrics {
  fps: number;
  avgFrameMs: number;
  p95FrameMs: number;
}

export class Loop {
  private frameId = 0;
  private lastTime = 0;
  private running = false;
  private readonly frameSamples = new Float32Array(SAMPLE_CAP);
  private readonly sortedScratch = new Float32Array(SAMPLE_CAP);
  private sampleHead = 0;
  private sampleCount = 0;

  constructor(
    private readonly update: (deltaSeconds: number, elapsedSeconds: number) => void,
    private readonly render: () => void,
  ) {}

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.frameId = requestAnimationFrame(this.tick);
  }

  stop(): void {
    this.running = false;
    cancelAnimationFrame(this.frameId);
  }

  getPerfMetrics(): PerfMetrics {
    if (this.sampleCount === 0) {
      return { fps: 60, avgFrameMs: 16.67, p95FrameMs: 16.67 };
    }
    let sum = 0;
    for (let i = 0; i < this.sampleCount; i += 1) {
      const v = this.frameSamples[i];
      sum += v;
      this.sortedScratch[i] = v;
    }
    const sub = this.sortedScratch.subarray(0, this.sampleCount);
    sub.sort();
    const avg = sum / this.sampleCount;
    const p95Idx = Math.min(this.sampleCount - 1, Math.floor(this.sampleCount * 0.95));
    return {
      fps: avg > 0 ? Math.round(1000 / avg) : 60,
      avgFrameMs: Math.round(avg * 100) / 100,
      p95FrameMs: Math.round(sub[p95Idx] * 100) / 100,
    };
  }

  private readonly tick = (time: number) => {
    if (!this.running) return;
    const rawMs = time - this.lastTime;
    this.frameSamples[this.sampleHead] = Math.min(Math.max(1, rawMs), 100);
    this.sampleHead = (this.sampleHead + 1) % SAMPLE_CAP;
    if (this.sampleCount < SAMPLE_CAP) this.sampleCount += 1;

    const deltaSeconds = Math.min(rawMs / 1000, 0.05);
    this.lastTime = time;
    this.update(deltaSeconds, time / 1000);
    this.render();
    this.frameId = requestAnimationFrame(this.tick);
  };
}
