import { AudioManager } from '@shell/audio';
import type { SafeStorage } from '@shell/headless';

/** Every sound is synthesised: one noise buffer, one compressor, nothing to download. */
export class Sounds {
  private readonly manager: AudioManager;
  private ctx: AudioContext | null = null;
  private out!: GainNode;
  private noise!: AudioBuffer;
  private whistle: OscillatorNode | null = null;
  private whistleGain!: GainNode;
  private motorGain!: GainNode;
  private motor!: OscillatorNode;
  private musicOut!: GainNode;
  private musicOn: boolean;
  private nextNote = 0;
  private step = 0;
  private timer = 0;
  private readonly storage: SafeStorage;
  private last: Record<string, number> = {};

  constructor(storage: SafeStorage) {
    this.storage = storage;
    this.manager = new AudioManager({ storage, muteStorageKey: 'sandbox-tanks:v1:muted' });
    this.musicOn = storage.getJson<boolean>('sandbox-tanks:v1:music', true);
  }

  get music(): boolean { return this.musicOn; }

  toggleMusic(): boolean {
    this.musicOn = !this.musicOn;
    this.storage.setJson('sandbox-tanks:v1:music', this.musicOn);
    if (this.ctx) this.musicOut.gain.setTargetAtTime(this.musicOn && !this.muted ? 0.5 : 0, this.ctx.currentTime, 0.1);
    return this.musicOn;
  }

  /** Starts the background loop once sound is allowed. Safe to call every frame. */
  playMusic(): void {
    if (!this.ready() || this.timer) return;
    this.nextNote = this.ctx!.currentTime + 0.1;
    this.step = 0;
    this.timer = window.setInterval(() => this.schedule(), 25);
  }

  /** An original arcade tune: 16 bars, a bouncy A section and a soaring B section, at 132 beats a minute. */
  private schedule(): void {
    const ctx = this.ctx!;
    if (ctx.state !== 'running') return;
    const sixteenth = 60 / 132 / 4;
    while (this.nextNote < ctx.currentTime + 0.15) {
      this.musicStep(this.step, this.nextNote, sixteenth);
      this.nextNote += sixteenth;
      this.step = (this.step + 1) % 256;
    }
  }

