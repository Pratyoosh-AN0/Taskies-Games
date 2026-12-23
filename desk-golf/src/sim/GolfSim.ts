import { HOLES, type HoleDef, type RotatingGateDef } from '../data/holes';
import { PHYSICS, type PhysicsConfig } from '../data/physics';
import { WORLD } from '../data/world';
import { isPointInRect, sweepCircleCircle, sweepCircleSegment, type SweepHit } from './collision';
import { sampleSurface, type SurfaceKind } from './terrain';

const WALL_EPSILON = 1e-5;
/** After this many seconds pads stop boosting and the grass grips harder and harder. */
const SHOT_TIRES_AFTER = 9;

export type Club = 'putter' | 'chip';

/** True while there is course under the point. Compound holes have gaps between their decks. */
function onCourse(h: HoleDef, x: number, z: number): boolean {
  if (Math.abs(x) > h.halfWidth || Math.abs(z) > h.halfDepth) return false;
  if (h.footprint !== 'compound' || !h.surfaces) return true;
  return h.surfaces.some((s) => Math.abs(x - s.x) <= s.width * 0.5 + 1e-3 && Math.abs(z - s.z) <= s.depth * 0.5 + 1e-3);
}

export function getGateSegment(
  gate: RotatingGateDef,
  time: number,
): { ax: number; az: number; bx: number; bz: number } {
  const angle = gate.phase0 + gate.omega * time;
  const c = Math.cos(angle) * gate.halfLength;
  const s = Math.sin(angle) * gate.halfLength;
  return {
    ax: gate.cx - c,
    az: gate.cz - s,
    bx: gate.cx + c,
    bz: gate.cz + s,
  };
}

/**
 * Pure ball simulation for Desk Golf.
 *
 * Includes 2.5D surface elevation & slope gravity, unified earliest-TOI swept
 * collisions (outer rails, interior segments, mug bumpers, rotating gates),
 * and a clean `sinking -> holed` state transition with zero post-hole jitter.
 */
export class GolfSim {
  prevX = 0;
  prevY = 0;
  prevZ = 0;
  x = 0;
  y = 0;
  z = 0;
  vx = 0;
  vy = 0;
  vz = 0;
  moving = false;
  sinking = false;
  holed = false;
  lastShotX = 0;
  lastShotY = 0;
  lastShotZ = 0;
  inSticky = false;
  inRamp = false;
  rampStrength = 0;
  /** Every penalty: water and out of bounds. */
  inkHazardCount = 0;
  lastHazard: 'ink' | 'out' = 'ink';
  bouncedThisStep = false;
  lastImpactKind: 'wall' | 'bumper' | 'gate' | 'boost' | 'ink' | null = null;
  lastImpactSpeed = 0;
  lastImpactNx = 0;
  lastImpactNz = 0;
  landingImpactSpeed = 0;
  currentSurfaceKind: SurfaceKind = 'fairway';
  grounded = true;
  simTime = 0;
  cupY = 0;
  cupRattleJustTriggered = false;

  /** Set by a chip until it first lands. */
  private checkOnLanding = false;
  private offCourse = false;
  /** Push from the pads under the ball this step, so the settle check can weigh it against the slope. */
  private padX = 0;
  private padZ = 0;
  /** Seconds this shot has been running. Ends the rare endless loop between a boost pad and a rail. */
  private shotTime = 0;
  private sinkTimer = 0;
  private sinkRattleFired = false;
  private sinkStartAngle = 0;
  private sinkStartY = 0;
  private activeHole: HoleDef;
  private activeBoostZoneIndex = -1;
  private activeLaunchZoneIndex = -1;
  private readonly probeHit: SweepHit = { t: 2, nx: 0, nz: 0 };

  constructor(
    private readonly config: PhysicsConfig = PHYSICS,
    hole: HoleDef = HOLES[0],
  ) {
    this.activeHole = hole;
    this.reset();
  }

  get hole(): HoleDef {
    return this.activeHole;
  }

  get speed(): number {
    return Math.hypot(this.vx, this.vz);
  }

