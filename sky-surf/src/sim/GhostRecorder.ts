import type { SafeStorage } from '@shell/headless';

export interface GhostSample {
  x: number;
  y: number;
  z: number;
  yaw: number;
}

const SAMPLE_INTERVAL_SEC = 0.05; // 20 Hz
const MAX_FRAMES = 3600; // 180 seconds
const STRIDE = 5; // t, x, y, z, yaw
const QUANT_SCALE = 100;
const CUSTOM_LRU_KEY = 'sky-surf:v1:ghost-lru';
const MAX_CUSTOM_GHOSTS = 5;

function lerpAngle(a: number, b: number, t: number): number {
  let diff = b - a;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

function isFlatIntArray(value: unknown): value is number[] {
  if (!Array.isArray(value)) return false;
  if (value.length % STRIDE !== 0) return false;
  for (let i = 0; i < Math.min(value.length, STRIDE * 4); i += 1) {
    if (typeof value[i] !== 'number' || !Number.isFinite(value[i])) return false;
  }
  return true;
}

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((item) => typeof item === 'string');
}

export class GhostRecorder {
  private readonly storageKey: string;
  private readonly courseId: string;
  private recording: number[] = [];
  private pbFrames: number[] = [];
  private nextSampleTime = 0;
  private enabled = true;

  constructor(
    private readonly storage: SafeStorage,
    courseId: string,
    enabled = true,
  ) {
    this.courseId = courseId;
    this.enabled = enabled;
    this.storageKey = `sky-surf:v1:ghost:${courseId}`;
    this.pbFrames = enabled
      ? this.storage.getJson<number[]>(this.storageKey, [], isFlatIntArray)
      : [];
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  hasGhost(): boolean {
    return this.enabled && this.pbFrames.length >= STRIDE;
  }

  getPbFrameCount(): number {
    return Math.floor(this.pbFrames.length / STRIDE);
  }

  getRecordingFrameCount(): number {
    return Math.floor(this.recording.length / STRIDE);
  }

  resetRecording(): void {
    this.recording.length = 0;
    this.nextSampleTime = 0;
  }

  recordFrame(timeSec: number, x: number, y: number, z: number, yaw: number): void {
    if (!this.enabled) return;
    if (this.recording.length >= MAX_FRAMES * STRIDE) return;
    if (timeSec + 1e-6 < this.nextSampleTime) return;
    this.nextSampleTime = timeSec + SAMPLE_INTERVAL_SEC;
    this.recording.push(
      Math.round(timeSec * QUANT_SCALE),
      Math.round(x * QUANT_SCALE),
      Math.round(y * QUANT_SCALE),
      Math.round(z * QUANT_SCALE),
      Math.round(yaw * QUANT_SCALE),
    );
  }

  commitIfPb(): boolean {
    if (!this.enabled || this.recording.length < STRIDE) return false;
    this.pbFrames = this.recording.slice();
    try {
      this.storage.setJson(this.storageKey, this.pbFrames);
      if (this.courseId.startsWith('custom-')) {
        this.enforceCustomLru(this.storageKey);
      }
    } catch {
      // Ignore quota exceeded errors gracefully
    }
    return true;
  }

  private enforceCustomLru(activeKey: string): void {
    const lru = this.storage.getJson<string[]>(CUSTOM_LRU_KEY, [], isStringArray);
    const filtered = lru.filter((k) => k !== activeKey);
    filtered.push(activeKey);
    while (filtered.length > MAX_CUSTOM_GHOSTS) {
      const oldest = filtered.shift();
      if (oldest) {
        this.storage.setJson(oldest, []);
      }
    }
    this.storage.setJson(CUSTOM_LRU_KEY, filtered);
  }

  sampleAt(timeSec: number): GhostSample | null {
    if (!this.enabled) return null;
    const count = Math.floor(this.pbFrames.length / STRIDE);
    if (count === 0) return null;

    const targetQ = timeSec * QUANT_SCALE;
    if (targetQ <= this.pbFrames[0]) {
      return {
        x: this.pbFrames[1] / QUANT_SCALE,
        y: this.pbFrames[2] / QUANT_SCALE,
        z: this.pbFrames[3] / QUANT_SCALE,
        yaw: this.pbFrames[4] / QUANT_SCALE,
      };
    }

    const lastBase = (count - 1) * STRIDE;
    if (targetQ >= this.pbFrames[lastBase]) {
      return {
        x: this.pbFrames[lastBase + 1] / QUANT_SCALE,
        y: this.pbFrames[lastBase + 2] / QUANT_SCALE,
        z: this.pbFrames[lastBase + 3] / QUANT_SCALE,
        yaw: this.pbFrames[lastBase + 4] / QUANT_SCALE,
      };
    }

    let lo = 0;
    let hi = count - 1;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (this.pbFrames[mid * STRIDE] <= targetQ) {
        lo = mid;
      } else {
        hi = mid;
      }
    }

    const aBase = lo * STRIDE;
    const bBase = hi * STRIDE;
    const t0 = this.pbFrames[aBase];
    const t1 = this.pbFrames[bBase];
    const alpha = t1 > t0 ? (targetQ - t0) / (t1 - t0) : 0;

    const ax = this.pbFrames[aBase + 1] / QUANT_SCALE;
    const ay = this.pbFrames[aBase + 2] / QUANT_SCALE;
    const az = this.pbFrames[aBase + 3] / QUANT_SCALE;
    const ayaw = this.pbFrames[aBase + 4] / QUANT_SCALE;

    const bx = this.pbFrames[bBase + 1] / QUANT_SCALE;
    const by = this.pbFrames[bBase + 2] / QUANT_SCALE;
    const bz = this.pbFrames[bBase + 3] / QUANT_SCALE;
    const byaw = this.pbFrames[bBase + 4] / QUANT_SCALE;

    return {
      x: ax + (bx - ax) * alpha,
      y: ay + (by - ay) * alpha,
      z: az + (bz - az) * alpha,
      yaw: lerpAngle(ayaw, byaw, alpha),
    };
  }
}
