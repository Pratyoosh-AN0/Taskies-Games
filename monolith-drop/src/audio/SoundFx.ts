import { AudioManager } from '@shell/audio';
import type { SafeStorage } from '@shell/headless';
import type { SkinId } from '../data/skins';
import type { FallKind, TileKind } from '../sim/BlockSim';

const CUE_COOLDOWN_MS = 40;
const DROP_TICK_COOLDOWN_MS = 45;
const MAX_DROP_TICKS = 6;
const BELL_RATIOS = [1.0, 2.0, 2.756, 5.404] as const;

interface SkinTimbre {
  pitchMul: number;
  brightMul: number;
  decayMul: number;
}

const SKIN_TIMBRES: Record<SkinId, SkinTimbre> = {
  'oxidized-copper': { pitchMul: 1.0, brightMul: 1.0, decayMul: 1.0 },
  'brushed-titanium': { pitchMul: 1.12, brightMul: 1.18, decayMul: 0.92 },
  'burnished-gold': { pitchMul: 0.96, brightMul: 1.08, decayMul: 1.16 },
  'obsidian-damascus': { pitchMul: 0.88, brightMul: 0.9, decayMul: 1.12 },
};

export class SoundFx {
  readonly manager: AudioManager;
  private compressor: DynamicsCompressorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private boundCtx: AudioContext | null = null;
  private readonly lastCueMs = new Map<string, number>();
  private skinTimbre: SkinTimbre = SKIN_TIMBRES['oxidized-copper'];
  private dropTickCount = 0;
  private lastDropTickMs = -Infinity;
  private disposed = false;

