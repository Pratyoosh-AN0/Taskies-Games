import type { BoostRingDef, CourseDef, GeneratedStage, StagePadDef } from '../data/course';
import {
  BOOST_COOLDOWN_SEC,
  COYOTE_TIME_SEC,
  JUMP_BUFFER_SEC,
  PAD_NORMAL_MIN_Y,
  PHYSICS,
  PLAYER_RADIUS,
  SPEED_DISPLAY_SCALE,
  SURF_NORMAL_MIN_Y,
} from '../data/physics';
import { buildWedgeRamp, type BuiltRamp, type PhysicsTri, type Vec3 } from '../data/rampGeometry';

export type ContactMode = 'air' | 'surf' | 'pad';

export interface SurfInputFrame {
  steer: number; // -1 (left) .. +1 (right)
  forward: number; // -1 (brake) .. +1 (tuck/forward)
  jumpPressed: boolean;
  pointerLocked: boolean;
  lookDeltaYaw: number;
  lookDeltaPitch: number;
}

export interface SurfEvents {
  jumped: boolean;
  surfTouchdown: boolean;
  boostHit: boolean;
  stageCleared: number | null;
  runFinished: boolean;
  killed: boolean;
}

export interface SurfSnapshot {
  pos: Vec3;
  prevPos: Vec3;
  vel: Vec3;
  yaw: number;
  pitch: number;
  speedMs: number;
  speedUnits: number;
  topSpeedUnits: number;
  distanceMeters: number;
  contactMode: ContactMode;
  surfNormal: Vec3;
  stage: number;
  totalStages: number;
  finished: boolean;
  endlessMode: boolean;
  practiceMode: boolean;
  timerSeconds: number;
  resetCount: number;
  boostFlash: number;
}

interface TaggedRamp {
  stage: number | undefined;
  built: BuiltRamp;
}

interface TaggedRing {
  stage: number | undefined;
  ring: BoostRingDef;
  cooldown: number;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function wrapAngle(rad: number): number {
  let a = rad;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function closestPointOnTriangle(p: Vec3, tri: PhysicsTri): Vec3 {
  const { a, b, c } = tri;
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const abz = b.z - a.z;
  const acx = c.x - a.x;
  const acy = c.y - a.y;
  const acz = c.z - a.z;
  const apx = p.x - a.x;
  const apy = p.y - a.y;
  const apz = p.z - a.z;

  const d1 = abx * apx + aby * apy + abz * apz;
  const d2 = acx * apx + acy * apy + acz * apz;
  if (d1 <= 0 && d2 <= 0) return { x: a.x, y: a.y, z: a.z };

  const bpx = p.x - b.x;
  const bpy = p.y - b.y;
  const bpz = p.z - b.z;
  const d3 = abx * bpx + aby * bpy + abz * bpz;
  const d4 = acx * bpx + acy * bpy + acz * bpz;
  if (d3 >= 0 && d4 <= d3) return { x: b.x, y: b.y, z: b.z };

  const vc = d1 * d4 - d3 * d2;
  if (vc <= 0 && d1 >= 0 && d3 <= 0) {
    const v = d1 / (d1 - d3);
    return { x: a.x + v * abx, y: a.y + v * aby, z: a.z + v * abz };
  }

  const cpx = p.x - c.x;
  const cpy = p.y - c.y;
  const cpz = p.z - c.z;
  const d5 = abx * cpx + aby * cpy + abz * cpz;
  const d6 = acx * cpx + acy * cpy + acz * cpz;
  if (d6 >= 0 && d5 <= d6) return { x: c.x, y: c.y, z: c.z };

  const vb = d5 * d2 - d1 * d6;
  if (vb <= 0 && d2 >= 0 && d6 <= 0) {
    const w = d2 / (d2 - d6);
    return { x: a.x + w * acx, y: a.y + w * acy, z: a.z + w * acz };
  }

  const va = d3 * d6 - d5 * d4;
  if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
    const w = (d4 - d3) / (d4 - d3 + (d5 - d6));
    return { x: b.x + w * (c.x - b.x), y: b.y + w * (c.y - b.y), z: b.z + w * (c.z - b.z) };
  }

  const denom = 1 / (va + vb + vc);
  const v = vb * denom;
  const w = vc * denom;
  return {
    x: a.x + abx * v + acx * w,
    y: a.y + aby * v + acy * w,
    z: a.z + abz * v + acz * w,
  };
}

function segmentHitsBoostRing(prevPos: Vec3, currPos: Vec3, ring: BoostRingDef): boolean {
  const fnLen = Math.hypot(ring.forward.x, ring.forward.y, ring.forward.z) || 1;
  const nx = ring.forward.x / fnLen;
  const ny = ring.forward.y / fnLen;
  const nz = ring.forward.z / fnLen;

  const dx = currPos.x - prevPos.x;
  const dy = currPos.y - prevPos.y;
  const dz = currPos.z - prevPos.z;
  const segLenSq = dx * dx + dy * dy + dz * dz;

  let t = 0;
  if (segLenSq > 1e-10) {
    t = clamp(
      ((ring.center.x - prevPos.x) * dx +
        (ring.center.y - prevPos.y) * dy +
        (ring.center.z - prevPos.z) * dz) /
        segLenSq,
      0,
      1,
    );
  }

  const cx = prevPos.x + dx * t - ring.center.x;
  const cy = prevPos.y + dy * t - ring.center.y;
  const cz = prevPos.z + dz * t - ring.center.z;

  const axialDist = Math.abs(cx * nx + cy * ny + cz * nz);
  const radialSq = cx * cx + cy * cy + cz * cz - axialDist * axialDist;
  const maxAxial = ring.halfThickness + PLAYER_RADIUS;
  const maxRadial = ring.radius + PLAYER_RADIUS;

  return axialDist <= maxAxial && radialSq <= maxRadial * maxRadial;
}

export class SurfSim {
  course!: CourseDef;
  builtRamps: BuiltRamp[] = [];
  totalStages = 1;
  endlessMode = false;

