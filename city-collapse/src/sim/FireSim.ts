import { SeededRng } from '@shell/headless';
import { FIRE } from '../data/fire';
import { MaterialId } from '../data/materials';
import type { PropSim } from './PropSim';
import type { VoxelGrid } from './VoxelGrid';

export interface FireCallbacks {
  onCellDestroyed: (bIdx: number, score: number, loadBearing: boolean) => void;
  onPropDestroyed: (score: number) => void;
}

const DX6 = [1, -1, 0, 0, 0, 0];
const DY6 = [0, 0, 1, -1, 0, 0];
const DZ6 = [0, 0, 0, 0, 1, -1];

export class FireSim {
  readonly maxBurningCells: number;
  private rng = new SeededRng((1 ^ FIRE.seedSalt) >>> 0);
  private spreadAccum = 0;

  // Burning cell pool (capped at 64 mobile / 128 desktop)
  readonly burnB: Uint8Array;
  readonly burnC: Int32Array;
  readonly burnTimer: Float32Array;
  readonly burnWx: Float32Array;
  readonly burnWy: Float32Array;
  readonly burnWz: Float32Array;
  activeBurningCount = 0;

  // Sparse heated non-burning cell pool (1024 slots, O(1) swap-remove)
  readonly heatB = new Uint8Array(FIRE.maxHeatedCells);
  readonly heatC = new Int32Array(FIRE.maxHeatedCells);
  activeHeatedCount = 0;

  // Visual flame jet puffs ring buffer (48 slots)
  readonly puffX = new Float32Array(FIRE.maxFlamePuffs);
  readonly puffY = new Float32Array(FIRE.maxFlamePuffs);
  readonly puffZ = new Float32Array(FIRE.maxFlamePuffs);
  readonly puffVx = new Float32Array(FIRE.maxFlamePuffs);
  readonly puffVy = new Float32Array(FIRE.maxFlamePuffs);
  readonly puffVz = new Float32Array(FIRE.maxFlamePuffs);
  readonly puffTtl = new Float32Array(FIRE.maxFlamePuffs);
  readonly puffMaxTtl = new Float32Array(FIRE.maxFlamePuffs);
  readonly puffScale = new Float32Array(FIRE.maxFlamePuffs);
  private puffCursor = 0;
  private puffPhase = 0;

  // Warm-tan dust plume ring buffer (64 slots)
  readonly dustX = new Float32Array(FIRE.maxDustPuffs);
  readonly dustY = new Float32Array(FIRE.maxDustPuffs);
  readonly dustZ = new Float32Array(FIRE.maxDustPuffs);
  readonly dustVx = new Float32Array(FIRE.maxDustPuffs);
  readonly dustVy = new Float32Array(FIRE.maxDustPuffs);
  readonly dustVz = new Float32Array(FIRE.maxDustPuffs);
  readonly dustTtl = new Float32Array(FIRE.maxDustPuffs);
  readonly dustMaxTtl = new Float32Array(FIRE.maxDustPuffs);
  readonly dustScale = new Float32Array(FIRE.maxDustPuffs);
  private dustCursor = 0;

  // Preallocated scratch for cone rays (center + 6 perimeter)
  private readonly rayDx = new Float32Array(7);
  private readonly rayDy = new Float32Array(7);
  private readonly rayDz = new Float32Array(7);

  constructor(isMobile = false) {
    this.maxBurningCells = isMobile ? FIRE.maxBurningMobile : FIRE.maxBurningDesktop;
    this.burnB = new Uint8Array(this.maxBurningCells);
    this.burnC = new Int32Array(this.maxBurningCells);
    this.burnTimer = new Float32Array(this.maxBurningCells);
    this.burnWx = new Float32Array(this.maxBurningCells);
    this.burnWy = new Float32Array(this.maxBurningCells);
    this.burnWz = new Float32Array(this.maxBurningCells);
  }

