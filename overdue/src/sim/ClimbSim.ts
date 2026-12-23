import { GOAL, ROTORS, SOLIDS, START } from '../data/level.ts';
import { TUNING as T } from '../data/tuning.ts';

/**
 * Deterministic 2D physics. Two bodies, the duck and the pencil tip, joined by a force-limited arm.
 *
 * There is no jump and no climb code. The arm pulls the tip towards where you point and the duck
 * feels the equal and opposite push. If the tip is wedged on a ledge, the duck is what moves.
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

  constructor() {
    for (const s of SOLIDS) this.world.push(new Float64Array(s.pts ?? s.c!));
    for (let i = 0; i < SOLIDS.length; i++) this.place(i);
  }

  reset(): void {
    this.bx = START.x; this.by = START.y; this.tx = START.x + 1.2; this.ty = START.y + 0.4;
    this.bvx = this.bvy = this.tvx = this.tvy = 0;
    this.aimX = 1.2; this.aimY = 0.4;
    this.angle.fill(0); this.omega.fill(0);
    this.time = 0; this.won = false;
    for (let i = 0; i < SOLIDS.length; i++) this.place(i);
  }

  save(): number[] {
    return [this.bx, this.by, this.bvx, this.bvy, this.tx, this.ty, this.tvx, this.tvy, this.aimX, this.aimY, this.time, ...this.angle, ...this.omega];
  }

  load(s: readonly number[]): boolean {
    const n = ROTORS.length;
    if (s.length !== 11 + 2 * n || !s.every(Number.isFinite)) return false;
    [this.bx, this.by, this.bvx, this.bvy, this.tx, this.ty, this.tvx, this.tvy, this.aimX, this.aimY, this.time] = s;
    for (let i = 0; i < n; i++) { this.angle[i] = s[11 + i]; this.omega[i] = s[11 + n + i]; }
    for (let i = 0; i < SOLIDS.length; i++) this.place(i);
    this.won = false;
    return true;
  }

  /** Point the pencil. Any vector is fine; it is clamped to the arm's reach. */
  aim(x: number, y: number): void {
    const L = len(x, y);
    if (L < 1e-6) return;
    const k = Math.min(T.armMax, Math.max(T.armMin, L)) / L;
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
      c.mu = s.grip * (body === 0 ? T.bodyFriction : T.tipFriction);
      c.bounce = body === 0 ? Math.max(T.bodyBounce, s.bounce) : 0;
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

    this.count = 0;
    this.collide(0, this.bx, this.by, T.bodyRadius);
    this.collide(1, this.tx, this.ty, T.tipRadius);
    const cs = this.contacts, n = this.count;
    for (let i = 0; i < n; i++) cs[i].vn0 = this.normalSpeed(cs[i]);

    // Arm: a velocity motor on the tip-to-duck offset with a limited force
    let wx = (this.aimX - (this.tx - this.bx)) * T.armGain, wy = (this.aimY - (this.ty - this.by)) * T.armGain;
    const w = len(wx, wy);
    if (w > T.armSpeed) { wx *= T.armSpeed / w; wy *= T.armSpeed / w; }
    const mu = (T.bodyMass * T.tipMass) / (T.bodyMass + T.tipMass), cap = T.armForce * DT;
    let jx = 0, jy = 0;

    for (let it = 0; it < T.iterations; it++) {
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
    // The pencil has a fixed length, whatever the forces did
    const ax = this.tx - this.bx, ay = this.ty - this.by, L = len(ax, ay), max = T.armMax + 0.12;
    if (L > max) {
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
    return -vx * c.ny + vy * c.nx;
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
    const jt = Math.min(lim, Math.max(-lim, c.jt - this.tangentSpeed(c) / kt));
    this.push(c, -c.ny, c.nx, jt - c.jt);
    c.jt = jt;
  }

  /** World-space polygon or circle of a solid, for the view and the tools. */
  shape(i: number): Float64Array {
    return this.world[i];
  }
}
