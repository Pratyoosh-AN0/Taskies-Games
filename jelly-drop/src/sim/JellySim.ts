import * as planck from 'planck';
import { GameFlow, SeededRng, type GameFlowState } from '@shell/headless';
import {
  BLOB_LEVELS,
  CHAIN,
  chainMultiplier,
  densityForRadius,
  DROP_WEIGHTS,
  JAR,
  MAX_BLOB_LEVEL,
  PHYSICS,
  RULES,
  scoreForMergeLevel,
  SHAKE,
  SLOW_MO,
} from '../data/jelly';

export interface BlobRecord {
  readonly id: number;
  readonly level: number;
  readonly radius: number;
  readonly body: planck.Body;
  prevX: number;
  prevY: number;
  prevAngle: number;
  x: number;
  y: number;
  angle: number;
  hasContacted: boolean;
  isBreaching: boolean;
  ageSec: number;
  squashAmt: number;
  popTimer: number;
}

export type SimEvent =
  | { type: 'drop'; level: number; x: number; y: number }
  | { type: 'impact'; blobId: number; level: number; x: number; y: number; speed: number }
  | { type: 'merge'; level: number; x: number; y: number; points: number; chain: number }
  | { type: 'supernova'; x: number; y: number; points: number }
  | { type: 'nearMiss'; x: number; y: number }
  | { type: 'shake' }
  | { type: 'gameOver'; score: number };

interface ContactPairState {
  aId: number;
  bId: number;
  elapsedSec: number;
}

export interface JellySnapshot {
  state: GameFlowState;
  score: number;
  highestLevel: number;
  blobCount: number;
  mergeCount: number;
  supernovaCount: number;
  dropsCount: number;
  chainCount: number;
  shakesLeft: number;
  shakeTimer: number;
  heldLevel: number;
  nextLevel: number;
  heldX: number;
  canDrop: boolean;
  dropCooldown: number;
  dangerTimer: number;
  dangerProgress: number;
  nearDanger: boolean;
  seed: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function pairKey(aId: number, bId: number): string {
  return aId < bId ? `${aId}:${bId}` : `${bId}:${aId}`;
}

export class JellySim {
  readonly flow: GameFlow;
  private world!: planck.World;
  private rng!: SeededRng;
  private seed: number;

  private readonly blobMap = new Map<number, BlobRecord>();
  private readonly activeSameLevelContacts = new Map<string, ContactPairState>();
  private readonly consumedIds = new Set<number>();
  private readonly events: SimEvent[] = [];

  private nextBlobId = 1;
  private score = 0;
  private highestLevel = 0;
  private mergeCount = 0;
  private supernovaCount = 0;
  private dropsCount = 0;
  private chainCount = 0;
  private chainTimer = 0;
  private shakesLeft: number = SHAKE.maxPerRun;
  private shakeTimer = 0;
  private heldLevel = 0;
  private nextLevel = 0;
  private heldX = 0;
  private dropCooldown = 0;
  private dangerTimer = 0;
  private nearDanger = false;
  private nearMissCooldown = 0;
  private shakeDangerGrace = 0;

  constructor(initialSeed = 1) {
    this.seed = initialSeed;
    this.flow = new GameFlow({ deathInputGuardMs: RULES.deathInputGuardMs });
    this.reset(initialSeed);
  }

  get blobs(): IterableIterator<BlobRecord> {
    return this.blobMap.values();
  }

  get blobCount(): number {
    return this.blobMap.size;
  }

  drainEvents(out: SimEvent[] = []): SimEvent[] {
    out.length = 0;
    for (let i = 0; i < this.events.length; i += 1) {
      out.push(this.events[i]);
    }
    this.events.length = 0;
    return out;
  }

  reset(seed = this.seed): void {
    this.seed = seed;
    this.rng = new SeededRng(seed);
    this.flow.reset();
    this.blobMap.clear();
    this.activeSameLevelContacts.clear();
    this.consumedIds.clear();
    this.events.length = 0;

    this.nextBlobId = 1;
    this.score = 0;
    this.highestLevel = 0;
    this.mergeCount = 0;
    this.supernovaCount = 0;
    this.dropsCount = 0;
    this.chainCount = 0;
    this.chainTimer = 0;
    this.shakesLeft = SHAKE.maxPerRun;
    this.shakeTimer = 0;
    this.dropCooldown = 0;
    this.dangerTimer = 0;
    this.nearDanger = false;
    this.nearMissCooldown = 0;
    this.shakeDangerGrace = 0;
    this.heldX = 0;

    planck.Settings.velocityThreshold = PHYSICS.velocityThreshold;
    this.world = new planck.World({
      gravity: planck.Vec2(0, PHYSICS.gravity),
      allowSleep: PHYSICS.allowSleep,
    });

    this.buildJarWalls();
    this.bindContactListeners();

    this.heldLevel = this.rollDropLevel();
    this.nextLevel = this.rollDropLevel();
    this.highestLevel = Math.max(this.heldLevel, this.nextLevel);
    this.setHeldX(0);
  }

