import { SeededRng } from '@shell/headless';
import { CITY_GRID } from '../data/city';
import { NPC } from '../data/npcs';
import type { CollapseSim } from './CollapseSim';
import type { FireSim } from './FireSim';
import type { PropSim } from './PropSim';
import type { VoxelGrid } from './VoxelGrid';

export const enum NpcState {
  INACTIVE = 0,
  WALK = 1,
  GASP = 2,
  FLEE = 3,
  RAGDOLL = 4,
}

export const RAGDOLL_NODES = 6;
// Node indices: 0=pelvis, 1=chest, 2=head, 3=handL, 4=handR, 5=feet
const LINK_A = [0, 1, 1, 1, 0];
const LINK_B = [1, 2, 3, 4, 5];
export const RAGDOLL_LINK_LEN = [0.42, 0.34, 0.48, 0.48, 0.65];

const FIXED_DT = 1 / 60;

export class NpcSim {
  readonly maxNpcs: number;
  readonly maxRagdolls: number;

  // Per-NPC typed arrays (zero per-frame allocations)
  readonly state: Uint8Array;
  readonly x: Float32Array;
  readonly y: Float32Array;
  readonly z: Float32Array;
  readonly vx: Float32Array;
  readonly vz: Float32Array;
  readonly yaw: Float32Array;
  readonly walkPhase: Float32Array;
  readonly stateTimer: Float32Array;
  readonly threatX: Float32Array;
  readonly threatZ: Float32Array;
  readonly onFireTimer: Float32Array;
  readonly flameExposure: Float32Array;
  readonly ragdollSlot: Int16Array;
  readonly shirtColor: Uint32Array;
  readonly pantsColor: Uint32Array;
  readonly skinColor: Uint32Array;

  // Preallocated Verlet Ragdoll Ring Buffer (6 nodes per ragdoll)
  readonly ragActive: Uint8Array;
  readonly ragNpcIdx: Int16Array;
  readonly ragAgeSec: Float32Array;
  readonly ragSleepTimer: Float32Array;
  readonly ragScale: Float32Array;
  readonly nodeX: Float32Array;
  readonly nodeY: Float32Array;
  readonly nodeZ: Float32Array;
  readonly prevX: Float32Array;
  readonly prevY: Float32Array;
  readonly prevZ: Float32Array;
  private ragCursor = 0;

  activeNpcCount = 0;
  activeRagdollCount = 0;
  spawnHash = 0;

  constructor(isMobile = false) {
    this.maxNpcs = isMobile ? NPC.maxMobile : NPC.maxDesktop;
    this.maxRagdolls = isMobile ? NPC.maxRagdollsMobile : NPC.maxRagdollsDesktop;

    this.state = new Uint8Array(this.maxNpcs);
    this.x = new Float32Array(this.maxNpcs);
    this.y = new Float32Array(this.maxNpcs);
    this.z = new Float32Array(this.maxNpcs);
    this.vx = new Float32Array(this.maxNpcs);
    this.vz = new Float32Array(this.maxNpcs);
    this.yaw = new Float32Array(this.maxNpcs);
    this.walkPhase = new Float32Array(this.maxNpcs);
    this.stateTimer = new Float32Array(this.maxNpcs);
    this.threatX = new Float32Array(this.maxNpcs);
    this.threatZ = new Float32Array(this.maxNpcs);
    this.onFireTimer = new Float32Array(this.maxNpcs);
    this.flameExposure = new Float32Array(this.maxNpcs);
    this.ragdollSlot = new Int16Array(this.maxNpcs).fill(-1);
    this.shirtColor = new Uint32Array(this.maxNpcs);
    this.pantsColor = new Uint32Array(this.maxNpcs);
    this.skinColor = new Uint32Array(this.maxNpcs);

    this.ragActive = new Uint8Array(this.maxRagdolls);
    this.ragNpcIdx = new Int16Array(this.maxRagdolls).fill(-1);
    this.ragAgeSec = new Float32Array(this.maxRagdolls);
    this.ragSleepTimer = new Float32Array(this.maxRagdolls);
    this.ragScale = new Float32Array(this.maxRagdolls);
    const totalNodes = this.maxRagdolls * RAGDOLL_NODES;
    this.nodeX = new Float32Array(totalNodes);
    this.nodeY = new Float32Array(totalNodes);
    this.nodeZ = new Float32Array(totalNodes);
    this.prevX = new Float32Array(totalNodes);
    this.prevY = new Float32Array(totalNodes);
    this.prevZ = new Float32Array(totalNodes);
  }

