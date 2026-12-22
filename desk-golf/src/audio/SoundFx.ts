import { AudioManager } from '@shell/audio';
import type { SafeStorage } from '@shell/headless';
import type { SurfaceKind } from '../sim/terrain';
import type { ThemeId } from '../view/ThemeConfig';

const CUE_COOLDOWN_MS = 40;
const AIM_TICK_COOLDOWN_MS = 55;

interface WallTimbre {
  freq: number;
  ratio: number;
  decay: number;
  q: number;
}

const WALL_TIMBRES: Record<ThemeId, WallTimbre> = {
  'pine-valley': { freq: 245, ratio: 1.52, decay: 0.085, q: 2.2 },
  'mayan-temple': { freq: 380, ratio: 1.78, decay: 0.065, q: 3.4 },
  'sakura-garden': { freq: 215, ratio: 1.44, decay: 0.095, q: 1.9 },
  'sunset-coast': { freq: 340, ratio: 1.66, decay: 0.072, q: 2.8 },
};

const AMBIENCE_FREQS: Record<ThemeId, number> = {
  'pine-valley': 420,
  'mayan-temple': 320,
  'sakura-garden': 560,
  'sunset-coast': 380,
};

/**
 * Studio-grade procedural Web Audio engine for Desk Golf.
 *
 * Uses a master DynamicsCompressorNode, a single preallocated white-noise
 * buffer, and a single preallocated ~0.35s stereo room ConvolverNode impulse
 * response (~18% wet send) — zero external audio files and zero per-event
 * AudioBuffer allocations.
 */
export class SoundFx {
  readonly manager: AudioManager;
  private boundCtx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private convolver: ConvolverNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  // Persistent looping turf roll whisper
  private rollSrc: AudioBufferSourceNode | null = null;
  private rollFilter: BiquadFilterNode | null = null;
  private rollGain: GainNode | null = null;

  // Persistent whisper-quiet theme ambience bed
  private ambSrc: AudioBufferSourceNode | null = null;
  private ambFilter: BiquadFilterNode | null = null;
  private ambGain: GainNode | null = null;

  private activeTheme: ThemeId = 'pine-valley';
  private lastAimStep = -1;
  private readonly lastCueMs = new Map<string, number>();
  private disposed = false;