  private musicStep(step: number, t: number, six: number): void {
    const bar = Math.floor(step / 16), s = step % 16, B = bar >= 8;
    // F, Dm, Bb, C, F, Dm, Gm, C | Bb, C, Am, Dm, Bb, C, F, C
    const roots = [41, 38, 46, 48, 41, 38, 43, 48, 46, 48, 45, 38, 46, 48, 41, 48];
    const minor = [0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0];
    const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
    const root = roots[bar], third = minor[bar] ? 3 : 4;
    // Drums: a skippy kick in A, four on the floor in B, fills before each section repeats
    const fill = (bar === 7 || bar === 15) && s >= 12;
    if (B ? s % 4 === 0 : s === 0 || s === 7 || s === 8 || s === 10) this.kick(t);
    if (fill) this.snare(t, 0.08 + (s - 12) * 0.03);
    else if (s === 4 || s === 12) this.snare(t, 0.16);
    if (s % 2 === 1) this.hat(t, s % 4 === 3 ? 0.06 : 0.035);
    else if (B) this.hat(t, 0.02);
    // Bass: root, octave and fifth, bouncing on the off-beats
    const bass: [number, number, number][] = [[0, 0, 2], [3, 0, 1], [4, 12, 1], [6, 7, 2], [8, 0, 2], [10, 12, 1], [11, 7, 1], [12, 0, 1], [14, third + 12, 2]];
    for (const [st, iv, len] of bass) if (st === s) this.note('sawtooth', hz(root + iv), t, len * six * 0.9, 0.11, 700);
    // Chords: stabs on the off-beats in A, a rippling arpeggio in B
    const chord = [0, third, 7];
    if (!B && (s === 2 || s === 6 || s === 10 || s === 14)) for (const iv of chord) this.note('triangle', hz(root + 24 + iv), t, six * 1.4, 0.03, 2600);
    if (B) { const iv = [0, third, 7, 12][s % 4]; this.note('square', hz(root + 24 + iv + (s >= 8 ? 12 : 0)), t, six * 0.8, 0.016, 2200); }
    // The tune
    const LEAD: [number, number, number][][] = [
      [[0, 81, 2], [2, 84, 2], [4, 81, 1], [6, 79, 1], [7, 77, 2], [10, 79, 2], [12, 81, 4]],
      [[0, 77, 2], [3, 74, 1], [4, 77, 2], [6, 81, 2], [8, 79, 4], [12, 77, 2], [14, 74, 2]],
      [[0, 82, 2], [2, 86, 2], [4, 82, 1], [6, 81, 1], [7, 79, 2], [10, 77, 2], [12, 74, 4]],
      [[0, 79, 2], [2, 76, 2], [4, 79, 2], [6, 84, 2], [8, 82, 2], [10, 81, 2], [12, 79, 4]],
      [[0, 81, 2], [2, 84, 2], [4, 81, 1], [6, 79, 1], [7, 77, 2], [10, 79, 2], [12, 81, 4]],
      [[0, 77, 2], [2, 81, 2], [4, 86, 2], [6, 84, 1], [7, 81, 1], [8, 79, 2], [10, 81, 2], [12, 77, 4]],
      [[0, 82, 2], [2, 79, 2], [4, 74, 2], [6, 79, 2], [8, 82, 2], [10, 86, 2], [12, 84, 4]],
      [[0, 84, 1], [1, 82, 1], [2, 81, 1], [3, 79, 1], [4, 76, 2], [6, 79, 2], [8, 72, 4], [14, 76, 1], [15, 79, 1]],
      [[0, 86, 3], [3, 84, 1], [4, 82, 2], [6, 86, 2], [8, 89, 4], [12, 86, 4]],
      [[0, 84, 3], [3, 82, 1], [4, 81, 2], [6, 84, 2], [8, 88, 6], [14, 84, 2]],
      [[0, 84, 2], [2, 81, 2], [4, 76, 2], [6, 81, 2], [8, 84, 2], [10, 88, 2], [12, 86, 2], [14, 84, 2]],
      [[0, 86, 4], [4, 81, 2], [6, 77, 2], [8, 74, 4], [12, 77, 2], [14, 81, 2]],
      [[0, 82, 2], [2, 86, 2], [4, 89, 2], [6, 86, 2], [8, 84, 2], [10, 82, 2], [12, 81, 2], [14, 82, 2]],
      [[0, 84, 2], [2, 88, 2], [4, 91, 4], [8, 88, 2], [10, 84, 2], [12, 86, 2], [14, 88, 2]],
      [[0, 89, 6], [6, 88, 1], [7, 86, 1], [8, 84, 4], [12, 81, 4]],
      [[0, 84, 1], [2, 84, 1], [3, 86, 1], [4, 84, 2], [6, 79, 2], [8, 76, 2], [10, 79, 2], [12, 72, 2], [14, 76, 1], [15, 79, 1]],
    ];
    for (const [st, m, len] of LEAD[bar]) if (st === s) {
      this.lead(hz(m), t, len * six);
      // A quiet echo an octave down, one beat later, for depth
      this.note('triangle', hz(m - 12), t + six * 3, len * six * 0.8, 0.02, 1800);
    }
  }

