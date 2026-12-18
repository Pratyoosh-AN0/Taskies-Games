import { SeededRng } from '@shell/headless';
import {
  ARENA_RADIUS,
  CLASH_DISTANCE_THRESHOLD,
  CLASH_WINDOW_SEC,
  COUNTDOWN_SEC,
  CURSOR_ACCEL,
  CURSOR_BODY_RADIUS,
  CURSOR_COLORS,
  CURSOR_COUNT,
  CURSOR_DAMPING,
  CURSOR_MAX_SPEED,
  CURVE_DURATION_SEC,
  CURVE_STRENGTH,
  DASH_BURST_SEC,
  DASH_COOLDOWN_SEC,
  DASH_DISTANCE,
  ORB_DEFLECT_MULT,
  ORB_HUD_SPEED_SCALE,
  ORB_MAX_SPEED,
  ORB_PERFECT_MULT,
  ORB_RADIUS,
  ORB_START_SPEED,
  ORB_TURN_RATE,
  PARRY_ACTIVE_SEC,
  PARRY_RADIUS,
  PARRY_WHIFF_LOCKOUT_SEC,
  PERFECT_PARRY_RADIUS,
  RELAUNCH_DELAY_SEC,
  RIVAL_PROFILE_ORDER,
  type AiProfileId,
} from '../data/arena.ts';
import {
  createAiBrain,
  stepAiRival,
  type AiBrainState,
  type AiCommand,
} from './AiRivals.ts';

export type RoundPhase = 'countdown' | 'active' | 'ended';

export type SimEvent =
  | { type: 'parry'; cursorId: number; x: number; z: number; speed: number; perfect: boolean }
  | { type: 'perfectParry'; cursorId: number; x: number; z: number; speed: number }
  | { type: 'clashTick'; count: number; x: number; z: number; speed: number }
  | { type: 'whiff'; cursorId: number; x: number; z: number }
  | { type: 'eliminated'; victimId: number; killerId: number; x: number; z: number; color: number }
  | { type: 'dash'; cursorId: number; fromX: number; fromZ: number; toX: number; toZ: number }
  | { type: 'roundEnd'; winnerId: number };

export interface CursorState {
  readonly id: number;
  readonly isPlayer: boolean;
  readonly profileId: AiProfileId;
  readonly color: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  yaw: number;
  alive: boolean;
  parryActiveTimer: number;
  parryLockoutTimer: number;
  parryHitThisWindow: boolean;
  dashCooldownTimer: number;
  dashBurstTimer: number;
  eliminations: number;
}

export interface PlayerInputState {
  moveX: number;
  moveZ: number;
  targetX: number | null;
  targetZ: number | null;
  aimX: number;
  aimZ: number;
  parryPressed: boolean;
  dashPressed: boolean;
}

export interface ArenaSimOptions {
  seed?: number;
  aiOnly?: boolean;
}

function closestPointOnSegmentXZ(
  ax: number,
  az: number,
  bx: number,
  bz: number,
  px: number,
  pz: number,
): { cx: number; cz: number; dist: number } {
  const abx = bx - ax;
  const abz = bz - az;
  const abLenSq = abx * abx + abz * abz;
  let t = 0;
  if (abLenSq > 1e-10) {
    t = ((px - ax) * abx + (pz - az) * abz) / abLenSq;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
  }
  const cx = ax + abx * t;
  const cz = az + abz * t;
  const dist = Math.hypot(px - cx, pz - cz);
  return { cx, cz, dist };
}

export class ArenaSim {
  public readonly aiOnly: boolean;
  public readonly cursors: CursorState[] = [];
  public readonly events: SimEvent[] = [];

  public phase: RoundPhase = 'countdown';
  public countdownTimer = COUNTDOWN_SEC;
  public simTime = 0;
  public aliveCount = CURSOR_COUNT;
  public winnerId = -1;

  public orbX = 0;
  public orbZ = 0;
  public prevOrbX = 0;
  public prevOrbZ = 0;
  public orbVx = 0;
  public orbVz = 0;
  public orbSpeed = ORB_START_SPEED;
  public orbTargetId = -1;
  public orbRelaunchTimer = 0;