  constructor(storage: SafeStorage) {
    this.manager = new AudioManager({
      storage,
      muteStorageKey: 'monolith-drop:v1:muted',
    });

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.onVisibilityChange);
    }
  }

  setSkin(skinId: SkinId): void {
    this.skinTimbre = SKIN_TIMBRES[skinId] ?? SKIN_TIMBRES['oxidized-copper'];
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  toggleMute(): boolean {
    const next = this.manager.toggleMuted();
    if (!next) {
      this.playUiClick();
    }
    return next;
  }

  resetMapDropTicks(): void {
    this.dropTickCount = 0;
    this.lastDropTickMs = -Infinity;
  }

  private jitter(freq: number): number {
    return freq * (0.97 + Math.random() * 0.06);
  }

  private getReadyOutput(): { ctx: AudioContext; out: AudioNode } | null {
    if (this.disposed || this.manager.isMuted()) return null;
    if (typeof document !== 'undefined' && document.hidden) return null;

    const ctx = this.manager.getContext();
    if (!ctx || ctx.state !== 'running') return null;

    if (this.boundCtx !== ctx) {
      this.boundCtx = ctx;
      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -16;
      this.compressor.knee.value = 12;
      this.compressor.ratio.value = 6;
      this.compressor.attack.value = 0.003;
      this.compressor.release.value = 0.15;
      this.compressor.connect(ctx.destination);

      // Preallocate a single 1.0s white-noise buffer once per context
      const length = Math.max(1, Math.floor(ctx.sampleRate));
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }

    return this.compressor ? { ctx, out: this.compressor } : null;
  }

  private canPlayCue(cue: string, cooldownMs = CUE_COOLDOWN_MS): boolean {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const prev = this.lastCueMs.get(cue) ?? -Infinity;
    if (now - prev < cooldownMs) return false;
    this.lastCueMs.set(cue, now);
    return true;
  }

  private playTone(
    ctx: AudioContext,
    out: AudioNode,
    type: OscillatorType,
    freqStart: number,
    freqEnd: number,
    durationSec: number,
    gainPeak: number,
    startOffsetSec = 0,
  ): void {
    const now = ctx.currentTime + startOffsetSec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freqStart), now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(out);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  private playFmPair(
    ctx: AudioContext,
    out: AudioNode,
    carrierFreq: number,
    modFreq: number,
    modDepthStart: number,
    durationSec: number,
    gainPeak: number,
    startOffsetSec = 0,
  ): void {
    const now = ctx.currentTime + startOffsetSec;
    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const env = ctx.createGain();

    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(Math.max(20, carrierFreq), now);
    mod.type = 'sine';
    mod.frequency.setValueAtTime(Math.max(20, modFreq), now);

    modGain.gain.setValueAtTime(Math.max(1, modDepthStart), now);
    modGain.gain.exponentialRampToValueAtTime(0.5, now + durationSec * 0.72);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(env);
    env.connect(out);

    carrier.onended = () => {
      carrier.disconnect();
      mod.disconnect();
      modGain.disconnect();
      env.disconnect();
    };

    mod.start(now);
    carrier.start(now);
    mod.stop(now + durationSec + 0.01);
    carrier.stop(now + durationSec + 0.01);
  }

  private playModalPartials(
    ctx: AudioContext,
    out: AudioNode,
    baseFreq: number,
    ratios: readonly number[],
    baseDurationSec: number,
    baseGain: number,
    startOffsetSec = 0,
  ): void {
    for (let i = 0; i < ratios.length; i++) {
      const ratio = ratios[i];
      const decay = baseDurationSec / (1 + i * 0.42);
      const peak = baseGain / (1 + i * 0.75);
      const f = baseFreq * ratio;
      this.playTone(ctx, out, 'sine', f, f * 0.996, decay, peak, startOffsetSec);
    }
  }

  private playNoise(
    ctx: AudioContext,
    out: AudioNode,
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    q: number,
    durationSec: number,
    gainPeak: number,
    startOffsetSec = 0,
  ): void {
    if (!this.noiseBuffer) return;
    const now = ctx.currentTime + startOffsetSec;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + durationSec);
    }
    filter.Q.value = q;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.onended = () => {
      src.disconnect();
      filter.disconnect();
      gain.disconnect();
    };
    src.start(now);
    src.stop(now + durationSec + 0.01);
  }

  playLand(upright: boolean, tileKind: TileKind = 'SOLID'): void {
    if (!this.canPlayCue('land')) return;
    const ready = this.getReadyOutput();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = this.skinTimbre;

    if (tileKind === 'FRAGILE') {
      const f = this.jitter(1280 * t.pitchMul);
      this.playModalPartials(ctx, out, f, [1.0, 1.48, 1.87], 0.085 * t.decayMul, 0.1);
      this.playNoise(ctx, out, 'highpass', 3200 * t.brightMul, 5800, 1.2, 0.02, 0.08);
      if (upright) {
        this.playTone(ctx, out, 'sine', this.jitter(92), 54, 0.08, 0.16);
      }
      return;
    }

    if (tileKind === 'BRIDGE') {
      const rattleFreq = this.jitter(440 * t.pitchMul);
      this.playNoise(ctx, out, 'bandpass', rattleFreq, rattleFreq * 1.15, 5.2, 0.075, 0.15);
      this.playModalPartials(ctx, out, this.jitter(290 * t.pitchMul), [1.0, 1.92, 3.18], 0.085, 0.1);
      // Subtle secondary plate tap ~28 ms later
      this.playNoise(ctx, out, 'bandpass', rattleFreq * 1.12, rattleFreq * 0.9, 4.4, 0.045, 0.085, 0.028);
      return;
    }

    if (tileKind === 'SWITCH_SOFT' || tileKind === 'SWITCH_HEAVY') {
      const brass = this.jitter((tileKind === 'SWITCH_HEAVY' ? 420 : 560) * t.pitchMul);
      this.playModalPartials(ctx, out, brass, [1.0, 2.12, 3.45], 0.065, 0.12);
      this.playTone(ctx, out, 'sine', this.jitter(138), 72, 0.055, 0.16, 0.012);
      return;
    }

    if (upright) {
      // Heavy iron clang FM pair + sub-thud + tight metallic ring
      const carrier = this.jitter(165 * t.pitchMul);
      const mod = carrier * 1.436;
      this.playFmPair(ctx, out, carrier, mod, 310 * t.brightMul, 0.17 * t.decayMul, 0.24);
      this.playTone(ctx, out, 'sine', this.jitter(92), 44, 0.13, 0.3);
      this.playTone(ctx, out, 'sine', this.jitter(620 * t.brightMul), 590 * t.brightMul, 0.11 * t.decayMul, 0.09);
      this.playNoise(ctx, out, 'highpass', 2600 * t.brightMul, 4800, 0.9, 0.02, 0.085);
    } else {
      // Solid FLAT: metallic body + inharmonic partials + ~18 ms high-pass noise clack
      const body = this.jitter(198 * t.pitchMul);
      this.playModalPartials(ctx, out, body, [1.0, 2.04, 2.76, 4.07], 0.095 * t.decayMul, 0.15);
      this.playNoise(ctx, out, 'highpass', 2800 * t.brightMul, 5600, 1.0, 0.018, 0.1);
    }
  }

  playBridgeToggle(opened: boolean, crossLayer: boolean): void {
    if (!this.canPlayCue('bridge')) return;
    const ready = this.getReadyOutput();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = this.skinTimbre;

    const base = this.jitter((opened ? 360 : 250) * t.pitchMul);
    this.playFmPair(ctx, out, base, base * 1.52, 180 * t.brightMul, 0.095, 0.13);
    if (crossLayer) {
      this.playModalPartials(ctx, out, this.jitter(520 * t.pitchMul), [1.0, 2.0, 2.756], 0.22 * t.decayMul, 0.11, 0.035);
    }
  }

  playFall(kind: FallKind): void {
    if (!this.canPlayCue('fall')) return;
    const ready = this.getReadyOutput();
    if (!ready) return;
    const { ctx, out } = ready;

    if (kind === 'FRAGILE_BREAK') {
      this.playNoise(ctx, out, 'bandpass', 2800, 900, 2.0, 0.2, 0.22);
      this.playModalPartials(ctx, out, this.jitter(1420), [1.0, 1.63, 2.31], 0.12, 0.1);
    }
    this.playFmPair(ctx, out, 195, 286, 150, 0.28, 0.14);
  }

  playLayerDrop(): void {
    if (!this.canPlayCue('drop')) return;
    const ready = this.getReadyOutput();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = this.skinTimbre;

    // Descending metallic whoosh + bronze bell partials
    this.playNoise(ctx, out, 'bandpass', 1400 * t.brightMul, 280, 1.5, 0.36, 0.16);
    this.playModalPartials(ctx, out, this.jitter(310 * t.pitchMul), BELL_RATIOS, 0.34 * t.decayMul, 0.12);
  }

  playLayerLand(): void {
    if (!this.canPlayCue('layerLand')) return;
    const ready = this.getReadyOutput();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = this.skinTimbre;

    const carrier = this.jitter(145 * t.pitchMul);
    this.playFmPair(ctx, out, carrier, carrier * 1.44, 340 * t.brightMul, 0.22 * t.decayMul, 0.26);
    this.playTone(ctx, out, 'sine', this.jitter(96), 40, 0.2, 0.34);
    this.playModalPartials(ctx, out, this.jitter(330 * t.pitchMul), [1.0, 2.0, 2.756], 0.22 * t.decayMul, 0.12);
  }

  playStageClear(stars: 1 | 2 | 3): void {
    if (!this.canPlayCue('clear')) return;
    const ready = this.getReadyOutput();
    if (!ready) return;
    const { ctx, out } = ready;
    const t = this.skinTimbre;

    const notes = stars === 3 ? [392, 493.88, 587.33, 783.99] : [392, 493.88, 587.33];
    for (let i = 0; i < notes.length; i++) {
      const f = this.jitter(notes[i] * t.pitchMul);
      this.playModalPartials(ctx, out, f, BELL_RATIOS, 0.38 * t.decayMul, 0.12, i * 0.085);
    }
  }

  playMapDropTick(stepIndex: number, totalSteps: number): void {
    if (this.dropTickCount >= MAX_DROP_TICKS) return;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this.lastDropTickMs < DROP_TICK_COOLDOWN_MS) return;

    const ready = this.getReadyOutput();
    if (!ready) return;
    const { ctx, out } = ready;

    this.lastDropTickMs = now;
    this.dropTickCount += 1;

    const progress = totalSteps > 1 ? Math.min(1, Math.max(0, stepIndex / (totalSteps - 1))) : 0;
    const baseFreq = this.jitter((340 + progress * 220) * this.skinTimbre.pitchMul);
    this.playModalPartials(ctx, out, baseFreq, [1.0, 2.04, 2.76], 0.055, 0.055);
  }

  playUiClick(): void {
    if (!this.canPlayCue('ui')) return;
    const ready = this.getReadyOutput();
    if (!ready) return;
    const { ctx, out } = ready;

    const f = this.jitter(540 * this.skinTimbre.pitchMul);
    this.playTone(ctx, out, 'sine', f, f * 0.74, 0.045, 0.075);
  }

  private readonly onVisibilityChange = () => {
    const ctx = this.manager.getContext();
    if (!ctx) return;
    if (document.hidden) {
      if (ctx.state === 'running') {
        void ctx.suspend().catch(() => {});
      }
    } else if (!this.manager.isMuted() && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
  };

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
    }
    this.compressor?.disconnect();
    this.compressor = null;
    this.noiseBuffer = null;
    this.boundCtx = null;
    this.manager.dispose();
  }
}