  setHeldX(worldX: number): void {
    const r = BLOB_LEVELS[this.heldLevel].radius;
    const minX = JAR.left + r + JAR.wallMarginEps;
    const maxX = JAR.right - r - JAR.wallMarginEps;
    this.heldX = clamp(worldX, minX, maxX);
  }

  moveHeldBy(dx: number): void {
    this.setHeldX(this.heldX + dx);
  }

  canDrop(): boolean {
    return (
      this.flow.isPlaying() &&
      this.dropCooldown <= 0 &&
      this.blobMap.size < RULES.maxBlobs
    );
  }

  drop(): BlobRecord | null {
    if (!this.canDrop()) return null;
    const level = this.heldLevel;
    const r = BLOB_LEVELS[level].radius;
    const x = clamp(
      this.heldX,
      JAR.left + r + JAR.wallMarginEps,
      JAR.right - r - JAR.wallMarginEps,
    );
    const rec = this.createBlob(level, x, JAR.spawnY, 0, false, false);
    this.dropsCount += 1;
    this.dropCooldown = PHYSICS.dropCooldownSec;
    this.events.push({ type: 'drop', level, x, y: JAR.spawnY });

    this.heldLevel = this.nextLevel;
    this.nextLevel = this.rollDropLevel();
    this.setHeldX(this.heldX);
    return rec;
  }

  canShake(): boolean {
    return this.flow.isPlaying() && this.shakesLeft > 0 && this.shakeTimer <= 0;
  }

  triggerShake(): boolean {
    if (!this.canShake()) return false;
    this.shakesLeft -= 1;
    this.shakeTimer = SHAKE.durationSec;
    this.shakeDangerGrace = SHAKE.durationSec + SHAKE.postShakeDangerGraceSec;
    for (const b of this.blobMap.values()) {
      b.body.setAwake(true);
    }
    this.events.push({ type: 'shake' });
    return true;
  }

  /** Test/dev helper to place a blob directly at a world coordinate. */
  spawnBlobForTest(level: number, x: number, y: number, hasContacted = false): BlobRecord {
    const clampedLevel = clamp(Math.floor(level), 0, MAX_BLOB_LEVEL);
    return this.createBlob(clampedLevel, x, y, 0, hasContacted, false);
  }

  step(dt: number, nowMs = 0): void {
    if (!this.flow.isPlaying()) return;

    if (this.dropCooldown > 0) {
      this.dropCooldown = Math.max(0, this.dropCooldown - dt);
    }
    if (this.nearMissCooldown > 0) {
      this.nearMissCooldown = Math.max(0, this.nearMissCooldown - dt);
    }
    if (this.shakeDangerGrace > 0) {
      this.shakeDangerGrace = Math.max(0, this.shakeDangerGrace - dt);
    }

    if (this.chainTimer > 0) {
      this.chainTimer = Math.max(0, this.chainTimer - dt);
      if (this.chainTimer === 0) {
        this.chainCount = 0;
      }
    }

    if (this.shakeTimer > 0) {
      const elapsed = SHAKE.durationSec - this.shakeTimer;
      const phase = Math.sin(elapsed * Math.PI * 2 * SHAKE.freqHz);
      const decay = this.shakeTimer / SHAKE.durationSec;
      const fx = phase * SHAKE.impulseX * decay;
      const fy = Math.abs(phase) * SHAKE.impulseY * decay;
      for (const b of this.blobMap.values()) {
        b.body.setAwake(true);
        const m = b.body.getMass();
        b.body.applyForceToCenter(planck.Vec2(fx * m * 8, fy * m * 6), true);
      }
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    }

    for (const b of this.blobMap.values()) {
      b.prevX = b.x;
      b.prevY = b.y;
      b.prevAngle = b.angle;
      if (b.squashAmt > 0) {
        b.squashAmt = Math.max(0, b.squashAmt - dt / 0.3);
      }
      if (b.popTimer > 0) {
        b.popTimer = Math.max(0, b.popTimer - dt);
      }
    }

    this.world.step(dt, PHYSICS.velocityIterations, PHYSICS.positionIterations);

    for (const b of this.blobMap.values()) {
      const pos = b.body.getPosition();
      b.x = pos.x;
      b.y = pos.y;
      b.angle = b.body.getAngle();
      b.ageSec += dt;
    }

    const prevDanger = this.dangerTimer;
    const mergedPos = this.processMerges(dt);
    this.updateDangerLine(dt, nowMs, prevDanger, mergedPos);
  }

