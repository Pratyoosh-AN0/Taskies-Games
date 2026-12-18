import type { BoostRingDef, CourseDef, StagePadDef } from '../data/course';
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
  contactMode: ContactMode;
  surfNormal: Vec3;
  stage: number;
  totalStages: number;
  finished: boolean;
  practiceMode: boolean;
  timerSeconds: number;
  resetCount: number;
  boostFlash: number;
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
  readonly course: CourseDef;
  readonly builtRamps: BuiltRamp[];
  readonly totalStages: number;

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
  private readonly boostCooldowns: Float32Array;

  constructor(course: CourseDef) {
    this.course = course;
    this.builtRamps = course.ramps.map((r) => buildWedgeRamp(r));
    this.totalStages = Math.max(1, course.pads.filter((p) => !p.isFinish).length);
    this.boostCooldowns = new Float32Array(course.boostRings.length);
    this.resetRun(false);
  }

  resetRun(countReset = true): void {
    this.stage = 1;
    this.finished = false;
    this.practiceMode = false;
    this.timerSeconds = 0;
    this.timerRunning = false;
    this.topSpeedUnits = 0;
    if (countReset) {
      this.resetCount += 1;
    }
    this.resetToStage(1, false);
  }

  jumpToStage(stageNum: number): void {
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
      this.course.pads.find((p) => p.stage === stageNum && !p.isFinish) ?? this.course.pads[0];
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
    this.boostCooldowns.fill(0);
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

    for (let i = 0; i < this.boostCooldowns.length; i += 1) {
      if (this.boostCooldowns[i] > 0) {
        this.boostCooldowns[i] = Math.max(0, this.boostCooldowns[i] - dt);
      }
    }
    if (this.boostFlash > 0) {
      this.boostFlash = Math.max(0, this.boostFlash - dt * 2.5);
    }

    // Update jump buffer & coyote timers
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

    // 1. State-split steering & look
    if (input.pointerLocked) {
      this.yaw = wrapAngle(this.yaw - input.lookDeltaYaw);
      this.pitch = clamp(this.pitch - input.lookDeltaPitch, -1.35, 1.35);
    } else if (this.contactMode === 'pad') {
      this.yaw = wrapAngle(this.yaw - steer * PHYSICS.nonLockPadTurnRate * dt);
    } else if (this.contactMode === 'surf') {
      // Soft-align yaw along ramp forward spine tangent while carving
      const targetYaw = Math.atan2(-this.activeSpineTangent.x, -this.activeSpineTangent.z);
      const diff = wrapAngle(targetYaw - this.yaw);
      this.yaw = wrapAngle(this.yaw + diff * Math.min(1, PHYSICS.rampSpineAlignRate * dt));
    } else {
      // Airborne: intuitive turn + carve
      this.yaw = wrapAngle(this.yaw - steer * PHYSICS.nonLockAirTurnRate * dt);
    }

    const fwdX = -Math.sin(this.yaw);
    const fwdZ = -Math.cos(this.yaw);
    const rightX = Math.cos(this.yaw);
    const rightZ = -Math.sin(this.yaw);

    // 2. Gravity, Continuous Forward Flow & Acceleration (before integration)
    const fwdSpeed = this.vel.x * fwdX + this.vel.z * fwdZ;

    // Continuous forward glide drive (unless holding S brake)
    if (forwardIn >= -0.1 && fwdSpeed < PHYSICS.minForwardSpeed) {
      const add = Math.min(PHYSICS.autoForwardAccel * dt, PHYSICS.minForwardSpeed - fwdSpeed);
      this.vel.x += fwdX * add;
      this.vel.z += fwdZ * add;
    }

    // Intuitive W forward tuck (works on pads, ramps, and in air)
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
      // Surf or Air: Gravity + Source-style AirAccelerate + carve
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

        // Gentle ramp-hug assist when carving on a ramp face
        if (this.contactMode === 'surf') {
          this.vel.x -= this.surfNormal.x * PHYSICS.rampHugStrength * dt;
          this.vel.z -= this.surfNormal.z * PHYSICS.rampHugStrength * dt;
        }
      }
    }

    // Responsive Jump (120 ms buffer + 120 ms coyote, zero mid-air double jump)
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

    // Clamp max speed
    const totalSpeed = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
    if (totalSpeed > PHYSICS.maxSpeed) {
      const s = PHYSICS.maxSpeed / totalSpeed;
      this.vel.x *= s;
      this.vel.y *= s;
      this.vel.z *= s;
    }

    // 3. Integrate
    this.pos.x += this.vel.x * dt;
    this.pos.y += this.vel.y * dt;
    this.pos.z += this.vel.z * dt;

    // 4. Substepped Collision & Zero-Friction Projection (restitution = 0)
    this.resolveCollisions(prevContactMode);

    // 5. Swept Boost-Ring Triggers
    this.checkBoostRings();

    // Track top speed
    const postSpeedUnits = Math.round(
      Math.hypot(this.vel.x, this.vel.y, this.vel.z) * SPEED_DISPLAY_SCALE,
    );
    if (postSpeedUnits > this.topSpeedUnits) {
      this.topSpeedUnits = postSpeedUnits;
    }

    // 6. Timer & Kill Plane
    if (!this.finished) {
      if (!this.timerRunning && (this.stage > 1 || this.contactMode !== 'pad')) {
        this.timerRunning = true;
      }
      if (this.timerRunning) {
        this.timerSeconds += dt;
      }
    }

    if (this.pos.y < this.course.killY) {
      this.lastEvents.killed = true;
      this.resetToStage(this.stage, true);
    }
  }

  private resolveCollisions(prevContactMode: ContactMode): void {
    let hitPad: StagePadDef | null = null;
    let hitSurfNormal: Vec3 | null = null;
    let hitSpineTangent: Vec3 | null = null;

    for (let pass = 0; pass < 3; pass += 1) {
      // Stage pads (AABB vs sphere)
      for (let i = 0; i < this.course.pads.length; i += 1) {
        const pad = this.course.pads[i];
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

      // Wedge ramps (broadphase AABB + triangle closest-point)
      for (let r = 0; r < this.builtRamps.length; r += 1) {
        const ramp = this.builtRamps[r];
        const b = ramp.aabb;
        if (
          this.pos.x + PLAYER_RADIUS < b.minX ||
          this.pos.x - PLAYER_RADIUS > b.maxX ||
          this.pos.y + PLAYER_RADIUS < b.minY ||
          this.pos.y - PLAYER_RADIUS > b.maxY ||
          this.pos.z + PLAYER_RADIUS < b.minZ ||
          this.pos.z - PLAYER_RADIUS > b.maxZ
        ) {
          continue;
        }

        for (let t = 0; t < ramp.physicsTris.length; t += 1) {
          const tri = ramp.physicsTris[t];
          const cp = closestPointOnTriangle(this.pos, tri);
          const dx = this.pos.x - cp.x;
          const dy = this.pos.y - cp.y;
          const dz = this.pos.z - cp.z;
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < PLAYER_RADIUS * PLAYER_RADIUS && distSq > 1e-12) {
            const dist = Math.sqrt(distSq);
            const nx = dx / dist;
            const ny = dy / dist;
            const nz = dz / dist;

            if (nx * tri.normal.x + ny * tri.normal.y + nz * tri.normal.z < -0.2) {
              continue;
            }

            const pen = PLAYER_RADIUS - dist;
            this.pos.x += nx * pen;
            this.pos.y += ny * pen;
            this.pos.z += nz * pen;

            // Zero-friction projection (restitution = 0)
            const vn = this.vel.x * nx + this.vel.y * ny + this.vel.z * nz;
            if (vn < 0) {
              this.vel.x -= vn * nx;
              this.vel.y -= vn * ny;
              this.vel.z -= vn * nz;
            }

            if (tri.isSurfFace && ny > SURF_NORMAL_MIN_Y && ny < PAD_NORMAL_MIN_Y) {
              hitSurfNormal = { x: nx, y: ny, z: nz };
              hitSpineTangent = tri.spineTangent;
            }
          }
        }
      }
    }

    if (hitPad) {
      this.contactMode = 'pad';
      this.surfNormal = { x: 0, y: 1, z: 0 };
      if (hitPad.isFinish && !this.finished) {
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

  private checkBoostRings(): void {
    for (let i = 0; i < this.course.boostRings.length; i += 1) {
      if (this.boostCooldowns[i] > 0) continue;
      const ring = this.course.boostRings[i];
      if (segmentHitsBoostRing(this.prevPos, this.pos, ring)) {
        const fnLen = Math.hypot(ring.forward.x, ring.forward.y, ring.forward.z) || 1;
        this.vel.x += (ring.forward.x / fnLen) * ring.forwardBoost * PHYSICS.boostScale;
        this.vel.y = Math.max(
          this.vel.y + ring.upBoost * PHYSICS.boostScale,
          ring.upBoost * PHYSICS.boostScale,
        );
        this.vel.z += (ring.forward.z / fnLen) * ring.forwardBoost * PHYSICS.boostScale;
        this.boostCooldowns[i] = BOOST_COOLDOWN_SEC;
        this.boostFlash = 1;
        this.lastEvents.boostHit = true;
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
      contactMode: this.contactMode,
      surfNormal: { ...this.surfNormal },
      stage: this.stage,
      totalStages: this.totalStages,
      finished: this.finished,
      practiceMode: this.practiceMode,
      timerSeconds: this.timerSeconds,
      resetCount: this.resetCount,
      boostFlash: this.boostFlash,
    };
  }
}
