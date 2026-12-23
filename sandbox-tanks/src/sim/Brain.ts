import { AI, WEAPONS, type Difficulty } from '../data/tuning.ts';
import { TankSim } from './TankSim.ts';

/**
 * The computer player. It tries shots in a silent copy of the real game, picks the best one,
 * then misses on purpose by an amount set by the difficulty. The miss shrinks after each shot it
 * takes from the same spot, the way a person corrects their aim.
 */
export interface Plan { weapon: string; angle: number; power: number; /** Signed distance to drive first. */ drive: number; score: number }

interface Shot { weapon: string; angle: number; power: number; score: number }

const gauss = (r: () => number) => {
  const u = Math.max(1e-9, r()), v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

/** Weapons that only reshape the ground: the computer leaves these alone. */
const TERRAIN_ONLY = new Set(['dirt', 'wall', 'level', 'repair', 'warp']);

export class Brain {
  difficulty: Difficulty;
  private readonly random: () => number;
  /** Multiplies the miss; shrinks with each shot, grows again when either tank moves. */
  private sloppiness = 1;
  private lastFoeX = NaN;
  private lastSelfX = NaN;

  constructor(difficulty: Difficulty, random: () => number = Math.random) {
    this.difficulty = difficulty;
    this.random = random;
  }

  reset(): void { this.sloppiness = 1; this.lastFoeX = NaN; this.lastSelfX = NaN; }

  /** Works out a turn. A generator so the game can spread the work over several frames. */
  *think(sim: TankSim): Generator<void, Plan> {
    const me = sim.turn, self = sim.tanks[me], foe = sim.tanks[1 - me];
    const cfg = AI[this.difficulty];
    if (Math.abs(foe.x - this.lastFoeX) > 0.5 || Math.abs(self.x - this.lastSelfX) > 0.5) this.sloppiness = Math.max(this.sloppiness, 0.85);

    const scratch = sim.clone();
    let best = yield* this.search(sim, scratch);
    let drive = 0;
    // Nothing gets through from here: try driving part of the way either side
    if (best.score < 6 && self.fuel > 0.8) {
      for (const dir of [-1, 1]) {
        const moved = sim.clone();
        const want = Math.min(self.fuel, 3 + this.random() * 3);
        const startX = moved.tanks[me].x;
        moved.setDrive(dir);
        for (let i = 0; i < 4000 && moved.busy && Math.abs(moved.tanks[me].x - startX) < want; i++) moved.step();
        moved.setDrive(0);
        for (let i = 0; i < 2000 && moved.busy; i++) moved.step();
        const went = moved.tanks[me].x - startX;
        if (Math.abs(went) < 0.6) continue;
        const shot = yield* this.search(moved, scratch, true);
        if (shot.score > best.score + 4) { best = shot; drive = went; }
      }
    }
    // Badly hurt and nothing good on offer: patch up instead
    if (self.ammo.repair > 0 && self.health < self.maxHealth * 0.4 && best.score < 22) best = { weapon: 'repair', angle: self.angle, power: self.power, score: 10 };
    // Easy sometimes just grabs something exciting
    const owned = Object.keys(self.ammo).filter((w) => self.ammo[w] > 0 && !TERRAIN_ONLY.has(WEAPONS[w].mechanic));
    if (this.difficulty === 'easy' && this.random() < 0.25 && owned.length > 1 && best.weapon !== 'repair') best = { ...best, weapon: owned[Math.floor(this.random() * owned.length)] };

    const s = this.sloppiness;
    const angle = best.angle + gauss(this.random) * cfg.angle * s;
    const power = best.power * (1 + gauss(this.random) * cfg.power * s);
    this.sloppiness = Math.max(cfg.floor, this.sloppiness * cfg.learn);
    this.lastFoeX = foe.x;
    this.lastSelfX = drive ? NaN : self.x;
    return { weapon: best.weapon, angle, power: Math.max(0.1, Math.min(1, power)), drive, score: best.score };
  }

  /** Best shot from where the tank stands now. */
  private *search(sim: TankSim, scratch: TankSim, coarse = false): Generator<void, Shot> {
    const me = sim.turn, self = sim.tanks[me], c = sim.cls(me);
    // The plain shell, plus the three hardest-hitting weapons in the locker
    const owned = Object.keys(self.ammo).filter((w) => self.ammo[w] > 0 && w !== 'shell' && !TERRAIN_ONLY.has(WEAPONS[w].mechanic));
    const value = (w: string) => { const x = WEAPONS[w]; return x.damage * (x.count ?? 1) * (x.mechanic === 'skip' ? 0.8 : 1) + x.radius * 4; };
    owned.sort((a, b) => value(b) - value(a));
    const weapons = ['shell', ...owned.slice(0, coarse ? 1 : 3)];
    let best: Shot = { weapon: 'shell', angle: self.angle, power: self.power, score: -Infinity };
    let n = 0;
    const tryShot = (weapon: string, angle: number, power: number): Shot => {
      scratch.copyFrom(sim);
      scratch.pick(weapon);
      scratch.aim(angle, power);
      scratch.fire();
      for (let i = 0; i < 3800 && scratch.phase === 'flight'; i++) scratch.step();
      return { weapon, angle, power, score: this.score(sim, scratch, weapon) };
    };
    const angles: number[] = [];
    const da = coarse ? 6 : 4;
    for (let e = c.minElevation + 2; e <= c.maxElevation; e += da) angles.push(e, 180 - e);
    for (const w of weapons) {
      let top: Shot = { weapon: w, angle: 45, power: 0.5, score: -Infinity };
      const dp = coarse ? 0.07 : 0.05;
      for (const a of angles) {
        for (let p = 0.2; p <= 1.001; p += dp) {
          const shot = tryShot(w, a, p);
          if (shot.score > top.score) top = shot;
          if (++n % 80 === 0) yield;
        }
      }
      for (let round = 0; round < 2; round++) {
        const sa = round ? 0.9 : 2.2, sp = round ? 0.012 : 0.028;
        const centre = top;
        for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
          if (!i && !j) continue;
          const shot = tryShot(w, centre.angle + i * sa, Math.min(1, Math.max(0.1, centre.power + j * sp)));
          if (shot.score > top.score) top = shot;
          if (++n % 80 === 0) yield;
        }
      }
      // Special shells are worth saving for when they are clearly better
      const keep = w === 'shell' ? 0 : 6;
      if (top.score - keep > best.score) best = { ...top, score: top.score - keep };
    }
    return best;
  }

  private score(before: TankSim, after: TankSim, weapon: string): number {
    const me = before.turn, foe = 1 - me;
    const dealt = before.tanks[foe].health - after.tanks[foe].health;
    const taken = before.tanks[me].health - after.tanks[me].health;
    let s = dealt - taken * 1.6;
    if (after.tanks[foe].health <= 0 && after.tanks[me].health > 0) s += 120;
    if (after.tanks[me].health <= 0) s -= 200;
    if (dealt === 0) s -= Math.min(30, after.closest) * 0.5;
    if (weapon === 'shell') s += 0.01;
    return s;
  }
}
