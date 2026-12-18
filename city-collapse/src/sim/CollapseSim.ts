import { MAX_CASCADE_GENERATION } from '../data/city';
import { MATERIALS } from '../data/materials';
import { COLLAPSE, SOLVER } from '../data/physics';
import type { DetachedChunkData } from './StructureSim';
import type { VoxelGrid } from './VoxelGrid';

export interface ChunkSlot {
  readonly slotIndex: number;
  active: boolean;
  needsMeshUpload: boolean;
  sourceBuildingId: number;
  generation: number;
  cellCount: number;
  exposedCount: number;

  basePivotX: number;
  basePivotY: number;
  basePivotZ: number;
  posX: number;
  posY: number;
  posZ: number;
  velX: number;
  velY: number;
  velZ: number;

  quatX: number;
  quatY: number;
  quatZ: number;
  quatW: number;

  hasPivot: boolean;
  axisX: number;
  axisZ: number;
  angle: number;
  angVel: number;
  comDist: number;
  heightSpan: number;

  telegraphTimer: number;
  ageSec: number;
  totalActiveSec: number;
  stallTimer: number;
  impactEnergy: number;

  shattering: boolean;
  shatterTimer: number;
  shatterDuration: number;
  shatterMinWorldY: number;
  shatterMaxWorldY: number;
  toppleReported: boolean;

  readonly localX: Int16Array;
  readonly localY: Int16Array;
  readonly localZ: Int16Array;
  readonly matId: Uint8Array;

  readonly sampleX: Float32Array;
  readonly sampleY: Float32Array;
  readonly sampleZ: Float32Array;
  sampleCount: number;
}

export interface DebrisParticle {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  bounce: number;
  friction: number;
  scale: number;
  ageSec: number;
  sleeping: boolean;
  colorHex: number;
}

export interface CollapseCallbacks {
  onBuildingImpacted: (building: VoxelGrid, scoreGained: number, impactGeneration: number) => void;
  onChunkGroundCrash: (
    sourceBuildingId: number,
    x: number,
    y: number,
    z: number,
    cellCount: number,
    isTowerTopple: boolean,
  ) => void;
}

export class CollapseSim {
  readonly chunks: ChunkSlot[] = [];
  readonly debris: DebrisParticle[] = [];
  readonly debrisCap: number;
  readonly maxChunks: number;
  private debrisCursor = 0;
  activeChunkCount = 0;
  activeDebrisCount = 0;
  toppleCount = 0;