  reset(seed = 1, buildings?: readonly VoxelGrid[], activeBuildingCount = 0): void {
    this.rng = new SeededRng(((seed >>> 0) ^ FIRE.seedSalt) >>> 0 || 1);
    this.spreadAccum = 0;
    this.activeBurningCount = 0;
    this.activeHeatedCount = 0;
    this.puffTtl.fill(0);
    this.puffMaxTtl.fill(FIRE.puffLifetimeSec);
    this.puffCursor = 0;
    this.dustTtl.fill(0);
    this.dustMaxTtl.fill(FIRE.dustLifetimeSec);
    this.dustCursor = 0;
    if (buildings) {
      for (let i = 0; i < activeBuildingCount; i += 1) {
        const g = buildings[i];
        g.heat.fill(0, 0, g.totalCells);
        g.fracDmg.fill(0, 0, g.totalCells);
        g.burningFlag.fill(0, 0, g.totalCells);
        g.heatedFlag.fill(0, 0, g.totalCells);
      }
    }
  }

  spawnDustPlume(x: number, y: number, z: number, count = 12, radius = 2.0): void {
    for (let i = 0; i < count; i += 1) {
      const idx = this.dustCursor;
      this.dustCursor = (this.dustCursor + 1) % FIRE.maxDustPuffs;
      const ang = this.rng.range(0, Math.PI * 2);
      const r = this.rng.range(0.15, radius);
      const spd = this.rng.range(1.6, 5.2);
      this.dustX[idx] = x + Math.cos(ang) * r * 0.6;
      this.dustY[idx] = Math.max(0.2, y + this.rng.range(0, 0.8));
      this.dustZ[idx] = z + Math.sin(ang) * r * 0.6;
      this.dustVx[idx] = Math.cos(ang) * spd;
      this.dustVy[idx] = this.rng.range(1.8, 4.8);
      this.dustVz[idx] = Math.sin(ang) * spd;
      this.dustTtl[idx] = FIRE.dustLifetimeSec;
      this.dustMaxTtl[idx] = FIRE.dustLifetimeSec;
      this.dustScale[idx] = this.rng.range(0.45, 0.95);
    }
  }

  addHeat(
    g: VoxelGrid,
    bIdx: number,
    cIdx: number,
    amount: number,
    buildings?: readonly VoxelGrid[],
  ): void {
    const mat = g.material[cIdx] as MaterialId;
    if (mat === MaterialId.AIR || mat === MaterialId.STEEL || amount <= 0) return;

    g.heat[cIdx] += amount;

    if (g.burningFlag[cIdx] === 1) return;

    const igniteThreshold =
      mat === MaterialId.WOOD ? FIRE.woodIgniteHeat : FIRE.structureIgniteHeat;

    if (g.heat[cIdx] >= igniteThreshold) {
      if (this.activeBurningCount >= this.maxBurningCells && buildings) {
        // Evict coolest / lowest-remaining-timer cell so new ignitions stay responsive
        let oldestSlot = 0;
        let minTimer = this.burnTimer[0];
        for (let s = 1; s < this.activeBurningCount; s += 1) {
          if (this.burnTimer[s] < minTimer) {
            minTimer = this.burnTimer[s];
            oldestSlot = s;
          }
        }
        this.swapRemoveBurning(oldestSlot, buildings);
      }
      if (this.activeBurningCount < this.maxBurningCells) {
        this.igniteCell(g, bIdx, cIdx, mat);
      }
      return;
    }

    if (g.heatedFlag[cIdx] === 0 && this.activeHeatedCount < FIRE.maxHeatedCells) {
      const slot = this.activeHeatedCount;
      this.heatB[slot] = bIdx;
      this.heatC[slot] = cIdx;
      this.activeHeatedCount += 1;
      g.heatedFlag[cIdx] = 1;
    }
  }

  private igniteCell(g: VoxelGrid, bIdx: number, cIdx: number, mat: MaterialId): void {
    if (g.burningFlag[cIdx] === 1 || this.activeBurningCount >= this.maxBurningCells) return;
    const slot = this.activeBurningCount;
    this.activeBurningCount += 1;

    const y = Math.floor(cIdx / g.strideY);
    const rem = cIdx - y * g.strideY;
    const z = Math.floor(rem / g.nx);
    const x = rem - z * g.nx;

    this.burnB[slot] = bIdx;
    this.burnC[slot] = cIdx;
    this.burnTimer[slot] = mat === MaterialId.WOOD ? FIRE.woodBurnSec : FIRE.structureBurnSec;
    this.burnWx[slot] = g.ox + x + 0.5;
    this.burnWy[slot] = g.oy + y + 0.5;
    this.burnWz[slot] = g.oz + z + 0.5;
    g.burningFlag[cIdx] = 1;
  }