  setHole(hole: HoleDef): void {
    this.activeHole = hole;
    this.reset();
  }

  reset(): void {
    const tee = this.activeHole.tee;
    const cup = this.activeHole.cup;
    const teeSurf = sampleSurface(this.activeHole, tee.x, tee.z);
    const cupSurf = sampleSurface(this.activeHole, cup.x, cup.z);

    this.x = tee.x;
    this.y = teeSurf.y;
    this.z = tee.z;
    this.prevX = this.x;
    this.prevY = this.y;
    this.prevZ = this.z;
    this.lastShotX = this.x;
    this.lastShotY = this.y;
    this.lastShotZ = this.z;
    this.cupY = cupSurf.y;
    this.vx = 0;
    this.vy = 0;
    this.vz = 0;
    this.moving = false;
    this.sinking = false;
    this.holed = false;
    this.sinkTimer = 0;
    this.sinkRattleFired = false;
    this.cupRattleJustTriggered = false;
    this.inSticky = false;
    this.inRamp = false;
    this.rampStrength = 0;
    this.inkHazardCount = 0;
    this.bouncedThisStep = false;
    this.lastImpactKind = null;
    this.lastImpactSpeed = 0;
    this.landingImpactSpeed = 0;
    this.cupRattleJustTriggered = false;
    this.currentSurfaceKind = 'fairway';
    this.grounded = true;
    this.activeBoostZoneIndex = -1;
    this.activeLaunchZoneIndex = -1;
    this.simTime = 0;
    this.checkOnLanding = false;
    this.offCourse = false;
  }

  /** Putter rolls. Chip flies over rails, mugs and water, then checks up when it lands. */
  shoot(dirX: number, dirZ: number, speed: number, club: Club = 'putter'): void {
    if (this.holed || this.sinking) return;
    const length = Math.hypot(dirX, dirZ);
    if (!Number.isFinite(length) || length <= 0) return;

    const clamped = Math.max(0, Math.min(this.config.maxLaunchSpeed, speed));
    if (clamped <= 0) return;

    this.lastShotX = this.x;
    this.lastShotY = this.y;
    this.lastShotZ = this.z;
    this.vx = (dirX / length) * clamped;
    this.vz = (dirZ / length) * clamped;
    this.checkOnLanding = false;
    this.shotTime = 0;
    if (club === 'chip') {
      const power = Math.min(this.config.chipMaxSpeed, clamped);
      this.vx = (dirX / length) * power * this.config.chipForward;
      this.vz = (dirZ / length) * power * this.config.chipForward;
      this.vy = power * this.config.chipLift;
      this.y += 0.03;
      this.grounded = false;
      this.checkOnLanding = true;
    }
    this.moving = true;
  }

  /** High enough to pass over a rail here. Rails stand a fixed height above the ground beside them. */
  private clearsRail(x: number, y: number, z: number): boolean {
    return y > sampleSurface(this.activeHole, x, z).y + WORLD.wallHeight;
  }

  /** First landing of a chip: a livelier bounce, but backspin takes most of the run out of it. */
  private land(): number {
    if (!this.checkOnLanding) return this.config.bounceDampingY;
    this.checkOnLanding = false;
    this.vx *= this.config.chipCheck;
    this.vz *= this.config.chipCheck;
    return this.config.chipBounceY;
  }

  private takePenalty(kind: 'ink' | 'out'): void {
    this.x = this.lastShotX;
    this.y = this.lastShotY;
    this.z = this.lastShotZ;
    this.prevX = this.x;
    this.prevY = this.y;
    this.prevZ = this.z;
    this.vx = 0;
    this.vy = 0;
    this.vz = 0;
    this.moving = false;
    this.grounded = true;
    this.offCourse = false;
    this.checkOnLanding = false;
    this.inSticky = false;
    this.inRamp = false;
    this.rampStrength = 0;
    this.activeBoostZoneIndex = -1;
    this.activeLaunchZoneIndex = -1;
    this.inkHazardCount += 1;
    this.lastHazard = kind;
    this.lastImpactKind = 'ink';
    this.lastImpactSpeed = 0;
  }