  constructor(debrisCap: number = COLLAPSE.debrisCapDesktop, isMobile = false) {
    this.debrisCap = debrisCap;
    this.maxChunks = isMobile ? SOLVER.chunkPoolMobile : SOLVER.chunkPoolCapacity;
    for (let i = 0; i < this.maxChunks; i += 1) {
      this.chunks.push({
        slotIndex: i,
        active: false,
        needsMeshUpload: false,
        sourceBuildingId: -1,
        generation: 0,
        cellCount: 0,
        exposedCount: 0,
        basePivotX: 0,
        basePivotY: 0,
        basePivotZ: 0,
        posX: 0,
        posY: 0,
        posZ: 0,
        velX: 0,
        velY: 0,
        velZ: 0,
        quatX: 0,
        quatY: 0,
        quatZ: 0,
        quatW: 1,
        hasPivot: false,
        axisX: 0,
        axisZ: 0,
        angle: 0,
        angVel: 0,
        comDist: 1,
        heightSpan: 1,
        telegraphTimer: 0,
        ageSec: 0,
        totalActiveSec: 0,
        stallTimer: 0,
        impactEnergy: 0,
        shattering: false,
        shatterTimer: 0,
        shatterDuration: COLLAPSE.shatterDurationSec,
        shatterMinWorldY: 0,
        shatterMaxWorldY: 1,
        toppleReported: false,
        localX: new Int16Array(SOLVER.maxCellsPerBuilding),
        localY: new Int16Array(SOLVER.maxCellsPerBuilding),
        localZ: new Int16Array(SOLVER.maxCellsPerBuilding),
        matId: new Uint8Array(SOLVER.maxCellsPerBuilding),
        sampleX: new Float32Array(16),
        sampleY: new Float32Array(16),
        sampleZ: new Float32Array(16),
        sampleCount: 0,
      });
    }

    for (let i = 0; i < this.debrisCap; i += 1) {
      this.debris.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        rz: 0,
        vrx: 0,
        vry: 0,
        vrz: 0,
        bounce: COLLAPSE.debrisBounce,
        friction: COLLAPSE.debrisFriction,
        scale: 0.72,
        ageSec: 0,
        sleeping: false,
        colorHex: 0xb7bdc2,
      });
    }
  }

  reset(): void {
    for (let i = 0; i < this.chunks.length; i += 1) {
      this.chunks[i].active = false;
      this.chunks[i].needsMeshUpload = false;
      this.chunks[i].shattering = false;
    }
    for (let i = 0; i < this.debris.length; i += 1) {
      this.debris[i].active = false;
    }
    this.debrisCursor = 0;
    this.activeChunkCount = 0;
    this.activeDebrisCount = 0;
    this.toppleCount = 0;
  }

  spawnChunk(
    data: DetachedChunkData,
    sourceBuildingId: number,
    generation: number,
    hasBlast = false,
    blastX = 0,
    blastY = 0,
    blastZ = 0,
    blastStrength = 0,
  ): boolean {
    let slot: ChunkSlot | null = null;
    for (let i = 0; i < this.chunks.length; i += 1) {
      if (!this.chunks[i].active) {
        slot = this.chunks[i];
        break;
      }
    }
    if (!slot) {
      const count = Math.min(data.exposedCount, 24);
      const px = Math.round(data.pivotX);
      const py = Math.round(data.pivotY);
      const pz = Math.round(data.pivotZ);
      for (let i = 0; i < count; i += 1) {
        this.spawnDebrisPiece(
          px + data.localX[i] + 0.5,
          py + data.localY[i] + 0.5,
          pz + data.localZ[i] + 0.5,
          ((i % 5) - 2) * 1.4,
          1.2,
          (((i * 3) % 5) - 2) * 1.4,
          MATERIALS[data.matId[i]].colorHex,
        );
      }
      return false;
    }

    slot.active = true;
    slot.needsMeshUpload = true;
    slot.sourceBuildingId = sourceBuildingId;
    slot.generation = generation;
    slot.cellCount = data.cellCount;
    slot.exposedCount = data.exposedCount;
    slot.shattering = false;
    slot.shatterTimer = 0;
    slot.shatterDuration = COLLAPSE.shatterDurationSec;
    slot.toppleReported = false;
    slot.totalActiveSec = 0;
    slot.stallTimer = 0;
    slot.impactEnergy = Math.max(
      14,
      data.cellCount * COLLAPSE.impactEnergyPerCell * Math.pow(COLLAPSE.impactDamageDecay, generation),
    );

    const px = Math.round(data.pivotX);
    const py = Math.round(data.pivotY);
    const pz = Math.round(data.pivotZ);
    slot.basePivotX = px;
    slot.basePivotY = py;
    slot.basePivotZ = pz;
    slot.posX = px;
    slot.posY = py;
    slot.posZ = pz;
    slot.velX = 0;
    slot.velY = 0;
    slot.velZ = 0;
    slot.quatX = 0;
    slot.quatY = 0;
    slot.quatZ = 0;
    slot.quatW = 1;
    slot.ageSec = 0;
    slot.angle = 0;
    slot.angVel = 0;

    let minLx = 9999;
    let maxLx = -9999;
    let minLy = 9999;
    let maxLy = -9999;
    let minLz = 9999;
    let maxLz = -9999;

    for (let i = 0; i < data.exposedCount; i += 1) {
      const lx = data.localX[i];
      const ly = data.localY[i];
      const lz = data.localZ[i];
      slot.localX[i] = lx;
      slot.localY[i] = ly;
      slot.localZ[i] = lz;
      slot.matId[i] = data.matId[i];
      if (lx < minLx) minLx = lx;
      if (lx > maxLx) maxLx = lx;
      if (ly < minLy) minLy = ly;
      if (ly > maxLy) maxLy = ly;
      if (lz < minLz) minLz = lz;
      if (lz > maxLz) maxLz = lz;
    }

    const spanY = Math.max(2, maxLy - minLy + 1);
    slot.heightSpan = spanY;
    slot.comDist = Math.max(2, Math.hypot(data.comX - px, data.comY - py, data.comZ - pz));

    if (data.leanX !== 0 || data.leanZ !== 0) {
      slot.hasPivot = true;
      slot.axisX = data.leanZ;
      slot.axisZ = -data.leanX;
      slot.telegraphTimer = COLLAPSE.telegraphSec;
    } else {
      slot.hasPivot = false;
      slot.axisX = (sourceBuildingId % 2 === 0 ? 1 : -1) * 0.7;
      slot.axisZ = 0.7;
      slot.telegraphTimer =
        data.cellCount <= COLLAPSE.smallFragmentMaxCells
          ? COLLAPSE.smallFragmentTelegraphSec
          : COLLAPSE.telegraphSec;

      if (hasBlast && data.cellCount <= COLLAPSE.smallFragmentMaxCells) {
        const dx = data.comX - blastX;
        const dy = data.comY - blastY;
        const dz = data.comZ - blastZ;
        const dist = Math.hypot(dx, dy, dz);
        const inv = dist > 0.05 ? 1 / dist : 0;
        const impulse = (COLLAPSE.blastImpulseScale * blastStrength) / (1 + dist * 0.35);
        slot.velX = dx * inv * impulse;
        slot.velY = Math.max(1.2, dy * inv * impulse * 0.7 + 2.2 * blastStrength);
        slot.velZ = dz * inv * impulse;
        slot.angVel = (COLLAPSE.blastSpinScale * blastStrength) / (1 + dist * 0.3);
        // Perpendicular spin axis to blast vector
        const ax = -dz * inv;
        const az = dx * inv;
        if (Math.hypot(ax, az) > 0.1) {
          slot.axisX = ax;
          slot.axisZ = az;
        }
      }
    }

    // 16 sample points across 4 height bands (35%, 55%, 75%, 95%) covering corners & mid-face centers
    const x0 = minLx + 0.5;
    const x1 = maxLx + 0.5;
    const z0 = minLz + 0.5;
    const z1 = maxLz + 0.5;
    const xm = (x0 + x1) * 0.5;
    const zm = (z0 + z1) * 0.5;
    const y1 = minLy + spanY * 0.35;
    const y2 = minLy + spanY * 0.55;
    const y3 = minLy + spanY * 0.75;
    const y4 = maxLy + 0.5;

    // Band 1 (35%) & Band 2 (55%): mid-face + leading corners
    slot.sampleX[0] = x0; slot.sampleY[0] = y1; slot.sampleZ[0] = zm;
    slot.sampleX[1] = x1; slot.sampleY[1] = y1; slot.sampleZ[1] = zm;
    slot.sampleX[2] = xm; slot.sampleY[2] = y1; slot.sampleZ[2] = z0;
    slot.sampleX[3] = xm; slot.sampleY[3] = y1; slot.sampleZ[3] = z1;

    slot.sampleX[4] = x0; slot.sampleY[4] = y2; slot.sampleZ[4] = z0;
    slot.sampleX[5] = x1; slot.sampleY[5] = y2; slot.sampleZ[5] = z1;
    slot.sampleX[6] = x1; slot.sampleY[6] = y2; slot.sampleZ[6] = zm;
    slot.sampleX[7] = x0; slot.sampleY[7] = y2; slot.sampleZ[7] = zm;

    // Band 3 (75%): mid-face + corners
    slot.sampleX[8] = x0; slot.sampleY[8] = y3; slot.sampleZ[8] = z1;
    slot.sampleX[9] = x1; slot.sampleY[9] = y3; slot.sampleZ[9] = z0;
    slot.sampleX[10] = x1; slot.sampleY[10] = y3; slot.sampleZ[10] = zm;
    slot.sampleX[11] = xm; slot.sampleY[11] = y3; slot.sampleZ[11] = z1;

    // Band 4 (95% top): 4 corners
    slot.sampleX[12] = x0; slot.sampleY[12] = y4; slot.sampleZ[12] = z0;
    slot.sampleX[13] = x1; slot.sampleY[13] = y4; slot.sampleZ[13] = z0;
    slot.sampleX[14] = x0; slot.sampleY[14] = y4; slot.sampleZ[14] = z1;
    slot.sampleX[15] = x1; slot.sampleY[15] = y4; slot.sampleZ[15] = z1;
    slot.sampleCount = 16;

    this.activeChunkCount += 1;
    return true;
  }

  spawnDebrisPiece(
    x: number,
    y: number,
    z: number,
    vx: number,
    vy: number,
    vz: number,
    colorHex: number,
  ): void {
    const idx = this.debrisCursor;
    const d = this.debris[idx];
    this.debrisCursor = (this.debrisCursor + 1) % this.debrisCap;
    if (!d.active) {
      this.activeDebrisCount += 1;
    }

    // Deterministic seeded variation per slot
    const h1 = ((idx * 73856093) ^ 0x9e3779b9) >>> 0;
    const h2 = ((idx * 19349663) ^ 0x85ebca6b) >>> 0;
    const u1 = (h1 & 255) / 255;
    const u2 = (h2 & 255) / 255;

    d.active = true;
    d.x = x;
    d.y = Math.max(0.36, y);
    d.z = z;
    d.vx = vx + (u1 - 0.5) * 1.8;
    d.vy = vy + u2 * 1.4;
    d.vz = vz + (u2 - 0.5) * 1.8;
    d.rx = u1 * Math.PI * 2;
    d.ry = u2 * Math.PI * 2;
    d.rz = ((u1 + u2) * Math.PI) % (Math.PI * 2);
    d.vrx = (u1 - 0.5) * 9.0;
    d.vry = (u2 - 0.5) * 9.0;
    d.vrz = ((u1 * 0.7 - 0.35)) * 9.0;
    d.bounce = COLLAPSE.debrisBounceMin + u1 * (COLLAPSE.debrisBounceMax - COLLAPSE.debrisBounceMin);
    d.friction = COLLAPSE.debrisFrictionMin + u2 * (COLLAPSE.debrisFrictionMax - COLLAPSE.debrisFrictionMin);
    d.scale = 0.68 + u1 * 0.16;
    d.ageSec = 0;
    d.sleeping = false;
    d.colorHex = colorHex;
  }

  step(
    dt: number,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number,
    cb: CollapseCallbacks,
  ): void {
    let activeCount = 0;
    for (let i = 0; i < this.chunks.length; i += 1) {
      const c = this.chunks[i];
      if (!c.active) continue;
      activeCount += 1;
      c.totalActiveSec += dt;

      if (c.shattering) {
        this.stepProgressiveShatter(c, dt);
        if (!c.active) {
          activeCount -= 1;
        }
        continue;
      }

      if (c.telegraphTimer > 0) {
        c.telegraphTimer = Math.max(0, c.telegraphTimer - dt);
        const phase = (COLLAPSE.telegraphSec - c.telegraphTimer) * 58;
        c.posX = c.basePivotX + Math.sin(phase) * COLLAPSE.telegraphShakeAmp;
        c.posZ = c.basePivotZ + Math.cos(phase * 1.3) * COLLAPSE.telegraphShakeAmp;
        if (c.telegraphTimer === 0 && c.hasPivot && c.angVel < COLLAPSE.minInitialAngVel) {
          c.angVel = COLLAPSE.minInitialAngVel;
        }
        continue;
      }

      c.posX = c.basePivotX;
      c.posZ = c.basePivotZ;
      c.ageSec += dt;

      if (c.hasPivot && c.angle < COLLAPSE.hingeReleaseAngleRad) {
        if (c.angVel < COLLAPSE.minInitialAngVel) {
          c.angVel = COLLAPSE.minInitialAngVel;
        }
        const sinTilt = Math.sin(c.angle + 0.18);
        const inertia = Math.max(12, (c.heightSpan * c.heightSpan) / 3);
        const alpha =
          ((COLLAPSE.toppleGravity * c.comDist * sinTilt) / inertia) * COLLAPSE.pivotTorqueScale;
        c.angVel += alpha * dt;
        c.angle += c.angVel * dt;
      } else {
        if (c.hasPivot) {
          this.releaseHinge(c);
        }
        c.velY -= COLLAPSE.toppleGravity * dt;
        c.basePivotX += c.velX * dt;
        c.basePivotY += c.velY * dt;
        c.basePivotZ += c.velZ * dt;
        c.posX = c.basePivotX;
        c.posY = c.basePivotY;
        c.posZ = c.basePivotZ;
        c.angVel = Math.max(c.angVel, COLLAPSE.freeFallSpinRadPerSec);
        c.angle += c.angVel * dt;
      }

      // Compute quaternion from axis-angle
      const half = c.angle * 0.5;
      const s = Math.sin(half);
      const axLen = Math.hypot(c.axisX, c.axisZ) || 1;
      c.quatX = (c.axisX / axLen) * s;
      c.quatY = 0;
      c.quatZ = (c.axisZ / axLen) * s;
      c.quatW = Math.cos(half);

      // Watchdog: track stall speed
      const tipSpeed = Math.hypot(c.velX, c.velY, c.velZ) + Math.abs(c.angVel) * c.comDist;
      if (tipSpeed < COLLAPSE.stallSpeedThreshold) {
        c.stallTimer += dt;
      } else {
        c.stallTimer = 0;
      }

      // Stage B (runs during both Stage A hinge and Stage B free-fall): continuous kinetic plow-through
      let hitGround = false;
      let carvedThisStep = 0;
      const qx = c.quatX;
      const qz = c.quatZ;
      const qw = c.quatW;
      const omegaX = (c.axisX / axLen) * c.angVel;
      const omegaZ = (c.axisZ / axLen) * c.angVel;

      for (let sIdx = 0; sIdx < c.sampleCount; sIdx += 1) {
        const lx = c.sampleX[sIdx];
        const ly = c.sampleY[sIdx];
        const lz = c.sampleZ[sIdx];

        const ix = qw * lx - qz * ly;
        const iy = qw * ly + qz * lx - qx * lz;
        const iz = qw * lz + qx * ly;
        const iw = -qx * lx - qz * lz;

        const rx = ix * qw + iw * -qx + iy * -qz;
        const ry = iy * qw + iz * -qx - ix * -qz;
        const rz = iz * qw + iw * -qz - iy * -qx;

        const wx = c.posX + rx;
        const wy = c.posY + ry;
        const wz = c.posZ + rz;

        // True world point velocity: vPoint = vLinear + cross(omega, r)
        const vpx = c.velX - omegaZ * ry;
        const vpy = c.velY + omegaZ * rx - omegaX * rz;
        const vpz = c.velZ + omegaX * ry;
        const speed = Math.hypot(vpx, vpy, vpz);

        if (
          speed > COLLAPSE.minImpactSpeed &&
          c.impactEnergy > 0 &&
          c.generation < MAX_CASCADE_GENERATION &&
          carvedThisStep < COLLAPSE.maxCarvedCellsPerStep
        ) {
          for (let bIdx = 0; bIdx < activeBuildingCount; bIdx += 1) {
            const b = buildings[bIdx];
            if (b.id === c.sourceBuildingId && c.ageSec < COLLAPSE.selfCollisionGraceSec) {
              continue;
            }
            if (
              wx >= b.minX &&
              wx < b.maxX &&
              wy >= b.minY &&
              wy < b.maxY &&
              wz >= b.minZ &&
              wz < b.maxZ
            ) {
              const gx = b.worldToLocalX(wx);
              const gy = b.worldToLocalY(wy);
              const gz = b.worldToLocalZ(wz);
              if (b.inBounds(gx, gy, gz) && b.material[b.cellIndex(gx, gy, gz)] !== 0) {
                const decay = Math.pow(COLLAPSE.impactDamageDecay, c.generation);
                const dmg = Math.max(
                  12,
                  Math.round(Math.max(COLLAPSE.kineticCrushBaseDamage, speed * 3.8) * decay),
                );
                const res = b.applyRadialDamage(wx, wy, wz, COLLAPSE.carveRadius, dmg, 5);
                if (res.destroyedCount > 0) {
                  carvedThisStep += res.destroyedCount;
                  c.impactEnergy = Math.max(0, c.impactEnergy - res.destroyedCount * 0.45);
                  cb.onBuildingImpacted(b, res.scoreGained * 2, c.generation);
                  if (c.hasPivot && res.destroyedCount >= COLLAPSE.heavyImpactReleaseCells) {
                    this.releaseHinge(c);
                  }
                  this.chipChunkNearPoint(c, wx, wy, wz, COLLAPSE.contactChipRadius);
                  c.angVel *= COLLAPSE.contactDragFactor;
                  c.velX *= COLLAPSE.contactDragFactor;
                  c.velZ *= COLLAPSE.contactDragFactor;
                  if (carvedThisStep >= COLLAPSE.maxCarvedCellsPerStep) break;
                }
              }
            }
          }
        }

        if (wy <= 0.45 && c.ageSec > 0.35) {
          hitGround = true;
        }
      }

      if (
        hitGround ||
        c.stallTimer >= COLLAPSE.stallMaxSec ||
        c.ageSec >= COLLAPSE.maxChunkLifetimeSec ||
        c.posY < -6
      ) {
        this.beginProgressiveShatter(c, cb);
      }
    }
    this.activeChunkCount = activeCount;

    // 2. Step debris ring buffer (never freeze debris mid-air)
    let debrisActive = 0;
    for (let i = 0; i < this.debrisCap; i += 1) {
      const d = this.debris[i];
      if (!d.active) continue;
      debrisActive += 1;
      if (d.sleeping) continue;

      d.ageSec += dt;
      if (d.ageSec >= 5.0) {
        d.y = 0.36;
        d.vx = 0;
        d.vy = 0;
        d.vz = 0;
        d.sleeping = true;
        continue;
      }

      d.vy -= COLLAPSE.toppleGravity * dt;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.z += d.vz * dt;
      d.rx += d.vrx * dt;
      d.ry += d.vry * dt;
      d.rz += d.vrz * dt;

      if (d.y <= 0.36) {
        d.y = 0.36;
        d.vy = Math.abs(d.vy) * d.bounce;
        d.vx *= d.friction;
        d.vz *= d.friction;
        d.vrx *= 0.65;
        d.vry *= 0.65;
        d.vrz *= 0.65;
        if (
          d.ageSec >= COLLAPSE.debrisSleepSec ||
          (d.vy < 0.35 && Math.hypot(d.vx, d.vz) < 0.25)
        ) {
          d.vy = 0;
          d.sleeping = true;
        }
      }
    }
    this.activeDebrisCount = debrisActive;
  }

  private releaseHinge(c: ChunkSlot): void {
    if (!c.hasPivot) return;
    c.hasPivot = false;
    const tangentSpd = c.angVel * c.comDist * 0.45;
    c.velX += -c.axisZ * tangentSpd;
    c.velZ += c.axisX * tangentSpd;
  }

  private chipChunkNearPoint(
    c: ChunkSlot,
    hitX: number,
    hitY: number,
    hitZ: number,
    radius: number,
  ): void {
    const r2 = radius * radius;
    const qx = c.quatX;
    const qz = c.quatZ;
    const qw = c.quatW;
    let removedAny = false;
    let spawned = 0;

    for (let i = c.exposedCount - 1; i >= 0; i -= 1) {
      const lx = c.localX[i] + 0.5;
      const ly = c.localY[i] + 0.5;
      const lz = c.localZ[i] + 0.5;

      const ix = qw * lx - qz * ly;
      const iy = qw * ly + qz * lx - qx * lz;
      const iz = qw * lz + qx * ly;
      const iw = -qx * lx - qz * lz;

      const wx = c.posX + (ix * qw + iw * -qx + iy * -qz);
      const wy = c.posY + (iy * qw + iz * -qx - ix * -qz);
      const wz = c.posZ + (iz * qw + iw * -qz - iy * -qx);

      const dx = wx - hitX;
      const dy = wy - hitY;
      const dz = wz - hitZ;
      if (dx * dx + dy * dy + dz * dz <= r2) {
        const matId = c.matId[i];
        if (spawned < 8) {
          this.spawnDebrisPiece(
            wx,
            wy,
            wz,
            ((i % 5) - 2) * 1.5,
            1.8,
            (((i * 3) % 5) - 2) * 1.5,
            MATERIALS[matId].colorHex,
          );
          spawned += 1;
        }
        // Swap-remove from chunk
        const last = c.exposedCount - 1;
        if (i !== last) {
          c.localX[i] = c.localX[last];
          c.localY[i] = c.localY[last];
          c.localZ[i] = c.localZ[last];
          c.matId[i] = c.matId[last];
        }
        c.exposedCount = last;
        removedAny = true;
      }
    }

    if (removedAny) {
      c.needsMeshUpload = true;
    }
  }

  private beginProgressiveShatter(c: ChunkSlot, cb: CollapseCallbacks): void {
    c.shattering = true;
    c.shatterTimer = 0;
    c.shatterDuration = COLLAPSE.shatterDurationSec;

    let minY = 9999;
    let maxY = -9999;
    let sumX = 0;
    let sumZ = 0;
    const qx = c.quatX;
    const qz = c.quatZ;
    const qw = c.quatW;

    for (let i = 0; i < c.exposedCount; i += 1) {
      const lx = c.localX[i] + 0.5;
      const ly = c.localY[i] + 0.5;
      const lz = c.localZ[i] + 0.5;
      const ix = qw * lx - qz * ly;
      const iy = qw * ly + qz * lx - qx * lz;
      const iz = qw * lz + qx * ly;
      const iw = -qx * lx - qz * lz;
      const wx = c.posX + (ix * qw + iw * -qx + iy * -qz);
      const wy = c.posY + (iy * qw + iz * -qx - ix * -qz);
      const wz = c.posZ + (iz * qw + iw * -qz - iy * -qx);
      if (wy < minY) minY = wy;
      if (wy > maxY) maxY = wy;
      sumX += wx;
      sumZ += wz;
    }

    c.shatterMinWorldY = minY === 9999 ? 0 : minY;
    c.shatterMaxWorldY = maxY === -9999 ? 1 : maxY;

    if (!c.toppleReported) {
      c.toppleReported = true;
      const isTopple = c.cellCount >= COLLAPSE.towerToppleMinCells;
      if (isTopple) {
        this.toppleCount += 1;
      }
      const cx = c.exposedCount > 0 ? sumX / c.exposedCount : c.posX;
      const cz = c.exposedCount > 0 ? sumZ / c.exposedCount : c.posZ;
      cb.onChunkGroundCrash(c.sourceBuildingId, cx, 0.5, cz, c.cellCount, isTopple);
    }
  }

  private stepProgressiveShatter(c: ChunkSlot, dt: number): void {
    c.shatterTimer += dt;
    c.velX *= 0.88;
    c.velZ *= 0.88;
    c.angVel *= 0.88;

    const progress = Math.min(1, c.shatterTimer / c.shatterDuration);
    const planeY =
      c.shatterMinWorldY + (c.shatterMaxWorldY - c.shatterMinWorldY + 1.0) * progress;

    const qx = c.quatX;
    const qz = c.quatZ;
    const qw = c.quatW;
    let removedAny = false;
    let debrisBudget = 10;

    for (let i = c.exposedCount - 1; i >= 0; i -= 1) {
      const lx = c.localX[i] + 0.5;
      const ly = c.localY[i] + 0.5;
      const lz = c.localZ[i] + 0.5;
      const ix = qw * lx - qz * ly;
      const iy = qw * ly + qz * lx - qx * lz;
      const iz = qw * lz + qx * ly;
      const iw = -qx * lx - qz * lz;
      const wx = c.posX + (ix * qw + iw * -qx + iy * -qz);
      const wy = c.posY + (iy * qw + iz * -qx - ix * -qz);
      const wz = c.posZ + (iz * qw + iw * -qz - iy * -qx);

      if (wy <= planeY || progress >= 1) {
        if (debrisBudget > 0 && (i % 3 === 0 || progress >= 1)) {
          this.spawnDebrisPiece(
            wx,
            wy,
            wz,
            ((i % 7) - 3) * 1.3,
            2.2 + (i % 4) * 0.9,
            (((i * 3) % 7) - 3) * 1.3,
            MATERIALS[c.matId[i]].colorHex,
          );
          debrisBudget -= 1;
        }
        const last = c.exposedCount - 1;
        if (i !== last) {
          c.localX[i] = c.localX[last];
          c.localY[i] = c.localY[last];
          c.localZ[i] = c.localZ[last];
          c.matId[i] = c.matId[last];
        }
        c.exposedCount = last;
        removedAny = true;
      }
    }

    if (removedAny) {
      c.needsMeshUpload = true;
    }

    if (c.exposedCount <= 0 || progress >= 1) {
      c.active = false;
      c.exposedCount = 0;
      c.shattering = false;
      c.needsMeshUpload = false;
    }
  }
}