  private swapRemoveBurning(slot: number, buildings: readonly VoxelGrid[]): void {
    const g = buildings[this.burnB[slot]];
    if (g) {
      g.burningFlag[this.burnC[slot]] = 0;
    }
    const last = this.activeBurningCount - 1;
    if (slot !== last) {
      this.burnB[slot] = this.burnB[last];
      this.burnC[slot] = this.burnC[last];
      this.burnTimer[slot] = this.burnTimer[last];
      this.burnWx[slot] = this.burnWx[last];
      this.burnWy[slot] = this.burnWy[last];
      this.burnWz[slot] = this.burnWz[last];
    }
    this.activeBurningCount = last;
  }

  private swapRemoveHeated(slot: number, buildings: readonly VoxelGrid[]): void {
    const g = buildings[this.heatB[slot]];
    if (g) {
      g.heatedFlag[this.heatC[slot]] = 0;
    }
    const last = this.activeHeatedCount - 1;
    if (slot !== last) {
      this.heatB[slot] = this.heatB[last];
      this.heatC[slot] = this.heatC[last];
    }
    this.activeHeatedCount = last;
  }

  applyFlameCone(
    ox: number,
    oy: number,
    oz: number,
    dx: number,
    dy: number,
    dz: number,
    dt: number,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number,
    props: PropSim,
    cb: FireCallbacks,
  ): void {
    // Build orthonormal basis around forward direction
    let ux = 0;
    let uy = 1;
    let uz = 0;
    if (Math.abs(dy) > 0.92) {
      ux = 1;
      uy = 0;
    }
    let rx = dy * uz - dz * uy;
    let ry = dz * ux - dx * uz;
    let rz = dx * uy - dy * ux;
    const rLen = Math.hypot(rx, ry, rz) || 1;
    rx /= rLen;
    ry /= rLen;
    rz /= rLen;
    const tx = ry * dz - rz * dy;
    const ty = rz * dx - rx * dz;
    const tz = rx * dy - ry * dx;

    const spread = Math.tan(FIRE.coneHalfAngleRad);
    this.rayDx[0] = dx;
    this.rayDy[0] = dy;
    this.rayDz[0] = dz;
    for (let k = 0; k < 6; k += 1) {
      const ang = (k * Math.PI) / 3;
      const ca = Math.cos(ang) * spread;
      const sa = Math.sin(ang) * spread;
      const vx = dx + rx * ca + tx * sa;
      const vy = dy + ry * ca + ty * sa;
      const vz = dz + rz * ca + tz * sa;
      const inv = 1 / (Math.hypot(vx, vy, vz) || 1);
      this.rayDx[k + 1] = vx * inv;
      this.rayDy[k + 1] = vy * inv;
      this.rayDz[k + 1] = vz * inv;
    }

    // Emit cohesive stream puffs slightly down-right from nozzle (never blocking crosshair)
    for (let p = 0; p < 2; p += 1) {
      this.puffPhase = (this.puffPhase + 1) % 7;
      const sIdx = this.puffCursor;
      this.puffCursor = (this.puffCursor + 1) % FIRE.maxFlamePuffs;
      this.puffX[sIdx] = ox + dx * 0.85 + rx * 0.22 - tx * 0.16;
      this.puffY[sIdx] = oy + dy * 0.85 + ry * 0.22 - ty * 0.16;
      this.puffZ[sIdx] = oz + dz * 0.85 + rz * 0.22 - tz * 0.16;
      const jetSpeed = 15.5;
      this.puffVx[sIdx] = this.rayDx[this.puffPhase] * jetSpeed;
      this.puffVy[sIdx] = this.rayDy[this.puffPhase] * jetSpeed + 0.5;
      this.puffVz[sIdx] = this.rayDz[this.puffPhase] * jetSpeed;
      this.puffTtl[sIdx] = FIRE.puffLifetimeSec;
      this.puffMaxTtl[sIdx] = FIRE.puffLifetimeSec;
      this.puffScale[sIdx] = 0.1;
    }

    // Cast 7 LoS-occluded cone rays at 0.5 u steps (stop 1.5 u past first solid hit)
    const stepSize = 0.5;
    const maxSteps = Math.floor(FIRE.coneRange / stepSize);
    for (let r = 0; r < 7; r += 1) {
      const rdx = this.rayDx[r];
      const rdy = this.rayDy[r];
      const rdz = this.rayDz[r];
      let hitDist = -1;

      for (let s = 1; s <= maxSteps; s += 1) {
        const dist = s * stepSize;
        if (hitDist >= 0 && dist > hitDist + 1.5) break;

        const wx = ox + rdx * dist;
        const wy = oy + rdy * dist;
        const wz = oz + rdz * dist;
        if (wy < 0) break;

        for (let b = 0; b < activeBuildingCount; b += 1) {
          const g = buildings[b];
          if (wx < g.minX || wx >= g.maxX || wy < g.minY || wy >= g.maxY || wz < g.minZ || wz >= g.maxZ) {
            continue;
          }
          const lx = g.worldToLocalX(wx);
          const ly = g.worldToLocalY(wy);
          const lz = g.worldToLocalZ(wz);
          if (!g.inBounds(lx, ly, lz)) continue;
          const cIdx = g.cellIndex(lx, ly, lz);
          if (g.material[cIdx] === MaterialId.AIR) continue;

          if (hitDist < 0) hitDist = dist;
          if (g.exposed[cIdx] === 1) {
            this.addHeat(g, b, cIdx, FIRE.coneHeatPerSec * dt, buildings);
            const res = g.applyHeatDamage(cIdx, FIRE.coneDps * dt);
            if (res.destroyed) {
              cb.onCellDestroyed(b, res.score, res.loadBearing);
            }
          }
          break;
        }
      }
    }

    // Heat & damage nearby props along cone center
    const midX = ox + dx * 4.5;
    const midY = oy + dy * 4.5;
    const midZ = oz + dz * 4.5;
    const propRes = props.applyRadialImpact(
      midX,
      midY,
      midZ,
      FIRE.propIgniteRadius + 2.0,
      Math.max(1, Math.round(FIRE.propDps * dt * 2)),
      4,
      0.2,
    );
    if (propRes.scoreGained > 0) {
      cb.onPropDestroyed(propRes.scoreGained);
    }
  }