  /**
   * Aim preview. A putt shows its line up to the first thing it touches and no further: reading the
   * bank is the player's job. A chip shows its whole arc; the last dot is where it lands.
   */
  predictAimPath(
    dirX: number,
    dirZ: number,
    speed: number,
    dotCount = 18,
    club: Club = 'putter',
  ): Array<{ x: number; y: number; z: number }> {
    const len = Math.hypot(dirX, dirZ);
    if (!Number.isFinite(len) || len <= 1e-6 || speed <= 0) return [];
    const ghost = new GolfSim(this.config, this.activeHole);
    ghost.x = this.x;
    ghost.y = this.y;
    ghost.z = this.z;
    ghost.simTime = this.simTime;
    ghost.shoot(dirX, dirZ, speed, club);
    const dt = 1 / this.config.fixedHz;
    const every = club === 'chip' ? 5 : 4;
    const out: Array<{ x: number; y: number; z: number }> = [];
    for (let i = 1; out.length < dotCount && i < 400; i++) {
      ghost.step(dt);
      if (ghost.inkHazardCount > 0 || !ghost.moving) break;
      const hit = ghost.lastImpactKind === 'wall' || ghost.lastImpactKind === 'bumper' || ghost.lastImpactKind === 'gate';
      if (hit || (club === 'chip' && !ghost.checkOnLanding)) {
        out.push({ x: ghost.x, y: ghost.y, z: ghost.z });
        break;
      }
      if (i % every === 0) out.push({ x: ghost.x, y: ghost.y, z: ghost.z });
    }
    return out;
  }

  stepIdle(dt: number): void {
    this.bouncedThisStep = false;
    if (this.holed || this.sinking || this.moving) return;
    this.simTime += dt;
    this.resolveGateOverlap();
  }

  private clampSpeed(): void {
    const sp = Math.hypot(this.vx, this.vz);
    if (sp > this.config.maxBoostSpeed) {
      const s = this.config.maxBoostSpeed / sp;
      this.vx *= s;
      this.vz *= s;
    }
  }

  private resolveGateOverlap(): void {
    const gates = this.activeHole.gates;
    if (!gates || gates.length === 0) return;

    for (let i = 0; i < gates.length; i++) {
      const g = gates[i];
      if (g.maxY !== undefined && this.y > g.maxY) continue;
      if (g.minY !== undefined && this.y + this.config.ballRadius * 2 < g.minY) continue;
      const halfThick = g.thickness !== undefined ? g.thickness * 0.5 : this.config.wallSegmentHalfThickness;
      const combined = this.config.ballRadius + halfThick;
      const seg = getGateSegment(g, this.simTime);

      const abx = seg.bx - seg.ax;
      const abz = seg.bz - seg.az;
      const lenSq = abx * abx + abz * abz;
      const t = lenSq > 1e-8 ? Math.max(0, Math.min(1, ((this.x - seg.ax) * abx + (this.z - seg.az) * abz) / lenSq)) : 0;
      const cx = seg.ax + abx * t;
      const cz = seg.az + abz * t;
      const dx = this.x - cx;
      const dz = this.z - cz;
      const dist = Math.hypot(dx, dz);

      if (dist < combined) {
        let nx = 0;
        let nz = 1;
        if (dist > 1e-6) {
          nx = dx / dist;
          nz = dz / dist;
        } else {
          const segLen = Math.sqrt(lenSq);
          if (segLen > 1e-6) {
            nx = -abz / segLen;
            nz = abx / segLen;
          }
        }
        this.x = cx + nx * (combined + WALL_EPSILON);
        this.z = cz + nz * (combined + WALL_EPSILON);

        const rx = cx - g.cx;
        const rz = cz - g.cz;
        const vgX = -g.omega * rz;
        const vgZ = g.omega * rx;
        const relVx = this.vx - vgX;
        const relVz = this.vz - vgZ;
        const relDot = relVx * nx + relVz * nz;
        if (relDot < 0) {
          const r = this.config.wallBounceRestitution;
          this.vx = vgX + (relVx - (1 + r) * relDot * nx);
          this.vz = vgZ + (relVz - (1 + r) * relDot * nz);
          this.clampSpeed();
          if (Math.hypot(this.vx, this.vz) >= this.config.stopSpeed) {
            this.moving = true;
          }
          this.bouncedThisStep = true;
        }
      }
    }
  }