  private pads: StagePadDef[] = [];
  private taggedRamps: TaggedRamp[] = [];
  private taggedRings: TaggedRing[] = [];
  private stageMinY = new Map<number, number>();

  pos: Vec3 = { x: 0, y: 0, z: 0 };
  prevPos: Vec3 = { x: 0, y: 0, z: 0 };
  vel: Vec3 = { x: 0, y: 0, z: 0 };
  yaw = 0;
  pitch = 0;
  contactMode: ContactMode = 'pad';
  surfNormal: Vec3 = { x: 0, y: 1, z: 0 };
  activeSpineTangent: Vec3 = { x: 0, y: 0, z: -1 };
  stage = 1;
  finished = false;
  practiceMode = false;
  timerSeconds = 0;
  timerRunning = false;
  resetCount = 0;
  boostFlash = 0;
  topSpeedUnits = 0;
  distanceMeters = 0;

  lastEvents: SurfEvents = {
    jumped: false,
    surfTouchdown: false,
    boostHit: false,
    stageCleared: null,
    runFinished: false,
    killed: false,
  };

  private jumpBufferTimer = 0;
  private coyoteTimer = 0;
  private coyoteMode: ContactMode = 'air';
  private coyoteNormal: Vec3 = { x: 0, y: 1, z: 0 };

  constructor(course: CourseDef, endlessMode = false) {
    this.setCourse(course, endlessMode);
  }

  setCourse(course: CourseDef, endlessMode = false): void {
    this.course = course;
    this.endlessMode = endlessMode;
    this.pads = course.pads.map((p) => ({
      ...p,
      center: { ...p.center },
      size: { ...p.size },
      spawnOffset: { ...p.spawnOffset },
    }));
    this.taggedRamps = course.ramps.map((r) => ({
      stage: r.stage,
      built: buildWedgeRamp(r),
    }));
    this.builtRamps = this.taggedRamps.map((tr) => tr.built);
    this.taggedRings = course.boostRings.map((ring) => ({
      stage: ring.stage,
      ring: { ...ring, center: { ...ring.center }, forward: { ...ring.forward } },
      cooldown: 0,
    }));
    this.stageMinY.clear();
    if (course.stages) {
      for (const s of course.stages) {
        this.stageMinY.set(s.stage, s.minY);
      }
    }
    this.totalStages = endlessMode
      ? 999
      : Math.max(1, this.pads.filter((p) => !p.isFinish).length);
    this.resetRun(false);
  }

