import * as THREE from 'three';
import { FixedLoop, SafeStorage } from '@shell/headless';
import { AdaptiveDpr, GestureGuards, Haptics, LifecyclePause } from '@shell/platform';
import { createRenderer, resizeRenderer } from '@shell/three';
import { Sounds } from '../audio/Sounds.ts';
import { CHECKPOINTS, GOAL, SOLIDS, START, ZONES } from '../data/level.ts';
import { CHARACTERS, TUNING as T, type Character } from '../data/tuning.ts';
import { ClimbSim, len } from '../sim/ClimbSim.ts';
import { CLIMBER_INFO, createClimber, type ClimberView } from '../view/Climbers.ts';
import { MountainView } from '../view/MountainView.ts';
import { Puffs } from '../view/Puffs.ts';
import { RoomView } from '../view/RoomView.ts';
import { Controls } from './Controls.ts';
import { fallLine } from './lines.ts';

/** Each climber has its own climb in progress and its own records. */
const SAVE = (c: Character) => `overdue:v2:run:${c}`;
const RECORD = (c: Character) => `overdue:v2:record:${c}`;
const PICK = 'overdue:v2:character';
/** Changes when the mountain does, so an old save can never drop the duck inside a wall. */
const LEVEL_ID = SOLIDS.reduce((h, s) => (s.pts ?? s.c!).reduce((a, v) => (Math.imul(a, 31) + Math.round(v * 100)) | 0, h), 7);

/** A checkpoint: the exact sim state where the climber first came to rest in a stage. */
interface Flag { state: number[]; zone: number; cp: number; x: number; y: number }
interface Save { level: number; state: number[]; time: number; peak: number; falls: number; worst: number; flag?: Flag | null; returns?: number }
interface Record_ { best: number; wins: number; fastest: number }
type State = 'title' | 'play' | 'pause' | 'won';

