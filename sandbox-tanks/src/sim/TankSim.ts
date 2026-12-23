import { DEAL, POOL, T, TANK, WEAPONS, type TankClass } from '../data/tuning.ts';

/**
 * The whole game as plain numbers: a row of ground heights, two tanks, and whatever is in the air.
 * No Three.js here, so the computer player can copy it and try shots in secret.
 */

export interface Tank {
  cls: string;
  x: number;
  y: number;
  vy: number;
  tilt: number;
  health: number;
  maxHealth: number;
  /** Distance it may still drive this turn. */
  fuel: number;
  /** -1, 0 or 1: which way the driver is pushing right now. */
  drive: number;
  /** Barrel angle in degrees: 0 points right, 90 straight up, 180 left. */
  angle: number;
  /** 0..1 of the fastest launch. */
  power: number;
  weapon: string;
  ammo: Record<string, number>;
  fallFrom: number;
  falling: boolean;
  shots: number;
  hits: number;
  dealt: number;
}

export interface Shell {
  weapon: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  owner: number;
  age: number;
  bounces: number;
  rolling: boolean;
  still: number;
  /** A piece of a bigger shell: it only goes off, it never splits again. */
  child: boolean;
  /** Burning napalm: rolls downhill and burns without making a crater. */
  flame: boolean;
  /** Counts down, then goes off where it sits (the driller's later blasts). -1 when unused. */
  timer: number;
  id: number;
}

export type SimEvent =
  | { type: 'fire'; tank: number; x: number; y: number; weapon: string }
  | { type: 'boom'; x: number; y: number; r: number; weapon: string; kind: 'blast' | 'dirt' | 'burn' | 'dig' | 'air' | 'quake'; shooter: number }
  | { type: 'damage'; tank: number; amount: number; x: number; y: number; by: number; burn: boolean }
  | { type: 'repair'; tank: number; amount: number }
  | { type: 'warp'; tank: number; x: number; y: number }
  | { type: 'bounce'; x: number; y: number; speed: number }
  | { type: 'split'; x: number; y: number }
  | { type: 'roll'; x: number; y: number }
  | { type: 'land'; tank: number; drop: number; damage: number }
  | { type: 'lost'; x: number }
  | { type: 'blocked'; tank: number }
  | { type: 'turn'; tank: number; wind: number }
  | { type: 'over'; winner: number };

export type Phase = 'aim' | 'flight' | 'settle' | 'over';

