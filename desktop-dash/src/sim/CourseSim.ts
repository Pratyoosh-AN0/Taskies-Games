import { ObjectPool } from '@shell/headless';
import {
  CHECKPOINT_CHUNK,
  CHUNKS,
  type ChunkDef,
  type HazardKind,
} from '../data/chunks';
import { CONTENT } from '../data/content';
import { OBSTACLES } from '../data/obstacles';
import { PHYSICS } from '../data/physics';
import { WORLD } from '../data/world';
import { ChunkGenerator, type ChunkGeneratorSnapshot } from './ChunkGenerator';
import { assertValidCatalog } from './ChunkValidator';
import { PlayerSim, type PlayerInput } from './PlayerSim';

export type DeathReason = 'pit' | 'wall' | HazardKind;

export interface RuntimeSurface {
  uid: number;
  kind: 'solid' | 'moving' | 'crumble';
  optional: boolean;
  baseLeft: number;
  baseTop: number;
  w: number;
  h: number;
  currLeft: number;
  prevLeft: number;
  currTop: number;
  prevTop: number;
  currBottom: number;
  prevBottom: number;
  dx: number;
  dy: number;
  axis: 'x' | 'y';
  amplitude: number;
  periodSec: number;
  phase: number;
  crumbleState: 'idle' | 'shaking' | 'falling';
  crumbleTimer: number;
  crumbleVy: number;
  shakeOffsetX: number;
  active: boolean;
}

export interface RuntimePad {
  kind: 'springboard' | 'boost';
  surfaceIndex: number;
  centerX: number;
  baseY: number;
  w: number;
  h: number;
  cooldown: number;
  active: boolean;
}

export interface RuntimeSeesaw {
  uid: number;
  pivotX: number;
  pivotY: number;
  w: number;
  h: number;
  angle: number;
  prevAngle: number;
  angularVel: number;
  active: boolean;
}

export interface RuntimeRollingProp {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  dir: 1 | -1;
  radius: number;
  cooldown: number;
  active: boolean;
}

export interface RuntimeHazard {
  kind: HazardKind;
  anchorX: number;
  baseY: number;
  phase: number;
  centerX: number;
  centerY: number;
  halfW: number;
  halfH: number;
  angle: number;
  inNearMissZone: boolean;
  nearMissAwarded: boolean;
  active: boolean;
}

export interface RuntimeCheckmark {
  index: number;
  x: number;
  y: number;
  collected: boolean;
  active: boolean;
}

export interface ActiveChunk {
  index: number;
  startX: number;
  width: number;
  def: ChunkDef | null;
  hasCheckpoint: boolean;
  checkpointFlagX: number;
  checkpointFlagY: number;
  checkpointClaimed: boolean;
  generatorSnapshotAfter: ChunkGeneratorSnapshot | null;
  surfaceCount: number;
  surfaces: RuntimeSurface[];
  padCount: number;
  pads: RuntimePad[];
  seesawCount: number;
  seesaws: RuntimeSeesaw[];
  rollingPropCount: number;
  rollingProps: RuntimeRollingProp[];
  hazardCount: number;
  hazards: RuntimeHazard[];
  checkmarkCount: number;
  checkmarks: RuntimeCheckmark[];
}

export interface CheckpointSnapshot {
  genSnapshot: ChunkGeneratorSnapshot;
  chunkDef: ChunkDef;
  chunkIndex: number;
  chunkStartX: number;
  flagX: number;
  flagY: number;
  runElapsedSec: number;
}

export interface CourseStepResult {
  died: boolean;
  deathReason: DeathReason | null;
  secondWindTriggered: boolean;
  checkpointClaimed: boolean;
  checkmarksGained: number;
  nearMissTriggered: boolean;
  overdriveTriggered: boolean;
  smashedHazard: boolean;
  jumped: boolean;
  doubleJumped: boolean;
  slammedLanded: boolean;
  bouncedSpring: boolean;
  bouncedBoost: boolean;
}

function createSurfaceRecord(): RuntimeSurface {
  return {
    uid: 0,
    kind: 'solid',
    optional: false,
    baseLeft: 0,
    baseTop: 0,
    w: 0,
    h: 0,
    currLeft: 0,
    prevLeft: 0,
    currTop: 0,
    prevTop: 0,
    currBottom: 0,
    prevBottom: 0,
    dx: 0,
    dy: 0,
    axis: 'x',
    amplitude: 0,
    periodSec: 1,
    phase: 0,
    crumbleState: 'idle',
    crumbleTimer: 0,
    crumbleVy: 0,
    shakeOffsetX: 0,
    active: false,
  };
}

function createPadRecord(): RuntimePad {
  return {
    kind: 'springboard',
    surfaceIndex: 0,
    centerX: 0,
    baseY: 0,
    w: 0,
    h: 0,
    cooldown: 0,
    active: false,
  };
}

function createSeesawRecord(): RuntimeSeesaw {
  return {
    uid: 0,
    pivotX: 0,
    pivotY: 0,
    w: 0,
    h: CONTENT.seesaw.thickness,
    angle: 0,
    prevAngle: 0,
    angularVel: 0,
    active: false,
  };
}

function createRollingPropRecord(): RuntimeRollingProp {
  return {
    x: 0,
    y: 0,
    minX: 0,
    maxX: 0,
    dir: 1,
    radius: CONTENT.rollingProp.radius,
    cooldown: 0,
    active: false,
  };
}

function createHazardRecord(): RuntimeHazard {
  return {
    kind: 'error-popup',
    anchorX: 0,
    baseY: 0,
    phase: 0,
    centerX: 0,
    centerY: 0,
    halfW: 0.4,
    halfH: 0.4,
    angle: 0,
    inNearMissZone: false,
    nearMissAwarded: false,
    active: false,
  };
}

function createCheckmarkRecord(): RuntimeCheckmark {
  return {
    index: 0,
    x: 0,
    y: 0,
    collected: false,
    active: false,
  };
}

