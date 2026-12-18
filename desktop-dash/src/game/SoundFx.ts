import type { AudioManager } from '@shell/audio';

type CueName =
  | 'jump'
  | 'doubleJump'
  | 'land'
  | 'slam'
  | 'spring'
  | 'boost'
  | 'checkmark'
  | 'nearMiss'
  | 'overdrive'
  | 'checkpoint'
  | 'death';

const MIN_COOLDOWN_MS = 40;
const COMBO_RESET_MS = 1500;
const MAX_COMBO_SEMITONES = 12;

/**
 * Procedural Web Audio synthesizer built on @shell/audio's AudioManager.
 * Enforces >= 40 ms per-cue cooldown and clamps rising checkmark combo pitch.
 */
export class SoundFx {
  private readonly lastPlayedMs = new Map<CueName, number>();
  private comboCount = 0;
  private lastCheckmarkMs = 0;

  constructor(private readonly audio: AudioManager) {}

  resetCombo(): void {
    this.comboCount = 0;
    this.lastCheckmarkMs = 0;
  }

  play(cue: CueName): void {
    if (this.audio.isMuted() || !this.audio.isUnlocked()) return;
    const ctx = this.audio.getContext();
    if (!ctx || ctx.state !== 'running') return;

    const nowMs = performance.now();
    const prev = this.lastPlayedMs.get(cue) ?? -Infinity;
    if (nowMs - prev < MIN_COOLDOWN_MS) return;
    this.lastPlayedMs.set(cue, nowMs);

    const t = ctx.currentTime;
    switch (cue) {
      case 'jump':
        this.sweep(ctx, t, 'triangle', 260, 440, 0.08, 0.08);
        break;
      case 'doubleJump':
        this.sweep(ctx, t, 'triangle', 380, 640, 0.09, 0.08);
        break;
      case 'land':
        this.sweep(ctx, t, 'sine', 160, 90, 0.06, 0.06);
        break;
      case 'slam':
        this.sweep(ctx, t, 'sawtooth', 220, 65, 0.12, 0.1);
        break;
      case 'spring':
        this.sweep(ctx, t, 'sine', 300, 780, 0.14, 0.09);
        break;
      case 'boost':
        this.sweep(ctx, t, 'sawtooth', 320, 680, 0.12, 0.07);
        break;
      case 'checkmark': {
        if (nowMs - this.lastCheckmarkMs > COMBO_RESET_MS) {
          this.comboCount = 0;
        }
        const semitones = Math.min(MAX_COMBO_SEMITONES, this.comboCount);
        this.comboCount += 1;
        this.lastCheckmarkMs = nowMs;
        const freq = 523.25 * Math.pow(2, semitones / 12);
        this.sweep(ctx, t, 'sine', freq, freq * 1.12, 0.09, 0.09);
        break;
      }
      case 'nearMiss':
        this.sweep(ctx, t, 'triangle', 620, 940, 0.09, 0.07);
        break;
      case 'overdrive':
        this.sweep(ctx, t, 'triangle', 440, 880, 0.18, 0.1);
        break;
      case 'checkpoint':
        this.sweep(ctx, t, 'sine', 523.25, 783.99, 0.18, 0.09);
        break;
      case 'death':
        this.sweep(ctx, t, 'sawtooth', 220, 75, 0.22, 0.11);
        break;
    }
  }

  private sweep(
    ctx: AudioContext,
    startTime: number,
    type: OscillatorType,
    f0: number,
    f1: number,
    duration: number,
    peakGain: number,
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }
}
