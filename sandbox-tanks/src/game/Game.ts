import * as THREE from 'three';
import { FixedLoop, SafeStorage } from '@shell/headless';
import { AdaptiveDpr, GestureGuards, Haptics, LifecyclePause } from '@shell/platform';
import { createRenderer, resizeRenderer } from '@shell/three';
import { Sounds } from '../audio/Sounds.ts';
import { AI, T, TANK, TANKS, WEAPONS, type Difficulty } from '../data/tuning.ts';
import { Brain, type Plan } from '../sim/Brain.ts';
import { TankSim, type SimEvent } from '../sim/TankSim.ts';
import { Fx } from '../view/Fx.ts';
import { TankView } from '../view/TankView.ts';
import { World } from '../view/World.ts';
import { Post } from '../view/Post.ts';

const STATS = 'sandbox-tanks:v2:stats';
const LEVEL = 'sandbox-tanks:v1:level';
const PICK = 'sandbox-tanks:v2:tank';
interface Stats { wins: number; losses: number; streak: number; best: number }
type State = 'title' | 'play' | 'pause' | 'over';
const HUMAN = 0, CPU = 1;
const TEAM = ['#2fae7a', '#e2683c'];
const LEVEL_NAME: Record<Difficulty, string> = { easy: 'Easy', normal: 'Normal', hard: 'Hard' };

const $ = <E extends HTMLElement>(id: string) => document.getElementById(id) as E;
const deg = (r: number) => (r * 180) / Math.PI;

function freshSeed(): number {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] | 0;
}