function createChunkRecord(): ActiveChunk {
  const surfaces: RuntimeSurface[] = [];
  for (let i = 0; i < WORLD.maxSurfacesPerChunk; i += 1) surfaces.push(createSurfaceRecord());
  const pads: RuntimePad[] = [];
  for (let i = 0; i < WORLD.maxPadsPerChunk; i += 1) pads.push(createPadRecord());
  const seesaws: RuntimeSeesaw[] = [];
  for (let i = 0; i < WORLD.maxSeesawsPerChunk; i += 1) seesaws.push(createSeesawRecord());
  const rollingProps: RuntimeRollingProp[] = [];
  for (let i = 0; i < WORLD.maxRollingPropsPerChunk; i += 1) {
    rollingProps.push(createRollingPropRecord());
  }
  const hazards: RuntimeHazard[] = [];
  for (let i = 0; i < WORLD.maxHazardsPerChunk; i += 1) hazards.push(createHazardRecord());
  const checkmarks: RuntimeCheckmark[] = [];
  for (let i = 0; i < WORLD.maxCheckmarksPerChunk; i += 1) {
    checkmarks.push(createCheckmarkRecord());
  }

  return {
    index: 0,
    startX: 0,
    width: 0,
    def: null,
    hasCheckpoint: false,
    checkpointFlagX: 0,
    checkpointFlagY: 0,
    checkpointClaimed: false,
    generatorSnapshotAfter: null,
    surfaceCount: 0,
    surfaces,
    padCount: 0,
    pads,
    seesawCount: 0,
    seesaws,
    rollingPropCount: 0,
    rollingProps,
    hazardCount: 0,
    hazards,
    checkmarkCount: 0,
    checkmarks,
  };
}

function resetChunkRecord(chunk: ActiveChunk): void {
  chunk.def = null;
  chunk.hasCheckpoint = false;
  chunk.checkpointClaimed = false;
  chunk.generatorSnapshotAfter = null;
  chunk.surfaceCount = 0;
  chunk.padCount = 0;
  chunk.seesawCount = 0;
  chunk.rollingPropCount = 0;
  chunk.hazardCount = 0;
  chunk.checkmarkCount = 0;
  for (let i = 0; i < chunk.surfaces.length; i += 1) chunk.surfaces[i].active = false;
  for (let i = 0; i < chunk.pads.length; i += 1) chunk.pads[i].active = false;
  for (let i = 0; i < chunk.seesaws.length; i += 1) chunk.seesaws[i].active = false;
  for (let i = 0; i < chunk.rollingProps.length; i += 1) chunk.rollingProps[i].active = false;
  for (let i = 0; i < chunk.hazards.length; i += 1) chunk.hazards[i].active = false;
  for (let i = 0; i < chunk.checkmarks.length; i += 1) chunk.checkmarks[i].active = false;
}

export interface CourseSimOptions {
  seed?: number;
  catalog?: readonly ChunkDef[];
  checkpointChunk?: ChunkDef;
  onCheckpointRespawn?: () => void;
  validateCatalog?: boolean;
}

export class CourseSim {
  readonly player = new PlayerSim(PHYSICS);
  readonly chunkPool: ObjectPool<ActiveChunk>;
  readonly activeChunks: ActiveChunk[] = [];
  private readonly generator: ChunkGenerator;
  private readonly onCheckpointRespawn?: () => void;
  private readonly collectedMarks = new Set<string>();

  private seed: number;
  private nextSurfaceUid = 1;
  private groundedSurfaceUid = -1;
  private groundedSeesawUid = -1;
  private simTime = 0;
  private runElapsedSec = 0;
  private hasSecondWindCharge = false;
  private secondWindCount = 0;
  private checkpointSnapshot: CheckpointSnapshot | null = null;
  private lastDeathReason: DeathReason | null = null;

  // Phase 3 progression/feel state
  private score = 0;
  private checkmarksCollected = 0;
  private flowMultiplier: number = CONTENT.flow.minMultiplier;
  private flowDecayTimer = 0;
  private nearMissCount = 0;
  private overdriveCharge = 0;
  private overdriveActive = false;
  private overdriveTimer = 0;
  private postGraceTimer = 0;

  constructor(options: CourseSimOptions = {}) {
    const catalog = options.catalog ?? CHUNKS;
    const checkpointChunk = options.checkpointChunk ?? CHECKPOINT_CHUNK;
    if (options.validateCatalog !== false) {
      assertValidCatalog(catalog, checkpointChunk);
    }

    this.seed = (options.seed ?? 1337) >>> 0;
    this.onCheckpointRespawn = options.onCheckpointRespawn;
    this.generator = new ChunkGenerator(this.seed, catalog, checkpointChunk);
    this.chunkPool = new ObjectPool<ActiveChunk>(
      WORLD.chunkPoolCapacity,
      createChunkRecord,
      resetChunkRecord,
    );

    this.reset(this.seed);
  }

  getSeed(): number {
    return this.seed;
  }

  getRunElapsedSec(): number {
    return this.runElapsedSec;
  }

  getSimTime(): number {
    return this.simTime;
  }

  getHasSecondWindCharge(): boolean {
    return this.hasSecondWindCharge;
  }

  getSecondWindCount(): number {
    return this.secondWindCount;
  }

  getLastDeathReason(): DeathReason | null {
    return this.lastDeathReason;
  }

  getCheckpointSnapshot(): CheckpointSnapshot | null {
    return this.checkpointSnapshot;
  }

  getScore(): number {
    return Math.floor(this.score);
  }

  getCheckmarksCollected(): number {
    return this.checkmarksCollected;
  }

  getFlowMultiplier(): number {
    return this.flowMultiplier;
  }

  getNearMissCount(): number {
    return this.nearMissCount;
  }

  getOverdriveCharge(): number {
    return this.overdriveCharge;
  }

  isOverdriveActive(): boolean {
    return this.overdriveActive;
  }

  isInOverdriveGrace(): boolean {
    return this.postGraceTimer > 0;
  }

  isInvulnerableToHazards(): boolean {
    return this.overdriveActive || this.postGraceTimer > 0;
  }

  getSupportYUnderPlayer(): number | null {
    return this.findSupportHintY(this.player.x, this.player.halfWidth, this.player.y - this.player.halfHeight);
  }

  reset(seed?: number): void {
    if (seed !== undefined) {
      this.seed = seed >>> 0;
    }
    this.activeChunks.length = 0;
    this.chunkPool.releaseAll();
    this.collectedMarks.clear();
    this.generator.reset(this.seed);
    this.player.reset();
    this.player.setBaseRunSpeed(PHYSICS.runSpeedMin);
    this.groundedSurfaceUid = -1;
    this.groundedSeesawUid = -1;
    this.simTime = 0;
    this.runElapsedSec = 0;
    this.hasSecondWindCharge = false;
    this.secondWindCount = 0;
    this.checkpointSnapshot = null;
    this.lastDeathReason = null;

    this.score = 0;
    this.checkmarksCollected = 0;
    this.flowMultiplier = CONTENT.flow.minMultiplier;
    this.flowDecayTimer = 0;
    this.nearMissCount = 0;
    this.overdriveCharge = 0;
    this.overdriveActive = false;
    this.overdriveTimer = 0;
    this.postGraceTimer = 0;

    this.fillWindow();
    this.evaluateMovingPlatforms(true);
    this.evaluateHazards(true);
  }

