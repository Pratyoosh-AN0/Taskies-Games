import type { TowerId } from '../data/towers';

const MAX_ACTIVE_VOICES = 14;

export class AudioSystem {
  private context: AudioContext | null = null;
  private unlocked = false;
  private muted = false;
  private activeVoices = 0;
  private lastFireAt = 0;
  private lastPopAt = 0;
  private lastCoinAt = 0;

  constructor() {
    const unlock = () => {
      void this.unlock();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  isUnlocked(): boolean {
    return this.unlocked;
  }

  async unlock(): Promise<void> {
    if (this.unlocked) return;
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    if (!this.context) {
      this.context = new AudioContextClass();
    }
    if (this.context.state === 'suspended') {
      try {
        await this.context.resume();
      } catch {
        // Browsers may reject outside direct gesture; mark ready on next gesture
      }
    }
    this.unlocked = true;
  }

  woodClick(rng: () => number): void {
    this.tone('triangle', 320 * (0.9 + rng() * 0.2), 180, 0.055, 0.06);
  }

  towerFire(towerId: TowerId, isOverload: boolean, rng: () => number): void {
    const now = performance.now();
    if (now - this.lastFireAt < 38) return;
    this.lastFireAt = now;
    const jitter = 0.94 + rng() * 0.12;

    if (towerId === 'dart') {
      this.tone('triangle', 680 * jitter, 420 * jitter, 0.06, 0.035);
    } else if (towerId === 'mortar') {
      this.tone('sine', 165 * jitter, 72, 0.16, 0.09);
    } else if (towerId === 'frost') {
      this.tone('sine', 960 * jitter, 1280 * jitter, 0.09, 0.04);
    } else {
      const f = isOverload ? 1120 : 860;
      this.tone('sawtooth', f * jitter, 440 * jitter, isOverload ? 0.13 : 0.08, 0.045);
    }
  }

  mortarImpact(isNapalm: boolean, rng: () => number): void {
    const jitter = 0.92 + rng() * 0.16;
    this.tone('sine', 120 * jitter, 42, 0.22, 0.11);
    if (isNapalm) {
      this.tone('sawtooth', 260 * jitter, 140, 0.18, 0.045);
    }
  }

  enemyPop(isBoss: boolean, rng: () => number): void {
    const now = performance.now();
    if (!isBoss && now - this.lastPopAt < 45) return;
    this.lastPopAt = now;
    const jitter = 0.92 + rng() * 0.16;
    if (isBoss) {
      this.tone('sawtooth', 220, 65, 0.38, 0.12);
      this.tone('triangle', 523, 784, 0.28, 0.09);
    } else {
      this.tone('triangle', 560 * jitter, 290 * jitter, 0.075, 0.045);
    }
  }

  coinClink(rng: () => number): void {
    const now = performance.now();
    if (now - this.lastCoinAt < 55) return;
    this.lastCoinAt = now;
    const jitter = 0.96 + rng() * 0.08;
    this.tone('sine', 1320 * jitter, 1760 * jitter, 0.08, 0.04);
  }

  upgradeChime(level: 2 | 3, rng: () => number): void {
    const base = level === 3 ? 660 : 520;
    const jitter = 0.98 + rng() * 0.04;
    this.tone('triangle', base * jitter, base * 1.25 * jitter, 0.14, 0.07);
  }

  mergeChord(rng: () => number): void {
    const j = 0.98 + rng() * 0.04;
    this.tone('triangle', 523.25 * j, 659.25 * j, 0.16, 0.07);
    this.tone('sine', 783.99 * j, 1046.5 * j, 0.22, 0.065);
  }

  sellClink(rng: () => number): void {
    this.tone('triangle', 420 * (0.95 + rng() * 0.1), 300, 0.11, 0.055);
  }

  cakeBite(rng: () => number): void {
    const j = 0.94 + rng() * 0.12;
    this.tone('sawtooth', 210 * j, 105, 0.2, 0.09);
  }

  waveHorn(isBossWave: boolean, rng: () => number): void {
    const j = 0.97 + rng() * 0.06;
    if (isBossWave) {
      this.tone('sawtooth', 196 * j, 293.66 * j, 0.3, 0.08);
    } else {
      this.tone('triangle', 440 * j, 554.37 * j, 0.16, 0.06);
    }
  }

  bossAbility(kind: 'hop' | 'summon', rng: () => number): void {
    const j = 0.95 + rng() * 0.1;
    if (kind === 'hop') {
      this.tone('sine', 280 * j, 520 * j, 0.14, 0.06);
    } else {
      this.tone('sawtooth', 330 * j, 220 * j, 0.2, 0.06);
    }
  }

  victoryFanfare(): void {
    this.tone('triangle', 523.25, 659.25, 0.22, 0.08);
    this.tone('triangle', 783.99, 1046.5, 0.34, 0.08);
  }

  defeatStinger(): void {
    this.tone('sawtooth', 246.94, 146.83, 0.36, 0.08);
  }

  blip(freq: number, rng: () => number): void {
    const pitch = freq * (0.95 + rng() * 0.1);
    this.tone('triangle', pitch, pitch * 0.85, 0.11, 0.06);
  }

  private tone(
    type: OscillatorType,
    freqStart: number,
    freqEnd: number,
    duration: number,
    peakGain: number,
  ): void {
    if (this.muted) return;
    if (!this.context || this.context.state !== 'running') return;
    if (this.activeVoices >= MAX_ACTIVE_VOICES) return;

    this.activeVoices += 1;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    const now = this.context.currentTime;

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(30, freqStart), now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain).connect(this.context.destination);
    osc.onended = () => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    };
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  dispose(): void {
    void this.context?.close();
    this.context = null;
  }
}