const HIT_LINES = ['Direct hit!', 'Bullseye!', 'Ka-boom!', 'Right on target!', 'Smashing!'];
const MISS_LINES = ['Just dirt.', 'Close!', 'Not quite.', 'The hill took that one.'];

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(24, 1, 0.5, 600);
  private readonly world = new World();
  private readonly fx = new Fx();
  private tanks: TankView[] = [];
  private sim: TankSim;
  private readonly brain: Brain;
  private readonly storage = new SafeStorage();
  private readonly sounds = new Sounds(this.storage);
  private readonly haptics = new Haptics({ storage: this.storage, storageKey: 'sandbox-tanks:v1:haptics' });
  private readonly dpr = new AdaptiveDpr({ maxDpr: Math.min(2, window.devicePixelRatio || 1), minDpr: 1 });
  private readonly loop: FixedLoop;
  private readonly post: Post;
  /** Seconds left of the whole-field look at the start of a match. */
  private overview = 0;
  private readonly calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  private state: State = 'title';
  private level: Difficulty;
  private pick: string;
  private stats: Stats;
  private readonly view = { x: 0, y: 6, half: 28 };
  private readonly goal = { x: 0, y: 6, half: 28 };
  private shake = 0;
  private toastIn = 0;
  private cardIn = 0;
  private hold = 0;
  private time = 0;
  private lastBoom = { x: 0, y: 0 };
  private hintShown = false;

  private aiJob: Generator<void, Plan> | null = null;
  private aiPlan: Plan | null = null;
  private aiClock = 0;
  private aiStage: 'idle' | 'think' | 'drive' | 'aim' | 'wait' = 'idle';
  private aiFrom = 0;

  private drag: { id: number; x: number; y: number; moved: boolean } | null = null;
  private readonly keys = new Set<string>();
  private padDir = 0;
  private turnDealt = 0;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.renderer = createRenderer(canvas, { toneMapping: THREE.NoToneMapping, shadows: true });
    this.scene.background = skyTexture();
    this.scene.fog = new THREE.Fog('#bfe4fa', 260, 700);
    this.post = new Post(this.renderer, this.scene, this.camera);
    this.level = (['easy', 'normal', 'hard'] as Difficulty[]).find((d) => d === this.storage.getJson<string>(LEVEL, 'normal')) ?? 'normal';
    const picked = this.storage.getJson<string>(PICK, 'mbt');
    this.pick = TANK[picked] ? picked : 'mbt';
    this.stats = { wins: 0, losses: 0, streak: 0, best: 0, ...this.storage.getJson<Partial<Stats>>(STATS, {}) };
    this.brain = new Brain(this.level);
    this.sim = this.previewSim();
    this.makeTanks();

    this.scene.add(this.world.group, this.fx.group);
    this.scene.add(new THREE.HemisphereLight('#e8f4ff', '#6b8a3a', 1.5));
    const sun = new THREE.DirectionalLight('#fff4dc', 2.2);
    sun.position.set(-18, 30, 22);
    sun.castShadow = true;
    const size = Math.min(window.innerWidth, window.innerHeight) < 600 ? 1024 : 2048;
    sun.shadow.mapSize.set(size, size);
    Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 22, bottom: -6, near: 1, far: 90 });
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.03;
    this.scene.add(sun, sun.target);

    new GestureGuards(canvas);
    this.loop = new FixedLoop(() => this.tick(), (_a, dt) => this.render(dt), { fixedHz: T.hz, maxFrameDeltaSeconds: 0.05, maxSubSteps: 12 });
    this.bind();
    new ResizeObserver(() => this.resize()).observe(canvas);
    this.resize();
    this.world.update(this.sim, 0, 0);
    this.title();
    Object.assign(this.view, this.goal);
    this.expose();
  }

  start(): void { this.loop.start(); }

  // ------------------------------------------------------------------ matches

  /** A quiet battlefield for the title screen, with the chosen tank on it. */
  private previewSim(): TankSim {
    return new TankSim({ seed: 4242, classes: [this.pick, 'mbt'] });
  }

  private makeTanks(): void {
    for (const t of this.tanks) { this.scene.remove(t.group); t.dispose(); }
    this.tanks = this.sim.tanks.map((t, i) => new TankView(t.cls, TEAM[i], TANK[t.cls].colour, i ? -1 : 1));
    for (const t of this.tanks) this.scene.add(t.group);
  }

  private newMatch(): void {
    const others = TANKS.map((t) => t.id);
    const cpu = others[Math.abs(freshSeed()) % others.length];
    this.sim = new TankSim({ seed: freshSeed(), classes: [this.pick, cpu] });
    this.brain.difficulty = this.level;
    this.brain.reset();
    this.makeTanks();
    this.fx.clear();
    this.world.reset();
    this.world.update(this.sim, 0, this.time);
    this.aiJob = null; this.aiPlan = null; this.aiStage = 'idle';
    this.drag = null; this.padDir = 0;
    $('cpu-name').innerHTML = `Computer <small>${TANK[cpu].name} · ${LEVEL_NAME[this.level]}</small>`;
    $('you-name').innerHTML = `You <small>${TANK[this.pick].name}</small>`;
    $('tray').classList.add('hidden');
    this.enter('play');
    this.banner();
    this.sounds.turn(true);
    $('card-name').innerHTML = `${TANK[this.pick].name} vs ${TANK[cpu].name}<small>${this.sim.style} · ${this.sim.deal.length} weapons dealt</small>`;
    $('card-name').classList.add('on');
    this.cardIn = 2.4;
    this.overview = this.camera.aspect >= 1 ? 2.2 : 1.1;
    if (!this.hintShown) $('hint').classList.remove('hidden');
  }

  private enter(s: State): void {
    this.state = s;
    document.body.dataset.state = s;
    $('title').classList.toggle('hidden', s !== 'title');
    $('pause').classList.toggle('hidden', s !== 'pause');
    $('over').classList.toggle('hidden', s !== 'over');
    if (s !== 'play') { this.drag = null; document.body.classList.remove('dragging'); this.sounds.flight(false, 0, false); this.setDrive(0); }
  }

  private title(): void {
    this.enter('title');
    $('card-name').classList.remove('on');
    if (this.sim.phase !== 'aim' || this.sim.tanks[HUMAN].cls !== this.pick || this.sim.round > 1) {
      this.sim = this.previewSim();
      this.makeTanks();
      this.fx.clear();
    }
    document.querySelectorAll<HTMLButtonElement>('#levels button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.level === this.level)));
    const garage = $('garage');
    garage.innerHTML = '';
    const max = { hp: 0, mob: 0, rng: 0 };
    for (const c of TANKS) { max.hp = Math.max(max.hp, c.health / c.armour); max.mob = Math.max(max.mob, c.fuel); max.rng = Math.max(max.rng, c.velocity); }
    for (const c of TANKS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(c.id === this.pick));
      const bar = (label: string, v: number) => `<div class="stat">${label}<i style="--v:${Math.round(v * 100)}%"></i></div>`;
      b.innerHTML = `<b>${c.name}</b><span>${c.role}</span>${bar('Toughness', c.health / c.armour / max.hp)}${bar('Mobility', c.fuel / max.mob)}${bar('Range', (c.velocity - 0.7) / (max.rng - 0.7))}<div class="specials">${c.specials.map((s) => WEAPONS[s].name).join(' · ')}</div>`;
      b.addEventListener('click', () => {
        this.pick = c.id;
        this.storage.setJson(PICK, c.id);
        this.sounds.click();
        this.title();
      });
      garage.appendChild(b);
      if (c.id === this.pick) requestAnimationFrame(() => b.scrollIntoView({ inline: 'center', block: 'nearest' }));
    }
    const s = this.stats;
    $('stats').textContent = s.wins + s.losses ? `${s.wins} ${s.wins === 1 ? 'win' : 'wins'}, ${s.losses} ${s.losses === 1 ? 'loss' : 'losses'} · best streak ${s.best}` : 'Drag back to aim, press Fire. Mind the wind.';
  }

  private finish(winner: number): void {
    const won = winner === HUMAN;
    const s = this.stats;
    if (won) { s.wins += 1; s.streak += 1; s.best = Math.max(s.best, s.streak); } else { s.losses += 1; s.streak = 0; }
    this.storage.setJson(STATS, s);
    const me = this.sim.tanks[HUMAN];
    $('over-title').textContent = winner < 0 ? 'Both gone!' : won ? 'Victory!' : 'Defeated.';
    $('over-line').textContent = winner < 0 ? 'A draw. Rematch?' : won ? (me.health > me.maxHealth * 0.6 ? 'Barely a scratch on you.' : me.health > me.maxHealth * 0.25 ? 'A good, honest fight.' : 'That was far too close.') : `The ${TANK[this.sim.tanks[CPU].cls].name} got its range first. Rematch?`;
    $('over-dealt').textContent = String(me.dealt);
    $('over-acc').textContent = me.shots ? `${Math.round((100 * me.hits) / me.shots)}%` : '–';
    $('over-streak').textContent = String(s.streak);
    if (won) this.sounds.win(); else this.sounds.lose();
    this.haptics.vibrate(won ? [30, 40, 30, 40, 90] : [120]);
    window.setTimeout(() => { if (this.state === 'play') this.enter('over'); }, 1800);
  }

  // ------------------------------------------------------------------ input

  private bind(): void {
    const tap = (id: string, fn: () => void) => $(id).addEventListener('click', () => { this.sounds.click(); fn(); });
    tap('btn-play', () => this.newMatch());
    tap('btn-again', () => this.newMatch());
    tap('btn-title', () => this.title());
    tap('btn-menu', () => { if (this.state === 'play') this.enter('pause'); });
    tap('btn-resume', () => this.enter('play'));
    tap('btn-giveup', () => { this.stats.losses += 1; this.stats.streak = 0; this.storage.setJson(STATS, this.stats); this.title(); });
    tap('btn-mute', () => { const m = this.sounds.toggle(); $('btn-mute').textContent = `Sound: ${m ? 'off' : 'on'}`; });
    tap('btn-music', () => { const m = this.sounds.toggleMusic(); $('btn-music').textContent = `Music: ${m ? 'on' : 'off'}`; });
    tap('btn-haptics', () => { const on = this.haptics.toggle(); $('btn-haptics').textContent = `Vibration: ${on ? 'on' : 'off'}`; });
    $('btn-mute').textContent = `Sound: ${this.sounds.muted ? 'off' : 'on'}`;
    $('btn-music').textContent = `Music: ${this.sounds.music ? 'on' : 'off'}`;
    $('btn-haptics').textContent = `Vibration: ${this.haptics.isEnabled() ? 'on' : 'off'}`;
    if (!this.haptics.isSupported()) $('btn-haptics').classList.add('hidden');
    document.querySelectorAll<HTMLButtonElement>('#levels button').forEach((b) => b.addEventListener('click', () => {
      this.level = b.dataset.level as Difficulty;
      this.storage.setJson(LEVEL, this.level);
      this.sounds.click();
      document.querySelectorAll<HTMLButtonElement>('#levels button').forEach((x) => x.setAttribute('aria-checked', String(x.dataset.level === this.level)));
    }));
    $('btn-fire').addEventListener('click', () => this.fire());
    // Angle and power arrows: tap for one step, hold to keep going faster
    const nudge = (da: number, dp: number) => {
      if (!this.myTurn()) return;
      const t = this.sim.tanks[HUMAN];
      this.sim.aim(t.angle + da, t.power + dp);
      this.sounds.tick();
      this.hintShown = true; $('hint').classList.add('hidden');
    };
    repeatButton($('btn-angle-left'), () => nudge(1, 0));
    repeatButton($('btn-angle-right'), () => nudge(-1, 0));
    repeatButton($('btn-power-down'), () => nudge(0, -0.01));
    repeatButton($('btn-power-up'), () => nudge(0, 0.01));
    $('btn-weapon').addEventListener('click', () => { this.sounds.click(); this.toggleTray(); });
    // Hold to drive
    for (const [id, dir] of [['btn-left', -1], ['btn-right', 1]] as [string, number][]) {
      const el = $(id);
      el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); this.padDir = dir; });
      const stop = () => { if (this.padDir === dir) this.padDir = 0; };
      el.addEventListener('pointerup', stop);
      el.addEventListener('pointercancel', stop);
      el.addEventListener('lostpointercapture', stop);
    }
    window.addEventListener('pointerdown', () => this.sounds.playMusic());

    this.canvas.addEventListener('pointerdown', (e) => {
      if (!this.myTurn()) return;
      $('tray').classList.add('hidden');
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
      this.canvas.setPointerCapture(e.pointerId);
      document.body.classList.add('dragging');
    });
    this.canvas.addEventListener('pointermove', (e) => {
      const d = this.drag;
      if (!d || d.id !== e.pointerId || !this.myTurn()) return;
      const px = d.x - e.clientX, py = e.clientY - d.y, len = Math.hypot(px, py);
      if (len < 12 && !d.moved) return;
      d.moved = true;
      const full = 0.3 * Math.min(window.innerWidth, window.innerHeight);
      const angle = deg(Math.atan2(py, px));
      const t = this.sim.tanks[HUMAN];
      const a0 = Math.round(t.angle), p0 = Math.round(t.power * 100);
      this.sim.aim(angle < -90 ? 180 : angle < 0 ? 0 : angle, Math.min(1, len / full));
      if (Math.round(t.angle) !== a0 || Math.round(t.power * 100) !== p0) this.sounds.tick();
      if (!this.hintShown) { this.hintShown = true; $('hint').classList.add('hidden'); }
    });
    const end = (e: PointerEvent) => { if (this.drag?.id !== e.pointerId) return; this.drag = null; document.body.classList.remove('dragging'); };
    this.canvas.addEventListener('pointerup', end);
    this.canvas.addEventListener('pointercancel', end);

    window.addEventListener('keydown', (e) => {
      this.sounds.playMusic();
      if (e.key === 'Escape') { if (this.state === 'play') this.enter('pause'); else if (this.state === 'pause') this.enter('play'); return; }
      if (this.state !== 'play') return;
      this.keys.add(e.key.length === 1 ? e.key.toLowerCase() : e.key);
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); this.fire(); }
      if (e.key === 'q' || e.key === 'Q' || e.key === 'e' || e.key === 'E') this.cycleWeapon(e.key.toLowerCase() === 'e' ? 1 : -1);
      const n = Number(e.key);
      if (n >= 1 && n <= 9) { const list = this.owned(); if (list[n - 1]) this.pickWeapon(list[n - 1]); }
      if (e.key.startsWith('Arrow')) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key));
    window.addEventListener('blur', () => { this.keys.clear(); this.padDir = 0; });
    new LifecyclePause({ onPause: () => { if (this.state === 'play') this.enter('pause'); }, onResume: () => {} });
  }

  private myTurn(): boolean { return this.state === 'play' && this.sim.phase === 'aim' && this.sim.turn === HUMAN && !this.sim.tanks[HUMAN].falling; }

  private setDrive(dir: number): void {
    if (this.sim.turn === HUMAN || dir === 0) { if (this.sim.tanks[this.sim.turn].drive !== dir) this.sim.setDrive(dir); }
  }

  private fire(): void {
    if (!this.myTurn()) return;
    this.setDrive(0);
    this.padDir = 0;
    $('tray').classList.add('hidden');
    if (this.sim.fire()) { this.hintShown = true; $('hint').classList.add('hidden'); }
  }

  private owned(): string[] {
    const me = this.sim.tanks[HUMAN];
    return Object.keys(me.ammo).filter((w) => me.ammo[w] > 0);
  }

  private toggleTray(): void {
    const tray = $('tray');
    if (!tray.classList.contains('hidden')) { tray.classList.add('hidden'); return; }
    if (!this.myTurn()) return;
    const me = this.sim.tanks[HUMAN], specials = TANK[me.cls].specials;
    tray.innerHTML = '';
    this.owned().forEach((id, i) => {
      const w = WEAPONS[id], left = me.ammo[id];
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'menuitemradio');
      b.setAttribute('aria-checked', String(me.weapon === id));
      b.style.setProperty('--c', w.colour);
      b.innerHTML = `<b>${w.name}</b><span>${w.line}</span><em>${left === Infinity ? '∞' : `${left} left`}${specials.includes(id as never) ? ' · special' : ''}${i < 9 ? ` · ${i + 1}` : ''}</em>`;
      b.addEventListener('click', () => { this.pickWeapon(id); tray.classList.add('hidden'); });
      tray.appendChild(b);
    });
    tray.classList.remove('hidden');
  }

  private pickWeapon(id: string): void {
    if (!this.myTurn()) return;
    if (this.sim.pick(id)) this.sounds.click(); else this.sounds.denied();
  }

  private cycleWeapon(dir: number): void {
    const list = this.owned(), me = this.sim.tanks[HUMAN];
    this.pickWeapon(list[(list.indexOf(me.weapon) + dir + list.length) % list.length]);
  }

  // ------------------------------------------------------------------ the clock

  private tick(): void {
    if (this.state !== 'play') return;
    if (this.sim.turn === HUMAN && this.sim.phase === 'aim') {
      const want = this.padDir || (this.keys.has('a') ? -1 : this.keys.has('d') ? 1 : 0);
      if (want !== this.sim.tanks[HUMAN].drive && (want === 0 || this.sim.tanks[HUMAN].fuel > 0)) this.sim.setDrive(want);
      if (this.keys.size) {
        const t = this.sim.tanks[HUMAN], fine = this.keys.has('Shift') ? 0.25 : 1;
        let a = t.angle, p = t.power;
        if (this.keys.has('ArrowLeft')) a += (40 * fine) / T.hz;
        if (this.keys.has('ArrowRight')) a -= (40 * fine) / T.hz;
        if (this.keys.has('ArrowUp')) p += (0.35 * fine) / T.hz;
        if (this.keys.has('ArrowDown')) p -= (0.35 * fine) / T.hz;
        if (a !== t.angle || p !== t.power) { this.sim.aim(a, p); this.hintShown = true; $('hint').classList.add('hidden'); }
      }
    }
    this.sim.step();
  }

  private render(dt: number): void {
    this.time += dt;
    this.sounds.playMusic();
    if (this.state === 'play') { this.events(); this.computer(dt); } else this.sim.events.length = 0;
    const sim = this.sim;
    this.world.update(sim, dt, this.time);
    this.fx.syncShells(sim.shells, dt);
    this.fx.update(dt);
    sim.tanks.forEach((t, i) => {
      this.tanks[i].update(t, dt, this.time);
      this.tanks[i].face(this.camera);
      const c = TANK[t.cls];
      if (t.health <= 0 && Math.random() < dt * 14) this.fx.smoke(t.x, t.y + 1.1 * c.size);
      if (t.health > 0 && t.health < t.maxHealth * 0.3 && Math.random() < dt * 3) this.fx.smoke(t.x - 0.3, t.y + c.size);
      if (t.drive !== 0 && Math.random() < dt * 30) this.fx.dust(t.x - t.drive * 0.9 * c.size, t.y, 1, 1.5);
    });
    const showAim = this.myTurn() && !this.sim.busy;
    if (showAim) {
      const m = sim.muzzle(HUMAN), t = sim.tanks[HUMAN], wpn = WEAPONS[t.weapon];
      const speed = t.power * T.maxPower * TANK[t.cls].velocity * (wpn.speed ?? 1);
      this.fx.aim(wpn.mechanic !== 'repair', m.x, m.y, m.dx * speed, m.dy * speed, 0.3, wpn.gravity ?? 1);
    } else this.fx.aim(false, 0, 0, 0, 0, 0);
    this.fx.faceDots(this.camera);
    const flying = sim.shells.some((s) => !s.rolling && s.timer < 0) && this.state === 'play';
    const top = flying ? sim.shells.reduce((a, s) => (s.y > a.y ? s : a)) : null;
    this.sounds.flight(flying, top ? Math.min(1, top.y / 30) : 0, !!top && top.vy < 0);
    this.sounds.beds(sim.tanks.some((t) => t.drive !== 0) && this.state === 'play', this.state !== 'play');
    this.placeCamera(dt);
    this.hud(dt);
    this.post.render(this.scene, this.camera, this.loop.getPerfMetrics().fps, dt);
    if (this.dpr.sample(this.loop.getPerfMetrics().fps, dt)) this.resize();
  }

  private events(): void {
    const ev = this.sim.events;
    if (!ev.length) return;
    for (const e of ev) this.handle(e);
    ev.length = 0;
  }

  private handle(e: SimEvent): void {
    switch (e.type) {
      case 'fire': {
        const m = this.sim.muzzle(e.tank), w = WEAPONS[e.weapon];
        this.fx.muzzle(m.x, m.y, m.dx, m.dy);
        this.tanks[e.tank].fired();
        this.sounds.fire(w.radius > 2);
        this.shake = Math.max(this.shake, 0.15);
        if (e.tank === HUMAN) this.haptics.vibrate(15);
        this.turnDealt = 0;
        this.banner();
        break;
      }
      case 'boom':
        this.fx.boom(e.x, e.y, e.r, e.kind, this.calm, WEAPONS[e.weapon].mechanic === 'blast' ? '#ffb347' : WEAPONS[e.weapon].colour);
        if (e.kind === 'blast' || e.kind === 'burn' || (e.kind === 'air' && e.y - this.sim.heightAt(e.x) < e.r * 1.5)) this.world.scorch(e.x, e.kind === 'burn' ? 0.7 : e.r);
        if (e.kind === 'quake') this.shake = Math.max(this.shake, 1.2);
        if (e.kind === 'burn') this.sounds.pop(); else this.sounds.boom(e.r, e.kind === 'dirt' || e.kind === 'dig');
        if (e.kind !== 'burn') this.shake = Math.max(this.shake, this.calm ? 0.1 : Math.min(1, e.r * 0.28));
        this.lastBoom = { x: e.x, y: e.y };
        this.hold = 0.9;
        break;
      case 'damage':
        this.tanks[e.tank].hit(e.amount);
        if (e.burn) {
          // Burning adds up in one number instead of a stack of little ones
          const f = this.burning[e.tank];
          if (f && f.t < 1) { f.total += e.amount; f.el.textContent = `-${f.total} 🔥`; f.t = Math.min(f.t, 0.3); }
          else this.burning[e.tank] = this.floater(e.x, e.y, `-${e.amount} 🔥`, 'burn', e.amount);
        } else {
          this.sounds.clank(e.amount);
          this.floater(e.x, e.y, `-${e.amount}`, e.amount >= 30 ? 'big' : e.by === e.tank ? 'self' : '');
        }
        if (e.tank === HUMAN) this.haptics.vibrate(e.amount >= 25 ? [60, 30, 60] : 40);
        if (e.by >= 0 && e.by !== e.tank) this.turnDealt += e.amount;
        break;
      case 'warp':
        this.fx.sparkle(e.x, e.y + 1, '#c7a6ff');
        this.sounds.pop();
        this.toast(e.tank === HUMAN ? 'Teleported!' : 'Computer teleports', '');
        break;
      case 'repair': {
        const t = this.sim.tanks[e.tank];
        this.fx.sparkle(t.x, t.y + 1, '#7dff9a');
        this.floater(t.x, t.y + 2, `+${e.amount}`, 'heal');
        this.sounds.turn(true);
        this.toast(e.tank === HUMAN ? 'Patched up!' : 'Computer repairs', `+${e.amount} health`);
        break;
      }
      case 'bounce': this.fx.dust(e.x, e.y, 6, 3); this.sounds.bounce(e.speed); break;
      case 'split': this.sounds.pop(); this.fx.muzzle(e.x, e.y, 0, -1); break;
      case 'roll': this.fx.dust(e.x, e.y, 8, 2.5); this.sounds.bounce(6); break;
      case 'land': this.fx.dust(this.sim.tanks[e.tank].x, this.sim.tanks[e.tank].y, Math.round(6 + e.drop * 4), 2.5); this.sounds.thud(e.drop); if (e.damage) this.toast('Ouch, a fall!', `-${e.damage}`); break;
      case 'blocked': if (this.sim.turn === HUMAN) { this.sounds.denied(); this.toast('Too steep', 'This tank cannot climb that'); this.padDir = 0; } break;
      case 'lost': if (this.sim.turn === HUMAN) this.toast('Off the map!', 'The shell flew off the edge'); break;
      case 'turn': {
        const shooter = 1 - e.tank;
        if (shooter === HUMAN) this.toast(this.turnDealt ? HIT_LINES[Math.floor(Math.random() * HIT_LINES.length)] : MISS_LINES[Math.floor(Math.random() * MISS_LINES.length)], this.turnDealt ? `${this.turnDealt} damage` : '');
        this.sounds.turn(e.tank === HUMAN);
        this.banner();
        break;
      }
      case 'over': this.finish(e.winner); break;
    }
  }

  // ------------------------------------------------------------------ the computer's turn

  private computer(dt: number): void {
    const sim = this.sim;
    if (sim.phase !== 'aim' || sim.turn !== CPU) { this.aiStage = 'idle'; return; }
    const cfg = AI[this.level], me = sim.tanks[CPU];
    this.aiClock += dt;
    switch (this.aiStage) {
      case 'idle':
        this.aiJob = this.brain.think(sim);
        this.aiPlan = null;
        this.aiClock = 0;
        this.aiStage = 'think';
        break;
      case 'think': {
        const t0 = performance.now();
        while (this.aiJob && performance.now() - t0 < 7) {
          const r = this.aiJob.next();
          if (r.done) { this.aiPlan = r.value; this.aiJob = null; }
        }
        sim.aim(me.angle + Math.sin(this.aiClock * 2.3) * 0.25, me.power);
        if (this.aiPlan && this.aiClock > cfg.think * 0.6) {
          if (this.aiPlan.drive) { this.aiFrom = me.x; sim.setDrive(Math.sign(this.aiPlan.drive)); this.aiStage = 'drive'; } else this.beginAim();
        }
        break;
      }
      case 'drive':
        if (me.drive !== 0 && Math.abs(me.x - this.aiFrom) >= Math.abs(this.aiPlan!.drive)) sim.setDrive(0);
        if (!sim.busy) this.beginAim();
        break;
      case 'aim':
        if (this.aiClock > 0.75) { this.aiStage = 'wait'; this.aiClock = 0; }
        break;
      case 'wait':
        if (this.aiClock > 0.3) { sim.fire(); this.aiStage = 'idle'; }
        break;
    }
  }

  private beginAim(): void {
    const p = this.aiPlan!;
    this.sim.pick(p.weapon);
    this.sim.aim(p.angle, p.power);
    this.aiStage = 'aim';
    this.aiClock = 0;
    if (p.weapon !== 'shell') this.toast(`Computer picks ${WEAPONS[p.weapon].name}`, '');
  }

  // ------------------------------------------------------------------ camera

  private placeCamera(dt: number): void {
    const sim = this.sim, aspect = this.camera.aspect;
    // The camera follows the action close up, so tanks and shells are big; the match opens on the whole field
    this.overview = Math.max(0, this.overview - dt);
    const portrait = this.overview <= 0;
    const near = aspect < 1 ? 9.5 : this.canvas.clientHeight < 500 ? 13 : 16.5;
    const whole = T.half - 2.5;
    if (this.state === 'title') {
      // Close on your tank, drifting slowly
      // Your tank sits in the clear space above the garage cards
      const t = sim.tanks[HUMAN];
      const tall = aspect < 1;
      this.goal.x = t.x + (tall ? 0 : 2.5) + Math.sin(this.time / 4) * 0.4; this.goal.y = t.y - (tall ? 0.6 : 1.4); this.goal.half = tall ? 4 : 7.5;
    } else if (sim.shells.length) {
      let lo = Infinity, hi = -Infinity, up = 0;
      for (const s of sim.shells) { lo = Math.min(lo, s.x); hi = Math.max(hi, s.x); up = Math.max(up, s.y); }
      if (portrait) {
        const half = near + 0.5;
        this.goal.x = Math.max(-T.half + half - 2, Math.min(T.half - half + 2, (lo + hi) / 2));
        this.goal.half = half + (hi - lo) / 2;
      } else { this.goal.x = 0; this.goal.half = whole; }
      this.goal.y = Math.max(portrait ? 6.5 : 8.5, Math.min(34, up * 0.55));
    } else if (this.hold > 0) {
      this.hold -= dt;
      if (portrait) { this.goal.x = Math.max(-T.half + near - 1, Math.min(T.half - near + 1, this.lastBoom.x)); this.goal.half = near; }
      this.goal.y = portrait ? Math.max(4, this.lastBoom.y + 1) : 8.5;
    } else {
      const t = sim.tanks[sim.turn];
      if (portrait) {
        const foe = sim.tanks[1 - sim.turn];
        const half = near;
        const x = t.x + Math.sign(foe.x - t.x) * near * 0.5;
        this.goal.x = Math.max(-T.half + half - 2.5, Math.min(T.half - half + 2.5, x));
        this.goal.half = half;
      } else { this.goal.x = 0; this.goal.half = whole; }
      this.goal.y = portrait ? Math.max(4, t.y * 0.65 + foeY(sim, sim.turn) * 0.35 + 1.4) : 8.5;
    }
    const k = Math.min(1, dt * (sim.shells.length ? 3.2 : 2.2));
    this.view.x += (this.goal.x - this.view.x) * k;
    this.view.y += (this.goal.y - this.view.y) * k;
    this.view.half += (this.goal.half - this.view.half) * k;
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const dist = Math.max(this.view.half / (tan * aspect), (this.view.y + 4) / tan * (this.state === 'title' ? 0.45 : 1)) + 3;
    this.shake = Math.max(0, this.shake - dt * 2.2);
    const s = this.shake * this.shake;
    const jx = (Math.random() - 0.5) * s * 1.4, jy = (Math.random() - 0.5) * s * 1.4;
    this.camera.position.set(this.view.x + jx, this.view.y + dist * 0.12 + jy, dist + 2.4);
    this.camera.lookAt(this.view.x, this.view.y - 0.6, 0);
  }

  // ------------------------------------------------------------------ HUD

  private banner(): void {
    const sim = this.sim;
    let text = '';
    if (this.state === 'play' && sim.phase === 'aim') text = sim.turn === HUMAN ? 'Your turn' : 'Computer is aiming…';
    $('banner').textContent = text;
    document.querySelectorAll('.card').forEach((c) => c.classList.toggle('turn', sim.phase === 'aim' && Number((c as HTMLElement).dataset.side) === sim.turn));
  }

  private hud(dt: number): void {
    const sim = this.sim;
    document.body.dataset.aim = this.myTurn() ? '1' : '0';
    sim.tanks.forEach((t, i) => {
      const bar = $(`hp-${i}`);
      bar.style.width = `${Math.max(0, (100 * t.health) / t.maxHealth)}%`;
      bar.classList.toggle('low', t.health <= t.maxHealth * 0.25);
      $(`hp-${i}-n`).textContent = String(Math.max(0, t.health));
    });
    const w = sim.wind;
    $('wind-arrow').textContent = Math.abs(w) < 0.25 ? '·' : w > 0 ? '→' : '←';
    $('wind-arrow').style.transform = `scale(${1 + Math.min(1, Math.abs(w) / T.maxWind) * 0.6})`;
    $('wind-n').textContent = Math.abs(w).toFixed(1);
    const me = sim.tanks[HUMAN], c = TANK[me.cls];
    $('fuel').style.width = `${Math.max(0, (100 * me.fuel) / c.fuel)}%`;
    ($('btn-left') as HTMLButtonElement).disabled = me.fuel <= 0;
    ($('btn-right') as HTMLButtonElement).disabled = me.fuel <= 0;
    $('weapon-name').textContent = WEAPONS[me.weapon].name;
    $('weapon-ammo').textContent = me.ammo[me.weapon] === Infinity ? '∞' : `${me.ammo[me.weapon]} left`;
    const shown = sim.tanks[sim.phase === 'aim' ? sim.turn : HUMAN];
    $('read-angle').textContent = `${Math.round(shown.angle > 90 ? 180 - shown.angle : shown.angle)}°`;
    $('read-power').textContent = `${Math.round(shown.power * 100)}`;
    $('power-bar').style.width = `${Math.round(shown.power * 100)}%`;
    const a = (shown.angle * Math.PI) / 180;
    const needle = $('needle') as unknown as SVGLineElement;
    needle.setAttribute('x2', (32 + Math.cos(a) * 22).toFixed(1));
    needle.setAttribute('y2', (31 - Math.sin(a) * 22).toFixed(1));
    if (this.toastIn > 0) { this.toastIn -= dt; if (this.toastIn <= 0) $('toast').classList.remove('on'); }
    if (this.cardIn > 0) { this.cardIn -= dt; if (this.cardIn <= 0) $('card-name').classList.remove('on'); }
    this.moveFloaters(dt);
    this.pointAtHidden();
    if (this.state === 'play' && sim.phase === 'aim' && $('banner').textContent === '') this.banner();
  }

  private toast(big: string, small: string): void {
    $('toast-big').textContent = big;
    $('toast-small').textContent = small;
    $('toast').classList.add('on');
    this.toastIn = 1.6;
  }

  private readonly floaters: { el: HTMLSpanElement; x: number; y: number; t: number; total: number }[] = [];
  private readonly burning: ({ el: HTMLSpanElement; x: number; y: number; t: number; total: number } | null)[] = [null, null];

  private floater(x: number, y: number, text: string, kind: string, total = 0): { el: HTMLSpanElement; x: number; y: number; t: number; total: number } {
    const el = document.createElement('span');
    el.textContent = text;
    if (kind) el.className = kind;
    $('floaters').appendChild(el);
    const f = { el, x, y, t: 0, total };
    this.floaters.push(f);
    return f;
  }

  private moveFloaters(dt: number): void {
    const v = new THREE.Vector3();
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.t += dt;
      v.set(f.x, f.y + f.t * 1.4, 0.5).project(this.camera);
      f.el.style.left = `${(v.x * 0.5 + 0.5) * window.innerWidth}px`;
      f.el.style.top = `${(-v.y * 0.5 + 0.5) * window.innerHeight}px`;
      f.el.style.opacity = String(Math.max(0, Math.min(1, (1.4 - f.t) * 2)));
      if (f.t > 1.4) { f.el.remove(); this.floaters.splice(i, 1); this.burning.forEach((b, k) => { if (b === f) this.burning[k] = null; }); }
    }
  }

  private pointAtHidden(): void {
    const el = $('pointer');
    if (this.state !== 'play') { el.classList.add('hidden'); return; }
    const v = new THREE.Vector3();
    let shown = false;
    for (const i of [CPU, HUMAN]) {
      const t = this.sim.tanks[i];
      v.set(t.x, t.y + 0.6, 0).project(this.camera);
      if (Math.abs(v.x) < 0.98 || shown) continue;
      shown = true;
      const left = v.x < 0, other = this.sim.tanks[1 - i];
      el.className = `${left ? 'left' : ''} ${i === HUMAN ? 'mine' : ''}`;
      $('pointer-n').textContent = `${i === HUMAN ? 'You' : 'Computer'} · ${Math.round(Math.abs(t.x - other.x))} m`;
      el.style.left = left ? '78px' : `${window.innerWidth - 78}px`;
      el.style.top = `${Math.max(150, Math.min(window.innerHeight - 170, (-v.y * 0.5 + 0.5) * window.innerHeight))}px`;
    }
    el.classList.toggle('hidden', !shown);
  }

  private resize(): void {
    resizeRenderer(this.renderer, this.dpr.getMaxDpr());
    this.camera.aspect = Math.max(1, this.canvas.clientWidth) / Math.max(1, this.canvas.clientHeight);
    this.camera.updateProjectionMatrix();
    this.fx.setScale(this.renderer.domElement.height, this.camera.fov);
    this.post.setSize(this.canvas.clientWidth, this.canvas.clientHeight, this.renderer.getPixelRatio());
  }

  // ------------------------------------------------------------------ test hooks

  private expose(): void {
    if (!import.meta.env.DEV && !new URLSearchParams(location.search).has('debug')) return;
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const game = this;
    window.__TANKS__ = {
      get sim() { return game.sim; },
      state: () => this.state,
      start: (level, tank) => { if (level) this.level = level; if (tank) this.pick = tank; this.newMatch(); },
      settle: () => { let n = 0; while ((this.sim.phase === 'flight' || this.sim.phase === 'settle' || this.sim.busy) && n++ < 20000) this.sim.step(); this.events(); },
      shoot: (angle, power, weapon) => { if (weapon) { this.sim.tanks[this.sim.turn].ammo[weapon] = Math.max(1, this.sim.tanks[this.sim.turn].ammo[weapon] ?? 0); this.sim.pick(weapon); } this.sim.aim(angle, power); this.sim.fire(); },
      stats: () => ({ aspect: this.camera.aspect, view: { ...this.view }, goal: { ...this.goal }, calls: this.renderer.info.render.calls, triangles: this.renderer.info.render.triangles, fps: this.loop.getPerfMetrics().fps }),
    };
  }
}

/** Tap for one step; hold and it repeats, faster and faster. */
function repeatButton(el: HTMLElement, step: () => void): void {
  let timer = 0, delay = 0;
  const stop = () => { window.clearTimeout(timer); timer = 0; };
  const run = () => { step(); delay = Math.max(25, delay * 0.82); timer = window.setTimeout(run, delay); };
  el.addEventListener('pointerdown', (e) => { e.preventDefault(); el.setPointerCapture(e.pointerId); step(); delay = 110; stop(); timer = window.setTimeout(run, 320); });
  el.addEventListener('pointerup', stop);
  el.addEventListener('pointercancel', stop);
  el.addEventListener('lostpointercapture', stop);
}

/** Height of the other tank, so a follow camera keeps both near the middle. */
function foeY(sim: TankSim, me: number): number { return sim.tanks[1 - me].y; }

/** A cartoon sky: deep blue at the top fading to pale near the horizon. */
function skyTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 4; c.height = 256;
  const x = c.getContext('2d')!;
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#3a8fd0');
  g.addColorStop(0.55, '#8fd0f5');
  g.addColorStop(1, '#d8f1ff');
  x.fillStyle = g;
  x.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