  appendStage(stage: GeneratedStage): void {
    this.stageMinY.set(stage.stage, stage.minY);
    for (const p of stage.pads) {
      this.pads.push({
        ...p,
        center: { ...p.center },
        size: { ...p.size },
        spawnOffset: { ...p.spawnOffset },
      });
    }
    for (const r of stage.ramps) {
      const built = buildWedgeRamp(r);
      this.taggedRamps.push({ stage: stage.stage, built });
      this.builtRamps.push(built);
    }
    for (const ring of stage.boostRings) {
      this.taggedRings.push({
        stage: stage.stage,
        ring: { ...ring, center: { ...ring.center }, forward: { ...ring.forward } },
        cooldown: 0,
      });
    }
  }

  evictStage(stageNum: number): void {
    this.stageMinY.delete(stageNum);
    this.pads = this.pads.filter((p) => p.stage !== stageNum);
    this.taggedRamps = this.taggedRamps.filter((tr) => tr.stage !== stageNum);
    this.builtRamps = this.taggedRamps.map((tr) => tr.built);
    this.taggedRings = this.taggedRings.filter((tr) => tr.stage !== stageNum);
  }

  applyOriginShift(dx: number, dy: number, dz: number): void {
    this.pos.x += dx;
    this.pos.y += dy;
    this.pos.z += dz;
    this.prevPos.x += dx;
    this.prevPos.y += dy;
    this.prevPos.z += dz;

    for (const p of this.pads) {
      p.center.x += dx;
      p.center.y += dy;
      p.center.z += dz;
    }
    for (const tr of this.taggedRamps) {
      const b = tr.built;
      b.spineStart.x += dx;
      b.spineStart.y += dy;
      b.spineStart.z += dz;
      b.spineEnd.x += dx;
      b.spineEnd.y += dy;
      b.spineEnd.z += dz;
      b.aabb.minX += dx;
      b.aabb.maxX += dx;
      b.aabb.minY += dy;
      b.aabb.maxY += dy;
      b.aabb.minZ += dz;
      b.aabb.maxZ += dz;
      for (const tri of b.physicsTris) {
        tri.a.x += dx;
        tri.a.y += dy;
        tri.a.z += dz;
        tri.b.x += dx;
        tri.b.y += dy;
        tri.b.z += dz;
        tri.c.x += dx;
        tri.c.y += dy;
        tri.c.z += dz;
      }
      for (const pl of b.planes) {
        pl.d += dx * pl.nx + dy * pl.ny + dz * pl.nz;
      }
    }
    for (const tr of this.taggedRings) {
      tr.ring.center.x += dx;
      tr.ring.center.y += dy;
      tr.ring.center.z += dz;
    }
    for (const [k, minY] of this.stageMinY.entries()) {
      this.stageMinY.set(k, minY + dy);
    }
  }

  getActiveKillY(): number {
    if (!this.endlessMode) {
      return this.course.killY;
    }
    const currMin = this.stageMinY.get(this.stage);
    const nextMin = this.stageMinY.get(this.stage + 1);
    const minVal = Math.min(
      currMin ?? this.pos.y - 20,
      nextMin ?? this.pos.y - 20,
    );
    return minVal - 18;
  }

  resetRun(countReset = true): void {
    this.stage = 1;
    this.finished = false;
    this.practiceMode = false;
    this.timerSeconds = 0;
    this.timerRunning = false;
    this.topSpeedUnits = 0;
    this.distanceMeters = 0;
    if (countReset) {
      this.resetCount += 1;
    }
    this.resetToStage(1, false);
  }

  jumpToStage(stageNum: number): void {
    if (this.endlessMode) return;
    const clamped = clamp(Math.floor(stageNum), 1, this.totalStages);
    this.practiceMode = true;
    this.finished = false;
    this.timerSeconds = 0;
    this.timerRunning = false;
    this.topSpeedUnits = 0;
    this.resetToStage(clamped, true);
  }