  public curveTimer = 0;
  public curveSign = 0;

  public lastParryTime = -1;
  public lastParrierId = -1;
  public clashCount = 0;
  public clashActiveTimer = 0;
  public bestClashCombo = 0;
  public topOrbSpeed = ORB_START_SPEED;

  private rng: SeededRng;
  private aiBrains: AiBrainState[] = [];
  private aiCmd: AiCommand = {
    moveX: 0,
    moveZ: 0,
    aimX: 0,
    aimZ: -1,
    parryPressed: false,
    dashPressed: false,
  };

  constructor(options: ArenaSimOptions = {}) {
    this.aiOnly = options.aiOnly ?? false;
    this.rng = new SeededRng(options.seed ?? 1337);
    this.reset(options.seed ?? 1337);
  }

  public reset(seed = 1337): void {
    this.rng = new SeededRng(seed);
    this.cursors.length = 0;
    this.aiBrains.length = 0;
    this.events.length = 0;

    this.phase = 'countdown';
    this.countdownTimer = COUNTDOWN_SEC;
    this.simTime = 0;
    this.aliveCount = CURSOR_COUNT;
    this.winnerId = -1;

    this.orbX = 0;
    this.orbZ = 0;
    this.prevOrbX = 0;
    this.prevOrbZ = 0;
    this.orbVx = 0;
    this.orbVz = 0;
    this.orbSpeed = ORB_START_SPEED;
    this.orbTargetId = -1;
    this.orbRelaunchTimer = 0;

    this.curveTimer = 0;
    this.curveSign = 0;
    this.lastParryTime = -1;
    this.lastParrierId = -1;
    this.clashCount = 0;
    this.clashActiveTimer = 0;
    this.bestClashCombo = 0;
    this.topOrbSpeed = ORB_START_SPEED;

    const spawnRadius = ARENA_RADIUS * 0.72;
    const baseAngleOffset = this.rng.next() * Math.PI * 2;

    for (let i = 0; i < CURSOR_COUNT; i++) {
      const isPlayer = i === 0 && !this.aiOnly;
      const profileId: AiProfileId =
        i === 0 ? 'ace' : RIVAL_PROFILE_ORDER[(i - 1) % RIVAL_PROFILE_ORDER.length];
      const angle = baseAngleOffset + (i * Math.PI * 2) / CURSOR_COUNT;
      const x = Math.cos(angle) * spawnRadius;
      const z = Math.sin(angle) * spawnRadius;
      const yaw = Math.atan2(-x, -z);

      this.cursors.push({
        id: i,
        isPlayer,
        profileId,
        color: CURSOR_COLORS[i % CURSOR_COLORS.length],
        x,
        z,
        vx: 0,
        vz: 0,
        yaw,
        alive: true,
        parryActiveTimer: 0,
        parryLockoutTimer: 0,
        parryHitThisWindow: false,
        dashCooldownTimer: 0,
        dashBurstTimer: 0,
        eliminations: 0,
      });

      this.aiBrains.push(createAiBrain(i, this.rng));
    }
  }

  public getHudOrbSpeed(): number {
    return Math.round(this.orbSpeed * ORB_HUD_SPEED_SCALE);
  }

  public getTopHudOrbSpeed(): number {
    return Math.round(this.topOrbSpeed * ORB_HUD_SPEED_SCALE);
  }

  public step(dt: number, playerInput: PlayerInputState): void {
    this.events.length = 0;
    this.simTime += dt;

    if (this.clashActiveTimer > 0) {
      this.clashActiveTimer = Math.max(0, this.clashActiveTimer - dt);
      if (this.clashActiveTimer === 0 && this.simTime - this.lastParryTime > CLASH_WINDOW_SEC) {
        this.clashCount = 0;
      }
    }

    if (this.phase === 'ended') {
      return;
    }

    if (this.phase === 'countdown') {
      this.countdownTimer -= dt;
      // Allow cursors to position slightly during countdown
      this.updateAllCursors(dt, playerInput);
      if (this.countdownTimer <= 0) {
        this.countdownTimer = 0;
        this.phase = 'active';
        this.launchOrbFromCenter();
      }
      return;
    }

    this.updateAllCursors(dt, playerInput);

    if (this.orbRelaunchTimer > 0) {
      this.orbRelaunchTimer -= dt;
      if (this.orbRelaunchTimer <= 0) {
        this.orbRelaunchTimer = 0;
        this.launchOrbFromCenter();
      }
      return;
    }

    this.stepOrb(dt, playerInput);
  }