  getSnapshot(): JellySnapshot {
    return {
      state: this.flow.getState(),
      score: this.score,
      highestLevel: this.highestLevel,
      blobCount: this.blobMap.size,
      mergeCount: this.mergeCount,
      supernovaCount: this.supernovaCount,
      dropsCount: this.dropsCount,
      chainCount: this.chainCount,
      shakesLeft: this.shakesLeft,
      shakeTimer: this.shakeTimer,
      heldLevel: this.heldLevel,
      nextLevel: this.nextLevel,
      heldX: this.heldX,
      canDrop: this.canDrop(),
      dropCooldown: this.dropCooldown,
      dangerTimer: this.dangerTimer,
      dangerProgress: clamp(this.dangerTimer / RULES.dangerHoldSec, 0, 1),
      nearDanger: this.nearDanger,
      seed: this.seed,
    };
  }

  private buildJarWalls(): void {
    const t = JAR.wallThickness;
    const wallFixtureOpts = {
      friction: PHYSICS.wallFriction,
      restitution: PHYSICS.restitution,
    };

    const floor = this.world.createBody({
      type: 'static',
      position: planck.Vec2(0, JAR.bottom - t * 0.5),
    });
    floor.createFixture(planck.Box(JAR.width * 0.5 + t, t * 0.5), wallFixtureOpts);

    const wallHalfH = JAR.height * 0.5 + 2.0;
    const wallCenterY = JAR.bottom + wallHalfH - t;
    const leftWall = this.world.createBody({
      type: 'static',
      position: planck.Vec2(JAR.left - t * 0.5, wallCenterY),
    });
    leftWall.createFixture(planck.Box(t * 0.5, wallHalfH), wallFixtureOpts);

    const rightWall = this.world.createBody({
      type: 'static',
      position: planck.Vec2(JAR.right + t * 0.5, wallCenterY),
    });
    rightWall.createFixture(planck.Box(t * 0.5, wallHalfH), wallFixtureOpts);
  }

  private bindContactListeners(): void {
    this.world.on('begin-contact', (contact) => {
      const bodyA = contact.getFixtureA().getBody();
      const bodyB = contact.getFixtureB().getBody();
      const idA = bodyA.getUserData();
      const idB = bodyB.getUserData();

      const blobA = typeof idA === 'number' ? this.blobMap.get(idA) : undefined;
      const blobB = typeof idB === 'number' ? this.blobMap.get(idB) : undefined;

      const va = bodyA.getLinearVelocity();
      const vb = bodyB.getLinearVelocity();
      const relSpeed = Math.hypot(va.x - vb.x, va.y - vb.y);

      if (blobA) {
        const firstHit = !blobA.hasContacted;
        blobA.hasContacted = true;
        blobA.body.setAwake(true);
        if (relSpeed > 1.2) {
          blobA.squashAmt = Math.min(1, Math.max(blobA.squashAmt, relSpeed / 12));
          if (firstHit || relSpeed > 3.2) {
            this.events.push({
              type: 'impact',
              blobId: blobA.id,
              level: blobA.level,
              x: blobA.x,
              y: blobA.y,
              speed: relSpeed,
            });
          }
        }
      }
      if (blobB) {
        const firstHit = !blobB.hasContacted;
        blobB.hasContacted = true;
        blobB.body.setAwake(true);
        if (relSpeed > 1.2) {
          blobB.squashAmt = Math.min(1, Math.max(blobB.squashAmt, relSpeed / 12));
          if (firstHit || relSpeed > 3.2) {
            this.events.push({
              type: 'impact',
              blobId: blobB.id,
              level: blobB.level,
              x: blobB.x,
              y: blobB.y,
              speed: relSpeed,
            });
          }
        }
      }

      if (blobA && blobB && blobA.level === blobB.level) {
        const key = pairKey(blobA.id, blobB.id);
        if (!this.activeSameLevelContacts.has(key)) {
          this.activeSameLevelContacts.set(key, {
            aId: Math.min(blobA.id, blobB.id),
            bId: Math.max(blobA.id, blobB.id),
            elapsedSec: 0,
          });
        }
      }
    });

    this.world.on('end-contact', (contact) => {
      const idA = contact.getFixtureA().getBody().getUserData();
      const idB = contact.getFixtureB().getBody().getUserData();
      if (typeof idA === 'number' && typeof idB === 'number') {
        this.activeSameLevelContacts.delete(pairKey(idA, idB));
      }
    });
  }