  resetToStage(stageNum: number, countReset = false): void {
    const pad =
      this.pads.find((p) => p.stage === stageNum && !p.isFinish) ?? this.pads[0];
    this.stage = pad.stage;
    this.pos = {
      x: pad.center.x + pad.spawnOffset.x,
      y: pad.center.y + pad.size.y * 0.5 + PLAYER_RADIUS + 0.02,
      z: pad.center.z + pad.spawnOffset.z,
    };
    this.prevPos = { ...this.pos };
    this.vel = { x: 0, y: 0, z: 0 };
    this.yaw = pad.spawnYaw;
    this.pitch = 0;
    this.contactMode = 'pad';
    this.surfNormal = { x: 0, y: 1, z: 0 };
    this.jumpBufferTimer = 0;
    this.coyoteTimer = COYOTE_TIME_SEC;
    this.coyoteMode = 'pad';
    this.coyoteNormal = { x: 0, y: 1, z: 0 };
    for (const tr of this.taggedRings) {
      tr.cooldown = 0;
    }
    this.boostFlash = 0;
    if (countReset) {
      this.resetCount += 1;
    }
  }

  step(dt: number, input: SurfInputFrame): void {
    if (dt <= 0) return;

    const prevContactMode = this.contactMode;
    this.lastEvents = {
      jumped: false,
      surfTouchdown: false,
      boostHit: false,
      stageCleared: null,
      runFinished: false,
      killed: false,
    };

    this.prevPos.x = this.pos.x;
    this.prevPos.y = this.pos.y;
    this.prevPos.z = this.pos.z;

    for (let i = 0; i < this.taggedRings.length; i += 1) {
      if (this.taggedRings[i].cooldown > 0) {
        this.taggedRings[i].cooldown = Math.max(0, this.taggedRings[i].cooldown - dt);
      }
    }
    if (this.boostFlash > 0) {
      this.boostFlash = Math.max(0, this.boostFlash - dt * 2.5);
    }

    if (input.jumpPressed) {
      this.jumpBufferTimer = JUMP_BUFFER_SEC;
    } else if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    }

    if (this.contactMode === 'pad' || this.contactMode === 'surf') {
      this.coyoteTimer = COYOTE_TIME_SEC;
      this.coyoteMode = this.contactMode;
      this.coyoteNormal = { ...this.surfNormal };
    } else if (this.coyoteTimer > 0) {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    }

    const steer = clamp(input.steer, -1, 1);
    const forwardIn = clamp(input.forward, -1, 1);

    // 1. State-split steering & 1:1 look
    const hasLookDelta = Math.abs(input.lookDeltaYaw) > 1e-5;
    if (hasLookDelta) {
      this.yaw = wrapAngle(this.yaw - input.lookDeltaYaw);
    }
    if (input.pointerLocked) {
      this.pitch = clamp(this.pitch - input.lookDeltaPitch, -1.35, 1.35);
    } else if (!hasLookDelta) {
      if (this.contactMode === 'pad') {
        this.yaw = wrapAngle(this.yaw - steer * PHYSICS.nonLockPadTurnRate * dt);
      } else if (this.contactMode === 'surf') {
        if (Math.abs(steer) < 0.05) {
          const targetYaw = Math.atan2(-this.activeSpineTangent.x, -this.activeSpineTangent.z);
          const diff = wrapAngle(targetYaw - this.yaw);
          this.yaw = wrapAngle(this.yaw + diff * Math.min(1, PHYSICS.rampSpineAlignRate * dt * 0.5));
        }
      } else {
        this.yaw = wrapAngle(this.yaw - steer * PHYSICS.nonLockAirTurnRate * dt);
      }
    }

    const fwdX = -Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    // 2. Gravity, Continuous Forward Flow & Acceleration
    const fwdSpeed = this.vel.x * fwdX + this.vel.z * fwdZ;
    if (forwardIn >= -0.1 && fwdSpeed < PHYSICS.minForwardSpeed) {
      const add = Math.min(PHYSICS.autoForwardAccel * dt, PHYSICS.minForwardSpeed - fwdSpeed);
      this.vel.x += fwdX * add;
      this.vel.z += fwdZ * add;
    }

