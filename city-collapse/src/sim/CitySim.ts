import { PHASE1_BUILDINGS, PHASE1_SPAWN, skyscraperCellMaterial } from '../data/buildings';
import { MaterialId } from '../data/materials';
import { COLLAPSE, SOLVER } from '../data/physics';
import { getToolSpec, type ToolId } from '../data/tools';
import { CollapseSim } from './CollapseSim';
import { PlayerSim } from './PlayerSim';
import { StructureSim } from './StructureSim';
import { VoxelGrid } from './VoxelGrid';

export type SimEvent =
  | { type: 'hit'; x: number; y: number; z: number; destroyed: number }
  | { type: 'clink'; x: number; y: number; z: number }
  | { type: 'explosion'; x: number; y: number; z: number; radius: number }
  | { type: 'topple'; buildingName: string; x: number; z: number; cells: number };

export class CitySim {
  readonly buildings: VoxelGrid[] = [];
  readonly solver = new StructureSim();
  readonly collapse: CollapseSim;
  readonly player = new PlayerSim();

  private readonly solveQueue: number[] = [];
  private readonly events: SimEvent[] = [];

  score = 0;
  lastSolveMs = 0;
  totalSolidCells = 0;
  totalExposedCells = 0;

  private hasBlast = false;
  private lastBlastX = 0;
  private lastBlastY = 0;
  private lastBlastZ = 0;
  private lastBlastStrength = 0;

  constructor(debrisCap: number = COLLAPSE.debrisCapDesktop) {
    this.collapse = new CollapseSim(debrisCap);
    for (const b of PHASE1_BUILDINGS) {
      this.buildings.push(new VoxelGrid(b.id, b.name, b.ox, b.oy, b.oz, b.nx, b.ny, b.nz));
    }
    this.reset();
  }

  reset(): void {
    this.score = 0;
    this.lastSolveMs = 0;
    this.solveQueue.length = 0;
    this.events.length = 0;
    this.collapse.reset();

    for (const g of this.buildings) {
      g.populate(skyscraperCellMaterial);
    }
    this.player.reset(
      PHASE1_SPAWN.x,
      PHASE1_SPAWN.y,
      PHASE1_SPAWN.z,
      PHASE1_SPAWN.yaw,
      PHASE1_SPAWN.pitch,
    );
    this.recountTotals();
  }

  drainEvents(out: SimEvent[] = []): SimEvent[] {
    out.length = 0;
    for (let i = 0; i < this.events.length; i += 1) {
      out.push(this.events[i]);
    }
    this.events.length = 0;
    return out;
  }

  selectTool(id: ToolId): void {
    this.player.toolId = id;
  }

  usePrimaryTool(): boolean {
    if (!this.player.canFire()) return false;
    const spec = getToolSpec(this.player.toolId);
    if (spec.isProjectile) {
      return this.player.launchRocket();
    }

    const hit = this.player.raycastBuildings(spec.range, this.buildings);
    this.player.cooldown = spec.cooldownSec;
    if (!hit.hit || hit.buildingIndex < 0) return false;

    this.applyImpact(hit.x, hit.y, hit.z, spec.radius, spec.damage, spec.tier, false);
    return true;
  }

  /** Helper for deterministic Node/Playwright base-cut tests. */
  cutBuildingBase(
    buildingIndex: number,
    minLocalX: number,
    maxLocalX: number,
    maxLocalY: number,
  ): number {
    const g = this.buildings[buildingIndex];
    if (!g) return 0;
    let removed = 0;
    for (let y = 0; y <= maxLocalY && y < g.ny; y += 1) {
      for (let z = 0; z < g.nz; z += 1) {
        for (let x = minLocalX; x <= maxLocalX && x < g.nx; x += 1) {
          const idx = g.cellIndex(x, y, z);
          if (g.material[idx] !== MaterialId.AIR) {
            g.destroyCellByIndex(idx);
            removed += 1;
          }
        }
      }
    }
    if (removed > 0) {
      this.enqueueSolve(buildingIndex);
      this.recountTotals();
    }
    return removed;
  }

  step(
    dt: number,
    moveForward = 0,
    moveRight = 0,
    jumpPressed = false,
  ): void {
    this.player.stepMove(dt, moveForward, moveRight, jumpPressed, this.buildings);
    this.stepRocket(dt);
    this.processSolveQueue();
    this.collapse.step(dt, this.buildings, {
      onBuildingImpacted: (b, scoreGained, impactGen) => {
        this.score += scoreGained;
        b.pendingGeneration = Math.max(b.pendingGeneration, impactGen + 1);
        this.enqueueSolve(b.id);
      },
      onChunkGroundCrash: (x, _y, z, cellCount, isTowerTopple) => {
        if (isTowerTopple) {
          this.events.push({
            type: 'topple',
            buildingName: 'Tower',
            x,
            z,
            cells: cellCount,
          });
        }
      },
    });
    this.processSolveQueue();
    this.recountTotals();
  }