  private isOnBridge(): boolean {
    const zones = this.activeHole.zones;
    for (let i = 0; i < zones.length; i++) {
      const z = zones[i];
      if (z.kind === 'bridge' && isPointInRect(this.x, this.z, z.x, z.z, z.width, z.depth)) {
        return true;
      }
    }
    return false;
  }

  private checkInkHazard(): boolean {
    if (this.isOnBridge()) return false;
    const zones = this.activeHole.zones;
    for (let i = 0; i < zones.length; i++) {
      const z = zones[i];
      if (z.kind !== 'ink') continue;
      // 3D vertical hitbox: ball arcing above the ink puddle surface NEVER triggers ink
      const inkSurfaceY = z.minY ?? 0;
      if (this.y > inkSurfaceY + 0.08) continue;
      if (isPointInRect(this.x, this.z, z.x, z.z, z.width, z.depth)) {
        this.takePenalty('ink');
        return true;
      }
    }
    return false;
  }

  private applyZones(dt: number): void {
    const zones = this.activeHole.zones;
    this.inSticky = false;
    this.inRamp = false;
    this.rampStrength = 0;
    this.padX = 0;
    this.padZ = 0;
    let currentBoostIdx = -1;
    let currentLaunchIdx = -1;

    for (let i = 0; i < zones.length; i++) {
      const z = zones[i];
      if (!isPointInRect(this.x, this.z, z.x, z.z, z.width, z.depth)) continue;

      if (z.kind === 'sticky') {
        if (this.y <= (z.maxY ?? 0.15) + 0.12 && this.grounded) {
          this.inSticky = true;
        }
      } else if (z.kind === 'ramp') {
        if (this.grounded) {
          this.inRamp = true;
          const strength = z.strength ?? this.config.rampAccel;
          this.rampStrength = Math.max(this.rampStrength, strength);
          const dx = z.dirX ?? 0;
          const dz = z.dirZ ?? 1;
          const len = Math.hypot(dx, dz) || 1;
          this.padX += (dx / len) * strength;
          this.padZ += (dz / len) * strength;
          this.vx += (dx / len) * strength * dt;
          this.vz += (dz / len) * strength * dt;

          if (z.launch) {
            currentLaunchIdx = i;
            if (this.activeLaunchZoneIndex !== i) {
              const forwardSp = (this.vx * dx + this.vz * dz) / len;
              if (forwardSp > 1.8) {
                this.activeLaunchZoneIndex = i;
                this.vy = Math.min(9.5, (z.launchVy ?? 6.0) * Math.min(1.2, Math.max(0.65, forwardSp / 6.0)));
                this.y += 0.03;
                this.grounded = false;
              }
            }
          }
        }
      } else if (z.kind === 'boost') {
        if (!this.grounded && this.y > (z.maxY ?? 0.2) + 0.15) continue;
        currentBoostIdx = i;
        if (this.activeBoostZoneIndex !== i && this.shotTime < SHOT_TIRES_AFTER) {
          this.activeBoostZoneIndex = i;
          const dx = z.dirX ?? 1;
          const dz = z.dirZ ?? 0;
          const len = Math.hypot(dx, dz) || 1;
          const target = z.strength ?? this.config.boostTargetSpeed;
          this.vx = (dx / len) * target;
          this.vz = (dz / len) * target;
          this.clampSpeed();
          this.lastImpactKind = 'boost';
          this.lastImpactSpeed = target;
        }
      }
    }

    if (currentBoostIdx === -1) {
      this.activeBoostZoneIndex = -1;
    }
    if (currentLaunchIdx === -1) {
      this.activeLaunchZoneIndex = -1;
    }
  }

