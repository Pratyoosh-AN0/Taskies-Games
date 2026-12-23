/**
 * Checks the game's rules without a browser: ground, shells, every weapon and tank type, and the computer player.
 *   node tools/check.ts
 */
import { TankSim } from '../src/sim/TankSim.ts';
import { Brain, type Plan } from '../src/sim/Brain.ts';
import { DEAL, T, TANK, TANKS, WEAPONS, type Difficulty } from '../src/data/tuning.ts';

let failed = 0;
const ok = (cond: boolean, name: string, note = '') => {
  console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${note ? `  (${note})` : ''}`);
  if (!cond) failed++;
};
const sum = (a: Float64Array) => a.reduce((s, v) => s + v, 0);
let seed = 99;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const CLASSES = TANKS.map((t) => t.id);

function runFlight(sim: TankSim, max = 16 * T.hz): number { let n = 0; while (sim.phase === 'flight' && n < max) { sim.step(); n++; } return n; }
function runToAim(sim: TankSim, max = 24 * T.hz): number { let n = 0; while ((sim.phase !== 'aim' || sim.busy) && sim.phase !== 'over' && n < max) { sim.step(); n++; } return n; }
function drive(sim: TankSim, dist: number): void {
  const me = sim.turn, x0 = sim.tanks[me].x;
  sim.setDrive(Math.sign(dist));
  for (let i = 0; i < 6000 && sim.busy && Math.abs(sim.tanks[me].x - x0) < Math.abs(dist); i++) sim.step();
  sim.setDrive(0);
  for (let i = 0; i < 3000 && sim.busy; i++) sim.step();
}
function runPlan(sim: TankSim, plan: Plan): void {
  if (plan.drive) drive(sim, plan.drive);
  sim.pick(plan.weapon);
  sim.aim(plan.angle, plan.power);
  sim.fire();
  runToAim(sim);
}
function thinkNow(brain: Brain, sim: TankSim): { plan: Plan; ms: number } {
  const t0 = performance.now();
  const g = brain.think(sim);
  let r = g.next();
  while (!r.done) r = g.next();
  return { plan: r.value, ms: performance.now() - t0 };
}

// ------------------------------------------------------------------ ground and setup
{
  const bad: string[] = [];
  const styles = new Set<string>();
  for (let s = 1; s <= 200; s++) {
    const sim = new TankSim({ seed: s, classes: [CLASSES[s % 7], CLASSES[(s * 3) % 7]] });
    styles.add(sim.style);
    if (Array.from(sim.h).some((v) => !(v >= 0 && v <= T.maxHeight))) bad.push(`${s} height`);
    for (const t of sim.tanks) if (Math.abs(t.y - sim.groundUnder(t.x, TANK[t.cls])) > 1e-6) bad.push(`${s} floating`);
    if (sim.tanks[1].x - sim.tanks[0].x < 30) bad.push(`${s} close`);
    if (sim.deal.length !== DEAL || new Set(sim.deal).size !== DEAL) bad.push(`${s} deal`);
  }
  ok(bad.length === 0, `200 battlefields: ground in range, tanks on it, far apart, ${DEAL} weapons dealt`, bad.slice(0, 4).join(', '));
  ok(styles.size >= 5, 'every landscape style turns up', [...styles].join(', '));
}
{
  const sim = new TankSim({ seed: 7, classes: ['mbt', 'mbt'] });
  for (let i = 400; i < 440; i++) sim.h[i] += 4;
  const withCliff = sum(sim.h);
  for (let i = 0; i < 4000; i++) sim.step();
  ok(Math.abs(sum(sim.h) - withCliff) < 1e-6, 'sliding ground is conserved');
}

// ------------------------------------------------------------------ tank types
{
  const sim = new TankSim({ seed: 5, classes: ['howitzer', 'artillery'] });
  sim.aim(10, 0.5);
  const a = sim.tanks[0].angle;
  sim.aim(175, 0.5);
  const b = sim.tanks[0].angle;
  ok(a === 40 && b === 140, 'a howitzer cannot fire below 40 degrees, on either side', `${a}, ${b}`);
}
{
  const issues: string[] = [];
  for (const c of TANKS) {
    const sim = new TankSim({ seed: 11, classes: [c.id, 'mbt'] });
    const x0 = sim.tanks[0].x;
    sim.setDrive(1);
    for (let i = 0; i < 10 * T.hz && sim.busy; i++) sim.step();
    const went = Math.abs(sim.tanks[0].x - x0);
    if (went > c.fuel + 0.05) issues.push(`${c.id} drove ${went.toFixed(2)} on ${c.fuel}`);
    sim.setDrive(0);
  }
  ok(issues.length === 0, 'no tank drives further than its fuel in a turn', issues.join('; '));
}

// ------------------------------------------------------------------ weapons
{
  const issues: string[] = [];
  let shots = 0;
  for (const id of Object.keys(WEAPONS)) {
    for (let k = 0; k < 6; k++) {
      const sim = new TankSim({ seed: 100 + k, classes: [CLASSES[k % 7], 'mbt'] });
      sim.tanks[0].ammo[id] = 1;
      sim.pick(id);
      sim.aim(5 + rnd() * 170, 0.15 + rnd() * 0.85);
      const h0 = sum(sim.h), hp0 = sim.tanks[0].health;
      sim.tanks[0].health = Math.min(hp0, sim.tanks[0].maxHealth - 30);
      sim.fire();
      const steps = runFlight(sim);
      shots++;
      if (sim.phase === 'flight') issues.push(`${id} never landed`);
      const all = [...sim.h, ...sim.tanks.flatMap((t) => [t.x, t.y, t.health])];
      if (all.some((v) => !Number.isFinite(v))) issues.push(`${id} made NaN`);
      const m = WEAPONS[id].mechanic;
      if ((m === 'dirt' || m === 'wall') && sum(sim.h) < h0 - 1e-6) issues.push(`${id} removed ground`);
      if (m === 'repair' && sim.tanks[0].health !== Math.min(sim.tanks[0].maxHealth, sim.tanks[0].maxHealth - 30 + WEAPONS[id].damage)) issues.push(`${id} gave ${sim.tanks[0].health}`);
      if (steps > 15 * T.hz) issues.push(`${id} flew ${steps} steps`);
      runToAim(sim);
      if (sim.phase !== 'aim' && sim.phase !== 'over') issues.push(`${id}: turn never ended`);
    }
  }
  ok(issues.length === 0, `every weapon lands and the turn ends (${shots} random shots)`, issues.slice(0, 4).join('; '));
}
{
  const rows: string[] = [];
  let good = true;
  for (const id of Object.keys(WEAPONS).filter((w) => WEAPONS[w].damage > 0 && WEAPONS[w].mechanic !== 'repair')) {
    const sim = new TankSim({ seed: 21, classes: ['mbt', 'mbt'] });
    sim.wind = 0;
    sim.tanks[0].ammo[id] = 99;
    let best = 0;
    for (let a = 4; a <= 72 && best < 1; a += 2) for (let p = 0.3; p <= 1; p += 0.025) {
      const c = sim.clone();
      c.pick(id); c.aim(a, p); c.fire();
      runFlight(c);
      best = Math.max(best, c.tanks[1].maxHealth - c.tanks[1].health);
    }
    if (best <= 0) { good = false; rows.push(id); }
  }
  ok(good, 'every attack weapon can hurt the other tank', rows.join(', '));
}

{
  // A shell that lands right on the enemy still does its special trick
  const issues: string[] = [];
  const landing = ['fire', 'erupt', 'drill', 'airstrike', 'chain', 'quake', 'sticky'];
  for (const id of Object.keys(WEAPONS).filter((w) => landing.includes(WEAPONS[w].mechanic))) {
    const sim = new TankSim({ seed: 31, classes: ['mbt', 'heavy'] });
    const foe = sim.tanks[1];
    sim.wind = 0;
    sim.events.length = 0;
    (sim as unknown as { shells: unknown[]; phase: string }).shells.push({ weapon: id, x: foe.x, y: foe.y + 2.2, vx: 0, vy: -12, owner: 0, age: 1, bounces: 0, rolling: false, still: 0, child: false, flame: false, timer: -1, id: 9999 });
    (sim as unknown as { phase: string }).phase = 'flight';
    runFlight(sim);
    const booms = sim.events.filter((e) => e.type === 'boom').length;
    const dealt = foe.maxHealth - sim.tanks[1].health;
    const m = WEAPONS[id].mechanic;
    const wantBooms = m === 'fire' ? Math.ceil((WEAPONS[id].count ?? 9) / 2) : m === 'quake' || m === 'sticky' ? 1 : 3;
    if (booms < wantBooms || dealt <= 0) issues.push(`${id}: ${booms} blasts, ${dealt} damage`);
  }
  ok(issues.length === 0, 'direct hits still erupt, burn, drill, call in bombs and chain', issues.join('; '));
}

// ------------------------------------------------------------------ the computer player
{
  const times: number[] = [];
  let found = 0;
  for (let s = 0; s < 14; s++) {
    const sim = new TankSim({ seed: 500 + s, classes: ['mbt', CLASSES[s % 7]] });
    sim['turn'] = 1;
    const { plan, ms } = thinkNow(new Brain('hard', () => 0.5), sim);
    times.push(ms);
    if (plan.score > 5) found++;
  }
  times.sort((a, b) => a - b);
  ok(found >= 11, 'every tank type finds a hit from its first turn in most battlefields', `${found}/14`);
  ok(times[times.length - 1] < 3500, 'thinking stays quick', `median ${times[7].toFixed(0)} ms, slowest ${times[times.length - 1].toFixed(0)} ms`);
}

function match(a: Difficulty, b: Difficulty, s: number, classes: [string, string]): { winner: number; turns: number } {
  seed = s * 7 + 1;
  const sim = new TankSim({ seed: s, classes });
  const brains = [new Brain(a, rnd), new Brain(b, rnd)];
  let turns = 0;
  while (sim.phase !== 'over' && turns < 70) {
    const { plan } = thinkNow(brains[sim.turn], sim);
    runPlan(sim, plan);
    turns++;
  }
  return { winner: sim.winner, turns };
}
{
  const r = { hard: 0, turns: [] as number[] };
  for (let s = 1; s <= 8; s++) { const m = match('hard', 'easy', 900 + s, [CLASSES[s % 7], CLASSES[(s + 3) % 7]]); if (m.winner === 0) r.hard++; r.turns.push(m.turns); }
  ok(r.hard >= 6, 'hard beats easy most of the time', `${r.hard}/8, longest ${Math.max(...r.turns)} turns`);
  ok(Math.max(...r.turns) < 70, 'every match ends');
}

// ------------------------------------------------------------------ copies
{
  const a = new TankSim({ seed: 42, classes: ['light', 'aa'] }), b = new TankSim({ seed: 42, classes: ['light', 'aa'] });
  for (const s of [a, b]) { s.pick('ricochet'); s.aim(52, 0.7); s.fire(); runToAim(s); s.pick('flak'); s.aim(128, 0.66); s.fire(); runToAim(s); }
  ok(a.snapshot() === b.snapshot(), 'the same shots give the same result');
  const c = a.clone(); c.quiet = false;
  ok(c.snapshot() === a.snapshot(), 'a copy matches the original');
}

console.log(failed ? `\n${failed} FAILED` : '\nall passed');
process.exit(failed ? 1 : 0);
