import { AudioManager } from '@shell/audio';
import type { SafeStorage } from '@shell/headless';

/** All sound is synthesised. One noise buffer, one compressor, nothing to download. */
export class Sounds {
  private readonly manager: AudioManager;
  private ctx: AudioContext | null = null;
  private out!: GainNode;
  private noise!: AudioBuffer;
  private wind!: GainNode;
  private windTone!: BiquadFilterNode;
  private scrape!: GainNode;
  private last: Record<string, number> = {};

  constructor(storage: SafeStorage) {
    this.manager = new AudioManager({ storage, muteStorageKey: 'overdue:v1:muted' });
  }

  get muted(): boolean { return this.manager.isMuted(); }
  toggle(): boolean {
    const m = this.manager.toggleMuted();
    if (this.ctx) this.out.gain.value = m ? 0 : 0.9;
    return m;
  }

  private ready(): boolean {
    if (this.ctx) return this.ctx.state === 'running';
    const ctx = this.manager.getContext();
    if (!ctx) return false;
    this.ctx = ctx;
    const comp = ctx.createDynamicsCompressor();
    this.out = ctx.createGain();
    this.out.gain.value = this.muted ? 0 : 0.9;
    this.out.connect(comp).connect(ctx.destination);
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const loop = (type: BiquadFilterType, freq: number, q: number): [GainNode, BiquadFilterNode] => {
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = this.noise; src.loop = true;
      f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = 0;
      src.connect(f).connect(g).connect(this.out);
      src.start();
      return [g, f];
    };
    [this.wind, this.windTone] = loop('bandpass', 420, 0.8);
    [this.scrape] = loop('bandpass', 2300, 1.6);
    return true;
  }

  private gate(key: string, gap: number): boolean {
    if (!this.ready()) return false;
    const t = this.ctx!.currentTime;
    if (t - (this.last[key] ?? -9) < gap) return false;
    this.last[key] = t;
    return true;
  }

  private tone(type: OscillatorType, f0: number, f1: number, dur: number, vol: number, at = 0): void {
    const ctx = this.ctx!, t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.out);
    o.start(t); o.stop(t + dur + 0.02);
  }

  private burst(freq: number, dur: number, vol: number): void {
    const ctx = this.ctx!, t = ctx.currentTime, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = this.noise;
    f.type = 'lowpass'; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.out);
    s.start(t, Math.random()); s.stop(t + dur);
  }

  /** Pencil tap. Material changes the pitch so you can hear what you hooked. */
  tap(speed: number, look: string): void {
    if (!this.gate('tap', 0.05)) return;
    const v = Math.min(1, speed / 11), r = 0.94 + Math.random() * 0.12;
    const pitch = look === 'mug' || look === 'globe' ? 1900 : look === 'tower' || look === 'nail' || look === 'lamp' || look === 'phone' ? 950 : look === 'pendulum' ? 1300 : 420;
    this.tone('triangle', pitch * r, pitch * 0.7 * r, pitch > 800 ? 0.22 : 0.07, 0.1 + 0.16 * v);
    this.burst(2600, 0.04, 0.1 + 0.2 * v);
  }

  thud(speed: number, bouncy: boolean): void {
    if (!this.gate('thud', 0.08)) return;
    const v = Math.min(1, speed / 16);
    this.tone('sine', 170 - 50 * v, 52, 0.16 + 0.1 * v, 0.25 + 0.4 * v);
    this.burst(700, 0.12, 0.15 + 0.25 * v);
    if (bouncy || speed > 7) this.squeak(speed);
  }

  squeak(speed: number): void {
    if (!this.gate('squeak', 0.3)) return;
    const f = 720 + Math.random() * 240, d = 0.1 + Math.min(0.16, speed * 0.008);
    this.tone('sawtooth', f, f * 1.55, d, 0.07);
    this.tone('square', f * 1.5, f * 0.8, d * 1.1, 0.035, d * 0.9);
  }

  chime(step: number): void {
    if (!this.gate('chime', 0.4)) return;
    [0, 4, 7, 11].forEach((n, i) => this.tone('sine', 392 * 2 ** ((n + step * 2) / 12), 392 * 2 ** ((n + step * 2) / 12), 0.7, 0.09, i * 0.09));
  }

  win(): void {
    if (!this.gate('win', 1)) return;
    [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => { this.tone('triangle', 330 * 2 ** (n / 12), 330 * 2 ** (n / 12), 0.9, 0.14, 0.1 + i * 0.1); });
    this.burst(400, 0.4, 0.4);
  }

  click(): void { if (this.gate('ui', 0.03)) this.tone('triangle', 660, 520, 0.06, 0.1); }

  /** Continuous beds: air rushing past in a fall, rubber dragging on wood. */
  bed(fallSpeed: number, slip: number, paused: boolean): void {
    if (!this.ready()) return;
    const t = this.ctx!.currentTime, w = paused ? 0 : Math.min(1, Math.max(0, fallSpeed - 5) / 16);
    this.wind.gain.setTargetAtTime(w * 0.4, t, 0.06);
    this.windTone.frequency.setTargetAtTime(350 + w * 900, t, 0.1);
    this.scrape.gain.setTargetAtTime(paused ? 0 : Math.min(0.12, slip * 0.016), t, 0.03);
  }
}