  step(
    dt: number,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number,
    cb: FireCallbacks,
  ): void {
    // 1. Decay sparse heated non-burning cells in O(activeHeatedCount)
    for (let i = this.activeHeatedCount - 1; i >= 0; i -= 1) {
      const bIdx = this.heatB[i];
      const cIdx = this.heatC[i];
      const g = bIdx < activeBuildingCount ? buildings[bIdx] : undefined;
      if (!g || g.material[cIdx] === MaterialId.AIR || g.burningFlag[cIdx] === 1) {
        this.swapRemoveHeated(i, buildings);
        continue;
      }
      g.heat[cIdx] -= FIRE.heatDecayPerSec * dt;
      if (g.heat[cIdx] <= 0) {
        g.heat[cIdx] = 0;
        this.swapRemoveHeated(i, buildings);
      }
    }

    // 2. Fixed-rate 4 Hz cellular spread & continuous DOT on burning pool
    this.spreadAccum += dt;
    const doSpread = this.spreadAccum >= FIRE.spreadTickSec;
    const spreadStepDt = doSpread ? this.spreadAccum : 0;
    if (doSpread) this.spreadAccum = 0;

    for (let i = this.activeBurningCount - 1; i >= 0; i -= 1) {
      const bIdx = this.burnB[i];
      const cIdx = this.burnC[i];
      const g = bIdx < activeBuildingCount ? buildings[bIdx] : undefined;
      if (!g || g.material[cIdx] === MaterialId.AIR) {
        this.swapRemoveBurning(i, buildings);
        continue;
      }

      const mat = g.material[cIdx] as MaterialId;
      this.burnTimer[i] -= dt;

      const y = Math.floor(cIdx / g.strideY);
      const rem = cIdx - y * g.strideY;
      const z = Math.floor(rem / g.nx);
      const x = rem - z * g.nx;

      if (doSpread) {
        // 4 Hz O(1) 6-neighbor lookup with 2x upward (+y) spread bias
        for (let d = 0; d < 6; d += 1) {
          const nx = x + DX6[d];
          const ny = y + DY6[d];
          const nz = z + DZ6[d];
          if (!g.inBounds(nx, ny, nz)) continue;
          const nIdx = g.cellIndex(nx, ny, nz);
          const nMat = g.material[nIdx] as MaterialId;
          if (nMat === MaterialId.AIR) continue;

          const upBias = DY6[d] === 1 ? FIRE.upwardSpreadBias : 1.0;
          const flamFactor =
            nMat === MaterialId.WOOD ? 1.35 : nMat === MaterialId.GLASS ? 1.1 : 0.85;
          const jitter = 0.85 + this.rng.next() * 0.3;
          this.addHeat(
            g,
            bIdx,
            nIdx,
            FIRE.spreadHeatPerSec * spreadStepDt * upBias * flamFactor * jitter,
            buildings,
          );
        }
      }

      // Continuous DOT on 6-connected adjacent Brick/Concrete + Glass thermal shatter
      for (let d = 0; d < 6; d += 1) {
        const nx = x + DX6[d];
        const ny = y + DY6[d];
        const nz = z + DZ6[d];
        if (!g.inBounds(nx, ny, nz)) continue;
        const nIdx = g.cellIndex(nx, ny, nz);
        const nMat = g.material[nIdx] as MaterialId;
        if (nMat === MaterialId.BRICK || nMat === MaterialId.CONCRETE || nMat === MaterialId.GLASS) {
          const adjRes = g.applyHeatDamage(nIdx, FIRE.adjacentStructureDps * dt);
          if (adjRes.destroyed) {
            cb.onCellDestroyed(bIdx, adjRes.score, adjRes.loadBearing);
          }
        }
      }

      // Self heat damage on ignited Brick/Concrete/Glass columns
      if (mat === MaterialId.BRICK || mat === MaterialId.CONCRETE || mat === MaterialId.GLASS) {
        const selfRes = g.applyHeatDamage(cIdx, FIRE.selfStructureDps * dt);
        if (selfRes.destroyed) {
          cb.onCellDestroyed(bIdx, selfRes.score, selfRes.loadBearing);
          this.swapRemoveBurning(i, buildings);
          continue;
        }
      }

      if (this.burnTimer[i] <= 0) {
        if (mat === MaterialId.WOOD) {
          g.destroyCellByIndex(cIdx);
          cb.onCellDestroyed(bIdx, 15, false);
        } else {
          g.heat[cIdx] = 1.0;
        }
        this.swapRemoveBurning(i, buildings);
      }
    }

    // 3. Step buoyant flame jet puffs (0.10 -> 0.26 -> shrink to 0)
    for (let i = 0; i < FIRE.maxFlamePuffs; i += 1) {
      if (this.puffTtl[i] <= 0) continue;
      this.puffTtl[i] -= dt;
      if (this.puffTtl[i] <= 0) {
        this.puffTtl[i] = 0;
        continue;
      }
      this.puffVy[i] += 4.5 * dt;
      this.puffVx[i] *= 0.96;
      this.puffVz[i] *= 0.96;
      this.puffX[i] += this.puffVx[i] * dt;
      this.puffY[i] += this.puffVy[i] * dt;
      this.puffZ[i] += this.puffVz[i] * dt;
      const ageNorm = 1 - this.puffTtl[i] / this.puffMaxTtl[i];
      if (ageNorm < 0.45) {
        this.puffScale[i] = 0.1 + (ageNorm / 0.45) * 0.16;
      } else {
        this.puffScale[i] = 0.26 * Math.max(0, 1 - (ageNorm - 0.45) / 0.55);
      }
    }

    // 4. Step warm-tan dust plumes
    for (let i = 0; i < FIRE.maxDustPuffs; i += 1) {
      if (this.dustTtl[i] <= 0) continue;
      this.dustTtl[i] -= dt;
      if (this.dustTtl[i] <= 0) {
        this.dustTtl[i] = 0;
        continue;
      }
      this.dustVx[i] *= 0.94;
      this.dustVy[i] = Math.max(-0.5, this.dustVy[i] - 2.2 * dt);
      this.dustVz[i] *= 0.94;
      this.dustX[i] += this.dustVx[i] * dt;
      this.dustY[i] += this.dustVy[i] * dt;
      this.dustZ[i] += this.dustVz[i] * dt;
    }
  }
}