  private launchOrbFromCenter(): void {
    const target = this.pickRandomAliveCursor(-1);
    if (!target) return;
    this.orbX = 0;
    this.orbZ = 0;
    this.prevOrbX = 0;
    this.prevOrbZ = 0;
    this.orbTargetId = target.id;
    this.orbSpeed = Math.max(ORB_START_SPEED, Math.min(this.orbSpeed, ORB_MAX_SPEED));
    const dx = target.x;
    const dz = target.z;
    const len = Math.hypot(dx, dz) || 1;
    this.orbVx = (dx / len) * this.orbSpeed;
    this.orbVz = (dz / len) * this.orbSpeed;
    this.curveTimer = 0;
    this.curveSign = 0;
  }

  private pickRandomAliveCursor(excludeId: number): CursorState | null {
    let count = 0;
    for (let i = 0; i < this.cursors.length; i++) {
      const c = this.cursors[i];
      if (c.alive && c.id !== excludeId) count++;
    }
    if (count === 0) return null;
    let pick = this.rng.int(0, count - 1);
    for (let i = 0; i < this.cursors.length; i++) {
      const c = this.cursors[i];
      if (c.alive && c.id !== excludeId) {
        if (pick === 0) return c;
        pick--;
      }
    }
    return null;
  }

  private updateAllCursors(dt: number, playerInput: PlayerInputState): void {
    for (let i = 0; i < this.cursors.length; i++) {
      const c = this.cursors[i];
      if (!c.alive) continue;

      if (c.parryActiveTimer > 0) {
        c.parryActiveTimer -= dt;
        if (c.parryActiveTimer <= 0) {
          c.parryActiveTimer = 0;
          if (!c.parryHitThisWindow) {
            c.parryLockoutTimer = PARRY_WHIFF_LOCKOUT_SEC;
            this.events.push({ type: 'whiff', cursorId: c.id, x: c.x, z: c.z });
          }
        }
      }

      if (c.parryLockoutTimer > 0) {
        c.parryLockoutTimer = Math.max(0, c.parryLockoutTimer - dt);
      }

      if (c.dashCooldownTimer > 0) {
        c.dashCooldownTimer = Math.max(0, c.dashCooldownTimer - dt);
      }
      if (c.dashBurstTimer > 0) {
        c.dashBurstTimer = Math.max(0, c.dashBurstTimer - dt);
      }

      let moveX = 0;
      let moveZ = 0;
      let aimX = Math.sin(c.yaw);
      let aimZ = Math.cos(c.yaw);
      let parryPressed = false;
      let dashPressed = false;

      if (c.isPlayer) {
        if (playerInput.targetX !== null && playerInput.targetZ !== null) {
          const dx = playerInput.targetX - c.x;
          const dz = playerInput.targetZ - c.z;
          const dist = Math.hypot(dx, dz);
          if (dist > 0.12) {
            const gain = Math.min(1, dist / 1.25);
            moveX = (dx / dist) * gain;
            moveZ = (dz / dist) * gain;
          }
        } else {
          moveX = playerInput.moveX;
          moveZ = playerInput.moveZ;
        }
        const mLen = Math.hypot(moveX, moveZ);
        if (mLen > 1) {
          moveX /= mLen;
          moveZ /= mLen;
        }
        aimX = playerInput.aimX;
        aimZ = playerInput.aimZ;
        parryPressed = playerInput.parryPressed;
        dashPressed = playerInput.dashPressed;
      } else {
        stepAiRival(
          c,
          this.aiBrains[i],
          this.cursors,
          this.orbX,
          this.orbZ,
          this.orbSpeed,
          this.orbTargetId,
          dt,
          this.rng,
          this.aiCmd,
        );
        moveX = this.aiCmd.moveX;
        moveZ = this.aiCmd.moveZ;
        aimX = this.aiCmd.aimX;
        aimZ = this.aiCmd.aimZ;
        parryPressed = this.aiCmd.parryPressed;
        dashPressed = this.aiCmd.dashPressed;
      }

      // Parry trigger
      if (
        this.phase === 'active' &&
        parryPressed &&
        c.parryActiveTimer <= 0 &&
        c.parryLockoutTimer <= 0
      ) {
        c.parryActiveTimer = PARRY_ACTIVE_SEC;
        c.parryHitThisWindow = false;
      }

      // Blink Dash trigger
      if (this.phase === 'active' && dashPressed && c.dashCooldownTimer <= 0) {
        let dirX = moveX;
        let dirZ = moveZ;
        const dLen = Math.hypot(dirX, dirZ);
        if (dLen > 0.05) {
          dirX /= dLen;
          dirZ /= dLen;
        } else {
          const aLen = Math.hypot(aimX, aimZ);
          if (aLen > 0.05) {
            dirX = aimX / aLen;
            dirZ = aimZ / aLen;
          } else {
            dirX = Math.sin(c.yaw);
            dirZ = Math.cos(c.yaw);
          }
        }
        const fromX = c.x;
        const fromZ = c.z;
        c.x += dirX * DASH_DISTANCE;
        c.z += dirZ * DASH_DISTANCE;
        this.clampCursorToArena(c);
        c.dashCooldownTimer = DASH_COOLDOWN_SEC;
        c.dashBurstTimer = DASH_BURST_SEC;
        this.events.push({
          type: 'dash',
          cursorId: c.id,
          fromX,
          fromZ,
          toX: c.x,
          toZ: c.z,
        });
      }

      // Velocity integration
      const targetVx = moveX * CURSOR_MAX_SPEED;
      const targetVz = moveZ * CURSOR_MAX_SPEED;
      const blend = 1 - Math.exp(-CURSOR_DAMPING * dt);
      c.vx += (targetVx - c.vx) * Math.min(1, blend + CURSOR_ACCEL * dt * 0.01);
      c.vz += (targetVz - c.vz) * Math.min(1, blend + CURSOR_ACCEL * dt * 0.01);

      c.x += c.vx * dt;
      c.z += c.vz * dt;
      this.clampCursorToArena(c);

      // Update facing yaw
      if (Math.hypot(aimX, aimZ) > 0.05) {
        c.yaw = Math.atan2(aimX, aimZ);
      } else if (Math.hypot(c.vx, c.vz) > 0.3) {
        c.yaw = Math.atan2(c.vx, c.vz);
      }
    }
  }