  step(dt: number, input: PlayerInput): CourseStepResult {
    this.simTime += dt;
    this.runElapsedSec += dt;

    // Update Overdrive & Flow decay timers.
    if (this.overdriveActive) {
      this.overdriveTimer = Math.max(0, this.overdriveTimer - dt);
      if (this.overdriveTimer === 0) {
        this.overdriveActive = false;
        this.postGraceTimer = CONTENT.overdrive.postGraceSec;
      }
    } else if (this.postGraceTimer > 0) {
      this.postGraceTimer = Math.max(0, this.postGraceTimer - dt);
    }

    if (this.flowMultiplier > CONTENT.flow.minMultiplier) {
      this.flowDecayTimer = Math.max(0, this.flowDecayTimer - dt);
      if (this.flowDecayTimer === 0) {
        this.flowMultiplier = CONTENT.flow.minMultiplier;
      }
    }

    // 1. Speed ramp (8 -> 14 u/s over 90 s) + Overdrive speed bonus.
    const tRamp = Math.min(1, Math.max(0, this.runElapsedSec / PHYSICS.speedRampDurationSec));
    const baseSpeed =
      PHYSICS.runSpeedMin +
      (PHYSICS.runSpeedMax - PHYSICS.runSpeedMin) * tRamp +
      (this.overdriveActive ? CONTENT.overdrive.speedBonus : 0);
    this.player.setBaseRunSpeed(baseSpeed);

    // 2. Advance moving platforms, crumbling tiles, seesaws, rolling props, hazards.
    this.evaluateMovingPlatforms(false);
    this.advanceCrumbleAndPads(dt);
    this.advanceSeesaws(dt);
    this.advanceRollingProps(dt);
    this.evaluateHazards(false);

    // 3. Snapshot pre-step position BEFORE moving-platform carry so render
    //    interpolation (alpha) stays smooth with zero micro-stutter.
    const preStepX = this.player.x;
    const preStepY = this.player.y;
    const wasGrounded = this.player.grounded;
    const wasAirJumps = this.player.airJumpsLeft;
    const halfW = this.player.halfWidth;
    const halfH = this.player.halfHeight;

    // Seesaw tip-launch impulse if jumping off a rising seesaw end.
    let seesawTipLaunchVy = 0;
    if (this.player.grounded && this.groundedSeesawUid >= 0 && input.jumpDown) {
      const sw = this.findSeesawByUid(this.groundedSeesawUid);
      if (sw) {
        const lever = this.player.x - sw.pivotX;
        const tipVelY = sw.angularVel * lever;
        if (tipVelY > 0) {
          seesawTipLaunchVy = tipVelY * CONTENT.seesaw.launchVyGain;
        }
      }
    }

    if (this.player.grounded && this.groundedSurfaceUid >= 0) {
      const carriedBy = this.findSurfaceByUid(this.groundedSurfaceUid);
      if (carriedBy && carriedBy.kind === 'moving') {
        this.player.x += carriedBy.dx;
        this.player.y += carriedBy.dy;
      }
    }

    // 4. Support hint directly beneath the player so nearGroundWindow works on elevated platforms.
    const supportHintY = this.findSupportHintY(this.player.x, halfW, this.player.y - halfH);
    this.player.stepKinematics(dt, input, supportHintY, true);
    this.player.prevX = preStepX;
    this.player.prevY = preStepY;

    if (seesawTipLaunchVy > 0 && !this.player.grounded && this.player.vy > 0) {
      this.player.vy += seesawTipLaunchVy;
    }

    const jumped = wasGrounded && !this.player.grounded && this.player.vy > 0;
    const doubleJumped = !wasGrounded && this.player.airJumpsLeft < wasAirJumps;

    const prevBottom = preStepY - halfH;
    const prevTop = preStepY + halfH;
    const nextBottom = this.player.y - halfH;

    // 5. Swept vertical landing resolution (platforms + tilted seesaws).
    let landedSurface: RuntimeSurface | null = null;
    let landedSeesaw: RuntimeSeesaw | null = null;
    let bestTop = Number.NEGATIVE_INFINITY;

    if (this.player.vy <= 0) {
      for (let c = 0; c < this.activeChunks.length; c += 1) {
        const chunk = this.activeChunks[c];
        for (let s = 0; s < chunk.surfaceCount; s += 1) {
          const surf = chunk.surfaces[s];
          if (!surf.active || surf.crumbleState === 'falling') continue;
          if (
            this.player.x + halfW <= surf.currLeft + 0.001 ||
            this.player.x - halfW >= surf.currLeft + surf.w - 0.001
          ) {
            continue;
          }
          if (
            prevBottom >= surf.prevTop - PHYSICS.sweepEpsilon &&
            nextBottom <= surf.currTop + PHYSICS.sweepEpsilon &&
            surf.currTop > bestTop
          ) {
            bestTop = surf.currTop;
            landedSurface = surf;
            landedSeesaw = null;
          }
        }

        for (let swIdx = 0; swIdx < chunk.seesawCount; swIdx += 1) {
          const sw = chunk.seesaws[swIdx];
          if (!sw.active) continue;
          const swHalfW = sw.w / 2;
          if (
            this.player.x + halfW <= sw.pivotX - swHalfW + 0.001 ||
            this.player.x - halfW >= sw.pivotX + swHalfW - 0.001
          ) {
            continue;
          }
          const prevY = this.seesawSurfaceY(sw, preStepX, sw.prevAngle);
          const currY = this.seesawSurfaceY(sw, this.player.x, sw.angle);
          if (
            prevBottom >= prevY - PHYSICS.sweepEpsilon &&
            nextBottom <= currY + PHYSICS.sweepEpsilon &&
            currY > bestTop
          ) {
            bestTop = currY;
            landedSeesaw = sw;
            landedSurface = null;
          }
        }
      }
    }

    let slammedLanded = false;
    if (landedSurface !== null) {
      this.player.resolveLanding(landedSurface.currTop, input);
      slammedLanded = this.player.justSlammed;
      this.groundedSurfaceUid = landedSurface.uid;
      this.groundedSeesawUid = -1;
      if (landedSurface.kind === 'crumble' && landedSurface.crumbleState === 'idle') {
        landedSurface.crumbleState = 'shaking';
        landedSurface.crumbleTimer = OBSTACLES.crumble.telegraphSec;
      }
    } else if (landedSeesaw !== null) {
      this.player.resolveLanding(bestTop, input);
      slammedLanded = this.player.justSlammed;
      this.groundedSurfaceUid = -1;
      this.groundedSeesawUid = landedSeesaw.uid;
    } else {
      const stillSupported = this.findRestingSurface(this.player.x, halfW, this.player.y - halfH);
      if (stillSupported !== null && this.player.vy <= 0) {
        this.groundedSurfaceUid = stillSupported.uid;
        this.groundedSeesawUid = -1;
      } else {
        const restingSeesaw = this.findRestingSeesaw(this.player.x, halfW, this.player.y - halfH);
        if (restingSeesaw !== null && this.player.vy <= 0) {
          const surfaceY = this.seesawSurfaceY(restingSeesaw, this.player.x, restingSeesaw.angle);
          this.player.y = surfaceY + halfH;
          this.groundedSurfaceUid = -1;
          this.groundedSeesawUid = restingSeesaw.uid;
        } else {
          this.player.grounded = false;
          this.groundedSurfaceUid = -1;
          this.groundedSeesawUid = -1;
        }
      }
    }

    // 6. Swept underside ceiling bonk.
    if (this.player.vy > 0) {
      const updatedTop = this.player.y + halfH;
      let lowestCeiling = Number.POSITIVE_INFINITY;
      for (let c = 0; c < this.activeChunks.length; c += 1) {
        const chunk = this.activeChunks[c];
        for (let s = 0; s < chunk.surfaceCount; s += 1) {
          const surf = chunk.surfaces[s];
          if (!surf.active || surf.crumbleState === 'falling') continue;
          if (
            this.player.x + halfW <= surf.currLeft + 0.02 ||
            this.player.x - halfW >= surf.currLeft + surf.w - 0.02
          ) {
            continue;
          }
          if (
            prevTop <= surf.prevBottom + PHYSICS.sweepEpsilon &&
            updatedTop > surf.currBottom &&
            surf.currBottom < lowestCeiling
          ) {
            lowestCeiling = surf.currBottom;
          }
        }
      }
      if (lowestCeiling < Number.POSITIVE_INFINITY) {
        this.player.clampCeiling(lowestCeiling);
      }
    }

    // 7. Horizontal front-face wall collision + lip forgiveness (including seesaw entry tips).
    const curBottom = this.player.y - halfH;
    const curTop = this.player.y + halfH;
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let s = 0; s < chunk.surfaceCount; s += 1) {
        const surf = chunk.surfaces[s];
        if (!surf.active || surf.crumbleState === 'falling') continue;
        if (this.player.x + halfW <= surf.currLeft || this.player.x - halfW >= surf.currLeft + surf.w) {
          continue;
        }
        if (curBottom >= surf.currTop - 0.001 || curTop <= surf.currBottom + 0.001) {
          continue;
        }

        const crossedFront = preStepX + halfW <= surf.prevLeft + PHYSICS.sweepEpsilon;
        if (!crossedFront) continue;

        const lipDelta = surf.currTop - curBottom;
        if (lipDelta <= PHYSICS.lipForgiveness && this.player.vy <= PHYSICS.lipMaxRisingSpeed) {
          this.player.resolveLanding(surf.currTop, input);
          this.groundedSurfaceUid = surf.uid;
          this.groundedSeesawUid = -1;
          if (surf.kind === 'crumble' && surf.crumbleState === 'idle') {
            surf.crumbleState = 'shaking';
            surf.crumbleTimer = OBSTACLES.crumble.telegraphSec;
          }
        } else {
          this.player.tickTimers(dt);
          return this.handleDeath('wall');
        }
      }