  clear(): void {
    this.state.fill(NpcState.INACTIVE);
    this.onFireTimer.fill(0);
    this.flameExposure.fill(0);
    this.ragdollSlot.fill(-1);
    this.ragActive.fill(0);
    this.ragNpcIdx.fill(-1);
    this.ragCursor = 0;
    this.activeNpcCount = 0;
    this.activeRagdollCount = 0;
    this.spawnHash = 0;
  }

  spawnCityNpcs(
    seed: number,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number,
  ): void {
    this.clear();
    // Fork dedicated RNG so mobile (32) vs desktop (64) NEVER alters city building/prop seed
    const rng = new SeededRng(((seed >>> 0) ^ NPC.seedSalt) >>> 0 || 1);

    let hash = 2166136261 >>> 0;
    const minCoord = -32;
    const maxCoord = 28;

    for (let i = 0; i < this.maxNpcs; i += 1) {
      // Spawn along sidewalk lanes of the 4x4 lotPitch=15 grid
      const alongX = (i & 1) === 0;
      const laneIdx = i % 5;
      const laneBase =
        (alongX ? CITY_GRID.originZ : CITY_GRID.originX) + laneIdx * CITY_GRID.lotPitch - 1.5;

      let px = alongX ? rng.range(minCoord, maxCoord) : laneBase + rng.range(-0.6, 0.6);
      let pz = alongX ? laneBase + rng.range(-0.6, 0.6) : rng.range(minCoord, maxCoord);

      // Push out of any intact building AABB
      for (let b = 0; b < activeBuildingCount; b += 1) {
        const g = buildings[b];
        if (g.solidCount === 0) continue;
        if (px >= g.minX - 0.6 && px <= g.maxX + 0.6 && pz >= g.minZ - 0.6 && pz <= g.maxZ + 0.6) {
          px += 2.6;
        }
      }

      const dir = rng.next() < 0.5 ? 1 : -1;
      this.state[i] = NpcState.WALK;
      this.x[i] = px;
      this.y[i] = 0;
      this.z[i] = pz;
      this.vx[i] = alongX ? dir * NPC.walkSpeed : 0;
      this.vz[i] = alongX ? 0 : dir * NPC.walkSpeed;
      this.yaw[i] = Math.atan2(this.vx[i], this.vz[i]);
      this.walkPhase[i] = rng.range(0, Math.PI * 2);
      this.stateTimer[i] = 0;
      this.onFireTimer[i] = 0;
      this.flameExposure[i] = 0;
      this.ragdollSlot[i] = -1;
      this.shirtColor[i] = rng.pick(NPC.shirtColors);
      this.pantsColor[i] = rng.pick(NPC.pantsColors);
      this.skinColor[i] = rng.pick(NPC.skinColors);

      hash ^= Math.round(px * 100);
      hash = Math.imul(hash, 16777619) >>> 0;
      hash ^= Math.round(pz * 100);
      hash = Math.imul(hash, 16777619) >>> 0;
    }

    this.activeNpcCount = this.maxNpcs;
    this.spawnHash = hash;
  }