  private clampCursorToArena(c: CursorState): void {
    const maxR = ARENA_RADIUS - CURSOR_BODY_RADIUS;
    const dist = Math.hypot(c.x, c.z);
    if (dist > maxR && dist > 1e-6) {
      const scale = maxR / dist;
      c.x *= scale;
      c.z *= scale;
    }
  }

  private stepOrb(dt: number, playerInput: PlayerInputState): void {
    let target = this.cursors[this.orbTargetId];
    if (!target || !target.alive) {
      const next = this.pickRandomAliveCursor(-1);
      if (!next) return;
      this.orbTargetId = next.id;
      target = next;
    }

    // Homing steering toward target
    const toX = target.x - this.orbX;
    const toZ = target.z - this.orbZ;
    const toDist = Math.hypot(toX, toZ);

    if (toDist > 1e-5) {
      const desiredDirX = toX / toDist;
      const desiredDirZ = toZ / toDist;

      let curLen = Math.hypot(this.orbVx, this.orbVz);
      let curDirX = curLen > 1e-5 ? this.orbVx / curLen : desiredDirX;
      let curDirZ = curLen > 1e-5 ? this.orbVz / curLen : desiredDirZ;

      const closeBoost = toDist < 4.5 ? 2.8 : 1.0;
      const turnAlpha = Math.min(
        1,
        ORB_TURN_RATE * closeBoost * dt * (1 + this.orbSpeed / 28),
      );
      curDirX += (desiredDirX - curDirX) * turnAlpha;
      curDirZ += (desiredDirZ - curDirZ) * turnAlpha;

      // Apply curved acceleration arc during first 0.45 s after deflection
      if (this.curveTimer > 0) {
        this.curveTimer = Math.max(0, this.curveTimer - dt);
        const perpX = -desiredDirZ;
        const perpZ = desiredDirX;
        const curveScale = (this.curveTimer / CURVE_DURATION_SEC) * CURVE_STRENGTH * dt;
        curDirX += perpX * this.curveSign * curveScale * 0.25;
        curDirZ += perpZ * this.curveSign * curveScale * 0.25;
      }

      const norm = Math.hypot(curDirX, curDirZ) || 1;
      this.orbVx = (curDirX / norm) * this.orbSpeed;
      this.orbVz = (curDirZ / norm) * this.orbSpeed;
    }

    this.prevOrbX = this.orbX;
    this.prevOrbZ = this.orbZ;
    this.orbX += this.orbVx * dt;
    this.orbZ += this.orbVz * dt;

    // Swept segment-vs-sphere check against current target
    const { dist } = closestPointOnSegmentXZ(
      this.prevOrbX,
      this.prevOrbZ,
      this.orbX,
      this.orbZ,
      target.x,
      target.z,
    );

    if (target.parryActiveTimer > 0 && dist <= PARRY_RADIUS + ORB_RADIUS) {
      this.resolveParry(target, dist, playerInput);
      return;
    }

    if (dist <= CURSOR_BODY_RADIUS + ORB_RADIUS) {
      this.resolveElimination(target);
    }
  }

