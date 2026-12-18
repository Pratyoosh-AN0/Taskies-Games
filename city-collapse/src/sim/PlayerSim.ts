import { LOT_BOUNDS } from '../data/buildings';
import { MaterialId } from '../data/materials';
import { PLAYER } from '../data/physics';
import { getToolSpec, type ToolId } from '../data/tools';
import type { VoxelGrid } from './VoxelGrid';

export interface RaycastHit {
  hit: boolean;
  x: number;
  y: number;
  z: number;
  dist: number;
  buildingIndex: number;
}

export interface RocketState {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  ageSec: number;
  damage: number;
  radius: number;
}

const MAX_ROCKETS = 16;

export class PlayerSim {
  x = 0;
  y = 0;
  z = 10;
  vy = 0;
  yaw = 0;
  pitch = 0;
  grounded = true;
  toolId: ToolId = 'sledgehammer';
  cooldown = 0;
  charging = false;
  chargeSec = 0;
  streamingFlame = false;

  salvoRemaining = 0;
  private salvoTimer = 0;
  private salvoDamage = 40;
  private salvoRadius = 2.0;
  private salvoSpeed = 28;
  private salvoSpreadIndex = 0;

  readonly rockets: RocketState[] = Array.from({ length: MAX_ROCKETS }, () => ({
    active: false,
    x: 0,
    y: 0,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    ageSec: 0,
    damage: 40,
    radius: 2.5,
  }));

  get rocket(): RocketState {
    return this.rockets[0];
  }

  get activeRocketCount(): number {
    let n = 0;
    for (let i = 0; i < MAX_ROCKETS; i += 1) {
      if (this.rockets[i].active) n += 1;
    }
    return n;
  }

  private readonly rayHit: RaycastHit = {
    hit: false,
    x: 0,
    y: 0,
    z: 0,
    dist: 0,
    buildingIndex: -1,
  };

  reset(x: number, y: number, z: number, yaw: number, pitch: number): void {
    this.x = x;
    this.y = y;
    this.z = z;
    this.vy = 0;
    this.yaw = yaw;
    this.pitch = pitch;
    this.grounded = true;
    this.cooldown = 0;
    this.cancelActiveActions();
    for (let i = 0; i < MAX_ROCKETS; i += 1) {
      this.rockets[i].active = false;
    }
  }

  cancelActiveActions(): void {
    this.charging = false;
    this.chargeSec = 0;
    this.streamingFlame = false;
    this.salvoRemaining = 0;
    this.salvoTimer = 0;
  }

  beginCharge(): void {
    const spec = getToolSpec(this.toolId);
    if (spec.chargeMaxSec <= 0 || this.cooldown > 0) return;
    this.charging = true;
    this.chargeSec = 0;
  }

  stepCharge(dt: number): void {
    if (!this.charging) return;
    const spec = getToolSpec(this.toolId);
    if (spec.chargeMaxSec <= 0) {
      this.charging = false;
      this.chargeSec = 0;
      return;
    }
    this.chargeSec = Math.min(spec.chargeMaxSec, this.chargeSec + dt);
  }

  getChargeNorm(): number {
    const spec = getToolSpec(this.toolId);
    if (!this.charging || spec.chargeMaxSec <= 0) return 0;
    return Math.max(0, Math.min(1, this.chargeSec / spec.chargeMaxSec));
  }

  releaseCharge(): number {
    const norm = this.getChargeNorm();
    this.charging = false;
    this.chargeSec = 0;
    return norm;
  }

  cancelCharge(): void {
    this.charging = false;
    this.chargeSec = 0;
  }

  get eyeY(): number {
    return this.y + PLAYER.eyeHeight;
  }

