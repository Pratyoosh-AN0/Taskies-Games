import { PHYSICS, type PhysicsConfig } from '../data/physics';
import { WORLD, type WorldConfig } from '../data/world';

const WALL_EPSILON = 1e-6;

/**
 * Pure ball simulation for Desk Golf Phase 1.
 *
 * The ball rolls on a flat felt rectangle, slows at a constant rate, bounces
 * off the axis-aligned walls (keeping a fixed fraction of its speed) and is
 * captured by the cup when it arrives close enough and slowly enough. Because
 * the Phase 1 course is an axis-aligned rectangle, wall collision is an exact
 * clamp-and-reflect, so the ball can never pass through a wall at any speed.
 */
export class GolfSim {
  prevX = 0;
  prevZ = 0;
  x = 0;
  z = 0;
  vx = 0;
  vz = 0;
  moving = false;
  holed = false;

  constructor(
    private readonly config: PhysicsConfig = PHYSICS,
    private readonly world: WorldConfig = WORLD,
  ) {
    this.reset();
  }

  get speed(): number {
    return Math.hypot(this.vx, this.vz);
  }

  reset(): void {
    this.x = this.world.tee.x;
    this.z = this.world.tee.z;
    this.prevX = this.x;
    this.prevZ = this.z;
    this.vx = 0;
    this.vz = 0;
    this.moving = false;
    this.holed = false;
  }

  /**
   * Launch the ball in a direction at a given speed. The direction is
   * normalized, and the speed is clamped to the configured maximum. A holed
   * ball cannot be shot again until reset.
   */
  shoot(dirX: number, dirZ: number, speed: number): void {
    if (this.holed) return;
    const length = Math.hypot(dirX, dirZ);
    if (!Number.isFinite(length) || length <= 0) return;

    const clamped = Math.max(0, Math.min(this.config.maxLaunchSpeed, speed));
    if (clamped <= 0) return;

    this.vx = (dirX / length) * clamped;
    this.vz = (dirZ / length) * clamped;
    this.moving = true;
  }

  step(dt: number): void {
    if (this.holed || !this.moving) return;

    const c = this.config;
    const w = this.world;
    const radius = c.ballRadius;

    this.prevX = this.x;
    this.prevZ = this.z;

    this.x += this.vx * dt;
    this.z += this.vz * dt;

    const minX = -w.halfWidth + radius;
    const maxX = w.halfWidth - radius;
    const minZ = -w.halfDepth + radius;
    const maxZ = w.halfDepth - radius;

    if (this.x < minX) {
      this.x = minX;
      if (this.vx < 0) this.vx = -this.vx * c.wallBounceRestitution;
    } else if (this.x > maxX) {
      this.x = maxX;
      if (this.vx > 0) this.vx = -this.vx * c.wallBounceRestitution;
    }

    if (this.z < minZ) {
      this.z = minZ;
      if (this.vz < 0) this.vz = -this.vz * c.wallBounceRestitution;
    } else if (this.z > maxZ) {
      this.z = maxZ;
      if (this.vz > 0) this.vz = -this.vz * c.wallBounceRestitution;
    }

    let speed = Math.hypot(this.vx, this.vz);
    if (speed > 0) {
      const nextSpeed = Math.max(0, speed - c.rollingSlowdown * dt);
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

    if (speed < c.stopSpeed) {
      this.vx = 0;
      this.vz = 0;
      speed = 0;
      this.moving = false;
    }

    if (!this.holed) {
      const dx = this.x - w.cup.x;
      const dz = this.z - w.cup.z;
      const distance = Math.hypot(dx, dz);
      if (distance < c.holeCaptureRadius - WALL_EPSILON && speed < c.holeCaptureSpeed) {
        this.holed = true;
        this.x = w.cup.x;
        this.z = w.cup.z;
        this.vx = 0;
        this.vz = 0;
        this.moving = false;
      }
    }
  }
}