  private resolveParry(
    parrier: CursorState,
    hitDist: number,
    playerInput: PlayerInputState,
  ): void {
    const isPerfect = hitDist <= PERFECT_PARRY_RADIUS;

    // Clash Standoff check
    if (
      this.lastParryTime >= 0 &&
      this.lastParrierId !== parrier.id &&
      this.simTime - this.lastParryTime < CLASH_WINDOW_SEC
    ) {
      const prevParrier = this.cursors[this.lastParrierId];
      if (prevParrier && prevParrier.alive) {
        const pairDist = Math.hypot(parrier.x - prevParrier.x, parrier.z - prevParrier.z);
        if (pairDist < CLASH_DISTANCE_THRESHOLD) {
          this.clashCount = this.clashCount === 0 ? 2 : this.clashCount + 1;
          this.clashActiveTimer = 0.7;
          if (this.clashCount > this.bestClashCombo) {
            this.bestClashCombo = this.clashCount;
          }
          this.events.push({
            type: 'clashTick',
            count: this.clashCount,
            x: this.orbX,
            z: this.orbZ,
            speed: this.orbSpeed,
          });
        } else {
          this.clashCount = 0;
        }
      }
    } else {
      this.clashCount = 0;
    }

    this.lastParryTime = this.simTime;
    this.lastParrierId = parrier.id;

    // Instant 0 s cooldown reset on parry success
    parrier.parryActiveTimer = 0;
    parrier.parryLockoutTimer = 0;
    parrier.parryHitThisWindow = true;

    // Speed ramp
    const mult = isPerfect ? ORB_DEFLECT_MULT * ORB_PERFECT_MULT : ORB_DEFLECT_MULT;
    this.orbSpeed = Math.min(ORB_MAX_SPEED, this.orbSpeed * mult);
    if (this.orbSpeed > this.topOrbSpeed) {
      this.topOrbSpeed = this.orbSpeed;
    }

    // Directional cone retargeting
    const nextTarget = this.pickDirectionalTarget(parrier, playerInput);
    if (!nextTarget) return;

    this.orbTargetId = nextTarget.id;

    const dirX = nextTarget.x - parrier.x;
    const dirZ = nextTarget.z - parrier.z;
    const dirLen = Math.hypot(dirX, dirZ) || 1;
    const ndx = dirX / dirLen;
    const ndz = dirZ / dirLen;

    // Lateral curve based on parrier velocity perpendicular to new target direction
    const perpX = -ndz;
    const perpZ = ndx;
    const lateralSpeed = parrier.vx * perpX + parrier.vz * perpZ;
    if (Math.abs(lateralSpeed) > 2.0) {
      this.curveTimer = CURVE_DURATION_SEC;
      this.curveSign = lateralSpeed > 0 ? 1 : -1;
    } else {
      this.curveTimer = 0;
      this.curveSign = 0;
    }

    // Push orb cleanly outside parry rim toward next target
    this.orbX = parrier.x + ndx * (PARRY_RADIUS + ORB_RADIUS + 0.12);
    this.orbZ = parrier.z + ndz * (PARRY_RADIUS + ORB_RADIUS + 0.12);
    this.prevOrbX = this.orbX;
    this.prevOrbZ = this.orbZ;
    this.orbVx = ndx * this.orbSpeed;
    this.orbVz = ndz * this.orbSpeed;

    this.events.push({
      type: 'parry',
      cursorId: parrier.id,
      x: parrier.x,
      z: parrier.z,
      speed: this.orbSpeed,
      perfect: isPerfect,
    });
    if (isPerfect) {
      this.events.push({
        type: 'perfectParry',
        cursorId: parrier.id,
        x: parrier.x,
        z: parrier.z,
        speed: this.orbSpeed,
      });
    }
  }