  private processMerges(dt: number): { x: number; y: number } | null {
    if (this.activeSameLevelContacts.size === 0) return null;

    const readyKeys: string[] = [];
    for (const [key, pair] of this.activeSameLevelContacts) {
      const a = this.blobMap.get(pair.aId);
      const b = this.blobMap.get(pair.bId);
      if (!a || !b || a.level !== b.level) {
        this.activeSameLevelContacts.delete(key);
        continue;
      }
      pair.elapsedSec += dt;
      if (pair.elapsedSec >= PHYSICS.mergeContactSec) {
        readyKeys.push(key);
      }
    }

    if (readyKeys.length === 0) return null;
    readyKeys.sort();

    this.consumedIds.clear();
    let lastMergePos: { x: number; y: number } | null = null;

    for (const key of readyKeys) {
      const pair = this.activeSameLevelContacts.get(key);
      if (!pair) continue;
      if (this.consumedIds.has(pair.aId) || this.consumedIds.has(pair.bId)) continue;

      const a = this.blobMap.get(pair.aId);
      const b = this.blobMap.get(pair.bId);
      if (!a || !b || a.level !== b.level) {
        this.activeSameLevelContacts.delete(key);
        continue;
      }

      this.consumedIds.add(a.id);
      this.consumedIds.add(b.id);

      const level = a.level;
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      lastMergePos = { x: mx, y: my };

      this.destroyBlob(a.id);
      this.destroyBlob(b.id);

      if (this.chainTimer > 0) {
        this.chainCount += 1;
      } else {
        this.chainCount = 1;
      }
      this.chainTimer = CHAIN.windowSec;
      const mult = chainMultiplier(this.chainCount);

      if (level >= MAX_BLOB_LEVEL) {
        const pts = Math.round(RULES.supernovaBonus * mult);
        this.score += pts;
        this.supernovaCount += 1;
        this.mergeCount += 1;
        this.applySupernovaImpulse(mx, my);
        this.events.push({ type: 'supernova', x: mx, y: my, points: pts });
      } else {
        const nextLevel = level + 1;
        const rNext = BLOB_LEVELS[nextLevel].radius;
        const cx = clamp(
          mx,
          JAR.left + rNext + JAR.wallMarginEps,
          JAR.right - rNext - JAR.wallMarginEps,
        );
        const cy = Math.max(JAR.bottom + rNext + 0.005, my);
        const merged = this.createBlob(nextLevel, cx, cy, PHYSICS.mergePopVy, true, true);
        const pts = Math.round(scoreForMergeLevel(nextLevel) * mult);
        this.score += pts;
        this.highestLevel = Math.max(this.highestLevel, nextLevel);
        this.mergeCount += 1;
        this.applyMergeNudge(cx, cy, rNext, merged.id);
        this.events.push({
          type: 'merge',
          level: nextLevel,
          x: cx,
          y: cy,
          points: pts,
          chain: this.chainCount,
        });
      }
    }

    return lastMergePos;
  }

  private applySupernovaImpulse(cx: number, cy: number): void {
    const rMax = RULES.supernovaImpulseRadius;
    for (const b of this.blobMap.values()) {
      const dx = b.x - cx;
      const dy = b.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < rMax) {
        const nx = dist > 0.001 ? dx / dist : 0;
        const ny = dist > 0.001 ? dy / dist : 1;
        const falloff = 1 - dist / rMax;
        const mag = RULES.supernovaImpulseStrength * falloff * b.body.getMass();
        b.body.setAwake(true);
        b.body.applyLinearImpulse(planck.Vec2(nx * mag, ny * mag), b.body.getWorldCenter(), true);
      }
    }
  }