const DT = 1 / T.hz;
/** Mechanics that do something special where they land: a direct hit on a tank triggers it too. */
const LANDING = new Set(['fire', 'erupt', 'drill', 'dig', 'airstrike', 'chain', 'quake', 'warp', 'dirt', 'wall', 'level']);
const DX = (2 * T.half) / T.columns;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** Small, fast, seedable. State is one integer so copies are cheap. */
function nextRandom(state: { seed: number }): number {
  state.seed = (state.seed + 0x6d2b79f5) | 0;
  let t = Math.imul(state.seed ^ (state.seed >>> 15), 1 | state.seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export interface MatchSetup { seed: number; classes: [string, string]; deal?: string[] }

export class TankSim {
  /** Ground height at each column edge: columns + 1 samples from -half to +half. */
  h = new Float64Array(T.columns + 1);
  private before = new Float64Array(T.columns + 1);
  tanks: Tank[] = [];
  shells: Shell[] = [];
  phase: Phase = 'aim';
  turn = 0;
  wind = 0;
  winner = -1;
  round = 1;
  /** The pile weapons both players were dealt this match. */
  deal: string[] = [];
  /** The terrain style, for the view's name card. */
  style = '';
  events: SimEvent[] = [];
  private rng = { seed: 1 };
  private calm = 0;
  private settleTime = 0;
  private flightTime = 0;
  private nextId = 1;
  /** Copies used by the computer player don't record events, and skip sliding while shells fly. */
  quiet = false;
  /** Since the last shot: how close any blast came to the target. The computer player aims with it. */
  closest = Infinity;

  constructor(setup: MatchSetup = { seed: 1, classes: ['mbt', 'mbt'] }) {
    this.rng.seed = setup.seed | 0;
    this.makeGround();
    const left = -(15.5 + this.random() * 5), right = 15.5 + this.random() * 5;
    this.flatten(left);
    this.flatten(right);
    this.settleGround(600);
    this.deal = setup.deal ?? this.dealWeapons();
    this.tanks = [this.makeTank(setup.classes[0], left, 45), this.makeTank(setup.classes[1], right, 135)];
    this.wind = this.newWind();
  }

  // ------------------------------------------------------------------ ground

  static columnX(i: number): number { return -T.half + i * DX; }

  heightAt(x: number): number {
    const f = (x + T.half) / DX;
    if (f <= 0) return this.h[0];
    if (f >= T.columns) return this.h[T.columns];
    const i = Math.floor(f), t = f - i;
    return this.h[i] * (1 - t) + this.h[i + 1] * t;
  }

  slopeAt(x: number): number { return (this.heightAt(x + 0.15) - this.heightAt(x - 0.15)) / 0.3; }

  private random(): number { return nextRandom(this.rng); }

  /** Fractal gradient noise, shaped into one of a few landscape styles. */
  private makeGround(): void {
    const grads = Array.from({ length: 512 }, () => this.random() * 2 - 1);
    const noise = (x: number) => {
      const i = Math.floor(x), f = x - i, u = f * f * f * (f * (f * 6 - 15) + 10);
      const a = grads[i & 511] * f, b = grads[(i + 1) & 511] * (f - 1);
      return (a + (b - a) * u) * 2;
    };
    const off = this.random() * 300;
    const fbm = (x: number) => { let s = 0, amp = 1, fr = 1; for (let o = 0; o < 5; o++) { s += noise(x * fr + off + o * 37) * amp; amp *= 0.5; fr *= 2.03; } return s; };
    const styles = ['rolling', 'mountain', 'valley', 'plateaus', 'twin peaks'];
    this.style = styles[Math.floor(this.random() * styles.length)];
    const base = 4.5 + this.random() * 1.5, rough = 0.8 + this.random() * 0.6;
    for (let i = 0; i <= T.columns; i++) {
      const x = TankSim.columnX(i), n = fbm(x * 0.055) * 3.2 * rough;
      let y = base + n;
      if (this.style === 'mountain') y += 6.5 * Math.exp(-(x * x) / 55);
      if (this.style === 'valley') y += 4.5 * Math.min(1, (x * x) / 320) - 1;
      if (this.style === 'twin peaks') y += 5 * (Math.exp(-((x - 7) ** 2) / 18) + Math.exp(-((x + 7) ** 2) / 18));
      if (this.style === 'plateaus') { const step = 2.2, k = y / step, fl = Math.floor(k), t = k - fl; y = (fl + Math.pow(t, 4)) * step; }
      this.h[i] = Math.max(1.4, Math.min(T.maxHeight - 1, y));
    }
  }

  /** A level pad for a tank to start on. */
  private flatten(x: number): void {
    const at = Math.min(this.heightAt(x), 9);
    for (let i = 0; i <= T.columns; i++) {
      const d = Math.abs(TankSim.columnX(i) - x);
      if (d > 3) continue;
      const k = d < 1.4 ? 1 : 1 - (d - 1.4) / 1.6;
      this.h[i] = this.h[i] * (1 - k) + at * k;
    }
  }

  /** Lets steep ground slide. Returns the most moved in one place. */
  private slide(): number {
    const lim = T.repose * DX, rate = 0.5 * T.slideRate;
    let most = 0;
    for (let pass = 0; pass < 2; pass++) {
      const fwd = pass === 0;
      for (let k = 0; k < T.columns; k++) {
        const i = fwd ? k : T.columns - 1 - k;
        const diff = this.h[i] - this.h[i + 1];
        const over = Math.abs(diff) - lim;
        if (over <= 0) continue;
        const move = over * rate * Math.sign(diff);
        this.h[i] -= move;
        this.h[i + 1] += move;
        if (Math.abs(move) > most) most = Math.abs(move);
      }
    }
    return most;
  }

  private settleGround(max: number): void {
    for (let i = 0; i < max; i++) if (this.slide() < 1e-5) return;
  }

  private span(x0: number, r: number): [number, number] {
    return [Math.max(0, Math.floor((x0 - r + T.half) / DX)), Math.min(T.columns, Math.ceil((x0 + r + T.half) / DX))];
  }

  /** Removes a disc of ground; whatever sat above it drops into the gap. */
  private crater(x0: number, y0: number, r: number): void {
    const [a, b] = this.span(x0, r);
    for (let i = a; i <= b; i++) {
      const dx = TankSim.columnX(i) - x0, s = r * r - dx * dx;
      if (s <= 0) continue;
      const d = Math.sqrt(s), bottom = y0 - d, top = y0 + d;
      if (this.h[i] <= bottom) continue;
      this.h[i] = Math.max(0, this.h[i] - (Math.min(this.h[i], top) - bottom));
    }
  }

  private pile(x0: number, r: number, height = 1.15): void {
    const [a, b] = this.span(x0, r);
    for (let i = a; i <= b; i++) {
      const dx = TankSim.columnX(i) - x0, s = r * r - dx * dx;
      if (s <= 0) continue;
      this.h[i] = Math.min(T.maxHeight, this.h[i] + Math.sqrt(s) * height);
    }
  }

  private wall(x0: number, r: number, height: number): void {
    const [a, b] = this.span(x0, r);
    for (let i = a; i <= b; i++) {
      const k = 1 - ((TankSim.columnX(i) - x0) / r) ** 2;
      if (k > 0) this.h[i] = Math.min(T.maxHeight, this.h[i] + height * Math.sqrt(k));
    }
  }

  private level(x0: number, y0: number, r: number): void {
    const [a, b] = this.span(x0, r);
    for (let i = a; i <= b; i++) {
      const d = Math.abs(TankSim.columnX(i) - x0) / r;
      if (d >= 1) continue;
      const k = d < 0.6 ? 1 : 1 - (d - 0.6) / 0.4;
      this.h[i] = this.h[i] * (1 - k) + y0 * k;
    }
  }

  // ------------------------------------------------------------------ tanks

  private dealWeapons(): string[] {
    const pile = POOL.slice();
    const out: string[] = [];
    while (out.length < DEAL && pile.length) out.push(pile.splice(Math.floor(this.random() * pile.length), 1)[0]);
    return out;
  }

  private makeTank(cls: string, x: number, angle: number): Tank {
    const c = TANK[cls] ?? TANK.mbt;
    const ammo: Record<string, number> = { shell: Infinity };
    for (const id of this.deal) ammo[id] = (ammo[id] ?? 0) + WEAPONS[id].ammo;
    for (const id of c.specials) ammo[id] = (ammo[id] ?? 0) + WEAPONS[id].ammo;
    const t: Tank = { cls: c.id, x, y: 0, vy: 0, tilt: 0, health: c.health, maxHealth: c.health, fuel: c.fuel, drive: 0, angle, power: 0.6, weapon: 'shell', ammo, fallFrom: 0, falling: false, shots: 0, hits: 0, dealt: 0 };
    t.angle = this.clampAngle(c, angle);
    t.y = this.groundUnder(x, c);
    return t;
  }

  cls(i: number): TankClass { return TANK[this.tanks[i].cls]; }

  /** Keeps the barrel inside the tank type's elevation limits, on whichever side it points. */
  clampAngle(c: TankClass, angle: number): number {
    const a = Math.max(0, Math.min(180, angle)), right = a <= 90;
    const e = Math.max(c.minElevation, Math.min(c.maxElevation, right ? a : 180 - a));
    return right ? e : 180 - e;
  }

  half(c: TankClass): number { return 0.8 * c.size; }
  hitRadius(c: TankClass): number { return 0.95 * c.size; }

  groundUnder(x: number, c: TankClass = TANK.mbt): number {
    let g = -1;
    const h = this.half(c);
    for (let k = -2; k <= 2; k++) g = Math.max(g, this.heightAt(x + k * h * 0.5));
    return g;
  }

  /** Where the barrel starts, and which way it points. */
  muzzle(i: number): { x: number; y: number; dx: number; dy: number } {
    const t = this.tanks[i], c = this.cls(i), a = rad(t.angle), dx = Math.cos(a), dy = Math.sin(a);
    const len = 1.0 * c.size;
    return { x: t.x + dx * len, y: t.y + T.barrel * c.size + dy * len, dx, dy };
  }

  private updateTanks(): boolean {
    let still = true;
    this.tanks.forEach((t, i) => {
      const c = TANK[t.cls];
      // Driving: only the tank whose turn it is, only while aiming, only while it has fuel
      if (t.drive !== 0 && i === this.turn && this.phase === 'aim' && t.fuel > 0 && !t.falling && t.health > 0) {
        still = false;
        const step = Math.min(t.fuel, c.speed * DT), nx = t.x + t.drive * step;
        const edge = T.half - this.half(c) - 0.3;
        const rise = this.groundUnder(nx, c) - this.groundUnder(t.x, c);
        if (Math.abs(nx) > edge || rise / step > c.climb) {
          t.drive = 0;
          this.emit({ type: 'blocked', tank: i });
        } else {
          t.x = nx;
          t.fuel = Math.max(0, t.fuel - step);
        }
      }
      const g = this.groundUnder(t.x, c);
      if (t.y > g + 1e-3) {
        if (!t.falling) { t.falling = true; t.fallFrom = t.y; t.vy = 0; }
        t.vy -= T.gravity * DT;
        t.y += t.vy * DT;
        still = false;
        if (t.y <= g) this.landTank(i, g);
      } else {
        if (t.falling) this.landTank(i, g);
        t.y = g;
      }
      const hh = this.half(c);
      const target = Math.max(-0.6, Math.min(0.6, Math.atan2(this.heightAt(t.x + hh) - this.heightAt(t.x - hh), 2 * hh)));
      t.tilt += (target - t.tilt) * Math.min(1, 12 * DT);
    });
    return still;
  }

  private landTank(i: number, g: number): void {
    const t = this.tanks[i], drop = t.fallFrom - g;
    t.y = g; t.vy = 0; t.falling = false;
    const damage = drop > T.safeFall ? Math.round((drop - T.safeFall) * T.fallDamage) : 0;
    if (damage > 0) this.hurt(i, damage, -1);
    if (drop > 0.3) this.emit({ type: 'land', tank: i, drop, damage });
  }

  private hurt(i: number, amount: number, by: number, burn = false): void {
    const t = this.tanks[i];
    const real = Math.min(t.health, amount);
    if (real <= 0) return;
    t.health -= real;
    if (by >= 0 && by !== i) this.tanks[by].dealt += real;
    this.emit({ type: 'damage', tank: i, amount: real, x: t.x, y: t.y + 1.6 * TANK[t.cls].size, by, burn });
  }

  // ------------------------------------------------------------------ player actions

  aim(angle: number, power: number): void {
    if (this.phase !== 'aim') return;
    const t = this.tanks[this.turn];
    t.angle = this.clampAngle(TANK[t.cls], angle);
    t.power = Math.max(0.05, Math.min(1, power));
  }

  pick(weapon: string): boolean {
    const t = this.tanks[this.turn];
    if (this.phase !== 'aim' || !(t.ammo[weapon] > 0)) return false;
    t.weapon = weapon;
    return true;
  }

  /** Hold to drive: -1 left, 1 right, 0 stop. */
  setDrive(dir: number): void {
    const t = this.tanks[this.turn];
    t.drive = this.phase === 'aim' && t.fuel > 0 ? Math.sign(dir) : 0;
  }

  get busy(): boolean { const t = this.tanks[this.turn]; return t.drive !== 0 || t.falling; }

  fire(): boolean {
    if (this.phase !== 'aim' || this.busy) return false;
    const t = this.tanks[this.turn], id = t.weapon, wpn = WEAPONS[id], c = TANK[t.cls];
    if (!(t.ammo[id] > 0)) return false;
    t.ammo[id] -= 1;
    t.drive = 0;
    if (t.ammo[id] <= 0) t.weapon = 'shell';
    this.closest = Infinity;
    if (wpn.mechanic === 'repair') {
      const amount = Math.min(wpn.damage, t.maxHealth - t.health);
      t.health += amount;
      this.emit({ type: 'repair', tank: this.turn, amount });
      this.phase = 'settle'; this.settleTime = 0; this.calm = 0;
      return true;
    }
    t.shots += 1;
    const m = this.muzzle(this.turn), speed = t.power * T.maxPower * c.velocity * (wpn.speed ?? 1);
    const add = (angle: number, sp: number) => {
      const a = rad(angle);
      this.shells.push({ weapon: id, x: m.x, y: m.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, owner: this.turn, age: 0, bounces: 0, rolling: false, still: 0, child: false, flame: false, timer: -1, id: this.nextId++ });
    };
    const n = wpn.count ?? 1;
    if (wpn.mechanic === 'spread') {
      for (let k = 0; k < n; k++) add(t.angle + (k - (n - 1) / 2) * (wpn.spread ?? 4), speed);
      for (const s of this.shells) s.child = true;
    } else if (wpn.mechanic === 'burst') {
      for (let k = 0; k < n; k++) add(t.angle + (this.random() - 0.5) * (wpn.spread ?? 2), speed * (0.96 + this.random() * 0.08));
      for (const s of this.shells) s.child = true;
    } else add(t.angle, speed);
    this.emit({ type: 'fire', tank: this.turn, x: m.x, y: m.y, weapon: id });
    this.phase = 'flight';
    this.flightTime = 0;
    return true;
  }

  // ------------------------------------------------------------------ the clock

  step(): void {
    if (this.phase === 'over') return;
    const tanksStill = this.updateTanks();
    if (this.phase === 'flight') {
      this.flightTime += DT;
      for (const s of this.shells.slice()) this.stepShell(s);
      this.burnTanks();
      if (this.flightTime > 16) this.shells.length = 0;
      if (this.shells.length === 0) { this.phase = 'settle'; this.settleTime = 0; this.calm = 0; }
    }
    let moved = 0;
    if (!(this.quiet && this.phase === 'flight')) {
      // Neighbouring columns can pass ground back and forth, so measure the real change over the step
      if (this.phase === 'settle') this.before.set(this.h);
      for (let k = 0, n = this.phase === 'settle' ? 5 : 3; k < n; k++) this.slide();
      if (this.phase === 'settle') for (let i = 0; i <= T.columns; i++) moved = Math.max(moved, Math.abs(this.h[i] - this.before[i]));
    }
    if (this.phase === 'settle') {
      this.settleTime += DT;
      this.calm = moved < 4e-4 && tanksStill ? this.calm + DT : 0;
      if ((this.calm > 0.25 && this.settleTime > 0.6) || this.settleTime > 6) this.endTurn();
    }
  }

  private endTurn(): void {
    this.settleGround(400);
    this.tanks.forEach((t) => { t.y = Math.max(t.y, this.groundUnder(t.x, TANK[t.cls])); t.drive = 0; });
    const dead = this.tanks.map((t) => t.health <= 0);
    if (dead[0] || dead[1]) {
      this.phase = 'over';
      this.winner = dead[0] && dead[1] ? -1 : dead[0] ? 1 : 0;
      this.emit({ type: 'over', winner: this.winner });
      return;
    }
    this.turn ^= 1;
    this.round += 1;
    this.wind = this.newWind();
    const next = this.tanks[this.turn];
    next.fuel = TANK[next.cls].fuel;
    this.phase = 'aim';
    this.emit({ type: 'turn', tank: this.turn, wind: this.wind });
  }

  private newWind(): number {
    const next = this.wind * 0.35 + (this.random() * 2 - 1) * T.maxWind * 0.85;
    return Math.round(Math.max(-T.maxWind, Math.min(T.maxWind, next)) * 10) / 10;
  }

  // ------------------------------------------------------------------ shells

  private spawn(from: Shell, x: number, y: number, vx: number, vy: number, extra: Partial<Shell> = {}): void {
    this.shells.push({ ...from, x, y, vx, vy, age: 0, bounces: 0, rolling: false, still: 0, child: true, flame: false, timer: -1, id: this.nextId++, ...extra });
  }

  private stepShell(s: Shell): void {
    s.age += DT;
    if (s.timer >= 0) {
      s.timer -= DT;
      if (s.timer <= 0) this.explode(s, s.x, s.y);
      return;
    }
    if (s.rolling) { this.stepRoller(s); return; }
    const wpn = WEAPONS[s.weapon], mech = s.child ? 'blast' : wpn.mechanic;
    const vyBefore = s.vy;
    s.vx += this.wind * DT;
    s.vy -= T.gravity * (wpn.gravity ?? 1) * DT;
    if (mech === 'boomerang' && s.vy < 0) {
      // After the top it curves back toward the side it came from
      const home = this.tanks[s.owner].x;
      s.vx += Math.sign(home - s.x) * 9 * DT;
    }
    if (mech === 'shower' && s.vy < 0 && s.bounces < (wpn.count ?? 8)) {
      s.still += DT;
      if (s.still > 0.16) { s.still = 0; s.bounces++; this.spawn(s, s.x, s.y - 0.2, s.vx * 0.3, -1); }
    }
    if (mech === 'homing' && s.age > 0.35 && s.vy < 0) {
      const foe = this.tanks[1 - s.owner], p = wpn.power ?? 7;
      s.vx += Math.max(-p, Math.min(p, (foe.x - s.x) * 1.6)) * DT;
      s.vx *= 1 - 0.4 * DT;
    }
    s.x += s.vx * DT;
    s.y += s.vy * DT;

    const apex = vyBefore > 0 && s.vy <= 0;
    if (mech === 'split' && apex) {
      this.remove(s);
      const n = wpn.count ?? 5;
      for (let k = 0; k < n; k++) this.spawn(s, s.x, s.y, s.vx + (k - (n - 1) / 2) * 1.6, 0.5);
      this.emit({ type: 'split', x: s.x, y: s.y });
      return;
    }
    if (mech === 'rain' && apex) {
      this.remove(s);
      const n = wpn.count ?? 8;
      for (let k = 0; k < n; k++) this.spawn(s, s.x + (k - (n - 1) / 2) * 0.75, s.y + (k % 2) * 0.4, s.vx * 0.25, -2 - (k % 3));
      this.emit({ type: 'split', x: s.x, y: s.y });
      return;
    }
    if (mech === 'proximity' && s.age > 0.3) {
      const foe = this.tanks[1 - s.owner];
      if (Math.hypot(s.x - foe.x, s.y - (foe.y + 0.45 * TANK[foe.cls].size)) < (wpn.power ?? 2.4)) { this.explode(s, s.x, s.y, 'air'); return; }
    }
    const hit = this.tankAt(s);
    if (hit >= 0) {
      // A direct hit still does whatever the weapon does when it lands: erupt, burn, drill, call in bombs...
      if (mech === 'sticky') { s.timer = 0.55; s.vx = s.vy = 0; s.bounces = hit; return; }
      if (LANDING.has(mech)) { this.land(s, mech, Math.min(s.y, this.heightAt(s.x) + 0.6)); return; }
      this.explode(s, s.x, s.y);
      return;
    }
    if (Math.abs(s.x) > T.half) {
      if (Math.abs(s.x) > T.half + T.lost || s.y < -3) { this.remove(s); this.emit({ type: 'lost', x: s.x }); }
      return;
    }
    const g = this.heightAt(s.x);
    if (s.y > g) return;
    this.land(s, mech, g);
  }

  /** A shell has reached the ground. */
  private land(s: Shell, mech: string, g: number): void {
    const wpn = WEAPONS[s.weapon];
    const reflect = (keep: number) => {
      const slope = this.slopeAt(s.x), nl = Math.sqrt(1 + slope * slope), nx = -slope / nl, ny = 1 / nl;
      const vn = s.vx * nx + s.vy * ny;
      if (vn < 0) { s.vx -= (1 + keep) * vn * nx; s.vy -= (1 + keep) * vn * ny; }
      s.y = g + 0.02;
    };
    switch (mech) {
      case 'bounce':
        if (s.bounces < (wpn.count ?? 3)) {
          reflect(0.62); s.vx *= 0.9; s.vy *= 0.9; s.bounces++;
          this.emit({ type: 'bounce', x: s.x, y: g, speed: Math.hypot(s.vx, s.vy) });
          return;
        }
        break;
      case 'skip':
        if (s.bounces < (wpn.count ?? 4) - 1) {
          this.blast(s, s.x, g, wpn.radius, wpn.damage * (1 + s.bounces * 0.15), 'blast');
          reflect(0.7); s.vy = Math.max(s.vy, 6); s.bounces++;
          return;
        }
        break;
      case 'roll':
        s.rolling = true; s.vx *= 0.7; s.y = g + 0.22;
        this.emit({ type: 'roll', x: s.x, y: g });
        return;
      case 'fire': {
        this.remove(s);
        if (wpn.power) this.blast(s, s.x, g, wpn.radius * 1.4, wpn.damage * 1.5, 'blast');
        const n = wpn.count ?? 9;
        for (let k = 0; k < n; k++) this.spawn(s, s.x, g + 0.2, (k - (n - 1) / 2) * 0.7 + s.vx * 0.1, 0, { rolling: true, flame: true });
        this.emit({ type: 'boom', x: s.x, y: g, r: 1, weapon: s.weapon, kind: 'burn', shooter: s.owner });
        return;
      }
      case 'drill': {
        this.explode(s, s.x, g);
        const n = wpn.count ?? 4;
        for (let k = 1; k < n; k++) this.spawn(s, s.x, g - k * wpn.radius * 0.85, 0, 0, { timer: k * 0.16 });
        return;
      }
      case 'dig': {
        this.remove(s);
        const dir = Math.sign(s.vx) || 1, n = wpn.count ?? 9;
        for (let k = 0; k < n; k++) {
          const x = s.x + dir * k * 0.6;
          this.crater(x, this.heightAt(x) - 0.25 - k * 0.04, wpn.radius);
        }
        this.hurtAround(s, s.x + dir * n * 0.3, g, n * 0.35, wpn.damage);
        this.emit({ type: 'boom', x: s.x + dir * n * 0.3, y: g, r: n * 0.3, weapon: s.weapon, kind: 'dig', shooter: s.owner });
        return;
      }
      case 'airstrike': {
        this.remove(s);
        const n = wpn.count ?? 5;
        for (let k = 0; k < n; k++) this.spawn(s, s.x + (k - (n - 1) / 2) * 1.15, g + 24 + k * 1.2, 0, -16);
        this.emit({ type: 'split', x: s.x, y: g });
        return;
      }
      case 'jump':
        if (s.bounces < (wpn.count ?? 3) - 1) {
          if (wpn.power) this.blast(s, s.x, g, wpn.radius, wpn.damage, 'blast');
          const foe = this.tanks[1 - s.owner];
          s.vx = Math.max(-7, Math.min(7, (foe.x - s.x) * 0.55));
          s.vy = 9.5; s.y = g + 0.05; s.bounces++;
          this.emit({ type: 'bounce', x: s.x, y: g, speed: 9 });
          return;
        }
        break;
      case 'chain': {
        this.explode(s, s.x, g);
        const foe = this.tanks[1 - s.owner], dir = Math.sign(foe.x - s.x) || 1, n = wpn.count ?? 5;
        for (let k = 1; k < n; k++) { const x = s.x + dir * k * 1.35; if (Math.abs(x) < T.half) this.spawn(s, x, this.heightAt(x), 0, 0, { timer: k * 0.13 }); }
        return;
      }
      case 'quake': {
        this.remove(s);
        const r = wpn.radius;
        const [a, b] = this.span(s.x, r);
        for (let i = a; i <= b; i++) { const d = Math.abs(TankSim.columnX(i) - s.x) / r; if (d < 1) this.h[i] = Math.max(0, this.h[i] - 1.3 * (1 - d * d)); }
        this.hurtAround(s, s.x, g, r, wpn.damage);
        this.emit({ type: 'boom', x: s.x, y: g, r, weapon: s.weapon, kind: 'quake', shooter: s.owner });
        return;
      }
      case 'warp': {
        this.remove(s);
        const t = this.tanks[s.owner], c = TANK[t.cls], edge = T.half - this.half(c) - 0.3;
        t.x = Math.max(-edge, Math.min(edge, s.x));
        t.y = Math.max(t.y, this.groundUnder(t.x, c)) + 0.6;
        t.falling = true; t.fallFrom = t.y; t.vy = 0;
        this.emit({ type: 'warp', tank: s.owner, x: t.x, y: t.y });
        return;
      }
      case 'sticky':
        break;
      case 'erupt': {
        this.explode(s, s.x, g);
        for (const [vx, vy] of [[-4.5, 11], [-2.2, 13], [0.3, 14], [2.4, 12.5], [4.6, 10.5]].slice(0, wpn.count ?? 5)) this.spawn(s, s.x, g + 0.5, vx, vy);
        return;
      }
    }
    this.explode(s, s.x, g);
  }

  private stepRoller(s: Shell): void {
    const slope = this.slopeAt(s.x);
    s.vx += (-T.gravity * slope) / Math.sqrt(1 + slope * slope) * DT;
    s.vx *= 1 - (s.flame ? 1.6 : 0.55) * DT;
    s.x += s.vx * DT;
    s.y = this.heightAt(s.x) + 0.22;
    s.still = Math.abs(s.vx) < 0.35 ? s.still + DT : 0;
    const edge = Math.abs(s.x) > T.half - 0.1;
    if (s.flame) {
      // Flames burn anything they touch every quarter second, then flare up one last time
      // Burning damage is dealt once per tank by step(), however many flames touch it
      const w = WEAPONS[s.weapon];
      if (s.age > 1.6 + (s.id % 5) * 0.15 || edge) {
        this.remove(s);
        this.emit({ type: 'boom', x: s.x, y: s.y - 0.2, r: w.radius, weapon: s.weapon, kind: 'burn', shooter: s.owner });
      }
      return;
    }
    if (this.tankAt(s) >= 0 || s.still > 0.3 || s.age > 9 || edge) this.explode(s, Math.max(-T.half + 0.1, Math.min(T.half - 0.1, s.x)), s.y - 0.22);
  }

  private burnClock = 0;

  /** Every quarter second, each tank standing in flames takes a little damage: more with two flames, never more than that. */
  private burnTanks(): void {
    let any = false;
    for (const s of this.shells) if (s.flame) { any = true; break; }
    if (!any) { this.burnClock = 0; return; }
    this.burnClock += DT;
    if (this.burnClock < 0.25) return;
    this.burnClock = 0;
    this.tanks.forEach((t, i) => {
      const c = TANK[t.cls];
      let n = 0, dmg = 0, owner = 0;
      for (const s of this.shells) {
        if (!s.flame) continue;
        if (Math.abs(s.x - t.x) < this.half(c) + 0.5 && Math.abs(s.y - t.y) < 1.4) { n++; dmg = WEAPONS[s.weapon].damage; owner = s.owner; }
      }
      if (n) {
        const amount = Math.max(1, Math.round(dmg * 0.32 * Math.min(2, n) * c.armour));
        this.hurt(i, amount, owner, true);
        if (owner !== i && !this.childHit) { this.tanks[owner].hits += 1; this.childHit = true; }
      }
    });
  }

  /** Which tank a shell is touching, ignoring its own tank for the first moment after firing. */
  private tankAt(s: Shell): number {
    for (let i = 0; i < 2; i++) {
      if (i === s.owner && s.age < 0.3 && !s.child) continue;
      if (i === s.owner && s.age < 0.15) continue;
      const t = this.tanks[i], c = TANK[t.cls], r = this.hitRadius(c), dx = s.x - t.x, dy = s.y - (t.y + 0.45 * c.size);
      if (dx * dx + dy * dy < r * r) return i;
    }
    return -1;
  }

  private remove(s: Shell): void {
    const k = this.shells.indexOf(s);
    if (k >= 0) this.shells.splice(k, 1);
  }

  /** A shell goes off: the weapon decides what that does to the ground. */
  private explode(s: Shell, x: number, y: number, kind: 'blast' | 'air' = 'blast'): void {
    this.remove(s);
    const wpn = WEAPONS[s.weapon];
    const mech = wpn.mechanic;
    if (mech === 'dirt' && !s.child) { this.pile(x, wpn.radius); this.emit({ type: 'boom', x, y, r: wpn.radius, weapon: s.weapon, kind: 'dirt', shooter: s.owner }); return; }
    if (mech === 'wall' && !s.child) { this.wall(x, wpn.radius, wpn.power ?? 5.5); this.emit({ type: 'boom', x, y, r: wpn.radius, weapon: s.weapon, kind: 'dirt', shooter: s.owner }); return; }
    if (mech === 'level' && !s.child) { this.level(x, y, wpn.radius); this.emit({ type: 'boom', x, y, r: wpn.radius, weapon: s.weapon, kind: 'dirt', shooter: s.owner }); return; }
    this.blast(s, x, y, wpn.radius, wpn.damage, kind);
  }

  private blast(s: Shell, x: number, y: number, r: number, damage: number, kind: 'blast' | 'air'): void {
    // Air bursts high above the ground leave it alone
    if (kind !== 'air' || y - this.heightAt(x) < r) this.crater(x, y, r);
    this.emit({ type: 'boom', x, y, r, weapon: s.weapon, kind, shooter: s.owner });
    const foe = this.tanks[1 - s.owner];
    this.closest = Math.min(this.closest, Math.hypot(x - foe.x, y - (foe.y + 0.45 * TANK[foe.cls].size)));
    this.hurtAround(s, x, y, r, damage);
  }

  private hurtAround(s: Shell, x: number, y: number, r: number, damage: number): void {
    let landed = false;
    this.tanks.forEach((t, i) => {
      const c = TANK[t.cls];
      const d = Math.hypot(x - t.x, y - (t.y + 0.45 * c.size)), reach = r + this.hitRadius(c) * 0.6;
      if (d >= reach) return;
      const k = Math.max(0, Math.min(1, 1 - Math.max(0, d - 0.35) / (reach - 0.35)));
      const amount = Math.round(damage * (0.25 + 0.75 * k) * c.armour);
      if (amount > 0) { this.hurt(i, amount, s.owner); if (i !== s.owner) landed = true; }
    });
    if (landed && !s.child) this.tanks[s.owner].hits += 1;
    if (landed && s.child && !this.childHit) { this.tanks[s.owner].hits += 1; this.childHit = true; }
  }

  /** So a fan of shells only counts as one hit for the hit rate. */
  private childHit = false;

  private emit(e: SimEvent): void {
    if (e.type === 'fire') this.childHit = false;
    if (!this.quiet) this.events.push(e);
  }

  // ------------------------------------------------------------------ copies

  /** A silent copy for trying things out. */
  clone(): TankSim {
    const c = Object.create(TankSim.prototype) as TankSim;
    c.h = new Float64Array(this.h);
    c.before = new Float64Array(T.columns + 1);
    c.events = [];
    c.rng = { seed: this.rng.seed };
    c.quiet = true;
    c.copyFrom(this);
    return c;
  }

  /** Copies another sim's whole state into this one, reusing its arrays. */
  copyFrom(o: TankSim): void {
    this.h.set(o.h);
    this.tanks = o.tanks.map((t) => ({ ...t, ammo: { ...t.ammo } }));
    this.shells = o.shells.map((s) => ({ ...s }));
    this.phase = o.phase; this.turn = o.turn; this.wind = o.wind; this.winner = o.winner; this.round = o.round;
    this.deal = o.deal; this.style = o.style;
    this.rng.seed = o.rng.seed; this.calm = o.calm; this.settleTime = o.settleTime; this.flightTime = o.flightTime; this.nextId = o.nextId;
    this.closest = o.closest; this.childHit = o.childHit; this.burnClock = o.burnClock;
  }

  /** Everything, as plain data: for tests. */
  snapshot(): string {
    return JSON.stringify({ h: Array.from(this.h), tanks: this.tanks, shells: this.shells, phase: this.phase, turn: this.turn, wind: this.wind, round: this.round });
  }
}

export { DX, DT };