    if (forwardIn > 0.1 && fwdSpeed < PHYSICS.tuckMaxSpeed) {
      const add = Math.min(
        PHYSICS.forwardTuckAccel * forwardIn * dt,
        PHYSICS.tuckMaxSpeed - fwdSpeed,
      );
      this.vel.x += fwdX * add;
      this.vel.z += fwdZ * add;
    } else if (forwardIn < -0.1 && fwdSpeed > PHYSICS.minBrakeSpeed) {
      const drop = Math.min(
        PHYSICS.airBrakeDecel * -forwardIn * dt,
        fwdSpeed - PHYSICS.minBrakeSpeed,
      );
      this.vel.x -= fwdX * drop;
      this.vel.z -= fwdZ * drop;
    }

    if (this.contactMode === 'pad') {
      const horizSpeed = Math.hypot(this.vel.x, this.vel.z);
      if (horizSpeed > 1e-4) {
        const drop = horizSpeed * PHYSICS.padFriction * dt * 0.25;
        const nextSpeed = Math.max(0, horizSpeed - drop);
        const ratio = nextSpeed / horizSpeed;
        this.vel.x *= ratio;
        this.vel.z *= ratio;
      }

      if (Math.abs(steer) > 1e-3) {
        this.vel.x += rightX * steer * PHYSICS.steerCarveAccel * dt;
        this.vel.z += rightZ * steer * PHYSICS.steerCarveAccel * dt;
      }
      this.vel.y -= PHYSICS.gravity * dt;
    } else {
      this.vel.y -= PHYSICS.gravity * dt;

      if (Math.abs(steer) > 1e-3) {
        const wishX = rightX * Math.sign(steer);
        const wishZ = rightZ * Math.sign(steer);
        const wishSpeed = PHYSICS.airSpeedCap * Math.abs(steer);
        const currentSpeed = this.vel.x * wishX + this.vel.z * wishZ;
        const addSpeed = wishSpeed - currentSpeed;
        if (addSpeed > 0) {
          const accelSpeed = Math.min(PHYSICS.airAccelerate * dt * wishSpeed, addSpeed);
          this.vel.x += accelSpeed * wishX;
          this.vel.z += accelSpeed * wishZ;
        }

        if (this.contactMode === 'surf') {
          this.vel.x -= this.surfNormal.x * PHYSICS.rampHugStrength * dt;
          this.vel.z -= this.surfNormal.z * PHYSICS.rampHugStrength * dt;
        }
      }
    }

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      if (this.coyoteMode === 'pad') {
        this.vel.y = PHYSICS.padJumpSpeed;
      } else if (this.coyoteMode === 'surf') {
        this.vel.y = Math.max(this.vel.y + 6.0, PHYSICS.rampHopSpeed);
        this.vel.x += this.coyoteNormal.x * PHYSICS.rampHopNormalLift;
        this.vel.z += this.coyoteNormal.z * PHYSICS.rampHopNormalLift;
      }
      this.jumpBufferTimer = 0;
      this.coyoteTimer = 0;
      this.contactMode = 'air';
      this.lastEvents.jumped = true;
    }

    const totalSpeed = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
    if (totalSpeed > PHYSICS.maxSpeed) {
      const s = PHYSICS.maxSpeed / totalSpeed;
      this.vel.x *= s;
      this.vel.y *= s;
      this.vel.z *= s;
    }

    // 3-5. Dynamic Substepping (<= 0.25 * PLAYER_RADIUS per substep, up to 8 substeps)
    const clampedSpeed = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
    const disp = clampedSpeed * dt;
    const substeps = clamp(Math.ceil(disp / (0.25 * PLAYER_RADIUS)), 1, 8);
    const subDt = dt / substeps;

    for (let sub = 0; sub < substeps; sub += 1) {
      const subPrevX = this.pos.x;
      const subPrevY = this.pos.y;
      const subPrevZ = this.pos.z;

      this.pos.x += this.vel.x * subDt;
      this.pos.y += this.vel.y * subDt;
      this.pos.z += this.vel.z * subDt;

      const dz = subPrevZ - this.pos.z;
      if (dz > 0 && !this.finished) {
        this.distanceMeters += dz;
      }

      this.resolveCollisions(prevContactMode, subDt, subPrevX, subPrevY, subPrevZ);
      this.checkBoostRings(subPrevX, subPrevY, subPrevZ);
      this.checkFullHeightStageGates(subPrevZ);
    }

