import { AudioManager } from '@shell/audio';
import type { SafeStorage } from '@shell/headless';
import { Haptics } from '@shell/platform';
import type { ContactMode } from '../sim/SurfSim';

const CUE_COOLDOWN_MS = 45;

export class SoundFx {
  private readonly audio: AudioManager;
  private readonly haptics: Haptics;

  private compressor: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private railOsc: OscillatorNode | null = null;
  private railGain: GainNode | null = null;
  private graphReady = false;
  private silenced = false;

  private readonly lastCueTime = new Map<string, number>();

  constructor(storage: SafeStorage) {
    this.audio = new AudioManager({
      storage,
      muteStorageKey: 'sky-surf:v1:muted',
    });
    this.haptics = new Haptics({
      storage,
      storageKey: 'sky-surf:v1:haptics',
    });
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  toggleMute(): boolean {
    const muted = this.audio.toggleMuted();
    if (muted) {
      this.silenceHum();
    }
    return muted;
  }

  isHapticsEnabled(): boolean {
    return this.haptics.isEnabled();
  }

  toggleHaptics(): boolean {
    return this.haptics.toggle();
  }

  setSilenced(silenced: boolean): void {
    this.silenced = silenced;
    if (silenced) {
      this.silenceHum();
    }
  }

  silenceHum(): void {
    const ctx = this.audio.getContext();
    if (!ctx || !this.graphReady || !this.windGain || !this.railGain) return;
    const now = ctx.currentTime;
    this.windGain.gain.cancelScheduledValues(now);
    this.windGain.gain.setTargetAtTime(0, now, 0.03);
    this.railGain.gain.cancelScheduledValues(now);
    this.railGain.gain.setTargetAtTime(0, now, 0.03);
  }

  updateContinuous(speedUnits: number, contactMode: ContactMode, finished: boolean): void {
    if (this.audio.isMuted() || this.silenced || finished) {
      this.silenceHum();
      return;
    }
    const ctx = this.ensureGraph();
    if (!ctx || !this.windGain || !this.windFilter || !this.railGain || !this.railOsc) return;

    const now = ctx.currentTime;
    const speedT = Math.max(0, Math.min(1, (speedUnits - 250) / 1100));
    const targetWind = speedT * 0.14;
    const targetCutoff = 320 + speedT * 1800;

    this.windGain.gain.setTargetAtTime(targetWind, now, 0.06);
    this.windFilter.frequency.setTargetAtTime(targetCutoff, now, 0.06);

    const targetRail = contactMode === 'surf' ? 0.035 + speedT * 0.055 : 0;
    this.railGain.gain.setTargetAtTime(targetRail, now, 0.04);
    this.railOsc.frequency.setTargetAtTime(110 + speedT * 190, now, 0.05);
  }

  playHop(): void {
    this.haptics.vibrate(12);
    if (!this.canPlayCue('hop')) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.09);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  playTouchdown(): void {
    if (!this.canPlayCue('touchdown')) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.08);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playBoost(): void {
    this.haptics.vibrate([18, 20, 24]);
    if (!this.canPlayCue('boost')) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    for (const [idx, freq] of [330, 495, 660].entries()) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + idx * 0.025);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.24);
      gain.gain.setValueAtTime(0.07, now + idx * 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + idx * 0.025);
      osc.stop(now + 0.28);
    }
  }

  playSplit(ahead: boolean): void {
    this.haptics.vibrate(16);
    if (!this.canPlayCue('split')) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const notes = ahead ? [587.33, 880] : [440, 392];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      gain.gain.setValueAtTime(0.13, now + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.16);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 0.18);
    });
  }

  playFinish(isNewPb: boolean): void {
    this.haptics.vibrate(isNewPb ? [30, 40, 45] : 25);
    if (!this.canPlayCue('finish')) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const notes = isNewPb ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      gain.gain.setValueAtTime(0.14, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.35);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.38);
    });
  }

  playReset(): void {
    if (!this.canPlayCue('reset')) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.05);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playMilestone(tierIndex: number): void {
    if (!this.canPlayCue('milestone')) return;
    const ctx = this.ensureGraph();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const baseFreq = 523.25 + tierIndex * 130;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.14);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  dispose(): void {
    this.silenceHum();
    if (this.railOsc) {
      try {
        this.railOsc.stop();
      } catch {
        // Ignore already stopped
      }
    }
    this.audio.dispose();
  }

  private canPlayCue(name: string): boolean {
    if (this.audio.isMuted() || this.silenced) return false;
    const now = performance.now();
    const prev = this.lastCueTime.get(name) ?? -Infinity;
    if (now - prev < CUE_COOLDOWN_MS) return false;
    this.lastCueTime.set(name, now);
    return true;
  }

  private ensureGraph(): AudioContext | null {
    const ctx = this.audio.getContext();
    if (!ctx || ctx.state !== 'running') return null;

    if (!this.graphReady) {
      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -18;
      this.compressor.knee.value = 18;
      this.compressor.ratio.value = 6;
      this.compressor.connect(ctx.destination);

      this.masterGain = ctx.createGain();
      this.masterGain.gain.value = 0.85;
      this.masterGain.connect(this.compressor);

      // Looping white-noise buffer for wind
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      this.windFilter = ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.value = 450;
      this.windFilter.Q.value = 1.4;

      this.windGain = ctx.createGain();
      this.windGain.gain.value = 0;

      noise.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.masterGain);
      noise.start();

      // Subtle rail hum oscillator
      this.railOsc = ctx.createOscillator();
      this.railOsc.type = 'triangle';
      this.railOsc.frequency.value = 120;
      this.railGain = ctx.createGain();
      this.railGain.gain.value = 0;
      this.railOsc.connect(this.railGain);
      this.railGain.connect(this.masterGain);
      this.railOsc.start();

      this.graphReady = true;
    }

    return ctx;
  }
}