  step(dt: number): void {
    this.bouncedThisStep = false;
    this.lastImpactKind = null;
    this.lastImpactSpeed = 0;
    this.landingImpactSpeed = 0;
    this.cupRattleJustTriggered = false;

    // Cleanly settled in cup: zero all velocities and sync prev = curr so zero vibration occurs
    if (this.holed) {
      this.x = this.activeHole.cup.x;
      this.z = this.activeHole.cup.z;
      this.y = this.cupY - this.config.sinkDepth;
      this.prevX = this.x;
      this.prevY = this.y;
      this.prevZ = this.z;
      this.vx = 0;
      this.vy = 0;
      this.vz = 0;
      this.moving = false;
      return;
    }

    // Smooth ~0.28s sinking phase: 0.12s decaying rim spiral rattle -> clean vertical drop into cup
    if (this.sinking) {
      this.simTime += dt;
      this.sinkTimer += dt;
      const cup = this.activeHole.cup;
      const rattleEnd = 0.12;
      const total = this.config.sinkDurationSec;

      if (this.sinkTimer <= rattleEnd) {
        if (!this.sinkRattleFired) {
          this.sinkRattleFired = true;
          this.cupRattleJustTriggered = true;
        }
        const u = Math.min(1, this.sinkTimer / rattleEnd);
        const radius = 0.08 * (1 - u);
        const angle = this.sinkStartAngle + u * Math.PI * 1.5;
        this.x = cup.x + Math.cos(angle) * radius;
        this.z = cup.z + Math.sin(angle) * radius;
        this.y = this.sinkStartY + (this.cupY - 0.03 - this.sinkStartY) * u;
      } else {
        const u = Math.min(1, (this.sinkTimer - rattleEnd) / Math.max(0.01, total - rattleEnd));
        const ease = 1 - Math.pow(1 - u, 3);
        const startDropY = this.cupY - 0.03;
        this.x = cup.x;
        this.z = cup.z;
        this.y = startDropY + (this.cupY - this.config.sinkDepth - startDropY) * ease;
      }

      this.prevX = this.x;
      this.prevY = this.y;
      this.prevZ = this.z;
      this.vx = 0;
      this.vy = 0;
      this.vz = 0;
      this.moving = false;

      if (this.sinkTimer >= total) {
        this.sinking = false;
        this.holed = true;
        this.x = cup.x;
        this.z = cup.z;
        this.y = this.cupY - this.config.sinkDepth;
        this.prevX = this.x;
        this.prevY = this.y;
        this.prevZ = this.z;
      }
      return;
    }

    if (!this.moving) {
      this.prevX = this.x;
      this.prevY = this.y;
      this.prevZ = this.z;
      this.stepIdle(dt);
      return;
    }

    const c = this.config;
    const h = this.activeHole;
    const radius = c.ballRadius;
    const hw = h.halfWidth;
    const hd = h.halfDepth;

    this.prevX = this.x;
    this.prevY = this.y;
    this.prevZ = this.z;
    this.simTime += dt;
    this.shotTime += dt;

    // Flying past the edge of the course: nothing to hit until it comes back over a deck or drops
    if (this.offCourse) {
      this.x += this.vx * dt;
      this.z += this.vz * dt;
      this.vy -= c.airGravity * dt;
      this.y += this.vy * dt;
      this.grounded = false;
      if (onCourse(h, this.x, this.z)) {
        if (this.y < sampleSurface(h, this.x, this.z).y) this.takePenalty('out');
        else this.offCourse = false;
      } else if (this.y < -0.6) this.takePenalty('out');
      return;
    }

    let remFraction = 1.0;
    const maxSubSteps = c.maxCollisionSubSteps;
    const gates = h.gates ?? [];

    for (let iter = 0; iter < maxSubSteps && remFraction > 1e-6; iter++) {
      const stepDx = this.vx * dt * remFraction;
      const stepDz = this.vz * dt * remFraction;
      if (Math.hypot(stepDx, stepDz) < 1e-9) {
        remFraction = 0;
        break;
      }

      let bestT = 2;
      let bestNx = 0;
      let bestNz = 0;
      let bestRestitution: number = c.wallBounceRestitution;
      let bestGate: RotatingGateDef | null = null;
      let bestKind: 'wall' | 'bumper' | 'gate' = 'wall';

      // 1. Check 4 outer course rails
      const outerWalls: readonly [number, number, number, number][] = [
        [-hw, -hd, hw, -hd],
        [hw, -hd, hw, hd],
        [hw, hd, -hw, hd],
        [-hw, hd, -hw, -hd],
      ];
      const overRail = !this.grounded && this.clearsRail(this.x, this.y, this.z);
      for (let i = 0; i < 4 && !overRail; i++) {
        const ow = outerWalls[i];
        if (
          sweepCircleSegment(
            this.x,
            this.z,
            stepDx,
            stepDz,
            radius,
            ow[0],
            ow[1],
            ow[2],
            ow[3],
            this.probeHit,
          ) &&
          this.probeHit.t < bestT
        ) {
          bestT = this.probeHit.t;
          bestNx = this.probeHit.nx;
          bestNz = this.probeHit.nz;
          bestRestitution = c.wallBounceRestitution;
          bestGate = null;
          bestKind = 'wall';
        }
      }

      // 2. Check interior wall segments (3D [minY, maxY] hitbox)
      for (let i = 0; i < h.walls.length; i++) {
        const w = h.walls[i];
        if (overRail && w.maxY === undefined) continue;
        if (w.maxY !== undefined && this.y > w.maxY) continue;
        if (w.minY !== undefined && this.y + radius * 2 < w.minY) continue;
        const halfThick = w.thickness !== undefined ? w.thickness * 0.5 : c.wallSegmentHalfThickness;
        if (
          sweepCircleSegment(
            this.x,
            this.z,
            stepDx,
            stepDz,
            radius + halfThick,
            w.ax,
            w.az,
            w.bx,
            w.bz,
            this.probeHit,
          ) &&
          this.probeHit.t < bestT
        ) {
          bestT = this.probeHit.t;
          bestNx = this.probeHit.nx;
          bestNz = this.probeHit.nz;
          bestRestitution = c.wallBounceRestitution;
          bestGate = null;
          bestKind = 'wall';
        }
      }

      // 3. Check circular bumpers (mug) with 3D [minY, maxY] hitbox
      for (let i = 0; i < h.bumpers.length; i++) {
        const b = h.bumpers[i];
        if (b.maxY !== undefined && this.y > b.maxY) continue;
        if (b.minY !== undefined && this.y + radius * 2 < b.minY) continue;
        if (
          sweepCircleCircle(
            this.x,
            this.z,
            stepDx,
            stepDz,
            radius + b.radius,
            b.x,
            b.z,
            this.probeHit,
          ) &&
          this.probeHit.t < bestT
        ) {
          bestT = this.probeHit.t;
          bestNx = this.probeHit.nx;
          bestNz = this.probeHit.nz;
          bestRestitution = b.restitution ?? c.bumperBounceRestitution;
          bestGate = null;
          bestKind = 'bumper';
        }
      }

      // 4. Check rotating pencil gates (3D [minY, maxY] hitbox)
      for (let i = 0; i < gates.length; i++) {
        const g = gates[i];
        if (g.maxY !== undefined && this.y > g.maxY) continue;
        if (g.minY !== undefined && this.y + radius * 2 < g.minY) continue;
        const halfThick = g.thickness !== undefined ? g.thickness * 0.5 : c.wallSegmentHalfThickness;
        const seg = getGateSegment(g, this.simTime);
        if (
          sweepCircleSegment(
            this.x,
            this.z,
            stepDx,
            stepDz,
            radius + halfThick,
            seg.ax,
            seg.az,
            seg.bx,
            seg.bz,
            this.probeHit,
          ) &&
          this.probeHit.t < bestT
        ) {
          bestT = this.probeHit.t;
          bestNx = this.probeHit.nx;
          bestNz = this.probeHit.nz;
          bestRestitution = c.wallBounceRestitution;
          bestGate = g;
          bestKind = 'gate';
        }
      }

      if (bestT <= 1) {
        this.x += stepDx * bestT + bestNx * WALL_EPSILON;
        this.z += stepDz * bestT + bestNz * WALL_EPSILON;

        if (bestGate) {
          const rx = this.x - bestGate.cx;
          const rz = this.z - bestGate.cz;
          const vgX = -bestGate.omega * rz;
          const vgZ = bestGate.omega * rx;
          const relVx = this.vx - vgX;
          const relVz = this.vz - vgZ;
          const relDot = relVx * bestNx + relVz * bestNz;
          if (relDot < 0) {
            this.vx = vgX + (relVx - (1 + bestRestitution) * relDot * bestNx);
            this.vz = vgZ + (relVz - (1 + bestRestitution) * relDot * bestNz);
            this.clampSpeed();
            this.bouncedThisStep = true;
            this.lastImpactKind = 'gate';
            this.lastImpactSpeed = Math.abs(relDot);
            this.lastImpactNx = bestNx;
            this.lastImpactNz = bestNz;
          }
        } else {
          const vDotN = this.vx * bestNx + this.vz * bestNz;
          if (vDotN < 0) {
            this.vx -= (1 + bestRestitution) * vDotN * bestNx;
            this.vz -= (1 + bestRestitution) * vDotN * bestNz;
            if (bestKind === 'wall') {
              // The ball also scrubs along the rail, so it leaves flatter and slower
              const along = this.vx * -bestNz + this.vz * bestNx;
              this.vx -= along * (1 - c.wallGrip) * -bestNz;
              this.vz -= along * (1 - c.wallGrip) * bestNx;
            }
            this.bouncedThisStep = true;
            this.lastImpactKind = bestKind;
            this.lastImpactSpeed = Math.abs(vDotN);
            this.lastImpactNx = bestNx;
            this.lastImpactNz = bestNz;
          }
        }

        remFraction *= 1 - bestT;
        if (this.checkInkHazard()) return;
      } else {
        this.x += stepDx;
        this.z += stepDz;
        remFraction = 0;
        if (this.checkInkHazard()) return;
        break;
      }
    }

    if (!this.grounded && !onCourse(h, this.x, this.z)) {
      this.offCourse = true;
      return;
    }

    // Final safety containment clamp inside outer felt rails
    const minX = -hw + radius;
    const maxX = hw - radius;
    const minZ = -hd + radius;
    const maxZ = hd - radius;

    const flyingOver = !this.grounded && this.clearsRail(this.x, this.y, this.z);
    if (flyingOver) {
      // still above the rail: let it leave
    } else if (this.x < minX) {
      this.x = minX;
      if (this.vx < 0) this.vx = -this.vx * c.wallBounceRestitution;
    } else if (this.x > maxX) {
      this.x = maxX;
      if (this.vx > 0) this.vx = -this.vx * c.wallBounceRestitution;
    }

    if (flyingOver) {
      // as above
    } else if (this.z < minZ) {
      this.z = minZ;
      if (this.vz < 0) this.vz = -this.vz * c.wallBounceRestitution;
    } else if (this.z > maxZ) {
      this.z = maxZ;
      if (this.vz > 0) this.vz = -this.vz * c.wallBounceRestitution;
    }

    if (this.checkInkHazard()) return;
    this.resolveGateOverlap();

    // 2.5D Elevation physics: sample terrain, block upward cliff-edge clipping, apply slope gravity & drop-off arc
    const prevGroundY = this.y;
    const surfRaw = sampleSurface(h, this.x, this.z);
    let surf = sampleSurface(h, this.x, this.z, this.y);
    if (surfRaw.y - prevGroundY > radius * 0.5 && this.y <= surf.y + 0.12 && !this.inRamp) {
      // Prevent climbing straight into a vertical raised terrace skirt from below
      const hitX = Math.abs(this.x - this.prevX) > Math.abs(this.z - this.prevZ);
      if (hitX) {
        this.x = this.prevX;
        this.vx = -this.vx * c.wallBounceRestitution;
      } else {
        this.z = this.prevZ;
        this.vz = -this.vz * c.wallBounceRestitution;
      }
      this.bouncedThisStep = true;
      surf = sampleSurface(h, this.x, this.z, prevGroundY);
    }
    // Rising means it has just bounced or launched, even if it is still within touching distance
    const grounded = this.y <= surf.y + 0.02 && this.vy <= 0;
    this.grounded = grounded;
    this.currentSurfaceKind = surf.surfaceKind;

    if (grounded) {
      this.y = surf.y;
      if (this.vy < 0) {
        const bounce = this.land();
        if (Math.abs(this.vy) > 1.2) {
          this.landingImpactSpeed = Math.abs(this.vy);
          this.vy = -this.vy * bounce;
        } else {
          this.vy = 0;
        }
      }
      this.vx -= c.slopeGravity * surf.slopeX * dt;
      this.vz -= c.slopeGravity * surf.slopeZ * dt;
    } else {
      this.vy -= c.airGravity * dt;
      this.y += this.vy * dt;

      // Top-face landing bounce off low bumpers so descending balls never trap inside
      if (this.vy < 0) {
        for (let i = 0; i < h.bumpers.length; i++) {
          const b = h.bumpers[i];
          if (b.maxY === undefined) continue;
          const d = Math.hypot(this.x - b.x, this.z - b.z);
          if (d < b.radius + radius * 0.5 && this.prevY >= b.maxY - 0.04 && this.y < b.maxY) {
            this.y = b.maxY;
            this.landingImpactSpeed = Math.abs(this.vy);
            this.vy = Math.abs(this.vy) * 0.45;
            break;
          }
        }
      }

      if (this.y <= surf.y) {
        this.y = surf.y;
        this.grounded = true;
        const bounce = this.land();
        if (Math.abs(this.vy) > 1.2) {
          this.landingImpactSpeed = Math.abs(this.vy);
          this.vy = -this.vy * bounce;
        } else {
          this.vy = 0;
        }
      }
    }

    this.applyZones(dt);

    let speed = Math.hypot(this.vx, this.vz);
    const decelRate = grounded
      ? c.rollingSlowdown * (this.inSticky ? c.stickySlowdownMultiplier : 1) +
        Math.max(0, speed - c.grassDragAbove) * c.grassDrag +
        Math.max(0, this.shotTime - SHOT_TIRES_AFTER) * 3
      : 0;
    if (speed > 0 && decelRate > 0) {
      const nextSpeed = Math.max(0, speed - decelRate * dt);
      if (nextSpeed <= 0) {
        this.vx = 0;
        this.vz = 0;
        speed = 0;
      } else {
        const scale = nextSpeed / speed;
        this.vx *= scale;
        this.vz *= scale;
        speed = nextSpeed;
      }
    }

    // The ball rests when friction beats everything pushing it: slope and pads together, and sand
    // holds a ball that bare grass would let roll. Comparing them one by one left balls "moving"
    // at zero speed for ever, with no way to take the next shot.
    const push = Math.hypot(this.padX - c.slopeGravity * surf.slopeX, this.padZ - c.slopeGravity * surf.slopeZ);
    const canSnapStop = grounded && push <= decelRate;

    if (canSnapStop && speed < c.stopSpeed) {
      this.vx = 0;
      this.vz = 0;
      speed = 0;
      this.moving = false;
    }

    // Cup capture triggers clean `sinking` animation instead of snapping immediately
    if (!this.holed && !this.sinking) {
      const dx = this.x - h.cup.x;
      const dz = this.z - h.cup.z;
      const distance = Math.hypot(dx, dz);
      if (
        distance < c.holeCaptureRadius - WALL_EPSILON &&
        speed < c.holeCaptureSpeed &&
        Math.abs(this.y - this.cupY) < 0.28
      ) {
        this.sinking = true;
        this.sinkTimer = 0;
        this.sinkRattleFired = false;
        this.sinkStartY = this.y;
        this.sinkStartAngle = Math.atan2(dz, dx);
        this.vx = 0;
        this.vy = 0;
        this.vz = 0;
        this.moving = false;
      }
    }
  }
}