  onBlastOrCollapse(
    wx: number,
    wy: number,
    wz: number,
    radius: number,
    impulseStrength = 14.0,
  ): void {
    const ragR = Math.max(2.2, radius * 1.45);
    const ragR2 = ragR * ragR;
    const fleeR2 = NPC.fleeRadius * NPC.fleeRadius;

    for (let i = 0; i < this.maxNpcs; i += 1) {
      const st = this.state[i];
      if (st === NpcState.INACTIVE) continue;

      if (st === NpcState.RAGDOLL) {
        // Secondary blast launch on existing ragdoll
        const rSlot = this.ragdollSlot[i];
        if (rSlot >= 0 && this.ragActive[rSlot]) {
          const base = rSlot * RAGDOLL_NODES;
          const dx = this.nodeX[base] - wx;
          const dy = this.nodeY[base] - wy;
          const dz = this.nodeZ[base] - wz;
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 <= ragR2) {
            const d = Math.max(0.4, Math.sqrt(d2));
            const k = (1 - d / (ragR + 0.5)) * impulseStrength * FIXED_DT;
            for (let n = 0; n < RAGDOLL_NODES; n += 1) {
              const ni = base + n;
              this.prevX[ni] -= (dx / d) * k;
              this.prevY[ni] -= Math.max(0.35, (dy / d) + 0.65) * k;
              this.prevZ[ni] -= (dz / d) * k;
            }
            this.ragSleepTimer[rSlot] = 0;
          }
        }
        continue;
      }

      const dx = this.x[i] - wx;
      const dz = this.z[i] - wz;
      const d2 = dx * dx + dz * dz;
      if (d2 <= ragR2 && wy < 8.0) {
        const d = Math.max(0.4, Math.sqrt(d2));
        const spd = impulseStrength * Math.max(0.45, 1 - d / (ragR + 0.5));
        this.enterRagdoll(i, (dx / d) * spd, Math.max(6.5, spd * 0.72), (dz / d) * spd);
      } else if (d2 <= fleeR2 && st === NpcState.WALK) {
        this.state[i] = NpcState.GASP;
        this.stateTimer[i] = NPC.gaspSec;
        this.threatX[i] = wx;
        this.threatZ[i] = wz;
        this.yaw[i] = Math.atan2(wx - this.x[i], wz - this.z[i]);
      }
    }
  }

  applyMeleeStrike(
    ox: number,
    oy: number,
    oz: number,
    dirX: number,
    dirY: number,
    dirZ: number,
    range: number,
    knockbackForce: number,
    liftForce: number,
  ): { hitCount: number; hitX: number; hitY: number; hitZ: number } {
    let hitCount = 0;
    let hitX = ox;
    let hitY = oy;
    let hitZ = oz;
    const fleeR2 = NPC.meleeFleeRadius * NPC.meleeFleeRadius;

    for (let i = 0; i < this.maxNpcs; i += 1) {
      const st = this.state[i];
      if (st === NpcState.INACTIVE) continue;

      const tx = this.x[i];
      const ty = this.y[i] + 0.9;
      const tz = this.z[i];
      const dx = tx - ox;
      const dy = ty - oy;
      const dz = tz - oz;
      const d2 = dx * dx + dy * dy + dz * dz;

      if (d2 <= range * range) {
        const dist = Math.max(0.25, Math.sqrt(d2));
        const dot = (dx * dirX + dy * dirY + dz * dirZ) / dist;
        if (dot >= NPC.meleeHitHalfAngleCos || dist < 1.35) {
          if (st === NpcState.RAGDOLL) {
            const slot = this.ragdollSlot[i];
            if (slot >= 0 && this.ragActive[slot]) {
              const base = slot * RAGDOLL_NODES;
              for (let n = 0; n < RAGDOLL_NODES; n += 1) {
                const ni = base + n;
                this.prevX[ni] -= dirX * knockbackForce * FIXED_DT;
                this.prevY[ni] -= liftForce * FIXED_DT;
                this.prevZ[ni] -= dirZ * knockbackForce * FIXED_DT;
              }
              this.ragSleepTimer[slot] = 0;
            }
          } else {
            this.enterRagdoll(i, dirX * knockbackForce, liftForce, dirZ * knockbackForce);
          }
          hitCount += 1;
          hitX = tx;
          hitY = ty;
          hitZ = tz;
          continue;
        }
      }

      if (st === NpcState.WALK && dx * dx + dz * dz <= fleeR2) {
        this.state[i] = NpcState.GASP;
        this.stateTimer[i] = NPC.gaspSec;
        this.threatX[i] = ox;
        this.threatZ[i] = oz;
        this.yaw[i] = Math.atan2(ox - tx, oz - tz);
      }
    }

    return { hitCount, hitX, hitY, hitZ };
  }

  applyFlameConeToNpcs(
    ox: number,
    oy: number,
    oz: number,
    dirX: number,
    dirY: number,
    dirZ: number,
    dt: number,
  ): { ignitedAny: boolean } {
    let ignitedAny = false;
    const range2 = NPC.flameNpcRange * NPC.flameNpcRange;
    const bystanderR2 = NPC.fireBystanderFleeRadius * NPC.fireBystanderFleeRadius;
    let panicSrcX = 0;
    let panicSrcZ = 0;

    for (let i = 0; i < this.maxNpcs; i += 1) {
      const st = this.state[i];
      if (st === NpcState.INACTIVE || st === NpcState.RAGDOLL) continue;

      const dx = this.x[i] - ox;
      const dy = this.y[i] + 0.9 - oy;
      const dz = this.z[i] - oz;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > range2) continue;

      const dist = Math.max(0.25, Math.sqrt(d2));
      const dot = (dx * dirX + dy * dirY + dz * dirZ) / dist;
      if (dot < NPC.flameNpcHalfAngleCos && dist > 1.5) continue;

      this.onFireTimer[i] = 3.2;
      this.flameExposure[i] += dt;
      ignitedAny = true;
      panicSrcX = this.x[i];
      panicSrcZ = this.z[i];

      if (this.flameExposure[i] >= NPC.flameCollapseSec) {
        this.enterRagdoll(i, dirX * 7.5, 5.5, dirZ * 7.5);
      } else {
        this.state[i] = NpcState.FLEE;
        this.stateTimer[i] = 3.8;
        const hLen = Math.hypot(dx, dz) || 1;
        const panicSpd = NPC.fleeSpeed * NPC.firePanicSpeedMult;
        this.vx[i] = (dx / hLen) * panicSpd;
        this.vz[i] = (dz / hLen) * panicSpd;
        this.yaw[i] = Math.atan2(this.vx[i], this.vz[i]);
      }
    }

    if (ignitedAny) {
      for (let i = 0; i < this.maxNpcs; i += 1) {
        if (this.state[i] !== NpcState.WALK) continue;
        const dx = this.x[i] - panicSrcX;
        const dz = this.z[i] - panicSrcZ;
        if (dx * dx + dz * dz <= bystanderR2) {
          this.state[i] = NpcState.GASP;
          this.stateTimer[i] = NPC.gaspSec;
          this.threatX[i] = panicSrcX;
          this.threatZ[i] = panicSrcZ;
          this.yaw[i] = Math.atan2(panicSrcX - this.x[i], panicSrcZ - this.z[i]);
        }
      }
    }

    return { ignitedAny };
  }

  enterRagdoll(npcIdx: number, impVx: number, impVy: number, impVz: number): void {
    if (npcIdx < 0 || npcIdx >= this.maxNpcs) return;
    if (this.state[npcIdx] === NpcState.RAGDOLL) return;

    const slot = this.ragCursor;
    this.ragCursor = (this.ragCursor + 1) % this.maxRagdolls;

    // Evict previous NPC occupying this ring-buffer slot cleanly
    if (this.ragActive[slot] === 1) {
      const prevNpc = this.ragNpcIdx[slot];
      if (prevNpc >= 0 && prevNpc < this.maxNpcs) {
        this.state[prevNpc] = NpcState.INACTIVE;
        this.ragdollSlot[prevNpc] = -1;
      }
    } else {
      this.activeRagdollCount += 1;
    }

    this.state[npcIdx] = NpcState.RAGDOLL;
    this.ragdollSlot[npcIdx] = slot;
    this.ragActive[slot] = 1;
    this.ragNpcIdx[slot] = npcIdx;
    this.ragAgeSec[slot] = 0;
    this.ragSleepTimer[slot] = 0;
    this.ragScale[slot] = 1.0;

    const px = this.x[npcIdx];
    const py = this.y[npcIdx];
    const pz = this.z[npcIdx];
    const base = slot * RAGDOLL_NODES;

    // Initialize 6 anatomical Verlet nodes
    const offsets: [number, number, number][] = [
      [0, 0.72, 0], // 0 pelvis
      [0, 1.14, 0], // 1 chest
      [0, 1.48, 0], // 2 head
      [-0.28, 1.02, 0], // 3 handL
      [0.28, 1.02, 0], // 4 handR
      [0, 0.14, 0], // 5 feet
    ];

    const c = Math.cos(this.yaw[npcIdx]);
    const s = Math.sin(this.yaw[npcIdx]);
    for (let n = 0; n < RAGDOLL_NODES; n += 1) {
      const [ox, oy, oz] = offsets[n];
      const wx = px + ox * c + oz * s;
      const wy = py + oy;
      const wz = pz - ox * s + oz * c;
      const ni = base + n;
      this.nodeX[ni] = wx;
      this.nodeY[ni] = wy;
      this.nodeZ[ni] = wz;
      // Add slight upper-body spin so ragdolls tumble expressively
      const spinBonus = n === 2 ? 1.25 : n === 5 ? 0.65 : 1.0;
      this.prevX[ni] = wx - impVx * spinBonus * FIXED_DT;
      this.prevY[ni] = wy - impVy * spinBonus * FIXED_DT;
      this.prevZ[ni] = wz - impVz * spinBonus * FIXED_DT;
    }
  }

  step(
    dt: number,
    buildings: readonly VoxelGrid[],
    activeBuildingCount: number,
    props: PropSim,
    collapse: CollapseSim,
    fire: FireSim,
  ): void {
    const boundMin = -38;
    const boundMax = 34;

    // 1. Step WALK / GASP / FLEE NPCs
    let aliveCount = 0;
    for (let i = 0; i < this.maxNpcs; i += 1) {
      const st = this.state[i];
      if (st === NpcState.INACTIVE) continue;
      aliveCount += 1;

      if (this.onFireTimer[i] > 0) {
        this.onFireTimer[i] = Math.max(0, this.onFireTimer[i] - dt);
      }
      if (st === NpcState.RAGDOLL) continue;

      if (st === NpcState.GASP) {
        this.stateTimer[i] -= dt;
        if (this.stateTimer[i] <= 0) {
          this.state[i] = NpcState.FLEE;
          this.stateTimer[i] = 4.0;
          const fx = this.x[i] - this.threatX[i];
          const fz = this.z[i] - this.threatZ[i];
          const fLen = Math.hypot(fx, fz) || 1;
          this.vx[i] = (fx / fLen) * NPC.fleeSpeed;
          this.vz[i] = (fz / fLen) * NPC.fleeSpeed;
          this.yaw[i] = Math.atan2(this.vx[i], this.vz[i]);
        }
      } else {
        if (st === NpcState.FLEE) {
          this.stateTimer[i] -= dt;
          if (this.stateTimer[i] <= 0) {
            this.state[i] = NpcState.WALK;
            const spd = Math.hypot(this.vx[i], this.vz[i]) || 1;
            this.vx[i] = (this.vx[i] / spd) * NPC.walkSpeed;
            this.vz[i] = (this.vz[i] / spd) * NPC.walkSpeed;
          }
        }

        const speed = Math.hypot(this.vx[i], this.vz[i]);
        this.walkPhase[i] += speed * dt * 2.4;

        let nx = this.x[i] + this.vx[i] * dt;
        let nz = this.z[i] + this.vz[i] * dt;

        // Bounce cleanly at city perimeter
        if (nx < boundMin || nx > boundMax) {
          this.vx[i] = -this.vx[i];
          nx = Math.max(boundMin, Math.min(boundMax, nx));
          this.yaw[i] = Math.atan2(this.vx[i], this.vz[i]);
        }
        if (nz < boundMin || nz > boundMax) {
          this.vz[i] = -this.vz[i];
          nz = Math.max(boundMin, Math.min(boundMax, nz));
          this.yaw[i] = Math.atan2(this.vx[i], this.vz[i]);
        }

        // Building AABB avoidance
        let blocked = false;
        for (let b = 0; b < activeBuildingCount; b += 1) {
          const g = buildings[b];
          if (g.solidCount === 0) continue;
          if (nx >= g.minX - 0.5 && nx <= g.maxX + 0.5 && nz >= g.minZ - 0.5 && nz <= g.maxZ + 0.5) {
            blocked = true;
            break;
          }
        }
        if (blocked) {
          this.vx[i] = -this.vx[i];
          this.vz[i] = -this.vz[i];
          this.yaw[i] = Math.atan2(this.vx[i], this.vz[i]);
        } else {
          this.x[i] = nx;
          this.z[i] = nz;
        }
      }

      // Check skidding cars & props -> RAGDOLL
      for (let p = 0; p < props.activeCount; p += 1) {
        const prop = props.props[p];
        if (!prop.active || prop.sleeping) continue;
        const propSpd = Math.hypot(prop.vx, prop.vz);
        if (propSpd < 2.2) continue;
        const dx = this.x[i] - prop.x;
        const dz = this.z[i] - prop.z;
        const hitR = Math.max(prop.sx, prop.sz) * 0.55 + 0.4;
        if (dx * dx + dz * dz <= hitR * hitR && prop.y < 2.5) {
          this.enterRagdoll(i, prop.vx * 1.15, Math.max(5.0, propSpd * 0.65), prop.vz * 1.15);
          break;
        }
      }
      if (this.state[i] === NpcState.RAGDOLL) continue;

      // Check falling chunks -> RAGDOLL
      for (let c = 0; c < collapse.chunks.length; c += 1) {
        const ch = collapse.chunks[c];
        if (!ch.active || ch.posY > 5.5) continue;
        const dx = this.x[i] - ch.posX;
        const dz = this.z[i] - ch.posZ;
        if (dx * dx + dz * dz <= 16) {
          const d = Math.max(0.5, Math.hypot(dx, dz));
          this.enterRagdoll(i, (dx / d) * 10, 7.5, (dz / d) * 10);
          break;
        }
      }
      if (this.state[i] === NpcState.RAGDOLL) continue;

      // Check nearby fire panic (sample every few cells to stay O(1)-ish)
      if (st === NpcState.WALK && fire.activeBurningCount > 0) {
        const sampleStep = Math.max(1, Math.floor(fire.activeBurningCount / 16));
        const r2 = NPC.firePanicRadius * NPC.firePanicRadius;
        for (let f = 0; f < fire.activeBurningCount; f += sampleStep) {
          if (fire.burnWy[f] > 4.5) continue;
          const dx = this.x[i] - fire.burnWx[f];
          const dz = this.z[i] - fire.burnWz[f];
          if (dx * dx + dz * dz <= r2) {
            this.state[i] = NpcState.FLEE;
            this.stateTimer[i] = 3.5;
            const d = Math.max(0.4, Math.hypot(dx, dz));
            this.vx[i] = (dx / d) * NPC.fleeSpeed;
            this.vz[i] = (dz / d) * NPC.fleeSpeed;
            this.yaw[i] = Math.atan2(this.vx[i], this.vz[i]);
            break;
          }
        }
      }
    }

    // 2. Step Verlet Ragdoll Solver strictly on FIXED_DT (never scaled dt)
    let ragCount = 0;
    const maxStepDist = NPC.maxNodeSpeed * FIXED_DT;
    const gravStep = NPC.gravity * FIXED_DT * FIXED_DT;

    for (let slot = 0; slot < this.maxRagdolls; slot += 1) {
      if (this.ragActive[slot] === 0) continue;

      this.ragAgeSec[slot] += FIXED_DT;
      if (this.ragAgeSec[slot] >= NPC.ragdollHardTtlSec) {
        this.despawnRagdollSlot(slot);
        continue;
      }

      const base = slot * RAGDOLL_NODES;
      let maxSpeedSq = 0;

      // Verlet integration + velocity clamp
      for (let n = 0; n < RAGDOLL_NODES; n += 1) {
        const ni = base + n;
        let vx = (this.nodeX[ni] - this.prevX[ni]) * 0.992;
        let vy = (this.nodeY[ni] - this.prevY[ni]) * 0.992 - gravStep;
        let vz = (this.nodeZ[ni] - this.prevZ[ni]) * 0.992;

        const dSq = vx * vx + vy * vy + vz * vz;
        if (dSq > maxStepDist * maxStepDist) {
          const s = maxStepDist / Math.sqrt(dSq);
          vx *= s;
          vy *= s;
          vz *= s;
        }
        if (dSq > maxSpeedSq) maxSpeedSq = dSq;

        this.prevX[ni] = this.nodeX[ni];
        this.prevY[ni] = this.nodeY[ni];
        this.prevZ[ni] = this.nodeZ[ni];

        this.nodeX[ni] += vx;
        this.nodeY[ni] += vy;
        this.nodeZ[ni] += vz;
      }

      // Distance constraint relaxation (3 iterations)
      for (let iter = 0; iter < NPC.verletIterations; iter += 1) {
        for (let l = 0; l < LINK_A.length; l += 1) {
          const ia = base + LINK_A[l];
          const ib = base + LINK_B[l];
          const dx = this.nodeX[ib] - this.nodeX[ia];
          const dy = this.nodeY[ib] - this.nodeY[ia];
          const dz = this.nodeZ[ib] - this.nodeZ[ia];
          const dist = Math.hypot(dx, dy, dz) || 0.0001;
          const diff = (dist - RAGDOLL_LINK_LEN[l]) / dist;
          const hx = dx * 0.5 * diff;
          const hy = dy * 0.5 * diff;
          const hz = dz * 0.5 * diff;
          this.nodeX[ia] += hx;
          this.nodeY[ia] += hy;
          this.nodeZ[ia] += hz;
          this.nodeX[ib] -= hx;
          this.nodeY[ib] -= hy;
          this.nodeZ[ib] -= hz;
        }

        // Ground & intact building AABB pushout
        for (let n = 0; n < RAGDOLL_NODES; n += 1) {
          const ni = base + n;
          if (this.nodeY[ni] < 0.12) {
            const vx = (this.nodeX[ni] - this.prevX[ni]) * NPC.groundFriction;
            const vz = (this.nodeZ[ni] - this.prevZ[ni]) * NPC.groundFriction;
            const vy = this.nodeY[ni] - this.prevY[ni];
            this.nodeY[ni] = 0.12;
            this.prevX[ni] = this.nodeX[ni] - vx;
            this.prevZ[ni] = this.nodeZ[ni] - vz;
            this.prevY[ni] = this.nodeY[ni] + Math.max(0, -vy * NPC.groundBounce);
          }

          for (let b = 0; b < activeBuildingCount; b += 1) {
            const g = buildings[b];
            if (g.solidCount === 0) continue;
            if (
              this.nodeX[ni] >= g.minX &&
              this.nodeX[ni] <= g.maxX &&
              this.nodeY[ni] <= g.maxY &&
              this.nodeZ[ni] >= g.minZ &&
              this.nodeZ[ni] <= g.maxZ
            ) {
              // Push out toward nearest horizontal face
              const dL = this.nodeX[ni] - g.minX;
              const dR = g.maxX - this.nodeX[ni];
              const dF = this.nodeZ[ni] - g.minZ;
              const dB = g.maxZ - this.nodeZ[ni];
              const m = Math.min(dL, dR, dF, dB);
              if (m === dL) this.nodeX[ni] = g.minX - 0.05;
              else if (m === dR) this.nodeX[ni] = g.maxX + 0.05;
              else if (m === dF) this.nodeZ[ni] = g.minZ - 0.05;
              else this.nodeZ[ni] = g.maxZ + 0.05;
            }
          }
        }
      }

      // Sync NPC root position to pelvis for diagnostics
      const npcIdx = this.ragNpcIdx[slot];
      if (npcIdx >= 0 && npcIdx < this.maxNpcs) {
        this.x[npcIdx] = this.nodeX[base];
        this.y[npcIdx] = this.nodeY[base];
        this.z[npcIdx] = this.nodeZ[base];
      }

      if (maxSpeedSq < 0.0004) {
        this.ragSleepTimer[slot] += FIXED_DT;
      } else {
        this.ragSleepTimer[slot] = 0;
      }

      if (this.ragSleepTimer[slot] >= NPC.ragdollSleepSec) {
        const shrinkProgress =
          (this.ragSleepTimer[slot] - NPC.ragdollSleepSec) / 0.6;
        this.ragScale[slot] = Math.max(0, 1 - shrinkProgress);
        if (this.ragScale[slot] <= 0.02) {
          this.despawnRagdollSlot(slot);
          continue;
        }
      }

      ragCount += 1;
    }

    this.activeNpcCount = aliveCount;
    this.activeRagdollCount = ragCount;
  }

  private despawnRagdollSlot(slot: number): void {
    this.ragActive[slot] = 0;
    const npcIdx = this.ragNpcIdx[slot];
    if (npcIdx >= 0 && npcIdx < this.maxNpcs) {
      this.state[npcIdx] = NpcState.INACTIVE;
      this.ragdollSlot[npcIdx] = -1;
    }
    this.ragNpcIdx[slot] = -1;
  }
}