const $ = <E extends HTMLElement>(id: string) => document.getElementById(id) as E;
/** One unit is about 4 cm of desk. */
const cm = (y: number) => Math.max(0, Math.round((y - T.bodyRadius) * 4));
const clock = (s: number) => {
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = Math.floor(s) % 60;
  return `${h ? `${h}:` : ''}${h ? String(m).padStart(2, '0') : m}:${String(ss).padStart(2, '0')}`;
};

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(30, 1, 1, 90);
  private readonly sun = new THREE.DirectionalLight('#ffdcae', 3.1);
  private sim: ClimbSim;
  private character: Character;
  private readonly mountain = new MountainView();
  private readonly room = new RoomView();
  private climber: ClimberView;
  private readonly puffs = new Puffs();
  private readonly storage = new SafeStorage();
  private readonly sounds = new Sounds(this.storage);
  private readonly haptics = new Haptics({ storage: this.storage, storageKey: 'overdue:v1:haptics' });
  private readonly dpr = new AdaptiveDpr({ maxDpr: Math.min(2, window.devicePixelRatio || 1), minDpr: 1 });
  private readonly controls: Controls;
  private readonly loop: FixedLoop;
  private readonly focus = new THREE.Vector2(START.x, START.y + 0.5);
  private readonly calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  private state: State = 'title';
  private time = 0;
  private peak = 0;
  private falls = 0;
  private worst = 0;
  private record: Record_ = { best: 0, wins: 0, fastest: 0 };
  private zone = 0;
  private wall = 0;
  private distance = 20;
  private zoom = 0;
  private lift = 0;
  private shake = 0;
  private saveIn = 2;
  private toastIn = 0;
  /** Highest point since the last landing: how far a fall really was. */
  private crest = 0;
  private settled = 0;
  private frozen = false;
  private shown = '';
  /** The last stage flag reached, and how many times the player went back to one this climb. */
  private flag: Flag | null = null;
  private returns = 0;
  private readonly flagView = makeFlag();
  private flagButton = false;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.renderer = createRenderer(canvas, { toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 1.05, shadows: true });
    this.scene.background = new THREE.Color('#0d1220');
    const picked = this.storage.getJson<Character>(PICK, 'noodle');
    this.character = CHARACTERS.includes(picked) ? picked : 'noodle';
    this.sim = new ClimbSim(this.character);
    this.climber = createClimber(this.character);
    this.scene.add(this.room.group, this.mountain.group, this.flagView, this.climber.group, this.puffs.mesh);
    this.scene.add(new THREE.HemisphereLight('#9fb6ff', '#6b3f2c', 1.15));
    this.sun.castShadow = true;
    const size = Math.min(window.innerWidth, window.innerHeight) < 600 ? 1024 : 2048;
    this.sun.shadow.mapSize.set(size, size);
    Object.assign(this.sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 50 });
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.03;
    this.scene.add(this.sun, this.sun.target);
    const rim = new THREE.DirectionalLight('#7fa8ff', 0.9);
    rim.position.set(-8, 3, 6);
    this.scene.add(rim);

    new GestureGuards(canvas);
    this.controls = new Controls(canvas, (x, y) => this.pointerOffset(x, y), () => this.state === 'play', () => this.character);
    this.controls.pad($('btn-left'), -1);
    this.controls.pad($('btn-right'), 1);
    this.loadClimb();

    this.loop = new FixedLoop(() => this.tick(), (_a, dt) => this.render(dt), { fixedHz: T.hz, maxFrameDeltaSeconds: 0.05, maxSubSteps: 12 });
    this.bind();
    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
    this.placeCamera(0, true);
    this.hud();
    this.expose();
  }

  start(): void { this.loop.start(); }

  /** Loads the chosen climber's climb in progress (or a fresh one) and its records. */
  private loadClimb(): void {
    const c = this.character;
    this.record = this.storage.getJson<Record_>(RECORD(c), { best: 0, wins: 0, fastest: 0 });
    this.time = this.peak = this.falls = this.worst = this.returns = 0;
    this.flag = null;
    this.sim.reset();
    const save = this.storage.getJson<Save | null>(SAVE(c), null);
    const resumed = !!save && save.level === LEVEL_ID && this.sim.load(save.state);
    if (resumed) { this.time = save!.time; this.peak = save!.peak; this.falls = save!.falls; this.worst = save!.worst; this.flag = save!.flag ? { ...save!.flag, cp: save!.flag.cp ?? -1 } : null; this.returns = save!.returns ?? 0; }
    else this.sim.reset();
    this.controls.sync(this.sim.aimX, this.sim.aimY);
    $('btn-play').textContent = resumed ? `Continue at ${cm(this.sim.by)} cm` : 'Start climbing';
    $('btn-new').classList.toggle('hidden', !resumed);
    this.crest = this.sim.by;
    this.zone = this.zoneAt(this.sim.by);
    this.mountain.resetButton();
    this.showFlag();
    this.focus.set(this.sim.bx, this.sim.by + 0.6);
    const info = CLIMBER_INFO[c];
    document.body.dataset.climber = c;
    $('hint').querySelector('.mouse')!.innerHTML = info.hintMouse;
    $('hint').querySelector('.finger')!.innerHTML = info.hintTouch;
    for (const b of document.querySelectorAll<HTMLButtonElement>('#picker button')) {
      const ch = b.dataset.character as Character;
      b.setAttribute('aria-pressed', String(ch === c));
      const best = this.storage.getJson<Record_>(RECORD(ch), { best: 0, wins: 0, fastest: 0 });
      b.querySelector('.best')!.textContent = best.wins ? `Shipped ${best.wins}× · best ${clock(best.fastest)}` : best.best ? `Best ${best.best} cm` : 'Not tried yet';
    }
  }

  private setCharacter(c: Character): void {
    if (c === this.character) return;
    this.save();
    this.character = c;
    this.storage.setJson(PICK, c);
    this.scene.remove(this.climber.group);
    this.climber.dispose();
    this.climber = createClimber(c);
    this.scene.add(this.climber.group);
    this.sim = new ClimbSim(c);
    this.loadClimb();
    this.placeCamera(0, true);
  }

  // ------------------------------------------------------------------ flow

  private bind(): void {
    const tap = (id: string, fn: () => void) => $(id).addEventListener('click', () => { this.sounds.click(); fn(); });
    tap('btn-play', () => this.enter('play'));
    tap('btn-new', () => { this.restart(); this.enter('play'); });
    tap('btn-menu', () => this.enter('pause'));
    tap('btn-resume', () => this.enter('play'));
    tap('btn-again', () => { this.restart(); this.enter('play'); });
    tap('btn-switch', () => { this.save(); this.loadClimb(); this.enter('title'); });
    tap('btn-flag', () => this.backToFlag());
    tap('btn-flag-pause', () => { this.backToFlag(); this.enter('play'); });
    tap('btn-save-exit', () => { this.save(); this.loadClimb(); this.enter('title'); });
    tap('btn-switch-won', () => { this.restart(); this.enter('title'); });
    for (const b of document.querySelectorAll<HTMLButtonElement>('#picker button')) {
      b.addEventListener('click', () => { this.sounds.click(); this.setCharacter(b.dataset.character as Character); });
    }
    tap('btn-mute', () => { $('btn-mute').textContent = this.sounds.toggle() ? 'Sound: off' : 'Sound: on'; });
    tap('btn-haptics', () => { $('btn-haptics').textContent = this.haptics.toggle() ? 'Vibration: on' : 'Vibration: off'; });
    // Giving up needs two taps. The climb is the only thing you have.
    let armed = 0;
    tap('btn-quit', () => {
      const b = $('btn-quit');
      if (performance.now() - armed < 3000) { b.textContent = 'Start over'; armed = 0; this.restart(); this.enter('play'); return; }
      armed = performance.now();
      b.textContent = 'Tap again to lose it all';
      setTimeout(() => { b.textContent = 'Start over'; }, 3000);
    });
    $('btn-mute').textContent = this.sounds.muted ? 'Sound: off' : 'Sound: on';
    $('btn-haptics').textContent = this.haptics.isEnabled() ? 'Vibration: on' : 'Vibration: off';
    if (!this.haptics.isSupported()) $('btn-haptics').classList.add('hidden');
    window.addEventListener('keydown', (e) => {
      if ((e.key === 'r' || e.key === 'R') && this.state === 'play') { this.backToFlag(); return; }
      if (e.key !== 'Escape') return;
      if (this.state === 'play') this.enter('pause'); else if (this.state === 'pause') this.enter('play');
    });
    new LifecyclePause({ onPause: () => { this.save(); if (this.state === 'play') this.enter('pause'); }, onResume: () => {} });
    window.addEventListener('pagehide', () => this.save());
  }

  private enter(s: State): void {
    this.state = s;
    document.body.dataset.state = s;
    for (const [id, on] of [['title', s === 'title'], ['pause', s === 'pause'], ['won', s === 'won']] as const) $(id).classList.toggle('hidden', !on);
    if (s === 'pause') { this.save(); this.pauseFlag(); $('pause-stats').textContent = `${cm(this.sim.by)} cm up · ${clock(this.time)} · ${this.falls} ${this.falls === 1 ? 'fall' : 'falls'}`; }
    $('hint').classList.toggle('hidden', s !== 'play' || this.peak > 4);
  }

  private restart(): void {
    this.sim.reset();
    this.controls.sync(this.sim.aimX, this.sim.aimY);
    this.time = this.peak = this.falls = this.worst = this.returns = 0;
    this.flag = null;
    this.showFlag();
    this.crest = this.sim.by; this.zone = 0;
    this.mountain.resetButton();
    this.storage.remove(SAVE(this.character));
    $('btn-play').textContent = 'Start climbing';
    $('btn-new').classList.add('hidden');
    this.placeCamera(0, true);
  }

  private save(): void {
    if (this.sim.won || this.frozen) return;
    const s: Save = { level: LEVEL_ID, state: this.sim.save(), time: this.time, peak: this.peak, falls: this.falls, worst: this.worst, flag: this.flag, returns: this.returns };
    const was = this.storage.getJson<Save | null>(SAVE(this.character), null);
    this.storage.setJson(SAVE(this.character), s);
    // Show the tick only when the climb actually moved, so it does not blink at you while you stand still
    if (!was || Math.abs(was.state[1] - s.state[1]) > 0.05 || Math.abs(was.state[0] - s.state[0]) > 0.05) {
      const tick = $('saved');
      tick.classList.remove('on');
      void tick.offsetWidth;
      tick.classList.add('on');
    }
  }

  // ------------------------------------------------------------------ simulation

  private tick(): void {
    if (this.frozen || this.state === 'pause' || this.state === 'title') return;
    const sim = this.sim, won = sim.won;
    if (this.state === 'play') {
      sim.aim(this.controls.aimX, this.controls.aimY);
      sim.drive(this.controls.mx, this.controls.act);
      this.time += 1 / T.hz;
    } else sim.drive(0, false);
    sim.step();
    this.events();
    if (sim.won && !won) this.win();
    if (sim.by < -4) { sim.reset(); this.crest = sim.by; }
  }

  private events(): void {
    const sim = this.sim;
    for (const h of sim.hits) {
      const look = SOLIDS[h.solid].look;
      if (h.tip) {
        this.sounds.tap(h.speed, look);
        if (h.speed > 4) this.puffs.dust(h.x, h.y, h.speed * 0.4);
      } else {
        this.sounds.thud(h.speed, look === 'cactus');
        this.climber.land(h.speed);
        if (h.speed > 3) this.puffs.dust(h.x, h.y, h.speed);
        if (h.speed > 8) { this.haptics.vibrate(Math.min(45, h.speed * 2)); if (!this.calm) this.shake = Math.min(0.5, h.speed * 0.022); }
      }
    }
    if (sim.event === 'hit') { this.sounds.tap(9, 'nail'); this.haptics.vibrate(12); }
    else if (sim.event === 'miss') this.sounds.tap(2.5, 'eraser');
    else if (sim.event === 'release') this.sounds.click();
    else if (sim.event === 'jump') { this.sounds.squeak(9); this.puffs.dust(sim.bx, sim.by - T.bodyRadius, 3); }
    if (sim.tipTouching && sim.tipSlip > 2 && Math.random() < 0.05) this.puffs.crumb(sim.tx, sim.ty);

    // A fall is counted once you have come to rest well below where you were
    this.crest = Math.max(this.crest, sim.by);
    const still = sim.grounded && Math.abs(sim.bvy) < 0.6 && Math.abs(sim.bvx) < 1.5;
    this.settled = still ? this.settled + 1 : 0;
    if (this.settled > T.hz * 0.25) {
      const drop = this.crest - sim.by;
      if (drop > 4.2) {
        this.falls += 1;
        this.worst = Math.max(this.worst, drop);
        this.toast(fallLine(drop), `-${Math.round(drop * 4)} cm`);
      }
      this.crest = sim.by;
      const z = this.zoneAt(sim.by);
      const cp = this.checkpointAt(sim.by);
      if (cp > (this.flag?.cp ?? -1) && !sim.won) {
        // First time at rest past a checkpoint: plant a flag here, so a fall never costs more than a few steps
        this.flag = { state: sim.save(), zone: z, cp, x: sim.bx, y: sim.by };
        this.showFlag();
        this.toast(z > this.zone ? ZONES[z].name : 'Checkpoint', `${cm(sim.by)} cm · flag planted`);
        this.sounds.chime(z);
        this.save();
      } else if (z > this.zone && sim.by > this.peak && !sim.won) { this.toast(ZONES[z].name, `${cm(sim.by)} cm`); this.sounds.chime(z); }
      this.zone = z;
      if (sim.by > this.peak) {
        this.peak = sim.by;
        if (cm(this.peak) > this.record.best) { this.record.best = cm(this.peak); this.storage.setJson(RECORD(this.character), this.record); }
      }
    }
  }

  private checkpointAt(y: number): number {
    let c = -1;
    for (let i = 0; i < CHECKPOINTS.length; i++) if (y > CHECKPOINTS[i].y + 0.3) c = i;
    return c;
  }

  private zoneAt(y: number): number {
    let z = 0;
    for (let i = 0; i < ZONES.length; i++) if (y > ZONES[i].y) z = i;
    return z;
  }

  /** Puts the climber back exactly where the last flag was planted. */
  private backToFlag(): void {
    if (!this.flag || this.sim.won) return;
    if (!this.sim.load(this.flag.state)) return;
    this.returns += 1;
    this.controls.sync(this.sim.aimX, this.sim.aimY);
    this.crest = this.sim.by;
    this.settled = 0;
    this.zone = this.flag.zone;
    this.sounds.chime(this.flag.zone);
    this.puffs.dust(this.sim.bx, this.sim.by - T.bodyRadius, 3);
    this.toast(ZONES[this.flag.zone].name, 'back at the flag');
    this.placeCamera(0, true);
    this.save();
  }

  private showFlag(): void {
    this.flagView.visible = !!this.flag;
    if (this.flag) this.flagView.position.set(this.flag.x - 0.15, this.flag.y - T.bodyRadius, -0.55);
  }

  private pauseFlag(): void {
    const b = $('btn-flag-pause');
    b.classList.toggle('hidden', !this.flag);
    if (this.flag) b.textContent = `Back to flag: ${ZONES[this.flag.zone].name}`;
  }

  private win(): void {
    $('toast').classList.remove('on');
    this.toastIn = 0;
    this.mountain.pressButton();
    this.sounds.win();
    this.puffs.confetti(GOAL.x, GOAL.y);
    this.haptics.vibrate([30, 40, 30, 40, 80]);
    const first = this.record.fastest === 0, faster = !first && this.time < this.record.fastest;
    this.record.wins += 1;
    this.record.fastest = first ? this.time : Math.min(this.time, this.record.fastest);
    this.record.best = Math.max(this.record.best, cm(this.sim.by));
    this.storage.setJson(RECORD(this.character), this.record);
    this.storage.remove(SAVE(this.character));
    $('won-time').textContent = clock(this.time);
    $('won-falls').textContent = String(this.falls);
    $('won-worst').textContent = `${Math.round(this.worst * 4)} cm`;
    $('won-note').textContent = `${CLIMBER_INFO[this.character].name}: ` + (faster ? 'new fastest climb.' : first ? 'it ships on Friday. What could go wrong?' : `fastest ${clock(this.record.fastest)}.`)
      + (this.returns ? ` Went back to a flag ${this.returns}×.` : ' No flags needed.');
    this.state = 'won';
    document.body.dataset.state = 'won';
    setTimeout(() => { if (this.state === 'won') this.enter('won'); }, 1700);
  }

  // ------------------------------------------------------------------ view

  private toast(big: string, small: string): void {
    $('toast-big').textContent = big;
    $('toast-small').textContent = small;
    $('toast').classList.add('on');
    this.toastIn = 3.4;
  }

  private hud(): void {
    const text = `${cm(this.sim.by)}|${clock(this.time)}|${this.record.best}`;
    if (text === this.shown) return;
    this.shown = text;
    $('height').textContent = String(cm(this.sim.by));
    $('clock').textContent = clock(this.time);
    const top = cm(GOAL.y);
    $('rail-now').style.bottom = `${Math.min(100, (cm(this.sim.by) / top) * 100)}%`;
    $('rail-best').style.bottom = `${Math.min(100, (this.record.best / top) * 100)}%`;
  }

  private pointerOffset(px: number, py: number): { x: number; y: number } {
    const r = this.canvas.getBoundingClientRect();
    const h = 2 * this.distance * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const ax = (this.sim.bx - this.focus.x) * 0.5, ay = (this.sim.by - this.focus.y) * 0.5;
    return {
      x: ((px - r.left) / r.width - 0.5) * h * this.camera.aspect - ax,
      y: (0.5 - (py - r.top) / r.height) * h - ay + this.lift,
    };
  }

  private resize(): void {
    resizeRenderer(this.renderer, this.dpr.getMaxDpr());
    this.camera.aspect = Math.max(1, this.canvas.clientWidth) / Math.max(1, this.canvas.clientHeight);
    this.camera.updateProjectionMatrix();
  }

  private placeCamera(dt: number, snap = false): void {
    const sim = this.sim, k = snap ? 1 : 1 - Math.exp(-dt * 5.5), ky = snap ? 1 : 1 - Math.exp(-dt * (sim.bvy < -8 ? 11 : 5.5));
    this.focus.x += (sim.bx + sim.aimX * 0.22 - this.focus.x) * k;
    this.focus.y += (sim.by + 0.6 + sim.aimY * 0.18 - this.focus.y) * ky;
    const fast = THREE.MathUtils.clamp((-sim.bvy - 9) / 14, 0, 1);
    this.zoom += (fast * 4 - this.zoom) * (1 - Math.exp(-dt * 2.5));
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    // Never less than 10.5 units tall or 8.6 wide, so phones held upright still see the next ledge
    this.distance = Math.max(10.5 / (2 * tan), 8.6 / (2 * tan * this.camera.aspect)) + this.zoom;
    this.shake = Math.max(0, this.shake - dt * 1.6);
    const sx = Math.sin(this.wall * 61) * this.shake * 0.5, sy = Math.cos(this.wall * 73) * this.shake * 0.5;
    // On the title screen the duck sits low, clear of the words. Upright phones look further up the climb.
    const lift = this.state === 'title' ? 2.6 * Math.max(1, 0.62 / this.camera.aspect) : this.camera.aspect < 1 ? 2 : 0;
    this.lift += (lift - this.lift) * (snap ? 1 : 1 - Math.exp(-dt * 3.5));
    this.camera.position.set(this.focus.x + sx, this.focus.y + this.lift + this.distance * 0.075 + sy, this.distance);
    this.camera.lookAt(this.focus.x + sx, this.focus.y + this.lift + sy, 0);
    this.sun.target.position.set(this.focus.x, this.focus.y, 0);
    this.sun.position.set(this.focus.x + 7, this.focus.y + 15, 13);
  }

  private render(dt: number): void {
    this.wall += dt;
    if (this.dpr.sample(this.loop.getPerfMetrics().fps, dt)) this.resize();
    this.placeCamera(dt);
    this.mountain.update(this.sim, this.wall, dt);
    this.room.update(this.wall);
    const playing = this.state === 'play';
    this.climber.update(this.sim, dt, {
      show: playing && (this.character === 'noodle' ? this.controls.touch : this.character === 'hamster' ? true : !this.controls.touch),
    });
    this.puffs.update(dt);
    this.sounds.bed(-this.sim.bvy, this.sim.tipTouching ? this.sim.tipSlip : 0, this.state === 'pause' || this.state === 'title');
    this.renderer.render(this.scene, this.camera);
    this.hud();
    if (this.toastIn > 0) { this.toastIn -= dt; if (this.toastIn <= 0) $('toast').classList.remove('on'); }
    if (this.state === 'play') {
      if (this.peak > 3) $('hint').classList.add('hidden');
      // Offer the flag only once you have fallen clearly below it
      const want = !!this.flag && this.sim.by < this.flag.y - 1.5;
      if (want !== this.flagButton) { this.flagButton = want; $('btn-flag').classList.toggle('on', want); }
      this.saveIn -= dt;
      if (this.saveIn <= 0) { this.saveIn = 2; this.save(); }
    }
  }

  private expose(): void {
    if (!import.meta.env.DEV) return;
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const game = this;
    window.__OVERDUE__ = {
      get sim() { return game.sim; },
      stats: () => ({
        height: cm(this.sim.by), best: this.record.best, falls: this.falls, time: this.time, state: this.state,
        calls: this.renderer.info.render.calls, triangles: this.renderer.info.render.triangles, fps: this.loop.getPerfMetrics().fps,
      }),
      teleport: (x, y) => {
        const s = this.sim.save();
        s[0] = x; s[1] = y; s[2] = s[3] = s[6] = s[7] = 0; s[4] = x + 1; s[5] = y + 0.6;
        this.sim.load(s);
        this.crest = y;
        this.placeCamera(0, true);
      },
      play: (moves, until = Infinity) => {
        this.sim.reset();
        for (let i = 0; i < 120; i++) this.sim.step();
        for (let m = 0; m < moves.length && this.sim.time < until; m += 4) {
          let ax = this.sim.aimX, ay = this.sim.aimY;
          for (let i = 0; i < moves[m + 3] && this.sim.time < until; i++) {
            const dx = moves[m] - ax, dy = moves[m + 1] - ay, d = len(dx, dy), s = moves[m + 2] / T.hz;
            if (d > s) { ax += (dx / d) * s; ay += (dy / d) * s; } else { ax = moves[m]; ay = moves[m + 1]; }
            this.sim.aim(ax, ay);
            this.sim.step();
          }
        }
        this.controls.sync(this.sim.aimX, this.sim.aimY);
        this.crest = this.sim.by;
        this.peak = Math.max(this.peak, 5); $('hint').classList.add('hidden');
        if (this.sim.won) this.win();
        this.placeCamera(0, true);
      },
      playInputs: (moves, until = Infinity) => {
        this.sim.reset();
        for (let i = 0; i < 120; i++) this.sim.step();
        for (let m = 0; m < moves.length && this.sim.time < until && !this.sim.won; m += 5) {
          for (let i = 0; i < moves[m + 4] && this.sim.time < until && !this.sim.won; i++) {
            this.sim.aim(moves[m], moves[m + 1]);
            this.sim.drive(moves[m + 2], moves[m + 3] === 1);
            this.sim.step();
          }
        }
        this.controls.sync(this.sim.aimX, this.sim.aimY);
        this.crest = this.sim.by;
        this.peak = Math.max(this.peak, 5); $('hint').classList.add('hidden');
        if (this.sim.won) this.win();
        this.placeCamera(0, true);
      },
      pick: (c) => this.setCharacter(c),
      flag: () => this.flag && { zone: this.flag.zone, x: this.flag.x, y: this.flag.y, returns: this.returns, button: this.flagButton },
      backToFlag: () => this.backToFlag(),
      freeze: (on) => { this.frozen = on; },
    };
  }
}

/** A sticky note on a pencil: the checkpoint flag. Built once, moved when a new flag is planted. */
function makeFlag(): THREE.Group {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.5, 8), new THREE.MeshStandardMaterial({ color: '#e2a93b', roughness: 0.6 }));
  pole.position.y = 0.75;
  const note = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.48), new THREE.MeshStandardMaterial({ color: '#ffd23f', roughness: 0.8, side: THREE.DoubleSide, emissive: '#5a4200', emissiveIntensity: 0.35 }));
  note.position.set(0.33, 1.24, 0);
  note.rotation.y = -0.25;
  pole.castShadow = note.castShadow = true;
  g.add(pole, note);
  g.visible = false;
  return g;
}