  stepMove(
    dt: number,
    moveForward: number,
    moveRight: number,
    jumpPressed: boolean,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number = buildings.length,
  ): void {
    if (this.cooldown > 0) {
      this.cooldown = Math.max(0, this.cooldown - dt);
    }

    const sinY = Math.sin(this.yaw);
    const cosY = Math.cos(this.yaw);
    // Forward is (-sin(yaw), -cos(yaw)); Right is (cos(yaw), -sin(yaw))
    let wishX = -sinY * moveForward + cosY * moveRight;
    let wishZ = -cosY * moveForward - sinY * moveRight;
    const len = Math.hypot(wishX, wishZ);
    if (len > 1e-4) {
      wishX = (wishX / len) * PLAYER.moveSpeed;
      wishZ = (wishZ / len) * PLAYER.moveSpeed;
    }

    // Horizontal move with per-axis voxel collision
    const nextX = Math.max(LOT_BOUNDS.minX, Math.min(LOT_BOUNDS.maxX, this.x + wishX * dt));
    if (!this.collidesAt(nextX, this.y, this.z, buildings, activeBuildingCount)) {
      this.x = nextX;
    }

    const nextZ = Math.max(LOT_BOUNDS.minZ, Math.min(LOT_BOUNDS.maxZ, this.z + wishZ * dt));
    if (!this.collidesAt(this.x, this.y, nextZ, buildings, activeBuildingCount)) {
      this.z = nextZ;
    }

    if (jumpPressed && this.grounded) {
      this.vy = PLAYER.jumpSpeed;
      this.grounded = false;
    }

    this.vy += PLAYER.gravity * dt;
    this.y += this.vy * dt;
    if (this.y <= 0) {
      this.y = 0;
      this.vy = 0;
      this.grounded = true;
    }
  }

  raycastBuildings(
    maxDist: number,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number = buildings.length,
  ): RaycastHit {
    const cosP = Math.cos(this.pitch);
    const dx = -Math.sin(this.yaw) * cosP;
    const dy = Math.sin(this.pitch);
    const dz = -Math.cos(this.yaw) * cosP;

    const ox = this.x;
    const oy = this.eyeY;
    const oz = this.z;

    this.rayHit.hit = false;
    this.rayHit.dist = maxDist;
    this.rayHit.buildingIndex = -1;

    // Step ray at 0.35 u increments (fast, zero-alloc, exact grid lookup)
    const step = 0.35;
    const steps = Math.ceil(maxDist / step);
    for (let i = 1; i <= steps; i += 1) {
      const t = Math.min(maxDist, i * step);
      const wx = ox + dx * t;
      const wy = oy + dy * t;
      const wz = oz + dz * t;
      if (wy < 0) {
        this.rayHit.hit = true;
        this.rayHit.x = wx;
        this.rayHit.y = 0;
        this.rayHit.z = wz;
        this.rayHit.dist = t;
        this.rayHit.buildingIndex = -1;
        return this.rayHit;
      }

      for (let b = 0; b < activeBuildingCount; b += 1) {
        const g = buildings[b];
        if (wx < g.minX || wx >= g.maxX || wy < g.minY || wy >= g.maxY || wz < g.minZ || wz >= g.maxZ) {
          continue;
        }
        const lx = g.worldToLocalX(wx);
        const ly = g.worldToLocalY(wy);
        const lz = g.worldToLocalZ(wz);
        if (g.material[g.cellIndex(lx, ly, lz)] !== MaterialId.AIR) {
          this.rayHit.hit = true;
          this.rayHit.x = wx;
          this.rayHit.y = wy;
          this.rayHit.z = wz;
          this.rayHit.dist = t;
          this.rayHit.buildingIndex = b;
          return this.rayHit;
        }
      }
    }

    return this.rayHit;
  }

  canFire(): boolean {
    return this.cooldown <= 0;
  }

