import { PHYSICS, type PhysicsConfig } from '../data/physics';

export interface PlayerInput {
  jumpDown: boolean;
  jumpUp: boolean;
  jumpHeld: boolean;
  slamDown: boolean;
}

const SUPPORT_EPSILON = 1e-6;
const TIMER_EPSILON = 1e-6;
const BOOST_SNAP_EPSILON = 1e-4;

/**
 * Pure player simulation for Desktop Dash.
 *
 * The game is a reactive variable-jump runner: pressing jump starts a jump,
 * releasing early cuts its upward velocity, and one mid-air jump is available
 * per airtime. Slam is an airborne fast-fall trigger. Holding jump never
 * chains automatic jumps on landing.
 *
 * Phase 1 also exposes the seams Phase 2 obstacles need:
 * - `applyImpulse(dvx, dvy, overrideVy)` for springs, boost ramps and bumpers.
 * - `boostVx` horizontal bonus with exponential drag.
 * - `slamming` / `justSlammed` for Slam Super-Bounces and breakable tiles.
 */
export class PlayerSim {
  prevX = 0;
  prevY = 0;
  x = 0;
  y = 0;
  vy = 0;
  boostVx = 0;
  private baseRunSpeed: number = PHYSICS.runSpeed;
  grounded = true;
  airJumpsLeft = 1;
  jumpCutApplied = false;
  coyoteTimer: number = PHYSICS.coyoteTime;
  bufferTimer = 0;
  slamming = false;
  justSlammed = false;

  constructor(private readonly config: PhysicsConfig = PHYSICS) {
    this.reset();
  }

  get halfWidth(): number {
    return this.config.playerWidth / 2;
  }

  get halfHeight(): number {
    return this.config.playerHeight / 2;
  }

  get vx(): number {
    return this.baseRunSpeed + this.boostVx;
  }

  setBaseRunSpeed(speed: number): void {
    if (Number.isFinite(speed) && speed >= 0) {
      this.baseRunSpeed = speed;
    }
  }

  snapPosition(x: number, y: number): void {
    this.x = x;
    this.y = y;
    this.prevX = x;
    this.prevY = y;
  }

  reset(): void {
    this.x = 0;
    this.prevX = 0;
    this.y = this.halfHeight;
    this.prevY = this.y;
    this.vy = 0;
    this.boostVx = 0;
    this.baseRunSpeed = this.config.runSpeed;
    this.grounded = true;
    this.airJumpsLeft = 1;
    this.jumpCutApplied = false;
    this.coyoteTimer = this.config.coyoteTime;
    this.bufferTimer = 0;
    this.slamming = false;
    this.justSlammed = false;
  }

  /**
   * External velocity change for Phase 2 springs, boost ramps and bumpers.
   * `dvx` is added to the decaying horizontal boost. `dvy` is added to `vy`
   * by default; with `overrideVy = true` it replaces `vy`, allowing a clean
   * spring launch even while mid-Slam.
   */
  applyImpulse(dvx: number, dvy: number, overrideVy = false): void {
    if (!Number.isFinite(dvx) || !Number.isFinite(dvy)) return;
    this.boostVx += dvx;
    this.vy = overrideVy ? dvy : this.vy + dvy;

    if (dvy > 0) {
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpCutApplied = true;
      this.slamming = false;
    }
  }

  step(dt: number, input: PlayerInput, groundY: number | null): void {
    this.stepKinematics(dt, input, groundY, false);

    if (groundY !== null && this.y - this.halfHeight <= groundY && this.vy <= 0) {
      this.resolveLanding(groundY, input);
    } else if (groundY === null || this.y - this.halfHeight > groundY) {
      this.grounded = false;
    }
    this.tickTimers(dt);
  }