  /** The lead voice: two detuned squares with a little vibrato and a bright attack. */
  private lead(f: number, t: number, dur: number): void {
    const ctx = this.ctx!, g = ctx.createGain(), lp = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), depth = ctx.createGain();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(5200, t); lp.frequency.exponentialRampToValueAtTime(1800, t + Math.max(0.08, dur));
    lfo.frequency.value = 6; depth.gain.value = f * 0.006;
    lfo.connect(depth);
    const hold = Math.max(0.06, dur * 0.85);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.03, t + 0.06);
    g.gain.setValueAtTime(0.03, t + hold * 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, t + hold);
    for (const det of [-6, 6]) {
      const o = ctx.createOscillator();
      o.type = 'square'; o.frequency.value = f; o.detune.value = det;
      depth.connect(o.frequency);
      o.connect(lp);
      o.start(t); o.stop(t + hold + 0.02);
    }
    lp.connect(g).connect(this.musicOut);
    lfo.start(t + 0.08); lfo.stop(t + hold + 0.02);
  }

  private note(type: OscillatorType, f: number, t: number, dur: number, vol: number, cutoff: number): void {
    const ctx = this.ctx!, o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = f;
    lp.type = 'lowpass'; lp.frequency.value = cutoff;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(lp).connect(g).connect(this.musicOut);
    o.start(t); o.stop(t + dur + 0.02);
  }

  private kick(t: number): void {
    const ctx = this.ctx!, o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g).connect(this.musicOut); o.start(t); o.stop(t + 0.18);
  }

  private snare(t: number, vol = 0.16): void {
    const ctx = this.ctx!, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.8;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    s.connect(f).connect(g).connect(this.musicOut); s.start(t, Math.random()); s.stop(t + 0.13);
  }

  private hat(t: number, vol: number): void {
    const ctx = this.ctx!, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = this.noise; f.type = 'highpass'; f.frequency.value = 7000;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
    s.connect(f).connect(g).connect(this.musicOut); s.start(t, Math.random()); s.stop(t + 0.05);
  }

  get muted(): boolean { return this.manager.isMuted(); }
  toggle(): boolean {
    const m = this.manager.toggleMuted();
    if (this.ctx) { this.out.gain.value = m ? 0 : 0.85; this.musicOut.gain.value = m || !this.musicOn ? 0 : 0.5; }
    return m;
  }

  private ready(): boolean {
    if (this.ctx) return this.ctx.state === 'running';
    const ctx = this.manager.getContext();
    if (!ctx) return false;
    this.ctx = ctx;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    this.out = ctx.createGain();
    this.out.gain.value = this.muted ? 0 : 0.85;
    this.out.connect(comp).connect(ctx.destination);
    this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // The tank's little electric motor
    this.motor = ctx.createOscillator();
    this.motor.type = 'sawtooth';
    this.motor.frequency.value = 70;
    const mf = ctx.createBiquadFilter();
    mf.type = 'lowpass'; mf.frequency.value = 600;
    this.motorGain = ctx.createGain();
    this.motorGain.gain.value = 0;
    this.motor.connect(mf).connect(this.motorGain).connect(this.out);
    this.motor.start();
    this.musicOut = ctx.createGain();
    this.musicOut.gain.value = this.musicOn && !this.muted ? 0.5 : 0;
    this.musicOut.connect(comp);
    this.whistleGain = ctx.createGain();
    this.whistleGain.gain.value = 0;
    this.whistleGain.connect(this.out);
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

  private burst(freq: number, dur: number, vol: number, type: BiquadFilterType = 'lowpass', at = 0): void {
    const ctx = this.ctx!, t = ctx.currentTime + at, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = this.noise;
    f.type = type; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.out);
    s.start(t, Math.random()); s.stop(t + dur);
  }

  fire(heavy: boolean): void {
    if (!this.gate('fire', 0.05)) return;
    this.tone('sine', heavy ? 120 : 170, 40, heavy ? 0.4 : 0.25, 0.7);
    this.burst(heavy ? 900 : 1500, heavy ? 0.35 : 0.2, 0.6);
    this.tone('square', 900, 300, 0.05, 0.05);
  }

  /** A falling whistle while a shell is up; height 0..1 sets the pitch. */
  flight(on: boolean, height: number, falling: boolean): void {
    if (!this.ready()) return;
    const ctx = this.ctx!, t = ctx.currentTime;
    if (on && !this.whistle) {
      this.whistle = ctx.createOscillator();
      this.whistle.type = 'sine';
      this.whistle.connect(this.whistleGain);
      this.whistle.start();
    }
    if (this.whistle) {
      this.whistle.frequency.setTargetAtTime(500 + height * 1100, t, 0.05);
      this.whistleGain.gain.setTargetAtTime(on && falling ? 0.035 : 0, t, 0.08);
    }
    if (!on && this.whistle) {
      const w = this.whistle;
      this.whistle = null;
      w.stop(t + 0.3);
    }
  }

  boom(r: number, dirt: boolean): void {
    if (!this.gate('boom', 0.04)) return;
    if (dirt) { this.burst(500, 0.5, 0.7); this.tone('sine', 90, 50, 0.3, 0.4); return; }
    const k = Math.min(1.5, r / 1.3);
    this.tone('sine', 110 * (1.2 - 0.3 * k), 30, 0.45 + 0.35 * k, 0.9);
    this.burst(1100 + 600 / k, 0.5 + 0.4 * k, 0.9);
    this.burst(3500, 0.12, 0.3, 'highpass');
  }

  bounce(speed: number): void {
    if (!this.gate('bounce', 0.04)) return;
    const v = Math.min(1, speed / 15);
    this.tone('triangle', 520 + 300 * v, 260, 0.1, 0.15 + 0.2 * v);
    this.burst(1800, 0.06, 0.2);
  }

  pop(): void { if (this.gate('pop', 0.05)) { this.tone('square', 800, 1400, 0.06, 0.12); this.burst(4000, 0.05, 0.2, 'highpass'); } }

  clank(amount: number): void {
    if (!this.gate('clank', 0.05)) return;
    const v = Math.min(1, amount / 40);
    this.tone('square', 260, 180, 0.12, 0.12 + 0.12 * v);
    this.tone('triangle', 1400, 900, 0.25, 0.08 + 0.1 * v, 0.01);
  }

  thud(drop: number): void {
    if (!this.gate('thud', 0.08)) return;
    const v = Math.min(1, drop / 5);
    this.tone('sine', 140, 45, 0.2, 0.3 + 0.4 * v);
    this.burst(600, 0.15, 0.3 + 0.3 * v);
  }

  /** The motor, while a tank drives. */
  beds(driving: boolean, paused: boolean): void {
    if (!this.ready()) return;
    const t = this.ctx!.currentTime;
    this.motorGain.gain.setTargetAtTime(driving && !paused ? 0.09 : 0, t, 0.05);
    this.motor.frequency.setTargetAtTime(driving ? 85 : 60, t, 0.1);
  }

  turn(mine: boolean): void {
    if (!this.gate('turn', 0.3)) return;
    const base = mine ? 523 : 392;
    this.tone('sine', base, base, 0.18, 0.08);
    this.tone('sine', base * 1.5, base * 1.5, 0.22, 0.07, 0.09);
  }

  tick(): void { if (this.gate('tick', 0.035)) this.tone('triangle', 1200, 1000, 0.025, 0.04); }
  click(): void { if (this.gate('ui', 0.03)) this.tone('triangle', 660, 520, 0.06, 0.1); }
  denied(): void { if (this.gate('denied', 0.2)) this.tone('square', 220, 160, 0.15, 0.08); }

  win(): void {
    if (!this.gate('end', 1)) return;
    [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => this.tone('triangle', 330 * 2 ** (n / 12), 330 * 2 ** (n / 12), 0.8, 0.13, 0.1 + i * 0.1));
  }

  lose(): void {
    if (!this.gate('end', 1)) return;
    [7, 4, 0, -5].forEach((n, i) => this.tone('triangle', 330 * 2 ** (n / 12), 330 * 2 ** ((n - 0.5) / 12), 0.5, 0.12, 0.1 + i * 0.22));
  }
}
