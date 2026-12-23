import { GOAL, ROTORS, SOLIDS, START } from '../data/level.ts';
import { HAMSTER as H, MOUSE as M, TUNING as T, type Character } from '../data/tuning.ts';

/**
 * Deterministic 2D physics for three climbers that share one round body.
 *
 * noodle:  the cup and its fork (the original pencil). A force-limited arm pulls the fork tip
 *          towards where you point; the cup feels the equal and opposite push. No jump, no climb code.
 * hamster: a rolling ball with spin and rolling friction. Rolls under its own torque and jumps from
 *          the ground like a slingshot. Nothing steers it in the air.
 * mouse:   drives on wheels (friction pulls it towards wheel speed), fires a cable that sticks to
 *          the first thing it hits, reels in or out, and swings on it.
 * No three.js or DOM imports, so it runs headless in tools/.
 */
interface Contact {
  body: 0 | 1;
  nx: number; ny: number;
  px: number; py: number;
  gap: number;
  mu: number; bounce: number;
  rotor: number;
  solid: number;
  jn: number; jt: number;
  vn0: number;
}

export interface HitEvent { solid: number; speed: number; tip: boolean; x: number; y: number }
export type CableEvent = '' | 'hit' | 'miss' | 'release' | 'jump';

const DT = 1 / T.hz;
const MARGIN = 0.12;

// Browsers round Math.hypot, sin and cos differently, and this sim is chaotic: one last-digit difference
// becomes another climb within seconds. These use only +, -, *, / and sqrt, which are exact everywhere.
export const len = (x: number, y: number): number => Math.sqrt(x * x + y * y);
const TAU = 6.283185307179586;
export function sin(a: number): number {
  let x = a - TAU * Math.floor(a / TAU + 0.5);
  if (x > TAU / 4) x = TAU / 2 - x; else if (x < -TAU / 4) x = -TAU / 2 - x;
  const q = x * x;
  return x * (1 + q * (-1 / 6 + q * (1 / 120 + q * (-1 / 5040 + q * (1 / 362880 - q / 39916800)))));
}
const cos = (a: number): number => sin(a + TAU / 4);

export class ClimbSim {
  readonly character: Character;
  /** Wheel or roll input, -1 to 1. Hamster rolls, mouse drives or swings. */
  mx = 0;
  /** Button held: hamster pulling back a jump, mouse holding its cable. */
  act = false;
  private prevAct = false;
  /** Hamster ball spin and angle (counter-clockwise positive). */
  bw = 0; bang = 0;
  private airTime = 0;
  /** Mouse cable: attached solid (-1 if none), its anchor in the solid's unrotated frame, length. */
  cableSolid = -1; cableLX = 0; cableLY = 0; cableLen = 0;
  /** World position of the cable's plug while attached. */
  plugX = 0; plugY = 0;
  /** What the special move did this step, for sound and effects. */
  event: CableEvent = '';
  private ropeJ = 0;
  bx = START.x; by = START.y; bvx = 0; bvy = 0;
  tx = START.x + 1.2; ty = START.y + 0.4; tvx = 0; tvy = 0;
  /** Where the player points, relative to the duck. */
  aimX = 1.2; aimY = 0.4;
  readonly angle = new Float64Array(ROTORS.length);
  readonly omega = new Float64Array(ROTORS.length);
  time = 0;
  won = false;
  grounded = false;
  tipTouching = false;
  tipSlip = 0;
  /** Last impulse the arm put on the duck, for the view's lean. */
  armX = 0; armY = 0;
  readonly hits: HitEvent[] = [];

  private readonly world: Float64Array[] = [];
  private readonly boxes = new Float64Array(SOLIDS.length * 4);
  private readonly contacts: Contact[] = [];
  private count = 0;

  constructor(character: Character = 'noodle') {
    this.character = character;
    for (const s of SOLIDS) this.world.push(new Float64Array(s.pts ?? s.c!));
    for (let i = 0; i < SOLIDS.length; i++) this.place(i);
  }