  /**
   * Advances horizontal/vertical kinematics without resolving terrain landing.
   * Used directly by CourseSim for multi-platform swept collision resolution.
   * When `preservePrev` is true, `prevX`/`prevY` are kept as-is (e.g. captured
   * before moving-platform carry) so render interpolation stays smooth.
   */
  stepKinematics(
    dt: number,
    input: PlayerInput,
    supportHintY: number | null,
    preservePrev = false,
  ): void {
    const c = this.config;

    if (!preservePrev) {
      this.prevX = this.x;
      this.prevY = this.y;
    }
    this.justSlammed = false;

    // Support check at the top of the step. Losing support starts the exact
    // coyote window on this step; while supported it stays refreshed.
    if (this.grounded) {
      const supported =
        supportHintY !== null && this.y - this.halfHeight <= supportHintY + SUPPORT_EPSILON;
      if (supported) {
        this.coyoteTimer = c.coyoteTime;
      } else {
        this.grounded = false;
        this.coyoteTimer = c.coyoteTime;
      }
    }

    if (input.jumpDown) {
      this.bufferTimer = c.jumpBufferTime;
    }

    // Resolve a jump from the current press or an earlier buffered press.
    if (this.bufferTimer > 0) {
      let jumped = false;
      if (this.grounded || this.coyoteTimer > 0) {
        this.triggerGroundJump();
        jumped = true;
      } else if (this.airJumpsLeft > 0) {
        const nearGround =
          this.vy <= 0 &&
          supportHintY !== null &&
          this.timeToTouchdown(supportHintY) <= c.nearGroundWindow;
        if (!nearGround) {
          this.triggerAirJump();
          jumped = true;
        }
        // Otherwise keep the buffer and land into the ground jump instead of
        // spending the air jump just above the floor.
      }

      if (jumped && !input.jumpHeld) {
        this.vy *= c.jumpCutMultiplier;
        this.jumpCutApplied = true;
      }
    }

    // Slam overrides vertical speed while airborne and never touches airJumpsLeft.
    if (input.slamDown && !this.grounded) {
      this.vy = Math.min(this.vy, c.slamVelocity);
      this.slamming = true;
    }

    if (input.jumpUp && !input.jumpHeld && this.vy > 0 && !this.jumpCutApplied) {
      this.vy *= c.jumpCutMultiplier;
      this.jumpCutApplied = true;
    }

    this.x += (this.baseRunSpeed + this.boostVx) * dt;
    this.boostVx *= Math.exp(-c.boostDrag * dt);
    if (Math.abs(this.boostVx) < BOOST_SNAP_EPSILON) {
      this.boostVx = 0;
    }

    this.vy += c.gravity * dt;
    this.y += this.vy * dt;
  }

  tickTimers(dt: number): void {
    this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    if (this.coyoteTimer <= TIMER_EPSILON) {
      this.coyoteTimer = 0;
    }
    this.bufferTimer = Math.max(0, this.bufferTimer - dt);
    if (this.bufferTimer <= TIMER_EPSILON) {
      this.bufferTimer = 0;
    }
  }

  resolveLanding(surfaceY: number, input: PlayerInput): void {
    const c = this.config;
    this.y = surfaceY + this.halfHeight;
    this.vy = 0;
    this.grounded = true;
    this.airJumpsLeft = 1;
    this.jumpCutApplied = false;
    this.coyoteTimer = c.coyoteTime;

    if (this.slamming) {
      this.justSlammed = true;
      this.slamming = false;
    }

    if (this.bufferTimer > 0) {
      this.triggerGroundJump();
      if (!input.jumpHeld) {
        this.vy *= c.jumpCutMultiplier;
        this.jumpCutApplied = true;
      }
    }
  }

  clampCeiling(ceilingBottomY: number): void {
    this.y = ceilingBottomY - this.halfHeight;
    this.vy = Math.min(this.vy, 0);
  }

  private triggerGroundJump(): void {
    const c = this.config;
    this.vy = c.jumpVelocity;
    this.grounded = false;
    this.coyoteTimer = 0;
    this.bufferTimer = 0;
    this.jumpCutApplied = false;
    this.slamming = false;
  }

  private triggerAirJump(): void {
    const c = this.config;
    this.vy = c.doubleJumpVelocity;
    this.airJumpsLeft -= 1;
    this.bufferTimer = 0;
    this.jumpCutApplied = false;
    this.slamming = false;
  }

  private timeToTouchdown(groundY: number): number {
    const targetY = groundY + this.halfHeight;
    const height = this.y - targetY;
    if (height <= 0) return 0;

    const g = -this.config.gravity;
    if (g <= 0) return Number.POSITIVE_INFINITY;

    const downwardSpeed = Math.max(0, -this.vy);
    return (
      (-downwardSpeed + Math.sqrt(downwardSpeed * downwardSpeed + 2 * g * height)) / g
    );
  }
}