      // Seesaw entry tip lip-forgiveness at high speed (14 u/s).
      for (let swIdx = 0; swIdx < chunk.seesawCount; swIdx += 1) {
        const sw = chunk.seesaws[swIdx];
        if (!sw.active) continue;
        const leftEdge = sw.pivotX - sw.w / 2;
        if (this.player.x + halfW <= leftEdge || this.player.x - halfW >= sw.pivotX + sw.w / 2) {
          continue;
        }
        const tipTop = this.seesawSurfaceY(sw, Math.max(leftEdge, this.player.x), sw.angle);
        const tipBottom = tipTop - sw.h;
        if (curBottom < tipTop - 0.001 && curTop > tipBottom + 0.001) {
          const lipDelta = tipTop - curBottom;
          if (lipDelta <= PHYSICS.lipForgiveness && this.player.vy <= PHYSICS.lipMaxRisingSpeed) {
            this.player.resolveLanding(tipTop, input);
            this.groundedSeesawUid = sw.uid;
            this.groundedSurfaceUid = -1;
          }
        }
      }
    }

    this.player.tickTimers(dt);

    // 8. Obstacle triggers against swept player span.
    const sweepMinX = Math.min(preStepX, this.player.x) - halfW;
    const sweepMaxX = Math.max(preStepX, this.player.x) + halfW;
    const sweepMinY = Math.min(prevBottom, this.player.y - halfH);
    const sweepMaxY = Math.max(prevTop, this.player.y + halfH);

    let bouncedSpring = false;
    let bouncedBoost = false;

    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let p = 0; p < chunk.padCount; p += 1) {
        const pad = chunk.pads[p];
        if (!pad.active || pad.cooldown > 0) continue;
        const padHalfW = pad.w / 2;
        if (sweepMaxX < pad.centerX - padHalfW || sweepMinX > pad.centerX + padHalfW) continue;
        if (sweepMaxY < pad.baseY || sweepMinY > pad.baseY + pad.h) continue;

        if (pad.kind === 'springboard') {
          const isSlam = this.player.slamming || this.player.justSlammed;
          const dvx = isSlam ? OBSTACLES.springboard.slamBoostVx : 0;
          const dvy = isSlam ? OBSTACLES.springboard.slamSuperVy : OBSTACLES.springboard.normalVy;
          this.player.applyImpulse(dvx, dvy, true);
          this.player.airJumpsLeft = 1;
          this.player.slamming = false;
          this.groundedSurfaceUid = -1;
          this.groundedSeesawUid = -1;
          pad.cooldown = OBSTACLES.springboard.cooldownSec;
          bouncedSpring = true;
        } else {
          this.player.applyImpulse(OBSTACLES.boost.impulseVx, OBSTACLES.boost.impulseVy, false);
          pad.cooldown = OBSTACLES.boost.cooldownSec;
          bouncedBoost = true;
        }
      }
    }

    // 9. Rolling desk props (non-lethal bounce preserving airJumpsLeft = 1; smash in Overdrive).
    let smashedHazard = false;
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let r = 0; r < chunk.rollingPropCount; r += 1) {
        const rp = chunk.rollingProps[r];
        if (!rp.active || rp.cooldown > 0) continue;
        if (
          sweepMaxX < rp.x - rp.radius ||
          sweepMinX > rp.x + rp.radius ||
          sweepMaxY < rp.y - rp.radius ||
          sweepMinY > rp.y + rp.radius
        ) {
          continue;
        }

        if (this.isInvulnerableToHazards()) {
          rp.active = false;
          this.score += CONTENT.overdrive.smashScore * this.flowMultiplier;
          smashedHazard = true;
        } else {
          const savedAir = this.player.airJumpsLeft;
          this.player.applyImpulse(CONTENT.rollingProp.bounceVx, CONTENT.rollingProp.bounceVy, false);
          this.player.airJumpsLeft = Math.max(1, savedAir);
          this.groundedSurfaceUid = -1;
          this.groundedSeesawUid = -1;
          rp.cooldown = CONTENT.rollingProp.hitCooldownSec;
        }
      }
    }

    // 10. Checkmarks & Overdrive trigger.
    let checkmarksGained = 0;
    let overdriveTriggered = false;
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let m = 0; m < chunk.checkmarkCount; m += 1) {
        const mark = chunk.checkmarks[m];
        if (!mark.active || mark.collected) continue;
        const r = CONTENT.checkmark.radius;
        if (
          sweepMaxX >= mark.x - r &&
          sweepMinX <= mark.x + r &&
          sweepMaxY >= mark.y - r &&
          sweepMinY <= mark.y + r
        ) {
          mark.collected = true;
          this.collectedMarks.add(`${chunk.index}:${mark.index}`);
          checkmarksGained += 1;
          this.checkmarksCollected += 1;
          this.score += CONTENT.checkmark.baseScore * this.flowMultiplier;
          if (this.addOverdriveCharge(CONTENT.checkmark.overdriveGain)) {
            overdriveTriggered = true;
          }
        }
      }
    }

    // 11. Lethal hazards (20% smaller hitbox) + Near-Miss detection.
    let nearMissTriggered = false;
    const margin = CONTENT.flow.nearMissMargin;
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let hIdx = 0; hIdx < chunk.hazardCount; hIdx += 1) {
        const hz = chunk.hazards[hIdx];
        if (!hz.active) continue;

        const hitOverlap =
          sweepMaxX >= hz.centerX - hz.halfW &&
          sweepMinX <= hz.centerX + hz.halfW &&
          sweepMaxY >= hz.centerY - hz.halfH &&
          sweepMinY <= hz.centerY + hz.halfH;

        if (hitOverlap) {
          if (this.isInvulnerableToHazards()) {
            hz.active = false;
            this.score += CONTENT.overdrive.smashScore * this.flowMultiplier;
            smashedHazard = true;
            continue;
          }
          return this.handleDeath(hz.kind);
        }

        if (!hz.nearMissAwarded) {
          const nearOverlap =
            sweepMaxX >= hz.centerX - hz.halfW - margin &&
            sweepMinX <= hz.centerX + hz.halfW + margin &&
            sweepMaxY >= hz.centerY - hz.halfH - margin &&
            sweepMinY <= hz.centerY + hz.halfH + margin;
          if (nearOverlap) {
            hz.inNearMissZone = true;
          }
          if (hz.inNearMissZone && this.player.x - halfW > hz.centerX + hz.halfW) {
            hz.nearMissAwarded = true;
            this.nearMissCount += 1;
            this.flowMultiplier = Math.min(CONTENT.flow.maxMultiplier, this.flowMultiplier + 1);
            this.flowDecayTimer = CONTENT.flow.decaySec;
            this.score += CONTENT.flow.nearMissScore * this.flowMultiplier;
            if (this.addOverdriveCharge(CONTENT.flow.nearMissOverdriveGain)) {
              overdriveTriggered = true;
            }
            nearMissTriggered = true;
          }
        }
      }
    }

    // 12. Checkpoint claim & Pit fall check.
    let checkpointClaimed = false;
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      if (chunk.hasCheckpoint && !chunk.checkpointClaimed && this.player.x >= chunk.checkpointFlagX) {
        chunk.checkpointClaimed = true;
        this.hasSecondWindCharge = true;
        checkpointClaimed = true;
        if (chunk.def && chunk.generatorSnapshotAfter) {
          this.checkpointSnapshot = {
            genSnapshot: chunk.generatorSnapshotAfter,
            chunkDef: chunk.def,
            chunkIndex: chunk.index,
            chunkStartX: chunk.startX,
            flagX: chunk.checkpointFlagX,
            flagY: chunk.checkpointFlagY,
            runElapsedSec: this.runElapsedSec,
          };
          this.pruneCollectedMarksBefore(chunk.index);
        }
      }
    }

    if (this.player.y < PHYSICS.pitFallY) {
      return this.handleDeath('pit');
    }

    this.recycleBehind();
    this.fillWindow();

    return {
      died: false,
      deathReason: null,
      secondWindTriggered: false,
      checkpointClaimed,
      checkmarksGained,
      nearMissTriggered,
      overdriveTriggered,
      smashedHazard,
      jumped,
      doubleJumped,
      slammedLanded,
      bouncedSpring,
      bouncedBoost,
    };
  }

  private addOverdriveCharge(amount: number): boolean {
    if (this.overdriveActive) return false;
    this.overdriveCharge = Math.min(CONTENT.overdrive.maxCharge, this.overdriveCharge + amount);
    if (this.overdriveCharge >= CONTENT.overdrive.maxCharge) {
      this.overdriveActive = true;
      this.overdriveTimer = CONTENT.overdrive.durationSec;
      this.overdriveCharge = 0;
      this.postGraceTimer = 0;
      return true;
    }
    return false;
  }

  private pruneCollectedMarksBefore(minChunkIndex: number): void {
    for (const key of this.collectedMarks) {
      const sep = key.indexOf(':');
      if (sep > 0) {
        const idx = Number(key.slice(0, sep));
        if (idx < minChunkIndex) {
          this.collectedMarks.delete(key);
        }
      }
    }
  }

  private handleDeath(reason: DeathReason): CourseStepResult {
    this.lastDeathReason = reason;
    if (this.hasSecondWindCharge && this.checkpointSnapshot) {
      this.respawnAtCheckpoint(this.checkpointSnapshot);
      return {
        died: false,
        deathReason: reason,
        secondWindTriggered: true,
        checkpointClaimed: false,
        checkmarksGained: 0,
        nearMissTriggered: false,
        overdriveTriggered: false,
        smashedHazard: false,
        jumped: false,
        doubleJumped: false,
        slammedLanded: false,
        bouncedSpring: false,
        bouncedBoost: false,
      };
    }
    return {
      died: true,
      deathReason: reason,
      secondWindTriggered: false,
      checkpointClaimed: false,
      checkmarksGained: 0,
      nearMissTriggered: false,
      overdriveTriggered: false,
      smashedHazard: false,
      jumped: false,
      doubleJumped: false,
      slammedLanded: false,
      bouncedSpring: false,
      bouncedBoost: false,
    };
  }

  private respawnAtCheckpoint(snap: CheckpointSnapshot): void {
    this.hasSecondWindCharge = false;
    this.secondWindCount += 1;

    this.flowMultiplier = CONTENT.flow.minMultiplier;
    this.flowDecayTimer = 0;
    this.overdriveActive = false;
    this.overdriveTimer = 0;
    this.postGraceTimer = 0;
    this.overdriveCharge = 0;

    this.activeChunks.length = 0;
    this.chunkPool.releaseAll();

    this.generator.restoreSnapshot(snap.genSnapshot);
    const cpChunk = this.acquireAndPopulate(snap.chunkDef, snap.chunkStartX, snap.chunkIndex);
    cpChunk.checkpointClaimed = true;
    cpChunk.generatorSnapshotAfter = snap.genSnapshot;
    this.activeChunks.push(cpChunk);

    this.player.snapPosition(
      snap.flagX,
      snap.flagY + this.player.halfHeight + OBSTACLES.checkpoint.respawnOffsetY,
    );
    this.player.vy = 0;
    this.player.boostVx = 0;
    this.player.slamming = false;
    this.player.justSlammed = false;
    this.player.coyoteTimer = PHYSICS.coyoteTime;
    this.player.bufferTimer = 0;
    this.player.airJumpsLeft = 1;
    this.player.grounded = true;
    this.player.jumpCutApplied = false;
    this.groundedSurfaceUid = -1;
    this.groundedSeesawUid = -1;

    this.runElapsedSec = snap.runElapsedSec;
    const tRamp = Math.min(1, Math.max(0, this.runElapsedSec / PHYSICS.speedRampDurationSec));
    this.player.setBaseRunSpeed(
      PHYSICS.runSpeedMin + (PHYSICS.runSpeedMax - PHYSICS.runSpeedMin) * tRamp,
    );

    this.fillWindow();
    this.evaluateMovingPlatforms(true);
    this.evaluateHazards(true);
    this.onCheckpointRespawn?.();
  }

  private fillWindow(): void {
    const targetAhead = this.player.x + WORLD.windowAhead;
    while (this.generator.getNextChunkX() < targetAhead && this.chunkPool.freeCount > 0) {
      const placement = this.generator.nextChunk();
      const snapAfter = placement.def.hasCheckpoint ? this.generator.getSnapshot() : null;
      const chunk = this.acquireAndPopulate(placement.def, placement.startX, placement.index);
      chunk.generatorSnapshotAfter = snapAfter;
      this.activeChunks.push(chunk);
    }
  }

  private recycleBehind(): void {
    const cutoff = this.player.x - WORLD.windowBehind;
    while (this.activeChunks.length > 0) {
      const first = this.activeChunks[0];
      if (first.startX + first.width >= cutoff) break;
      this.activeChunks.shift();
      this.chunkPool.release(first);
    }
  }

  private acquireAndPopulate(def: ChunkDef, startX: number, index: number): ActiveChunk {
    const chunk = this.chunkPool.acquire();
    chunk.index = index;
    chunk.startX = startX;
    chunk.width = def.width;
    chunk.def = def;
    chunk.hasCheckpoint = def.hasCheckpoint === true;
    chunk.checkpointFlagX = startX + (def.flagX ?? def.width / 2);
    chunk.checkpointFlagY = def.entryY;
    chunk.checkpointClaimed = false;

    let surfaceCursor = 0;
    for (let i = 0; i < def.platforms.length; i += 1) {
      const p = def.platforms[i];
      const s = chunk.surfaces[surfaceCursor++];
      s.uid = this.nextSurfaceUid++;
      s.kind = p.kind === 'crumble' ? 'crumble' : 'solid';
      s.optional = p.optional === true;
      s.baseLeft = startX + p.x;
      s.baseTop = p.y;
      s.w = p.w;
      s.h = p.h;
      s.currLeft = s.baseLeft;
      s.prevLeft = s.baseLeft;
      s.currTop = s.baseTop;
      s.prevTop = s.baseTop;
      s.currBottom = s.baseTop - s.h;
      s.prevBottom = s.currBottom;
      s.dx = 0;
      s.dy = 0;
      s.crumbleState = 'idle';
      s.crumbleTimer = 0;
      s.crumbleVy = 0;
      s.shakeOffsetX = 0;
      s.active = true;
    }

    for (let i = 0; i < def.movingPlatforms.length; i += 1) {
      const mp = def.movingPlatforms[i];
      const s = chunk.surfaces[surfaceCursor++];
      s.uid = this.nextSurfaceUid++;
      s.kind = 'moving';
      s.optional = false;
      s.baseLeft = startX + mp.x;
      s.baseTop = mp.y;
      s.w = mp.w;
      s.h = mp.h;
      s.axis = mp.axis;
      s.amplitude = mp.amplitude;
      s.periodSec = mp.periodSec;
      s.phase = mp.phase;
      s.currLeft = s.baseLeft;
      s.prevLeft = s.baseLeft;
      s.currTop = s.baseTop;
      s.prevTop = s.baseTop;
      s.currBottom = s.baseTop - s.h;
      s.prevBottom = s.currBottom;
      s.dx = 0;
      s.dy = 0;
      s.crumbleState = 'idle';
      s.crumbleTimer = 0;
      s.crumbleVy = 0;
      s.shakeOffsetX = 0;
      s.active = true;
    }
    chunk.surfaceCount = surfaceCursor;

    let padCursor = 0;
    for (let i = 0; i < def.obstacles.length; i += 1) {
      const obs = def.obstacles[i];
      const host = def.platforms[obs.platformIndex];
      const pad = chunk.pads[padCursor++];
      pad.kind = obs.kind;
      pad.surfaceIndex = obs.platformIndex;
      pad.centerX = startX + obs.x;
      pad.baseY = host.y;
      pad.w =
        obs.kind === 'springboard'
          ? OBSTACLES.springboard.triggerWidth
          : OBSTACLES.boost.triggerWidth;
      pad.h =
        obs.kind === 'springboard'
          ? OBSTACLES.springboard.triggerHeight
          : OBSTACLES.boost.triggerHeight;
      pad.cooldown = 0;
      pad.active = true;
    }
    chunk.padCount = padCursor;

    let swCursor = 0;
    for (let i = 0; i < (def.seesaws ?? []).length; i += 1) {
      const swDef = def.seesaws![i];
      const sw = chunk.seesaws[swCursor++];
      sw.uid = this.nextSurfaceUid++;
      sw.pivotX = startX + swDef.x;
      sw.pivotY = swDef.y;
      sw.w = swDef.w;
      sw.h = CONTENT.seesaw.thickness;
      sw.angle = 0;
      sw.prevAngle = 0;
      sw.angularVel = 0;
      sw.active = true;
    }
    chunk.seesawCount = swCursor;

    let rpCursor = 0;
    for (let i = 0; i < (def.rollingProps ?? []).length; i += 1) {
      const rpDef = def.rollingProps![i];
      const host = def.platforms[rpDef.platformIndex];
      const rp = chunk.rollingProps[rpCursor++];
      rp.x = startX + rpDef.startX;
      rp.y = host.y + CONTENT.rollingProp.radius;
      rp.minX = startX + rpDef.minX;
      rp.maxX = startX + rpDef.maxX;
      rp.dir = rpDef.dir;
      rp.radius = CONTENT.rollingProp.radius;
      rp.cooldown = 0;
      rp.active = true;
    }
    chunk.rollingPropCount = rpCursor;

    let hzCursor = 0;
    for (let i = 0; i < (def.hazards ?? []).length; i += 1) {
      const hzDef = def.hazards![i];
      const hz = chunk.hazards[hzCursor++];
      hz.kind = hzDef.kind;
      hz.anchorX = startX + hzDef.x;
      hz.baseY = hzDef.y;
      hz.phase = hzDef.phase ?? 0;
      hz.inNearMissZone = false;
      hz.nearMissAwarded = false;
      hz.active = true;
      this.positionHazard(hz);
    }
    chunk.hazardCount = hzCursor;

    let markCursor = 0;
    for (let i = 0; i < (def.checkmarks ?? []).length; i += 1) {
      const mDef = def.checkmarks![i];
      const mark = chunk.checkmarks[markCursor++];
      mark.index = i;
      mark.x = startX + mDef.x;
      mark.y = mDef.y;
      mark.collected = this.collectedMarks.has(`${index}:${i}`);
      mark.active = true;
    }
    chunk.checkmarkCount = markCursor;

    return chunk;
  }

  private seesawSurfaceY(sw: RuntimeSeesaw, worldX: number, angle: number): number {
    return sw.pivotY + (worldX - sw.pivotX) * Math.tan(angle);
  }

  private advanceSeesaws(dt: number): void {
    const cfg = CONTENT.seesaw;
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let i = 0; i < chunk.seesawCount; i += 1) {
        const sw = chunk.seesaws[i];
        if (!sw.active) continue;
        sw.prevAngle = sw.angle;

        let torque = 0;
        if (this.player.grounded && this.groundedSeesawUid === sw.uid) {
          torque = -(this.player.x - sw.pivotX) * cfg.torqueGain;
        }
        const acc = torque - cfg.angularStiffness * sw.angle - cfg.angularDamping * sw.angularVel;
        sw.angularVel += acc * dt;
        sw.angle += sw.angularVel * dt;
        if (sw.angle > cfg.maxAngleRad) {
          sw.angle = cfg.maxAngleRad;
          sw.angularVel = Math.min(0, sw.angularVel);
        } else if (sw.angle < -cfg.maxAngleRad) {
          sw.angle = -cfg.maxAngleRad;
          sw.angularVel = Math.max(0, sw.angularVel);
        }
      }
    }
  }

  private advanceRollingProps(dt: number): void {
    const speed = CONTENT.rollingProp.rollSpeed;
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let i = 0; i < chunk.rollingPropCount; i += 1) {
        const rp = chunk.rollingProps[i];
        if (!rp.active) continue;
        if (rp.cooldown > 0) rp.cooldown = Math.max(0, rp.cooldown - dt);

        rp.x += rp.dir * speed * dt;
        if (rp.x <= rp.minX) {
          rp.x = rp.minX;
          rp.dir = 1;
        } else if (rp.x >= rp.maxX) {
          rp.x = rp.maxX;
          rp.dir = -1;
        }
      }
    }
  }

  private evaluateHazards(_snap: boolean): void {
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let i = 0; i < chunk.hazardCount; i += 1) {
        const hz = chunk.hazards[i];
        if (!hz.active) continue;
        this.positionHazard(hz);
      }
    }
  }

  private positionHazard(hz: RuntimeHazard): void {
    const scale = CONTENT.hazards.hitboxScale;
    if (hz.kind === 'error-popup') {
      const cfg = CONTENT.hazards.errorPopup;
      hz.centerX = hz.anchorX;
      hz.centerY = hz.baseY + cfg.visualH / 2;
      hz.halfW = (cfg.visualW * scale) / 2;
      hz.halfH = (cfg.visualH * scale) / 2;
      hz.angle = 0;
    } else if (hz.kind === 'loading-circle') {
      const cfg = CONTENT.hazards.loadingCircle;
      hz.centerX = hz.anchorX;
      hz.centerY = hz.baseY;
      hz.halfW = cfg.visualRadius * scale;
      hz.halfH = cfg.visualRadius * scale;
      hz.angle = this.simTime * cfg.spinSpeedRad;
    } else {
      const cfg = CONTENT.hazards.swingingCursor;
      const swingAngle =
        Math.sin((this.simTime / cfg.periodSec + hz.phase) * Math.PI * 2) * cfg.maxAngleRad;
      hz.angle = swingAngle;
      hz.centerX = hz.anchorX + Math.sin(swingAngle) * cfg.ropeLength;
      hz.centerY = cfg.pivotHeight - Math.cos(swingAngle) * cfg.ropeLength;
      hz.halfW = (cfg.visualW * scale) / 2;
      hz.halfH = (cfg.visualH * scale) / 2;
    }
  }

  private evaluateMovingPlatforms(snapPrev: boolean): void {
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let s = 0; s < chunk.surfaceCount; s += 1) {
        const surf = chunk.surfaces[s];
        if (!surf.active || surf.kind !== 'moving') continue;
        surf.prevLeft = surf.currLeft;
        surf.prevTop = surf.currTop;
        surf.prevBottom = surf.currBottom;

        const angle = (this.simTime / surf.periodSec + surf.phase) * Math.PI * 2;
        const offset = Math.sin(angle) * surf.amplitude;
        surf.currLeft = surf.baseLeft + (surf.axis === 'x' ? offset : 0);
        surf.currTop = surf.baseTop + (surf.axis === 'y' ? offset : 0);
        surf.currBottom = surf.currTop - surf.h;

        if (snapPrev) {
          surf.prevLeft = surf.currLeft;
          surf.prevTop = surf.currTop;
          surf.prevBottom = surf.currBottom;
          surf.dx = 0;
          surf.dy = 0;
        } else {
          surf.dx = surf.currLeft - surf.prevLeft;
          surf.dy = surf.currTop - surf.prevTop;
        }
      }
    }
  }

  private advanceCrumbleAndPads(dt: number): void {
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let s = 0; s < chunk.surfaceCount; s += 1) {
        const surf = chunk.surfaces[s];
        if (!surf.active || surf.kind !== 'crumble') continue;
        surf.prevLeft = surf.currLeft;
        surf.prevTop = surf.currTop;
        surf.prevBottom = surf.currBottom;

        if (surf.crumbleState === 'shaking') {
          surf.crumbleTimer -= dt;
          surf.shakeOffsetX =
            Math.sin(this.simTime * 55) * OBSTACLES.crumble.shakeAmplitude;
          if (surf.crumbleTimer <= 0) {
            surf.crumbleState = 'falling';
            surf.shakeOffsetX = 0;
          }
        } else if (surf.crumbleState === 'falling') {
          surf.crumbleVy = Math.max(
            OBSTACLES.crumble.maxFallSpeed,
            surf.crumbleVy + OBSTACLES.crumble.fallGravity * dt,
          );
          surf.currTop += surf.crumbleVy * dt;
          surf.currBottom = surf.currTop - surf.h;
          if (surf.currTop < OBSTACLES.crumble.despawnY) {
            surf.active = false;
          }
        }
      }

      for (let p = 0; p < chunk.padCount; p += 1) {
        const pad = chunk.pads[p];
        if (pad.active && pad.cooldown > 0) {
          pad.cooldown = Math.max(0, pad.cooldown - dt);
        }
      }
    }
  }

  private findSurfaceByUid(uid: number): RuntimeSurface | null {
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let s = 0; s < chunk.surfaceCount; s += 1) {
        const surf = chunk.surfaces[s];
        if (surf.active && surf.uid === uid) return surf;
      }
    }
    return null;
  }

  private findSeesawByUid(uid: number): RuntimeSeesaw | null {
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let i = 0; i < chunk.seesawCount; i += 1) {
        const sw = chunk.seesaws[i];
        if (sw.active && sw.uid === uid) return sw;
      }
    }
    return null;
  }

  private findSupportHintY(playerX: number, halfW: number, playerBottom: number): number | null {
    let bestY = Number.NEGATIVE_INFINITY;
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let s = 0; s < chunk.surfaceCount; s += 1) {
        const surf = chunk.surfaces[s];
        if (!surf.active || surf.crumbleState === 'falling') continue;
        if (playerX + halfW <= surf.currLeft + 0.001 || playerX - halfW >= surf.currLeft + surf.w - 0.001) {
          continue;
        }
        if (surf.currTop <= playerBottom + PHYSICS.sweepEpsilon && surf.currTop > bestY) {
          bestY = surf.currTop;
        }
      }
      for (let i = 0; i < chunk.seesawCount; i += 1) {
        const sw = chunk.seesaws[i];
        if (!sw.active) continue;
        const swHalfW = sw.w / 2;
        if (playerX + halfW <= sw.pivotX - swHalfW + 0.001 || playerX - halfW >= sw.pivotX + swHalfW - 0.001) {
          continue;
        }
        const surfaceY = this.seesawSurfaceY(sw, playerX, sw.angle);
        if (surfaceY <= playerBottom + PHYSICS.sweepEpsilon && surfaceY > bestY) {
          bestY = surfaceY;
        }
      }
    }
    return bestY > Number.NEGATIVE_INFINITY ? bestY : null;
  }

  private findRestingSurface(
    playerX: number,
    halfW: number,
    playerBottom: number,
  ): RuntimeSurface | null {
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let s = 0; s < chunk.surfaceCount; s += 1) {
        const surf = chunk.surfaces[s];
        if (!surf.active || surf.crumbleState === 'falling') continue;
        if (playerX + halfW <= surf.currLeft + 0.001 || playerX - halfW >= surf.currLeft + surf.w - 0.001) {
          continue;
        }
        if (Math.abs(playerBottom - surf.currTop) <= PHYSICS.sweepEpsilon) {
          return surf;
        }
      }
    }
    return null;
  }

  private findRestingSeesaw(
    playerX: number,
    halfW: number,
    playerBottom: number,
  ): RuntimeSeesaw | null {
    for (let c = 0; c < this.activeChunks.length; c += 1) {
      const chunk = this.activeChunks[c];
      for (let i = 0; i < chunk.seesawCount; i += 1) {
        const sw = chunk.seesaws[i];
        if (!sw.active) continue;
        const swHalfW = sw.w / 2;
        if (playerX + halfW <= sw.pivotX - swHalfW + 0.001 || playerX - halfW >= sw.pivotX + swHalfW - 0.001) {
          continue;
        }
        const surfaceY = this.seesawSurfaceY(sw, playerX, sw.angle);
        if (Math.abs(playerBottom - surfaceY) <= PHYSICS.sweepEpsilon + 0.05) {
          return sw;
        }
      }
    }
    return null;
  }
}
