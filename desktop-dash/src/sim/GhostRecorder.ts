import type { SafeStorage } from '@shell/headless';
import { CONTENT, STORAGE_KEYS } from '../data/content';

export interface GhostRecording {
  seed: number;
  distance: number;
  sampleEveryTicks: number;
  /** Flat interleaved [x0, y0, x1, y1, ...] at 15 Hz. */
  frames: number[];
}

function isGhostRecording(value: unknown): value is GhostRecording {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  if (typeof v.seed !== 'number' || !Number.isFinite(v.seed)) return false;
  if (typeof v.distance !== 'number' || !Number.isFinite(v.distance)) return false;
  if (typeof v.sampleEveryTicks !== 'number' || v.sampleEveryTicks < 1) return false;
  if (!Array.isArray(v.frames) || v.frames.length % 2 !== 0) return false;
  for (let i = 0; i < v.frames.length; i += 1) {
    if (typeof v.frames[i] !== 'number' || !Number.isFinite(v.frames[i])) return false;
  }
  return true;
}

/**
 * Records downsampled (x, y) keyframes (~15 Hz) paired with the run seed so
 * variable jumps, springboards, and seesaws replay without physics drift.
 */
export class GhostRecorder {
  private readonly recordedFrames: number[] = [];
  private playback: GhostRecording | null = null;
  private activeSeed = 0;
  private readonly outPos = { x: 0, y: 0, visible: false };

  constructor(private readonly storage: SafeStorage) {}

  startRun(seed: number): void {
    this.activeSeed = seed >>> 0;
    this.recordedFrames.length = 0;

    const saved = this.storage.getJson<GhostRecording | null>(
      STORAGE_KEYS.ghost,
      null,
      (v): v is GhostRecording | null => v === null || isGhostRecording(v),
    );
    this.playback =
      saved && saved.seed === this.activeSeed && saved.frames.length >= 2 ? saved : null;
  }

  recordTick(tickIndex: number, x: number, y: number): void {
    if (tickIndex % CONTENT.ghost.sampleEveryTicks !== 0) return;
    if (this.recordedFrames.length >= CONTENT.ghost.maxFrames * 2) return;
    this.recordedFrames.push(
      Math.round(x * 1000) / 1000,
      Math.round(y * 1000) / 1000,
    );
  }

  finishRun(distance: number): boolean {
    if (this.recordedFrames.length < 4) return false;
    if (this.playback && distance <= this.playback.distance) return false;

    const payload: GhostRecording = {
      seed: this.activeSeed,
      distance: Math.round(distance * 100) / 100,
      sampleEveryTicks: CONTENT.ghost.sampleEveryTicks,
      frames: this.recordedFrames.slice(),
    };
    this.storage.setJson(STORAGE_KEYS.ghost, payload);
    this.playback = payload;
    return true;
  }

  hasPlayback(): boolean {
    return this.playback !== null;
  }

  samplePlayback(tickIndex: number, alpha: number): { x: number; y: number; visible: boolean } {
    const pb = this.playback;
    if (!pb || pb.frames.length < 2) {
      this.outPos.visible = false;
      return this.outPos;
    }

    const exactSample = (tickIndex + alpha) / pb.sampleEveryTicks;
    const maxSampleIdx = pb.frames.length / 2 - 1;
    if (exactSample >= maxSampleIdx) {
      this.outPos.visible = false;
      return this.outPos;
    }

    const i0 = Math.max(0, Math.floor(exactSample));
    const i1 = Math.min(maxSampleIdx, i0 + 1);
    const frac = exactSample - i0;
    const x0 = pb.frames[i0 * 2];
    const y0 = pb.frames[i0 * 2 + 1];
    const x1 = pb.frames[i1 * 2];
    const y1 = pb.frames[i1 * 2 + 1];

    this.outPos.x = x0 + (x1 - x0) * frac;
    this.outPos.y = y0 + (y1 - y0) * frac;
    this.outPos.visible = true;
    return this.outPos;
  }
}