  constructor(storage: SafeStorage) {
    this.manager = new AudioManager({
      storage,
      muteStorageKey: 'desk-golf:v1:muted',
    });

    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.onVisibilityChange);
    }
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  toggleMute(): boolean {
    const next = this.manager.toggleMuted();
    if (next) {
      this.silenceLoopsImmediate();
    } else {
      this.playUiClick();
    }
    return next;
  }

  private jitter(freq: number): number {
    return freq * (0.95 + Math.random() * 0.1);
  }

  private canPlayCue(cue: string, cooldownMs = CUE_COOLDOWN_MS): boolean {
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const prev = this.lastCueMs.get(cue) ?? -Infinity;
    if (now - prev < cooldownMs) return false;
    this.lastCueMs.set(cue, now);
    return true;
  }

  private ensureGraph(): { ctx: AudioContext; dry: AudioNode; wet: AudioNode } | null {
    if (this.disposed || this.manager.isMuted()) return null;
    if (typeof document !== 'undefined' && document.hidden) return null;

    const ctx = this.manager.getContext();
    if (!ctx || ctx.state !== 'running') return null;

    if (this.boundCtx !== ctx) {
      this.boundCtx = ctx;

      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 12;
      comp.ratio.value = 6;
      comp.attack.value = 0.003;
      comp.release.value = 0.14;
      comp.connect(ctx.destination);
      this.compressor = comp;

      const dry = ctx.createGain();
      dry.gain.value = 0.85;
      dry.connect(comp);
      this.dryGain = dry;

      // Single preallocated ~0.35s stereo room impulse response (~18% wet send)
      const irLen = Math.max(1, Math.floor(ctx.sampleRate * 0.35));
      const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = ir.getChannelData(ch);
        for (let i = 0; i < irLen; i++) {
          const env = Math.pow(1 - i / irLen, 2.8);
          data[i] = (Math.random() * 2 - 1) * env * 0.55;
        }
      }
      const conv = ctx.createConvolver();
      conv.buffer = ir;
      const wet = ctx.createGain();
      wet.gain.value = 0.18;
      conv.connect(wet);
      wet.connect(comp);
      this.convolver = conv;
      this.wetGain = wet;

      // Single preallocated 1.5s white noise buffer reused by all cues & loops
      const nLen = Math.max(1, Math.floor(ctx.sampleRate * 1.5));
      const nBuf = ctx.createBuffer(1, nLen, ctx.sampleRate);
      const nData = nBuf.getChannelData(0);
      for (let i = 0; i < nLen; i++) {
        nData[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = nBuf;

      this.initLoops(ctx, nBuf, comp);
    }

    if (!this.dryGain || !this.convolver) return null;
    return { ctx, dry: this.dryGain, wet: this.convolver };
  }

  private initLoops(ctx: AudioContext, noiseBuf: AudioBuffer, out: AudioNode): void {
    // Roll whisper loop
    const rSrc = ctx.createBufferSource();
    rSrc.buffer = noiseBuf;
    rSrc.loop = true;
    const rFilt = ctx.createBiquadFilter();
    rFilt.type = 'bandpass';
    rFilt.frequency.value = 420;
    rFilt.Q.value = 1.6;
    const rGain = ctx.createGain();
    rGain.gain.value = 0;
    rSrc.connect(rFilt);
    rFilt.connect(rGain);
    rGain.connect(out);
    rSrc.start();
    this.rollSrc = rSrc;
    this.rollFilter = rFilt;
    this.rollGain = rGain;

    // Theme air bed loop
    const aSrc = ctx.createBufferSource();
    aSrc.buffer = noiseBuf;
    aSrc.loop = true;
    const aFilt = ctx.createBiquadFilter();
    aFilt.type = 'lowpass';
    aFilt.frequency.value = AMBIENCE_FREQS[this.activeTheme];
    aFilt.Q.value = 0.7;
    const aGain = ctx.createGain();
    aGain.gain.value = 0.01;
    aSrc.connect(aFilt);
    aFilt.connect(aGain);
    aGain.connect(out);
    aSrc.start();
    this.ambSrc = aSrc;
    this.ambFilter = aFilt;
    this.ambGain = aGain;
  }

  private routePanned(
    ctx: AudioContext,
    dry: AudioNode,
    wet: AudioNode,
    panX = 0,
  ): { target: AudioNode; cleanup: () => void } {
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.value = Math.max(-0.75, Math.min(0.75, panX / 6.5));
      panner.connect(dry);
      panner.connect(wet);
      return {
        target: panner,
        cleanup: () => panner.disconnect(),
      };
    }
    return { target: dry, cleanup: () => {} };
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
    osc.stop(now + durationSec + 0.015);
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
    const filt = ctx.createBiquadFilter();
    filt.type = filterType;
    filt.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      filt.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + durationSec);
    }
    filt.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    src.connect(filt);
    filt.connect(gain);
    gain.connect(out);
    src.onended = () => {
      src.disconnect();
      filt.disconnect();
      gain.disconnect();
    };
    src.start(now);
    src.stop(now + durationSec + 0.015);
  }

  setThemeAmbience(themeId: ThemeId): void {
    this.activeTheme = themeId;
    if (this.ambFilter && this.boundCtx) {
      this.ambFilter.frequency.setTargetAtTime(
        AMBIENCE_FREQS[themeId],
        this.boundCtx.currentTime,
        0.15,
      );
    }
  }

  updateRollAudio(speed: number, surfaceKind: SurfaceKind, grounded: boolean, paused: boolean): void {
    if (!this.boundCtx || !this.rollGain || !this.rollFilter || !this.ambGain) return;
    const now = this.boundCtx.currentTime;
    const active = !this.disposed && !this.manager.isMuted() && !paused && !(typeof document !== 'undefined' && document.hidden);

    this.ambGain.gain.setTargetAtTime(active ? 0.01 : 0, now, 0.12);

    if (!active || !grounded || speed < 0.25) {
      this.rollGain.gain.setTargetAtTime(0, now, 0.05);
      return;
    }

    const norm = Math.min(1, speed / 12);
    const damped = surfaceKind === 'sticky' ? 0.55 : 1.0;
    const freq = (260 + norm * 640) * damped;
    this.rollFilter.frequency.setTargetAtTime(freq, now, 0.05);
    this.rollGain.gain.setTargetAtTime(norm * 0.065 * damped, now, 0.04);
  }

  resetAimTick(): void {
    this.lastAimStep = -1;
  }

  playAimTick(powerFraction: number): void {
    const step = Math.floor(Math.min(1, Math.max(0, powerFraction)) / 0.15);
    if (step === this.lastAimStep || step <= 0) return;
    if (!this.canPlayCue('aimTick', AIM_TICK_COOLDOWN_MS)) return;
    const g = this.ensureGraph();
    if (!g) return;
    this.lastAimStep = step;
    const f = this.jitter(520 + step * 75);
    this.playTone(g.ctx, g.dry, 'triangle', f, f * 0.85, 0.025, 0.055);
  }

  playPutt(powerFraction: number, panX = 0): void {
    if (!this.canPlayCue('putt')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const p = Math.min(1, Math.max(0.12, powerFraction));
    const route = this.routePanned(g.ctx, g.dry, g.wet, panX);
    // 1) Crisp 1.5ms transient click
    this.playNoise(g.ctx, route.target, 'highpass', 2400, 4800, 1.1, 0.012, 0.12 * p);
    // 2) Warm mallet body (170-220 Hz)
    this.playTone(g.ctx, route.target, 'sine', this.jitter(175 + p * 45), 95, 0.09, 0.24 * p);
    // 3) Soft turf brush
    this.playNoise(g.ctx, route.target, 'bandpass', 720, 420, 1.5, 0.045, 0.06 * p, 0.008);
    setTimeout(route.cleanup, 160);
  }

  playWallBounce(speed: number, themeId: ThemeId = this.activeTheme, panX = 0): void {
    if (!this.canPlayCue('wall')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const norm = Math.min(1, Math.max(0.15, speed / 12));
    const t = WALL_TIMBRES[themeId] ?? WALL_TIMBRES['pine-valley'];
    const f = this.jitter(t.freq * (0.9 + norm * 0.25));
    const route = this.routePanned(g.ctx, g.dry, g.wet, panX);
    this.playTone(g.ctx, route.target, 'triangle', f, f * 0.78, t.decay, 0.18 * norm);
    this.playTone(g.ctx, route.target, 'sine', f * t.ratio, f * t.ratio * 0.9, t.decay * 0.7, 0.08 * norm);
    this.playNoise(g.ctx, route.target, 'bandpass', f * 2.2, f * 1.4, t.q, 0.02, 0.09 * norm);
    setTimeout(route.cleanup, 180);
  }

  playMugBounce(speed: number, panX = 0): void {
    if (!this.canPlayCue('mug')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const norm = Math.min(1, Math.max(0.2, speed / 12));
    const base = this.jitter(520 + norm * 160);
    const route = this.routePanned(g.ctx, g.dry, g.wet, panX);
    // 3-partial inharmonic ceramic modal ring
    this.playTone(g.ctx, route.target, 'sine', base * 1.0, base * 0.99, 0.19, 0.16 * norm);
    this.playTone(g.ctx, route.target, 'sine', base * 2.14, base * 2.12, 0.13, 0.1 * norm);
    this.playTone(g.ctx, route.target, 'sine', base * 3.68, base * 3.62, 0.08, 0.055 * norm);
    setTimeout(route.cleanup, 260);
  }

  playGateBounce(speed: number, panX = 0): void {
    if (!this.canPlayCue('gate')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const norm = Math.min(1, Math.max(0.2, speed / 12));
    const route = this.routePanned(g.ctx, g.dry, g.wet, panX);
    this.playTone(g.ctx, route.target, 'triangle', this.jitter(340), 190, 0.065, 0.18 * norm);
    this.playNoise(g.ctx, route.target, 'highpass', 1800, 3200, 1.3, 0.018, 0.09 * norm);
    setTimeout(route.cleanup, 150);
  }

  playDropLand(impactVy: number, panX = 0): void {
    if (!this.canPlayCue('dropLand')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const norm = Math.min(1, Math.max(0.15, Math.abs(impactVy) / 8));
    const route = this.routePanned(g.ctx, g.dry, g.wet, panX);
    this.playTone(g.ctx, route.target, 'sine', this.jitter(115), 55, 0.1, 0.2 * norm);
    this.playNoise(g.ctx, route.target, 'lowpass', 520, 220, 1.0, 0.05, 0.09 * norm);
    setTimeout(route.cleanup, 160);
  }

  playBoost(panX = 0): void {
    if (!this.canPlayCue('boost')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const route = this.routePanned(g.ctx, g.dry, g.wet, panX);
    this.playTone(g.ctx, route.target, 'sawtooth', this.jitter(180), 620, 0.18, 0.09);
    this.playTone(g.ctx, route.target, 'sine', this.jitter(360), 920, 0.22, 0.11, 0.02);
    setTimeout(route.cleanup, 300);
  }

  playInkSplash(panX = 0): void {
    if (!this.canPlayCue('ink')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const route = this.routePanned(g.ctx, g.dry, g.wet, panX);
    this.playNoise(g.ctx, route.target, 'bandpass', 1200, 320, 1.8, 0.26, 0.22);
    this.playNoise(g.ctx, route.target, 'lowpass', 420, 140, 1.2, 0.18, 0.16);
    // Rising bubble pops
    this.playTone(g.ctx, route.target, 'sine', 340, 680, 0.06, 0.11, 0.06);
    this.playTone(g.ctx, route.target, 'sine', 420, 880, 0.055, 0.09, 0.12);
    setTimeout(route.cleanup, 360);
  }

  playCupRattle(panX = 0): void {
    if (!this.canPlayCue('rattle')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const route = this.routePanned(g.ctx, g.dry, g.wet, panX);
    this.playTone(g.ctx, route.target, 'triangle', this.jitter(920), 640, 0.032, 0.09);
    this.playTone(g.ctx, route.target, 'triangle', this.jitter(1080), 720, 0.03, 0.08, 0.045);
    setTimeout(route.cleanup, 160);
  }

  playCupDrop(strokes: number, par: number, panX = 0): void {
    if (!this.canPlayCue('cupDrop')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const route = this.routePanned(g.ctx, g.dry, g.wet, panX);
    // Hollow cup-bottom plunk
    this.playTone(g.ctx, route.target, 'sine', 240, 110, 0.12, 0.22);

    // Musical marimba/harp fanfare by score
    let notes: readonly number[];
    if (strokes === 1) {
      // Sparkling major-9th arpeggio: C5 E5 G5 B5 D6
      notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    } else if (strokes < par) {
      // Birdie: bright major triad
      notes = [523.25, 659.25, 783.99];
    } else if (strokes === par) {
      // Par: warm two-note chime
      notes = [440, 587.33];
    } else {
      // Bogey+: soft cadence
      notes = [392, 349.23];
    }

    for (let i = 0; i < notes.length; i++) {
      this.playTone(g.ctx, route.target, 'triangle', notes[i], notes[i], 0.34, 0.14, 0.06 + i * 0.075);
      this.playTone(g.ctx, route.target, 'sine', notes[i] * 2, notes[i] * 2, 0.16, 0.05, 0.06 + i * 0.075);
    }
    setTimeout(route.cleanup, 900);
  }

  playUiClick(): void {
    if (!this.canPlayCue('ui')) return;
    const g = this.ensureGraph();
    if (!g) return;
    const f = this.jitter(580);
    this.playTone(g.ctx, g.dry, 'sine', f, f * 0.78, 0.035, 0.07);
  }

  private silenceLoopsImmediate(): void {
    if (!this.boundCtx) return;
    const now = this.boundCtx.currentTime;
    this.rollGain?.gain.setTargetAtTime(0, now, 0.015);
    this.ambGain?.gain.setTargetAtTime(0, now, 0.015);
  }

  private readonly onVisibilityChange = () => {
    const ctx = this.manager.getContext();
    if (!ctx) return;
    if (document.hidden) {
      this.silenceLoopsImmediate();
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
    this.rollSrc?.stop();
    this.rollSrc?.disconnect();
    this.rollFilter?.disconnect();
    this.rollGain?.disconnect();
    this.ambSrc?.stop();
    this.ambSrc?.disconnect();
    this.ambFilter?.disconnect();
    this.ambGain?.disconnect();
    this.convolver?.disconnect();
    this.wetGain?.disconnect();
    this.dryGain?.disconnect();
    this.compressor?.disconnect();
    this.rollSrc = null;
    this.ambSrc = null;
    this.noiseBuffer = null;
    this.boundCtx = null;
    this.manager.dispose();
  }
}
