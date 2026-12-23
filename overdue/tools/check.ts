/** node tools/check.ts : fast headless checks. Run after touching tuning.ts or level.ts. */
import { existsSync, readFileSync } from 'node:fs';
import { SOLIDS, START } from '../src/data/level.ts';
import { TUNING as T } from '../src/data/tuning.ts';
import { ClimbSim, len, sin } from '../src/sim/ClimbSim.ts';
import { replay, replayInputs } from './replay.ts';
import type { Character } from '../src/data/tuning.ts';

let bad = 0;
const ok = (name: string, pass: boolean, note = '') => { console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}${note ? `  (${note})` : ''}`); if (!pass) bad++; };

let convex = true;
for (const s of SOLIDS) {
  const p = s.pts;
  if (!p) continue;
  for (let i = 0; i < p.length; i += 2) {
    const n = p.length, a = i, b = (i + 2) % n, c = (i + 4) % n;
    if ((p[b] - p[a]) * (p[c + 1] - p[b + 1]) - (p[b + 1] - p[a + 1]) * (p[c] - p[b]) <= 0) convex = false;
  }
}
ok('every polygon is convex and counter-clockwise', convex);

let worst = 0;
for (let a = -20; a < 20; a += 0.01) worst = Math.max(worst, Math.abs(sin(a) - Math.sin(a)));
ok('the portable sine is accurate', worst < 1e-6, worst.toExponential(1));

const rest = new ClimbSim();
for (let i = 0; i < T.hz * 3; i++) rest.step();
ok('the duck sits still when you do nothing', Math.abs(rest.bx - START.x) < 0.05 && Math.abs(rest.by - T.bodyRadius) < 0.03, `x ${rest.bx.toFixed(3)} y ${rest.by.toFixed(3)}`);

// Random flailing must never produce NaN, tunnelling or silly speeds
const wild = new ClimbSim();
let deep = 0, seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < T.hz * 240; i++) {
  if (i % 40 === 0) wild.aim((rnd() - 0.5) * 6, (rnd() - 0.5) * 6);
  wild.step();
  deep = Math.max(deep, T.bodyRadius - wild.by);
}
ok('four minutes of flailing stays finite and above the desk', Number.isFinite(wild.bx + wild.by + wild.tx + wild.ty) && deep < 0.1, `deepest ${deep.toFixed(3)}`);

// Every place you can fall into must have a way out
// name, x, y, and what counts as out
const pits: [string, number, number, number, number?][] = [
  ['inside the mug', 14.6, 3.3, 4.0], ['on the desk by the eraser', 2.0, 0.5, 3.0],
  ['left corner of the desk', -0.8, 0.5, 2.0], ['corner between PC and wardrobe', 23, 9.0, 8.5, 19], ['far left of the cabinet', -9.8, 16.0, 18.6],
];
for (const [name, x, y, goal, left] of pits) {
  const s = new ClimbSim();
  const base = s.save();
  base[0] = x; base[1] = y; base[4] = x + 0.4; base[5] = y + 0.5;
  s.load(base);
  for (let i = 0; i < 120; i++) s.step();
  const pool = [s.save()], seen = new Set<string>();
  let out = false, best = s.by;
  for (let k = 0; k < 30000 && !out; k++) {
    s.load(pool[Math.max(0, pool.length - 1 - Math.floor(rnd() * rnd() * pool.length))]);
    for (let m = 0; m < 3 && !out; m++) {
      const a = rnd() * 6.283, L = 0.6 + rnd() * 1.75, h = 25 + rnd() * 100;
      for (let i = 0; i < h; i++) { s.aim(s.aimX + (Math.cos(a) * L - s.aimX) * 0.08, s.aimY + (Math.sin(a) * L - s.aimY) * 0.08); s.step(); }
      best = Math.max(best, s.by);
      if (s.by > goal && s.grounded && s.bx < (left ?? 99)) out = true;
      const key = `${Math.floor(s.bx / 0.4)},${Math.floor(s.by / 0.4)}`;
      if (!seen.has(key) && (s.grounded || s.tipTouching)) { seen.add(key); pool.push(s.save()); }
    }
  }
  ok(`you can get out: ${name}`, out, `best y ${best.toFixed(1)}`);
}

// The warm-up (up to 40 cm) must be easy: the search bot gets there fast from a standing start
for (const seed of [1, 2, 3]) {
  let rs = seed * 7919;
  const r = () => { rs = (rs + 0x6d2b79f5) | 0; let t = Math.imul(rs ^ (rs >>> 15), 1 | rs); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const s = new ClimbSim();
  for (let i = 0; i < 120; i++) s.step();
  const pool = [s.save()], seen = new Set<string>();
  let tries = 0, best = 0;
  while (best < 10.5 && tries < 12000) {
    tries++;
    s.load(pool[Math.max(0, pool.length - 1 - Math.floor(r() * r() * pool.length))]);
    for (let m = 0; m < 3; m++) {
      const a = r() * 6.283, L = 0.6 + r() * 1.75, h = 25 + r() * 100;
      for (let i = 0; i < h; i++) { s.aim(s.aimX + (Math.cos(a) * L - s.aimX) * 0.08, s.aimY + (Math.sin(a) * L - s.aimY) * 0.08); s.step(); }
      if (s.grounded) best = Math.max(best, s.by);
      const key = `${Math.floor(s.bx / 0.4)},${Math.floor(s.by / 0.4)}`;
      if (!seen.has(key) && (s.grounded || s.tipTouching)) { seen.add(key); pool.push(s.save()); }
    }
  }
  ok(`warm-up: the bot reaches 40 cm quickly (seed ${seed})`, best >= 10.5, `${tries} tries`);
}

if (existsSync('tools/route.json')) {
  const moves = JSON.parse(readFileSync('tools/route.json', 'utf8')) as number[];
  const end = replay(moves), again = replay(moves);
  ok('the recorded route reaches the button', end.won, `${end.time.toFixed(0)}s, y ${end.by.toFixed(1)}`);
  ok('the same inputs give the same result', end.bx === again.bx && end.by === again.by);
}
// The hamster and the mouse: random play stays sane, and each recorded route still wins
for (const ch of ['hamster', 'mouse'] as Character[]) {
  const w = new ClimbSim(ch);
  let low = 0, fast = 0;
  for (let i = 0; i < T.hz * 180; i++) {
    if (i % 60 === 0) { w.aim((rnd() - 0.5) * 12, rnd() * 8); w.drive(Math.floor(rnd() * 3) - 1, rnd() < 0.5); }
    w.step();
    low = Math.max(low, T.bodyRadius - w.by);
    fast = Math.max(fast, len(w.bvx, w.bvy));
  }
  ok(`${ch}: three minutes of random play stays finite and above the desk`, Number.isFinite(w.bx + w.by + w.bw) && low < 0.1 && fast <= T.maxSpeed + 1e-9, `deepest ${low.toFixed(3)}, fastest ${fast.toFixed(1)}`);
  const file = `tools/route-${ch}.json`;
  if (existsSync(file)) {
    const moves = JSON.parse(readFileSync(file, 'utf8')) as number[];
    const a = replayInputs(ch, moves), b = replayInputs(ch, moves);
    ok(`${ch}: the recorded route reaches the button`, a.won, `${a.time.toFixed(0)}s`);
    ok(`${ch}: the same inputs give the same result`, a.bx === b.bx && a.by === b.by);
  }
}
process.exit(bad ? 1 : 0);