  private applyMergeNudge(cx: number, cy: number, rNext: number, excludeId: number): void {
    const rMax = rNext + PHYSICS.mergeNudgeRadius;
    for (const b of this.blobMap.values()) {
      if (b.id === excludeId) continue;
      const dx = b.x - cx;
      const dy = b.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist <= rMax) {
        b.body.setAwake(true);
        if (dist > 0.001) {
          const falloff = 1 - dist / rMax;
          const mag = Math.min(2.2, PHYSICS.mergeNudgeImpulse * falloff) * b.body.getMass();
          const nx = dx / dist;
          const ny = dy / dist;
          b.body.applyLinearImpulse(planck.Vec2(nx * mag, ny * mag * 0.75), b.body.getWorldCenter(), true);
        }
      }
    }
  }

  private updateDangerLine(
    dt: number,
    nowMs: number,
    prevDanger: number,
    mergedPos: { x: number; y: number } | null,
  ): void {
    let breaching = false;
    let nearLine = false;
    for (const b of this.blobMap.values()) {
      b.isBreaching = false;
      if (!b.hasContacted && b.ageSec < RULES.freshDropGraceSec) continue;
      if (b.y + b.radius >= JAR.dangerY - 1.1) {
        nearLine = true;
      }
      if (this.shakeDangerGrace > 0) continue;
      if (b.y + b.radius <= JAR.dangerY) continue;
      const vel = b.body.getLinearVelocity();
      if (Math.hypot(vel.x, vel.y) < RULES.dangerSpeedThreshold) {
        b.isBreaching = true;
        breaching = true;
      }
    }
    this.nearDanger = nearLine || this.dangerTimer > 0;

    if (this.shakeDangerGrace > 0) {
      return;
    }

    if (breaching) {
      this.dangerTimer += dt;
      if (this.dangerTimer >= RULES.dangerHoldSec) {
        this.flow.triggerDeath(nowMs);
        this.events.push({ type: 'gameOver', score: this.score });
      }
    } else {
      if (mergedPos && prevDanger >= SLOW_MO.nearMissMinDangerSec && this.nearMissCooldown <= 0) {
        this.nearMissCooldown = SLOW_MO.nearMissCooldownSec;
        this.events.push({ type: 'nearMiss', x: mergedPos.x, y: mergedPos.y });
      }
      if (this.dangerTimer > 0) {
        this.dangerTimer = Math.max(0, this.dangerTimer - dt * 2);
      }
    }
  }

  private createBlob(
    level: number,
    x: number,
    y: number,
    vy: number,
    hasContacted: boolean,
    justMerged: boolean,
  ): BlobRecord {
    const spec = BLOB_LEVELS[level];
    const id = this.nextBlobId++;
    const body = this.world.createBody({
      type: 'dynamic',
      position: planck.Vec2(x, y),
      linearDamping: PHYSICS.linearDamping,
      angularDamping: PHYSICS.angularDamping,
      bullet: false,
      allowSleep: PHYSICS.allowSleep,
    });
    body.setUserData(id);
    body.createFixture(planck.Circle(spec.radius), {
      density: densityForRadius(spec.radius),
      friction: PHYSICS.friction,
      restitution: PHYSICS.restitution,
    });
    if (vy !== 0) {
      body.setLinearVelocity(planck.Vec2(0, vy));
    }

    const rec: BlobRecord = {
      id,
      level,
      radius: spec.radius,
      body,
      prevX: x,
      prevY: y,
      prevAngle: 0,
      x,
      y,
      angle: 0,
      hasContacted,
      isBreaching: false,
      ageSec: 0,
      squashAmt: 0,
      popTimer: justMerged ? 0.22 : 0,
    };
    this.blobMap.set(id, rec);
    if (level > this.highestLevel) this.highestLevel = level;
    return rec;
  }

  private destroyBlob(id: number): void {
    const rec = this.blobMap.get(id);
    if (!rec) return;
    this.blobMap.delete(id);
    this.world.destroyBody(rec.body);
    for (const [key, pair] of this.activeSameLevelContacts) {
      if (pair.aId === id || pair.bId === id) {
        this.activeSameLevelContacts.delete(key);
      }
    }
  }

  private rollDropLevel(): number {
    const r = this.rng.next();
    let acc = 0;
    for (let i = 0; i < DROP_WEIGHTS.length; i += 1) {
      acc += DROP_WEIGHTS[i];
      if (r < acc) return i;
    }
    return 0;
  }
}
