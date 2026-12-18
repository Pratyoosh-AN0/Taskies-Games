/**
 * Layered procedural Web Audio synthesizer with DynamicsCompressorNode master bus,
 * 16-voice cap, pre-baked white-noise buffer, and >= 35 ms per-cue cooldowns.
 */
export class SoundFx {
  private ctx: AudioContext | null = null;
  private masterBus: DynamicsCompressorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  muted = false;
  private activeVoices = 0;
  private readonly lastCueMs = new Map<string, number>();

  unlock(): void {
    if (this.muted) return;
    try {
      if (!this.ctx) {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return;
        this.ctx = new Ctor();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-14, this.ctx.currentTime);
        comp.knee.setValueAtTime(18, this.ctx.currentTime);
        comp.ratio.setValueAtTime(8, this.ctx.currentTime);
        comp.attack.setValueAtTime(0.003, this.ctx.currentTime);
        comp.release.setValueAtTime(0.15, this.ctx.currentTime);
        comp.connect(this.ctx.destination);
        this.masterBus = comp;

        // Pre-bake 1.0s white-noise buffer once (zero per-cue allocations)
        const len = Math.floor(this.ctx.sampleRate * 1.0);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i += 1) {
          data[i] = Math.random() * 2 - 1;
        }
        this.noiseBuffer = buf;
      }
      const state = this.ctx.state as string;
      if (state === 'suspended' || state === 'interrupted') {
        void this.ctx.resume().catch(() => {});
      }
    } catch {
      // Ignore restricted mobile webviews
    }
  }

  isUnlocked(): boolean {
    return this.ctx !== null && this.ctx.state === 'running';
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
  }

  private canPlay(cue: string, cooldownMs = 40): boolean {
    if (this.muted || !this.ctx || !this.masterBus || this.ctx.state !== 'running') return false;
    if (this.activeVoices >= 16) return false;
    const now = performance.now();
    const prev = this.lastCueMs.get(cue) ?? 0;
    if (now - prev < cooldownMs) return false;
    this.lastCueMs.set(cue, now);
    return true;
  }

  private trackVoice(node: AudioScheduledSourceNode): void {
    this.activeVoices += 1;
    node.onended = () => {
      this.activeVoices = Math.max(0, this.activeVoices - 1);
    };
  }

  private playNoiseBurst(
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    durSec: number,
    vol: number,
  ): void {
    if (!this.ctx || !this.masterBus || !this.noiseBuffer || this.activeVoices >= 16) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freqStart, t);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + durSec);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + durSec);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterBus);
    this.trackVoice(src);
    src.start(t);
    src.stop(t + durSec + 0.01);
  }

  playHit(intensity = 1): void {
    if (!this.canPlay('hit', 40)) return;
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140 + intensity * 40, t);
    osc.frequency.exponentialRampToValueAtTime(50, t + 0.09);
    gain.gain.setValueAtTime(0.16, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
    osc.connect(gain);
    gain.connect(this.masterBus!);
    this.trackVoice(osc);
    osc.start(t);
    osc.stop(t + 0.1);

    // Crisp shatter/crunch noise layer
    this.playNoiseBurst('bandpass', 2400, 900, 0.08, 0.11);
  }

  playClink(): void {
    if (!this.canPlay('clink', 45)) return;
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1240, t);
    osc.frequency.exponentialRampToValueAtTime(780, t + 0.07);
    gain.gain.setValueAtTime(0.09, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
    osc.connect(gain);
    gain.connect(this.masterBus!);
    this.trackVoice(osc);
    osc.start(t);
    osc.stop(t + 0.08);
  }

  playExplosion(): void {
    if (!this.canPlay('explosion', 45)) return;
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(95, t);
    osc.frequency.exponentialRampToValueAtTime(24, t + 0.34);
    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    osc.connect(gain);
    gain.connect(this.masterBus!);
    this.trackVoice(osc);
    osc.start(t);
    osc.stop(t + 0.36);

    // Layered explosion crackle
    this.playNoiseBurst('lowpass', 1600, 140, 0.32, 0.24);
  }

  playGroan(): void {
    if (!this.canPlay('groan', 260)) return;
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(68, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.42);
    gain.gain.setValueAtTime(0.14, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
    osc.connect(gain);
    gain.connect(this.masterBus!);
    this.trackVoice(osc);
    osc.start(t);
    osc.stop(t + 0.45);
  }

  playUnlock(comboMult = 1): void {
    if (!this.canPlay('unlock', 60)) return;
    const pitchScale = Math.min(1.5, 1 + (comboMult - 1) * 0.08);
    const notes = [523.25, 659.25, 783.99];
    const base = this.ctx!.currentTime;
    for (let i = 0; i < notes.length; i += 1) {
      if (this.activeVoices >= 16) break;
      const t = base + i * 0.065;
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[i] * pitchScale, t);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(gain);
      gain.connect(this.masterBus!);
      this.trackVoice(osc);
      osc.start(t);
      osc.stop(t + 0.15);
    }
  }

  playTimeBonus(): void {
    if (!this.canPlay('time', 80)) return;
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.14);
    gain.gain.setValueAtTime(0.13, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(gain);
    gain.connect(this.masterBus!);
    this.trackVoice(osc);
    osc.start(t);
    osc.stop(t + 0.17);
    this.playGroan();
  }

  playFinish(): void {
    if (!this.canPlay('finish', 150)) return;
    const notes = [587.33, 739.99, 880];
    const base = this.ctx!.currentTime;
    for (let i = 0; i < notes.length; i += 1) {
      if (this.activeVoices >= 16) break;
      const t = base + i * 0.08;
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(notes[i], t);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(this.masterBus!);
      this.trackVoice(osc);
      osc.start(t);
      osc.stop(t + 0.23);
    }
  }

  playPop(): void {
    if (!this.canPlay('pop', 40)) return;
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(420, t);
    osc.frequency.exponentialRampToValueAtTime(110, t + 0.05);
    gain.gain.setValueAtTime(0.1, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    osc.connect(gain);
    gain.connect(this.masterBus!);
    this.trackVoice(osc);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  playBeep(urgency = 0): void {
    if (!this.canPlay('beep', 45)) return;
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(urgency > 0 ? 1320 : 880, t);
    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain);
    gain.connect(this.masterBus!);
    this.trackVoice(osc);
    osc.start(t);
    osc.stop(t + 0.065);
  }

  playSwing(heavy = false): void {
    if (!this.canPlay('swing', 40)) return;
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(heavy ? 180 : 280, t);
    osc.frequency.exponentialRampToValueAtTime(heavy ? 70 : 120, t + 0.08);
    gain.gain.setValueAtTime(heavy ? 0.14 : 0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    osc.connect(gain);
    gain.connect(this.masterBus!);
    this.trackVoice(osc);
    osc.start(t);
    osc.stop(t + 0.095);
  }

  playFlameTick(): void {
    if (!this.canPlay('flame', 85)) return;
    // Filtered noise roar + low combustion pulse
    this.playNoiseBurst('bandpass', 720, 380, 0.09, 0.08);
  }

  playSalvoLaunch(): void {
    if (!this.canPlay('salvo', 60)) return;
    const t = this.ctx!.currentTime;
    const osc = this.ctx!.createOscillator();
    const gain = this.ctx!.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(520, t + 0.12);
    gain.gain.setValueAtTime(0.11, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    osc.connect(gain);
    gain.connect(this.masterBus!);
    this.trackVoice(osc);
    osc.start(t);
    osc.stop(t + 0.14);
  }
}