  launchRocket(): boolean {
    const spec = getToolSpec(this.toolId);
    if (!spec.isProjectile) return false;
    const count = Math.max(1, spec.salvoCount);
    this.cooldown = spec.cooldownSec;

    if (count === 1) {
      return this.spawnSingleRocket(spec.projectileSpeed, spec.damage, spec.radius, 0, 0);
    }

    // Salvo: fire 1st missile immediately, queue remaining count - 1 staggered at 0.06s
    this.salvoSpreadIndex = 0;
    const launched = this.spawnSingleRocket(spec.projectileSpeed, spec.damage, spec.radius, -0.025, 0.01);
    this.salvoRemaining = count - 1;
    this.salvoTimer = 0.06;
    this.salvoDamage = spec.damage;
    this.salvoRadius = spec.radius;
    this.salvoSpeed = spec.projectileSpeed;
    this.salvoSpreadIndex = 1;
    return launched;
  }

  stepSalvo(dt: number): boolean {
    if (this.salvoRemaining <= 0) return false;
    this.salvoTimer -= dt;
    if (this.salvoTimer > 0) return false;

    const offsetsYaw = [-0.025, 0.025, -0.015, 0.015];
    const offsetsPitch = [0.01, 0.01, -0.015, 0.022];
    const idx = this.salvoSpreadIndex % 4;
    this.spawnSingleRocket(
      this.salvoSpeed,
      this.salvoDamage,
      this.salvoRadius,
      offsetsYaw[idx],
      offsetsPitch[idx],
    );
    this.salvoSpreadIndex += 1;
    this.salvoRemaining -= 1;
    this.salvoTimer = 0.06;
    return true;
  }

  private spawnSingleRocket(
    speed: number,
    damage: number,
    radius: number,
    yawOffset: number,
    pitchOffset: number,
  ): boolean {
    let slot: RocketState | null = null;
    for (let i = 0; i < MAX_ROCKETS; i += 1) {
      if (!this.rockets[i].active) {
        slot = this.rockets[i];
        break;
      }
    }
    if (!slot) return false;

    const yaw = this.yaw + yawOffset;
    const pitch = this.pitch + pitchOffset;
    const cosP = Math.cos(pitch);
    const dx = -Math.sin(yaw) * cosP;
    const dy = Math.sin(pitch);
    const dz = -Math.cos(yaw) * cosP;

    slot.active = true;
    slot.x = this.x + dx * 0.6;
    slot.y = this.eyeY + dy * 0.6;
    slot.z = this.z + dz * 0.6;
    slot.vx = dx * speed;
    slot.vy = dy * speed;
    slot.vz = dz * speed;
    slot.ageSec = 0;
    slot.damage = damage;
    slot.radius = radius;
    return true;
  }

  private collidesAt(
    wx: number,
    wy: number,
    wz: number,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number,
  ): boolean {
    const r = PLAYER.radius;
    const y0 = Math.floor(wy + 0.1);
    const y1 = Math.floor(wy + PLAYER.height);
    for (let b = 0; b < activeBuildingCount; b += 1) {
      const g = buildings[b];
      if (wx + r < g.minX || wx - r >= g.maxX || wz + r < g.minZ || wz - r >= g.maxZ) {
        continue;
      }
      const lx0 = Math.max(0, g.worldToLocalX(wx - r));
      const lx1 = Math.min(g.nx - 1, g.worldToLocalX(wx + r));
      const lz0 = Math.max(0, g.worldToLocalZ(wz - r));
      const lz1 = Math.min(g.nz - 1, g.worldToLocalZ(wz + r));
      const ly0 = Math.max(0, g.worldToLocalY(y0));
      const ly1 = Math.min(g.ny - 1, g.worldToLocalY(y1));

      for (let ly = ly0; ly <= ly1; ly += 1) {
        for (let lz = lz0; lz <= lz1; lz += 1) {
          for (let lx = lx0; lx <= lx1; lx += 1) {
            if (g.material[g.cellIndex(lx, ly, lz)] !== MaterialId.AIR) {
              return true;
            }
          }
        }
      }
    }
    return false;
  }
}