  private stepRocket(dt: number): void {
    const r = this.player.rocket;
    if (!r.active) return;

    const subSteps = 3;
    const subDt = dt / subSteps;
    const spec = getToolSpec('rpg');

    for (let s = 0; s < subSteps; s += 1) {
      r.x += r.vx * subDt;
      r.y += r.vy * subDt;
      r.z += r.vz * subDt;
      r.ageSec += subDt;

      if (r.y <= 0 || r.ageSec > 3.5) {
        r.active = false;
        this.applyImpact(r.x, Math.max(0.2, r.y), r.z, spec.radius, spec.damage, spec.tier, true);
        return;
      }

      for (let b = 0; b < this.buildings.length; b += 1) {
        const g = this.buildings[b];
        if (r.x < g.minX || r.x >= g.maxX || r.y < g.minY || r.y >= g.maxY || r.z < g.minZ || r.z >= g.maxZ) {
          continue;
        }
        const lx = g.worldToLocalX(r.x);
        const ly = g.worldToLocalY(r.y);
        const lz = g.worldToLocalZ(r.z);
        if (g.material[g.cellIndex(lx, ly, lz)] !== MaterialId.AIR) {
          r.active = false;
          this.applyImpact(r.x, r.y, r.z, spec.radius, spec.damage, spec.tier, true);
          return;
        }
      }
    }
  }

  private applyImpact(
    wx: number,
    wy: number,
    wz: number,
    radius: number,
    damage: number,
    tier: number,
    isExplosion: boolean,
  ): void {
    let totalDestroyed = 0;
    let anyClink = false;

    for (let b = 0; b < this.buildings.length; b += 1) {
      const g = this.buildings[b];
      if (
        wx + radius < g.minX ||
        wx - radius > g.maxX ||
        wy + radius < g.minY ||
        wy - radius > g.maxY ||
        wz + radius < g.minZ ||
        wz - radius > g.maxZ
      ) {
        continue;
      }
      const res = g.applyRadialDamage(wx, wy, wz, radius, damage, tier);
      totalDestroyed += res.destroyedCount;
      if (res.clinked) anyClink = true;
      this.score += res.scoreGained;
      if (g.dirtyStructure) {
        this.enqueueSolve(b);
      }
    }

    if (isExplosion) {
      this.hasBlast = true;
      this.lastBlastX = wx;
      this.lastBlastY = wy;
      this.lastBlastZ = wz;
      this.lastBlastStrength = 1.0;
      this.events.push({ type: 'explosion', x: wx, y: wy, z: wz, radius });
    } else if (totalDestroyed > 0) {
      this.hasBlast = true;
      this.lastBlastX = wx;
      this.lastBlastY = wy;
      this.lastBlastZ = wz;
      this.lastBlastStrength = 0.45;
      this.events.push({ type: 'hit', x: wx, y: wy, z: wz, destroyed: totalDestroyed });
    } else if (anyClink) {
      this.events.push({ type: 'clink', x: wx, y: wy, z: wz });
    }
  }

  private enqueueSolve(buildingIndex: number): void {
    if (!this.solveQueue.includes(buildingIndex)) {
      this.solveQueue.push(buildingIndex);
    }
  }

  private processSolveQueue(): void {
    let spentMs = 0;
    while (this.solveQueue.length > 0 && spentMs < SOLVER.maxSolveMsPerFrame) {
      const bIdx = this.solveQueue.shift()!;
      const g = this.buildings[bIdx];
      if (!g) continue;
      const gen = g.pendingGeneration;
      g.pendingGeneration = 0;
      const outcome = this.solver.solveBuilding(g);
      this.lastSolveMs = outcome.solveMs;
      spentMs += outcome.solveMs;

      for (let c = 0; c < SOLVER.maxChunksPerSolve; c += 1) {
        const chunk = this.solver.getChunkResult(c);
        if (chunk.cellCount > 0) {
          this.collapse.spawnChunk(
            chunk,
            g.id,
            gen,
            this.hasBlast,
            this.lastBlastX,
            this.lastBlastY,
            this.lastBlastZ,
            this.lastBlastStrength,
          );
        }
      }
      for (let d = 0; d < outcome.dissolvedCount; d += 1) {
        const mat = this.solver.dissolvedMat[d];
        this.collapse.spawnDebrisPiece(
          this.solver.dissolvedX[d],
          this.solver.dissolvedY[d],
          this.solver.dissolvedZ[d],
          ((d % 5) - 2) * 0.9,
          0.5,
          (((d * 3) % 5) - 2) * 0.9,
          0x8fd3e8 + (mat & 3),
        );
      }
    }
    this.hasBlast = false;
  }

  private recountTotals(): void {
    let solid = 0;
    let exposed = 0;
    for (let i = 0; i < this.buildings.length; i += 1) {
      solid += this.buildings[i].solidCount;
      exposed += this.buildings[i].exposedCount;
    }
    this.totalSolidCells = solid;
    this.totalExposedCells = exposed;
  }
}