  private pickDirectionalTarget(
    parrier: CursorState,
    playerInput: PlayerInputState,
  ): CursorState | null {
    let aimX = Math.sin(parrier.yaw);
    let aimZ = Math.cos(parrier.yaw);
    if (parrier.isPlayer && Math.hypot(playerInput.aimX, playerInput.aimZ) > 0.05) {
      const len = Math.hypot(playerInput.aimX, playerInput.aimZ);
      aimX = playerInput.aimX / len;
      aimZ = playerInput.aimZ / len;
    }

    let best: CursorState | null = null;
    let bestScore = -Infinity;

    for (let i = 0; i < this.cursors.length; i++) {
      const c = this.cursors[i];
      if (!c.alive || c.id === parrier.id) continue;
      const dx = c.x - parrier.x;
      const dz = c.z - parrier.z;
      const dist = Math.hypot(dx, dz) || 1;
      const dot = (dx / dist) * aimX + (dz / dist) * aimZ;
      // Favor targets inside aim cone; tie-break slightly toward closer targets
      const score = dot * 2.0 - dist * 0.02 + this.rng.next() * 0.05;
      if (score > bestScore) {
        bestScore = score;
        best = c;
      }
    }
    return best;
  }

  private resolveElimination(victim: CursorState): void {
    victim.alive = false;
    this.aliveCount--;

    const killerId =
      this.lastParrierId >= 0 && this.lastParrierId !== victim.id
        ? this.lastParrierId
        : -1;
    if (killerId >= 0 && this.cursors[killerId]) {
      this.cursors[killerId].eliminations++;
    }

    this.events.push({
      type: 'eliminated',
      victimId: victim.id,
      killerId,
      x: victim.x,
      z: victim.z,
      color: victim.color,
    });

    this.clashCount = 0;
    this.clashActiveTimer = 0;
    this.lastParryTime = -1;
    this.lastParrierId = -1;

    if (this.aliveCount <= 1) {
      this.phase = 'ended';
      let winner = -1;
      for (let i = 0; i < this.cursors.length; i++) {
        if (this.cursors[i].alive) {
          winner = this.cursors[i].id;
          break;
        }
      }
      this.winnerId = winner;
      this.events.push({ type: 'roundEnd', winnerId: winner });
      return;
    }

    // Re-drop orb at center after brief pause, keeping a lively minimum speed
    this.orbX = 0;
    this.orbZ = 0;
    this.prevOrbX = 0;
    this.prevOrbZ = 0;
    this.orbVx = 0;
    this.orbVz = 0;
    this.orbSpeed = Math.max(ORB_START_SPEED * 1.15, this.orbSpeed * 0.65);
    this.orbTargetId = -1;
    this.orbRelaunchTimer = RELAUNCH_DELAY_SEC;
  }
}