    const postSpeedUnits = Math.round(
      Math.hypot(this.vel.x, this.vel.y, this.vel.z) * SPEED_DISPLAY_SCALE,
    );
    if (postSpeedUnits > this.topSpeedUnits) {
      this.topSpeedUnits = postSpeedUnits;
    }

    // 6. Timer & Dynamic Kill Plane
    if (!this.finished) {
      if (!this.timerRunning && (this.stage > 1 || this.contactMode !== 'pad')) {
        this.timerRunning = true;
      }
      if (this.timerRunning) {
        this.timerSeconds += dt;
      }
    }

    if (!this.finished && this.pos.y < this.getActiveKillY()) {
      this.lastEvents.killed = true;
      if (this.endlessMode) {
        this.finished = true;
        this.timerRunning = false;
        this.lastEvents.runFinished = true;
      } else {
        this.resetToStage(this.stage, true);
      }
    }
  }

  private resolveCollisions(
    prevContactMode: ContactMode,
    dt: number,
    subPrevX: number,
    subPrevY: number,
    subPrevZ: number,
  ): void {
    let hitPad: StagePadDef | null = null;
    let hitSurfNormal: Vec3 | null = null;
    let hitSpineTangent: Vec3 | null = null;

    const sweepMinX = Math.min(subPrevX, this.pos.x) - PLAYER_RADIUS;
    const sweepMaxX = Math.max(subPrevX, this.pos.x) + PLAYER_RADIUS;
    const sweepMinY = Math.min(subPrevY, this.pos.y) - PLAYER_RADIUS;
    const sweepMaxY = Math.max(subPrevY, this.pos.y) + PLAYER_RADIUS;
    const sweepMinZ = Math.min(subPrevZ, this.pos.z) - PLAYER_RADIUS;
    const sweepMaxZ = Math.max(subPrevZ, this.pos.z) + PLAYER_RADIUS;

    for (let pass = 0; pass < 3; pass += 1) {
      // Check ALL active pads (no stage-skip misses)
      for (let i = 0; i < this.pads.length; i += 1) {
        const pad = this.pads[i];

        const hx = pad.size.x * 0.5;
        const hy = pad.size.y * 0.5;
        const hz = pad.size.z * 0.5;

        const cx = clamp(this.pos.x, pad.center.x - hx, pad.center.x + hx);
        const cy = clamp(this.pos.y, pad.center.y - hy, pad.center.y + hy);
        const cz = clamp(this.pos.z, pad.center.z - hz, pad.center.z + hz);

        const dx = this.pos.x - cx;
        const dy = this.pos.y - cy;
        const dz = this.pos.z - cz;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < PLAYER_RADIUS * PLAYER_RADIUS) {
          const dist = Math.sqrt(distSq);
          let nx = 0;
          let ny = 1;
          let nz = 0;
          let pen = PLAYER_RADIUS - dist;

          if (dist > 1e-6) {
            nx = dx / dist;
            ny = dy / dist;
            nz = dz / dist;
          } else {
            pen = PLAYER_RADIUS;
          }

          this.pos.x += nx * pen;
          this.pos.y += ny * pen;
          this.pos.z += nz * pen;

          const vn = this.vel.x * nx + this.vel.y * ny + this.vel.z * nz;
          if (vn < 0) {
            this.vel.x -= vn * nx;
            this.vel.y -= vn * ny;
            this.vel.z -= vn * nz;
          }

          if (ny >= PAD_NORMAL_MIN_Y) {
            hitPad = pad;
          }
        }
      }

      // Solid Convex 5-Plane Wedge Collision against ALL active ramps (swept AABB broadphase)
      for (let r = 0; r < this.taggedRamps.length; r += 1) {
        const ramp = this.taggedRamps[r].built;
        const b = ramp.aabb;
        if (
          sweepMaxX < b.minX ||
          sweepMinX > b.maxX ||
          sweepMaxY < b.minY ||
          sweepMinY > b.maxY ||
          sweepMaxZ < b.minZ ||
          sweepMinZ > b.maxZ
        ) {
          continue;
        }

        // Check 5 convex half-spaces
        let maxSd = -Infinity;
        let maxPlaneIdx = -1;
        let outsideSphere = false;

        for (let p = 0; p < ramp.planes.length; p += 1) {
          const pl = ramp.planes[p];
          const sd = pl.nx * this.pos.x + pl.ny * this.pos.y + pl.nz * this.pos.z - pl.d;
          if (sd >= PLAYER_RADIUS) {
            outsideSphere = true;
            break;
          }
          if (sd > maxSd) {
            maxSd = sd;
            maxPlaneIdx = p;
          }
        }

        if (outsideSphere || maxPlaneIdx < 0) continue;

        if (maxSd <= 0) {
          // Sphere center penetrated inside solid prism: push strictly outward!
          // Bias toward the surfable face the sphere approached from using subPrev
          let chosenIdx = maxPlaneIdx;
          let bestScore = -Infinity;
          for (let p = 0; p < ramp.planes.length; p += 1) {
            const pl = ramp.planes[p];
            const sd = pl.nx * this.pos.x + pl.ny * this.pos.y + pl.nz * this.pos.z - pl.d;
            const prevSd = pl.nx * subPrevX + pl.ny * subPrevY + pl.nz * subPrevZ - pl.d;
            let score = sd;
            if (prevSd > -0.05) score += 2.0;
            if (pl.isSurfFace && prevSd > -0.25) score += 3.0;
            if (score > bestScore) {
              bestScore = score;
              chosenIdx = p;
            }
          }

          const pl = ramp.planes[chosenIdx];
          const sd = pl.nx * this.pos.x + pl.ny * this.pos.y + pl.nz * this.pos.z - pl.d;
          const pen = PLAYER_RADIUS - sd;
          this.pos.x += pl.nx * pen;
          this.pos.y += pl.ny * pen;
          this.pos.z += pl.nz * pen;

          const vn = this.vel.x * pl.nx + this.vel.y * pl.ny + this.vel.z * pl.nz;
          if (vn < 0) {
            this.vel.x -= vn * pl.nx;
            this.vel.y -= vn * pl.ny;
            this.vel.z -= vn * pl.nz;
          }

          if (pl.isSurfFace && pl.ny > SURF_NORMAL_MIN_Y && pl.ny < PAD_NORMAL_MIN_Y) {
            hitSurfNormal = { x: pl.nx, y: pl.ny, z: pl.nz };
            hitSpineTangent = pl.spineTangent;
          }
          continue;
        }

        // Exterior contact (0 < maxSd < PLAYER_RADIUS): closest-point across triangles
        let bestDistSq = PLAYER_RADIUS * PLAYER_RADIUS;
        let bestCp: Vec3 | null = null;
        let bestTri: PhysicsTri | null = null;

        for (let t = 0; t < ramp.physicsTris.length; t += 1) {
          const tri = ramp.physicsTris[t];
          const cp = closestPointOnTriangle(this.pos, tri);
          const dx = this.pos.x - cp.x;
          const dy = this.pos.y - cp.y;
          const dz = this.pos.z - cp.z;
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq < bestDistSq) {
            bestDistSq = distSq;
            bestCp = cp;
            bestTri = tri;
          }
        }

        if (bestCp && bestTri) {
          const dist = Math.sqrt(bestDistSq);
          let nx: number;
          let ny: number;
          let nz: number;
          if (dist > 1e-6) {
            nx = (this.pos.x - bestCp.x) / dist;
            ny = (this.pos.y - bestCp.y) / dist;
            nz = (this.pos.z - bestCp.z) / dist;
          } else {
            const pl = ramp.planes[maxPlaneIdx];
            nx = pl.nx;
            ny = pl.ny;
            nz = pl.nz;
          }

          const pen = PLAYER_RADIUS - dist;
          this.pos.x += nx * pen;
          this.pos.y += ny * pen;
          this.pos.z += nz * pen;

          const vn = this.vel.x * nx + this.vel.y * ny + this.vel.z * nz;
          if (vn < 0) {
            this.vel.x -= vn * nx;
            this.vel.y -= vn * ny;
            this.vel.z -= vn * nz;
          }

          if (bestTri.isSurfFace && ny > SURF_NORMAL_MIN_Y && ny < PAD_NORMAL_MIN_Y) {
            hitSurfNormal = { x: nx, y: ny, z: nz };
            hitSpineTangent = bestTri.spineTangent;
          }
        }
      }
    }

    if (hitPad) {
      this.contactMode = 'pad';
      this.surfNormal = { x: 0, y: 1, z: 0 };
      if (hitPad.speedBoost && hitPad.speedBoost > 0) {
        const fwdX = -Math.sin(this.yaw);
        const fwdZ = -Math.cos(this.yaw);
        const fwdSpd = this.vel.x * fwdX + this.vel.z * fwdZ;
        if (fwdSpd < hitPad.speedBoost) {
          const add = Math.min(48 * dt, hitPad.speedBoost - fwdSpd);
          this.vel.x += fwdX * add;
          this.vel.z += fwdZ * add;
        }
      }
      if (hitPad.isFinish && !this.finished && !this.endlessMode) {
        this.finished = true;
        this.timerRunning = false;
        this.lastEvents.runFinished = true;
      } else if (!hitPad.isFinish && hitPad.stage > this.stage) {
        this.lastEvents.stageCleared = this.stage;
        this.stage = hitPad.stage;
      }
    } else if (hitSurfNormal && hitSpineTangent) {
      this.contactMode = 'surf';
      this.surfNormal = hitSurfNormal;
      if (prevContactMode === 'air') {
        this.lastEvents.surfTouchdown = true;
      }
      const fwdDot = dot(
        { x: -Math.sin(this.yaw), y: 0, z: -Math.cos(this.yaw) },
        hitSpineTangent,
      );
      this.activeSpineTangent =
        fwdDot >= 0
          ? hitSpineTangent
          : { x: -hitSpineTangent.x, y: -hitSpineTangent.y, z: -hitSpineTangent.z };
    } else {
      this.contactMode = 'air';
      this.surfNormal = { x: 0, y: 1, z: 0 };
    }
  }

  private checkBoostRings(subPrevX: number, subPrevY: number, subPrevZ: number): void {
    const subPrev = { x: subPrevX, y: subPrevY, z: subPrevZ };
    for (let i = 0; i < this.taggedRings.length; i += 1) {
      const tr = this.taggedRings[i];
      if (tr.cooldown > 0) continue;
      const ring = tr.ring;
      if (segmentHitsBoostRing(subPrev, this.pos, ring)) {
        const fnLen = Math.hypot(ring.forward.x, ring.forward.y, ring.forward.z) || 1;
        this.vel.x += (ring.forward.x / fnLen) * ring.forwardBoost * PHYSICS.boostScale;
        this.vel.y = Math.max(
          this.vel.y + ring.upBoost * PHYSICS.boostScale,
          ring.upBoost * PHYSICS.boostScale,
        );
        this.vel.z += (ring.forward.z / fnLen) * ring.forwardBoost * PHYSICS.boostScale;
        tr.cooldown = BOOST_COOLDOWN_SEC;
        this.boostFlash = 1;
        this.lastEvents.boostHit = true;
      }
    }
  }

  private checkFullHeightStageGates(subPrevZ: number): void {
    if (this.finished) return;
    for (let i = 0; i < this.pads.length; i += 1) {
      const pad = this.pads[i];
      if (pad.isFinish || pad.stage <= this.stage) continue;
      if (
        subPrevZ >= pad.center.z &&
        this.pos.z < pad.center.z &&
        Math.abs(this.pos.x - pad.center.x) <= Math.max(24, pad.size.x * 1.6)
      ) {
        this.lastEvents.stageCleared = this.stage;
        this.stage = pad.stage;
      }
    }
  }

  getSnapshot(): SurfSnapshot {
    const speedMs = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
    return {
      pos: { ...this.pos },
      prevPos: { ...this.prevPos },
      vel: { ...this.vel },
      yaw: this.yaw,
      pitch: this.pitch,
      speedMs,
      speedUnits: Math.round(speedMs * SPEED_DISPLAY_SCALE),
      topSpeedUnits: this.topSpeedUnits,
      distanceMeters: Math.round(this.distanceMeters),
      contactMode: this.contactMode,
      surfNormal: { ...this.surfNormal },
      stage: this.stage,
      totalStages: this.totalStages,
      finished: this.finished,
      endlessMode: this.endlessMode,
      practiceMode: this.practiceMode,
      timerSeconds: this.timerSeconds,
      resetCount: this.resetCount,
      boostFlash: this.boostFlash,
    };
  }
}