  reset(): void {
    this.bx = START.x; this.by = START.y; this.tx = START.x + 1.2; this.ty = START.y + 0.4;
    this.bvx = this.bvy = this.tvx = this.tvy = 0;
    this.aimX = 1.2; this.aimY = 0.4;
    this.angle.fill(0); this.omega.fill(0);
    this.time = 0; this.won = false;
    this.mx = 0; this.act = this.prevAct = false; this.bw = this.bang = this.airTime = 0;
    this.cableSolid = -1; this.cableLen = 0; this.event = '';
    if (this.character !== 'noodle') { this.tx = this.bx; this.ty = this.by; }
    for (let i = 0; i < SOLIDS.length; i++) this.place(i);
  }

  save(): number[] {
    return [this.bx, this.by, this.bvx, this.bvy, this.tx, this.ty, this.tvx, this.tvy, this.aimX, this.aimY, this.time, ...this.angle, ...this.omega,
      this.bw, this.bang, this.airTime, this.cableSolid, this.cableLX, this.cableLY, this.cableLen, this.mx, this.act ? 1 : 0, this.prevAct ? 1 : 0, this.grounded ? 1 : 0];
  }

  load(s: readonly number[]): boolean {
    const n = ROTORS.length;
    if (s.length !== 22 + 2 * n || !s.every(Number.isFinite)) return false;
    [this.bx, this.by, this.bvx, this.bvy, this.tx, this.ty, this.tvx, this.tvy, this.aimX, this.aimY, this.time] = s;
    for (let i = 0; i < n; i++) { this.angle[i] = s[11 + i]; this.omega[i] = s[11 + n + i]; }
    const e = 11 + 2 * n;
    [this.bw, this.bang, this.airTime, this.cableSolid, this.cableLX, this.cableLY, this.cableLen, this.mx] = s.slice(e, e + 8);
    this.act = s[e + 8] === 1; this.prevAct = s[e + 9] === 1; this.grounded = s[e + 10] === 1;
    if (this.cableSolid >= SOLIDS.length) this.cableSolid = -1;
    for (let i = 0; i < SOLIDS.length; i++) this.place(i);
    if (this.cableSolid >= 0) this.updatePlug();
    this.won = false;
    return true;
  }

  /**
   * Point. Noodle: where the fork goes (clamped to the arm's reach). Hamster: the jump, length is
   * power (full at armMax). Mouse: where the cable flies, and how long you want it while attached.
   */
  aim(x: number, y: number): void {
    const L = len(x, y);
    if (L < 1e-6) return;
    const max = this.character === 'mouse' ? M.cableMax : T.armMax;
    const min = this.character === 'noodle' ? T.armMin : 0;
    const k = Math.min(max, Math.max(min, L)) / L;
    this.aimX = x * k;
    this.aimY = y * k;
  }

  private place(i: number): void {
    const s = SOLIDS[i], w = this.world[i], b = this.boxes;
    const r = s.rotor >= 0 ? ROTORS[s.rotor] : null;
    const c = r ? cos(this.angle[s.rotor]) : 1, n = r ? sin(this.angle[s.rotor]) : 0;
    const rx = r ? r.x : 0, ry = r ? r.y : 0;
    if (s.c) {
      const dx = s.c[0] - rx, dy = s.c[1] - ry;
      w[0] = rx + dx * c - dy * n; w[1] = ry + dx * n + dy * c; w[2] = s.c[2];
      b[i * 4] = w[0] - w[2]; b[i * 4 + 1] = w[1] - w[2]; b[i * 4 + 2] = w[0] + w[2]; b[i * 4 + 3] = w[1] + w[2];
      return;
    }
    const p = s.pts!;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let k = 0; k < p.length; k += 2) {
      const dx = p[k] - rx, dy = p[k + 1] - ry;
      const x = rx + dx * c - dy * n, y = ry + dx * n + dy * c;
      w[k] = x; w[k + 1] = y;
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
    }
    b[i * 4] = x0; b[i * 4 + 1] = y0; b[i * 4 + 2] = x1; b[i * 4 + 3] = y1;
  }

  private collide(body: 0 | 1, x: number, y: number, r: number): void {
    const b = this.boxes, reach = r + MARGIN;
    for (let i = 0; i < SOLIDS.length; i++) {
      if (x + reach < b[i * 4] || y + reach < b[i * 4 + 1] || x - reach > b[i * 4 + 2] || y - reach > b[i * 4 + 3]) continue;
      const s = SOLIDS[i], w = this.world[i];
      let nx = 0, ny = 1, px = 0, py = 0, gap = 0;
      if (s.c) {
        const dx = x - w[0], dy = y - w[1], d = len(dx, dy) || 1e-9;
        nx = dx / d; ny = dy / d; px = w[0] + nx * w[2]; py = w[1] + ny * w[2]; gap = d - w[2] - r;
      } else {
        // Nearest point on the polygon; if the centre is inside, push out through the nearest face
        let inside = true, best = 1e18, face = -1e18, fx = 0, fy = 0;
        for (let k = 0; k < w.length; k += 2) {
          const j = (k + 2) % w.length, ax = w[k], ay = w[k + 1], ex = w[j] - ax, ey = w[j + 1] - ay;
          const L = len(ex, ey), ox = ey / L, oy = -ex / L;
          const sep = (x - ax) * ox + (y - ay) * oy;
          if (sep > 0) inside = false;
          if (sep > face) { face = sep; fx = ox; fy = oy; }
          const t = Math.min(1, Math.max(0, ((x - ax) * ex + (y - ay) * ey) / (L * L)));
          const qx = ax + ex * t, qy = ay + ey * t, d2 = (x - qx) * (x - qx) + (y - qy) * (y - qy);
          if (d2 < best) { best = d2; px = qx; py = qy; }
        }
        if (inside) { nx = fx; ny = fy; px = x - fx * face; py = y - fy * face; gap = face - r; }
        else { const d = Math.sqrt(best) || 1e-9; nx = (x - px) / d; ny = (y - py) / d; gap = d - r; }
      }
      if (gap > MARGIN) continue;
      const c = (this.contacts[this.count] ??= {} as Contact);
      this.count += 1;
      c.body = body; c.nx = nx; c.ny = ny; c.px = px; c.py = py; c.gap = gap;
      const own = this.character === 'hamster' ? H.friction : this.character === 'mouse' ? M.friction : T.bodyFriction;
      c.mu = s.grip * (body === 0 ? own : T.tipFriction);
      c.bounce = body === 0 ? Math.max(this.character === 'hamster' ? H.bounce : T.bodyBounce, s.bounce) : 0;
      c.rotor = s.rotor; c.solid = i; c.jn = 0; c.jt = 0; c.vn0 = 0;
    }
  }

  step(): void {
    this.time += DT;
    this.hits.length = 0;
    this.bvy -= T.gravity * DT;
    this.tvy -= T.gravity * DT * 0.6;
    for (let i = 0; i < ROTORS.length; i++) {
      const r = ROTORS[i];
      this.omega[i] += ((-r.spring * this.angle[i] - r.hang * sin(this.angle[i])) / r.inertia) * DT;
      this.omega[i] /= (1 + (r.damping / r.inertia) * DT * 4);
    }

    this.event = '';
    const noodle = this.character === 'noodle';
    this.count = 0;
    this.collide(0, this.bx, this.by, T.bodyRadius);
    if (noodle) this.collide(1, this.tx, this.ty, T.tipRadius);
    const cs = this.contacts, n = this.count;
    for (let i = 0; i < n; i++) cs[i].vn0 = this.normalSpeed(cs[i]);
    if (this.character === 'hamster') this.hamsterPre();
    if (this.character === 'mouse') this.mousePre();

    // Arm: a velocity motor on the tip-to-duck offset with a limited force
    let wx = (this.aimX - (this.tx - this.bx)) * T.armGain, wy = (this.aimY - (this.ty - this.by)) * T.armGain;
    const w = len(wx, wy);
    if (w > T.armSpeed) { wx *= T.armSpeed / w; wy *= T.armSpeed / w; }
    const mu = (T.bodyMass * T.tipMass) / (T.bodyMass + T.tipMass), cap = T.armForce * DT;
    let jx = 0, jy = 0;

    for (let it = 0; it < T.iterations; it++) {
      if (!noodle) {
        for (let i = 0; i < n; i++) this.solve(cs[i]);
        if (this.cableSolid >= 0) this.solveCable();
        continue;
      }
      let nxj = jx + mu * (wx - (this.tvx - this.bvx)), nyj = jy + mu * (wy - (this.tvy - this.bvy));
      const m = len(nxj, nyj);
      if (m > cap) { nxj *= cap / m; nyj *= cap / m; }
      const dx = nxj - jx, dy = nyj - jy;
      jx = nxj; jy = nyj;
      this.tvx += dx / T.tipMass; this.tvy += dy / T.tipMass;
      this.bvx -= dx / T.bodyMass; this.bvy -= dy / T.bodyMass;
      for (let i = 0; i < n; i++) this.solve(cs[i]);
    }
    this.armX = -jx / DT; this.armY = -jy / DT;

    this.grounded = false; this.tipTouching = false; this.tipSlip = 0;
    for (let i = 0; i < n; i++) {
      const c = cs[i];
      if (c.jn <= 0) continue;
      if (c.body === 0) { if (c.ny > 0.5) this.grounded = true; }
      else { this.tipTouching = true; this.tipSlip = Math.max(this.tipSlip, Math.abs(this.tangentSpeed(c))); }
      if (c.vn0 < -1.2) this.hits.push({ solid: c.solid, speed: -c.vn0, tip: c.body === 1, x: c.px, y: c.py });
    }

    const v = len(this.bvx, this.bvy);
    if (v > T.maxSpeed) { this.bvx *= T.maxSpeed / v; this.bvy *= T.maxSpeed / v; }
    this.bx += this.bvx * DT; this.by += this.bvy * DT;
    this.tx += this.tvx * DT; this.ty += this.tvy * DT;
    if (!noodle) {
      this.tx = this.bx; this.ty = this.by; this.tvx = this.bvx; this.tvy = this.bvy;
      this.armX = this.armY = 0;
      this.bang += this.bw * DT;
      this.airTime = this.grounded ? 0 : this.airTime + DT;
      this.prevAct = this.act;
    }
    // The pencil has a fixed length, whatever the forces did
    const ax = this.tx - this.bx, ay = this.ty - this.by, L = len(ax, ay), max = T.armMax + 0.12;
    if (noodle && L > max) {
      const e = (L - max) / L, share = T.tipMass / (T.tipMass + T.bodyMass);
      this.tx -= ax * e * (1 - share); this.ty -= ay * e * (1 - share);
      this.bx += ax * e * share; this.by += ay * e * share;
    }
    for (let i = 0; i < ROTORS.length; i++) {
      const r = ROTORS[i];
      this.angle[i] += this.omega[i] * DT;
      if (this.angle[i] < r.min) { this.angle[i] = r.min; this.omega[i] = Math.max(0, this.omega[i]); }
      if (this.angle[i] > r.max) { this.angle[i] = r.max; this.omega[i] = Math.min(0, this.omega[i]); }
    }
    for (let i = 0; i < SOLIDS.length; i++) if (SOLIDS[i].rotor >= 0) this.place(i);
    if (this.cableSolid >= 0) this.updatePlug();
    if (this.grounded && len(this.bx - GOAL.x, this.by - GOAL.y) < GOAL.r) this.won = true;
  }

  private normalSpeed(c: Contact): number {
    let vx = c.body === 0 ? this.bvx : this.tvx, vy = c.body === 0 ? this.bvy : this.tvy;
    if (c.rotor >= 0) {
      const r = ROTORS[c.rotor], o = this.omega[c.rotor];
      vx += o * (c.py - r.y); vy -= o * (c.px - r.x);
    }
    return vx * c.nx + vy * c.ny;
  }

  private tangentSpeed(c: Contact): number {
    let vx = c.body === 0 ? this.bvx : this.tvx, vy = c.body === 0 ? this.bvy : this.tvy;
    if (c.rotor >= 0) {
      const r = ROTORS[c.rotor], o = this.omega[c.rotor];
      vx += o * (c.py - r.y); vy -= o * (c.px - r.x);
    }
    // A spinning ball's contact point moves with its spin
    const spin = c.body === 0 && this.character === 'hamster' ? -this.bw * T.bodyRadius : 0;
    return -vx * c.ny + vy * c.nx + spin;
  }

  private push(c: Contact, dx: number, dy: number, j: number): void {
    if (c.body === 0) { this.bvx += (dx * j) / T.bodyMass; this.bvy += (dy * j) / T.bodyMass; }
    else { this.tvx += (dx * j) / T.tipMass; this.tvy += (dy * j) / T.tipMass; }
    if (c.rotor >= 0) {
      const r = ROTORS[c.rotor];
      this.omega[c.rotor] -= (((c.px - r.x) * dy - (c.py - r.y) * dx) * j) / r.inertia;
    }
  }

  private solve(c: Contact): void {
    const im = 1 / (c.body === 0 ? T.bodyMass : T.tipMass);
    let kn = im, kt = im;
    if (c.rotor >= 0) {
      const r = ROTORS[c.rotor], rx = c.px - r.x, ry = c.py - r.y;
      const a = rx * c.ny - ry * c.nx, b = rx * c.nx + ry * c.ny;
      kn += (a * a) / r.inertia; kt += (b * b) / r.inertia;
    }
    // Allowed approach speed closes the gap this step; overlap is pushed out gently
    let want = c.gap > 0 ? -c.gap / DT : Math.min(2.5, Math.max(0, -c.gap - T.slop) * 30);
    if (c.bounce > 0 && c.vn0 < -2.5) want = Math.max(want, -c.vn0 * c.bounce);
    const jn = Math.max(0, c.jn + (want - this.normalSpeed(c)) / kn);
    this.push(c, c.nx, c.ny, jn - c.jn);
    c.jn = jn;
    const lim = c.mu * c.jn;
    const rolling = c.body === 0 && this.character === 'hamster';
    if (rolling) kt += (T.bodyRadius * T.bodyRadius) / (H.inertia * T.bodyMass * T.bodyRadius * T.bodyRadius);
    // Wheels: friction pulls the mouse towards wheel speed on anything it can stand on
    const wheel = c.body === 0 && this.character === 'mouse' && c.ny > 0.3 ? -this.mx * M.driveSpeed : 0;
    const jt = Math.min(lim, Math.max(-lim, c.jt - (this.tangentSpeed(c) - wheel) / kt));
    this.push(c, -c.ny, c.nx, jt - c.jt);
    if (rolling) this.bw -= (T.bodyRadius * (jt - c.jt)) / (H.inertia * T.bodyMass * T.bodyRadius * T.bodyRadius);
    c.jt = jt;
  }

  private hamsterPre(): void {
    // Running inside the ball spins it; friction turns spin into rolling. Spinning in the air does nothing.
    const I = H.inertia * T.bodyMass * T.bodyRadius * T.bodyRadius, top = H.maxRoll / T.bodyRadius;
    if (this.mx !== 0) this.bw = Math.max(-top, Math.min(top, this.bw - (this.mx * H.torque * DT) / I));
    else this.bw *= 1 - 1.5 * DT;
    // A little steering in the air, never faster than the ball can roll
    if (this.airTime >= H.coyote && this.mx !== 0 && this.bvx * this.mx < H.maxRoll) this.bvx += this.mx * H.airAccel * DT;
    // Releasing the pull jumps, if the ball touched something a moment ago
    if (this.prevAct && !this.act && this.airTime < H.coyote) {
      const L = len(this.aimX, this.aimY), power = Math.min(1, L / T.armMax);
      if (power >= H.minPower) {
        const s = (power * H.jumpSpeed) / L;
        this.bvx += this.aimX * s;
        this.bvy = Math.max(0, this.bvy) + this.aimY * s;
        this.airTime = 1;
        this.event = 'jump';
      }
    }
  }

  private mousePre(): void {
    if (this.act && !this.prevAct) this.fireCable();
    if (!this.act && this.cableSolid >= 0) { this.cableSolid = -1; this.event = 'release'; }
    if (this.cableSolid < 0) return;
    // The cable tends towards the length you are pointing at
    const want = Math.max(M.cableMin, Math.min(M.cableMax, len(this.aimX, this.aimY)));
    const step = M.reelSpeed * DT;
    this.cableLen += Math.max(-step, Math.min(step, want - this.cableLen));
    this.cableLen = Math.max(M.cableMin, this.cableLen);
    // Swinging: push sideways while hanging
    if (!this.grounded && this.mx !== 0) this.bvx += this.mx * M.swingAccel * DT;
    this.ropeJ = 0;
  }

  /**
   * Where a cable fired along (dx, dy) would stick: distance from the mouse's centre, or -1 for a miss.
   * Also used by the view to preview the shot.
   */
  castCable(aimX: number, aimY: number): number {
    const r = this.cast(aimX, aimY);
    return r.hit < 0 || SOLIDS[r.hit].look === 'wall' ? -1 : r.t + T.bodyRadius - 0.05;
  }

  private cast(aimX: number, aimY: number): { t: number; hit: number; ox: number; oy: number; dx: number; dy: number } {
    const L = len(aimX, aimY) || 1e-9;
    const dx = aimX / L, dy = aimY / L;
    let best: number = M.cableMax, hit = -1;
    const ox = this.bx + dx * (T.bodyRadius - 0.05), oy = this.by + dy * (T.bodyRadius - 0.05);
    for (let i = 0; i < SOLIDS.length; i++) {
      const w = this.world[i];
      if (SOLIDS[i].c) {
        const fx = ox - w[0], fy = oy - w[1], b = fx * dx + fy * dy, c = fx * fx + fy * fy - w[2] * w[2], d = b * b - c;
        if (d < 0) continue;
        const t = -b - Math.sqrt(d);
        if (t > 0 && t < best) { best = t; hit = i; }
        continue;
      }
      for (let k = 0; k < w.length; k += 2) {
        const j = (k + 2) % w.length, ax = w[k], ay = w[k + 1], ex = w[j] - ax, ey = w[j + 1] - ay;
        const den = dx * ey - dy * ex;
        if (Math.abs(den) < 1e-12) continue;
        const t = ((ax - ox) * ey - (ay - oy) * ex) / den, u = ((ax - ox) * dy - (ay - oy) * dx) / den;
        if (t > 0 && t < best && u >= 0 && u <= 1) { best = t; hit = i; }
      }
    }
    return { t: best, hit, ox, oy, dx, dy };
  }

  /** First solid along the aim, up to the cable's length. Sticks to anything it hits. */
  private fireCable(): void {
    if (len(this.aimX, this.aimY) < 1e-6) return;
    const { t: best, hit, ox, oy, dx, dy } = this.cast(this.aimX, this.aimY);
    // The room's walls are painted plaster: the cable slips off them
    if (hit < 0 || SOLIDS[hit].look === 'wall') { this.event = 'miss'; return; }
    const px = ox + dx * best, py = oy + dy * best, rot = SOLIDS[hit].rotor;
    if (rot >= 0) {
      // Store the anchor in the solid's own frame, so it rides along when the solid swings
      const r = ROTORS[rot], c = cos(-this.angle[rot]), sn = sin(-this.angle[rot]), qx = px - r.x, qy = py - r.y;
      this.cableLX = r.x + qx * c - qy * sn; this.cableLY = r.y + qx * sn + qy * c;
    } else { this.cableLX = px; this.cableLY = py; }
    this.cableSolid = hit;
    this.plugX = px; this.plugY = py;
    this.cableLen = Math.max(M.cableMin, len(px - this.bx, py - this.by));
    this.event = 'hit';
  }

  private updatePlug(): void {
    const rot = SOLIDS[this.cableSolid].rotor;
    if (rot < 0) { this.plugX = this.cableLX; this.plugY = this.cableLY; return; }
    const r = ROTORS[rot], c = cos(this.angle[rot]), sn = sin(this.angle[rot]), qx = this.cableLX - r.x, qy = this.cableLY - r.y;
    this.plugX = r.x + qx * c - qy * sn; this.plugY = r.y + qx * sn + qy * c;
  }

  /** A cable only pulls: it stops the mouse getting further from the plug than its length. */
  private solveCable(): void {
    const dx = this.bx - this.plugX, dy = this.by - this.plugY, d = len(dx, dy);
    if (d < 1e-6) return;
    const nx = dx / d, ny = dy / d, gap = this.cableLen - d;
    const want = gap > 0 ? gap / DT : gap * 12;
    const vn = this.bvx * nx + this.bvy * ny;
    if (vn <= want && this.ropeJ === 0) return;
    const j = Math.max(0, this.ropeJ + (vn - want) * T.bodyMass);
    const dj = j - this.ropeJ;
    this.ropeJ = j;
    this.bvx -= (nx * dj) / T.bodyMass;
    this.bvy -= (ny * dj) / T.bodyMass;
  }

  /** Input for the hamster and the mouse. */
  drive(mx: number, act: boolean): void {
    this.mx = Math.max(-1, Math.min(1, mx));
    this.act = act;
  }

  /** World-space polygon or circle of a solid, for the view and the tools. */
  shape(i: number): Float64Array {
    return this.world[i];
  }
}
