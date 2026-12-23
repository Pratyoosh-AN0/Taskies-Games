import { MATERIALS, MaterialId } from '../data/materials';
import { getSphereOffsets, SOLVER } from '../data/physics';

export interface DamageResult {
  destroyedCount: number;
  /** How many of the destroyed cells were glass, wood or brick (the opening counts these). */
  glassDestroyed: number;
  woodDestroyed: number;
  brickDestroyed: number;
  loadBearingDestroyed: number;
  clinked: boolean;
  scoreGained: number;
}

export class VoxelGrid {
  readonly id: number;
  name: string;
  ox = 0;
  oy = 0;
  oz = 0;
  nx = 0;
  ny = 0;
  nz = 0;
  strideY = 0;
  totalCells = 0;

  minX = 0;
  minY = 0;
  minZ = 0;
  maxX = 0;
  maxY = 0;
  maxZ = 0;

  readonly material = new Uint8Array(SOLVER.maxCellsPerBuilding);
  readonly hp = new Int16Array(SOLVER.maxCellsPerBuilding);
  readonly exposed = new Uint8Array(SOLVER.maxCellsPerBuilding);
  readonly heat = new Float32Array(SOLVER.maxCellsPerBuilding);
  readonly fracDmg = new Float32Array(SOLVER.maxCellsPerBuilding);
  readonly burningFlag = new Uint8Array(SOLVER.maxCellsPerBuilding);
  readonly heatedFlag = new Uint8Array(SOLVER.maxCellsPerBuilding);
  readonly origSliceLb = new Int32Array(64);

  // Preallocated incremental render-delta buffers
  readonly removedIndices = new Int32Array(SOLVER.maxCellsPerBuilding);
  removedCount = 0;
  readonly addedExposedIndices = new Int32Array(SOLVER.maxCellsPerBuilding);
  addedExposedCount = 0;

  solidCount = 0;
  exposedCount = 0;
  destroyedCount = 0;
  loadBearingDestroyedCount = 0;
  dirtyStructure = false;
  toppled = false;
  pendingGeneration = 0;

  constructor(
    id: number,
    name: string,
    ox: number,
    oy: number,
    oz: number,
    nx: number,
    ny: number,
    nz: number,
  ) {
    this.id = id;
    this.name = name;
    this.reconfigure(name, ox, oy, oz, nx, ny, nz);
  }

  reconfigure(
    name: string,
    ox: number,
    oy: number,
    oz: number,
    nx: number,
    ny: number,
    nz: number,
  ): void {
    this.name = name;
    this.ox = ox;
    this.oy = oy;
    this.oz = oz;
    this.nx = nx;
    this.ny = ny;
    this.nz = nz;
    this.strideY = nx * nz;
    this.totalCells = nx * ny * nz;

    this.minX = ox;
    this.minY = oy;
    this.minZ = oz;
    this.maxX = ox + nx;
    this.maxY = oy + ny;
    this.maxZ = oz + nz;

    this.heat.fill(0, 0, this.totalCells);
    this.fracDmg.fill(0, 0, this.totalCells);
    this.burningFlag.fill(0, 0, this.totalCells);
    this.heatedFlag.fill(0, 0, this.totalCells);
  }

  cellIndex(x: number, y: number, z: number): number {
    return x + z * this.nx + y * this.strideY;
  }

  inBounds(x: number, y: number, z: number): boolean {
    return x >= 0 && x < this.nx && y >= 0 && y < this.ny && z >= 0 && z < this.nz;
  }

  worldToLocalX(wx: number): number {
    return Math.floor(wx - this.ox);
  }

  worldToLocalY(wy: number): number {
    return Math.floor(wy - this.oy);
  }

  worldToLocalZ(wz: number): number {
    return Math.floor(wz - this.oz);
  }

  populate(fillFn: (x: number, y: number, z: number, nx: number, ny: number, nz: number) => MaterialId): void {
    this.material.fill(MaterialId.AIR, 0, this.totalCells);
    this.hp.fill(0, 0, this.totalCells);
    this.exposed.fill(0, 0, this.totalCells);
    this.heat.fill(0, 0, this.totalCells);
    this.fracDmg.fill(0, 0, this.totalCells);
    this.burningFlag.fill(0, 0, this.totalCells);
    this.heatedFlag.fill(0, 0, this.totalCells);
    this.origSliceLb.fill(0, 0, this.ny);
    this.solidCount = 0;
    this.exposedCount = 0;
    this.destroyedCount = 0;
    this.loadBearingDestroyedCount = 0;
    this.removedCount = 0;
    this.addedExposedCount = 0;
    this.dirtyStructure = false;
    this.toppled = false;
    this.pendingGeneration = 0;

    for (let y = 0; y < this.ny; y += 1) {
      let lbSlice = 0;
      for (let z = 0; z < this.nz; z += 1) {
        for (let x = 0; x < this.nx; x += 1) {
          const mat = fillFn(x, y, z, this.nx, this.ny, this.nz);
          if (mat !== MaterialId.AIR) {
            const idx = this.cellIndex(x, y, z);
            const spec = MATERIALS[mat];
            this.material[idx] = mat;
            this.hp[idx] = spec.hp;
            this.solidCount += 1;
            if (spec.loadBearing) lbSlice += 1;
          }
        }
      }
      this.origSliceLb[y] = lbSlice;
    }

    this.recomputeAllExposed();
  }

  recomputeAllExposed(): void {
    this.exposed.fill(0, 0, this.totalCells);
    this.exposedCount = 0;
    for (let y = 0; y < this.ny; y += 1) {
      for (let z = 0; z < this.nz; z += 1) {
        for (let x = 0; x < this.nx; x += 1) {
          const idx = this.cellIndex(x, y, z);
          if (this.material[idx] === MaterialId.AIR) continue;
          if (this.isCellExposed(x, y, z)) {
            this.exposed[idx] = 1;
            this.exposedCount += 1;
          }
        }
      }
    }
  }

  isCellExposed(x: number, y: number, z: number): boolean {
    if (x === 0 || x === this.nx - 1 || z === 0 || z === this.nz - 1 || y === this.ny - 1) {
      return true;
    }
    if (y === 0) {
      return (
        this.material[this.cellIndex(x - 1, y, z)] === MaterialId.AIR ||
        this.material[this.cellIndex(x + 1, y, z)] === MaterialId.AIR ||
        this.material[this.cellIndex(x, y, z - 1)] === MaterialId.AIR ||
        this.material[this.cellIndex(x, y, z + 1)] === MaterialId.AIR ||
        this.material[this.cellIndex(x, y + 1, z)] === MaterialId.AIR
      );
    }
    return (
      this.material[this.cellIndex(x - 1, y, z)] === MaterialId.AIR ||
      this.material[this.cellIndex(x + 1, y, z)] === MaterialId.AIR ||
      this.material[this.cellIndex(x, y - 1, z)] === MaterialId.AIR ||
      this.material[this.cellIndex(x, y + 1, z)] === MaterialId.AIR ||
      this.material[this.cellIndex(x, y, z - 1)] === MaterialId.AIR ||
      this.material[this.cellIndex(x, y, z + 1)] === MaterialId.AIR
    );
  }

  destroyCellByIndex(idx: number): MaterialId {
    const mat = this.material[idx] as MaterialId;
    if (mat === MaterialId.AIR) return MaterialId.AIR;

    const wasExposed = this.exposed[idx] === 1;
    this.material[idx] = MaterialId.AIR;
    this.hp[idx] = 0;
    this.exposed[idx] = 0;
    this.heat[idx] = 0;
    this.fracDmg[idx] = 0;
    this.burningFlag[idx] = 0;
    this.heatedFlag[idx] = 0;
    this.solidCount -= 1;
    this.destroyedCount += 1;

    if (wasExposed) {
      this.exposedCount -= 1;
      this.removedIndices[this.removedCount] = idx;
      this.removedCount += 1;
    }

    if (MATERIALS[mat].loadBearing) {
      this.loadBearingDestroyedCount += 1;
      this.dirtyStructure = true;
    }

    // Expose any solid 6-neighbors that were previously hidden
    const y = Math.floor(idx / this.strideY);
    const rem = idx - y * this.strideY;
    const z = Math.floor(rem / this.nx);
    const x = rem - z * this.nx;

    this.checkExposeNeighbor(x - 1, y, z);
    this.checkExposeNeighbor(x + 1, y, z);
    this.checkExposeNeighbor(x, y - 1, z);
    this.checkExposeNeighbor(x, y + 1, z);
    this.checkExposeNeighbor(x, y, z - 1);
    this.checkExposeNeighbor(x, y, z + 1);

    return mat;
  }

  private checkExposeNeighbor(x: number, y: number, z: number): void {
    if (!this.inBounds(x, y, z)) return;
    const nIdx = this.cellIndex(x, y, z);
    if (this.material[nIdx] !== MaterialId.AIR && this.exposed[nIdx] === 0) {
      this.exposed[nIdx] = 1;
      this.exposedCount += 1;
      this.addedExposedIndices[this.addedExposedCount] = nIdx;
      this.addedExposedCount += 1;
    }
  }

  applyRadialDamage(
    wx: number,
    wy: number,
    wz: number,
    radius: number,
    baseDamage: number,
    toolTier: number,
  ): DamageResult {
    const cx = this.worldToLocalX(wx);
    const cy = this.worldToLocalY(wy);
    const cz = this.worldToLocalZ(wz);
    const table = getSphereOffsets(radius);

    let destroyedCount = 0;
    let loadBearingDestroyed = 0;
    let clinked = false;
    let scoreGained = 0;
    let glassDestroyed = 0;
    let woodDestroyed = 0;
    let brickDestroyed = 0;

    for (let i = 0; i < table.count; i += 1) {
      const lx = cx + table.dx[i];
      const ly = cy + table.dy[i];
      const lz = cz + table.dz[i];
      if (!this.inBounds(lx, ly, lz)) continue;

      const idx = this.cellIndex(lx, ly, lz);
      const mat = this.material[idx] as MaterialId;
      if (mat === MaterialId.AIR) continue;

      const spec = MATERIALS[mat];
      if (toolTier < spec.tier) {
        clinked = true;
        continue;
      }

      const d = table.dist[i];
      const falloff = Math.max(0.15, 1 - d / (radius + 0.35));
      // Deterministic jagged crater jitter on outer edge
      const hash = ((lx * 73856093) ^ (ly * 19349663) ^ (lz * 83492791)) & 7;
      const jitter = radius >= 2.0 ? 0.78 + hash * 0.06 : 1.0;
      const dmg = Math.max(1, Math.round(baseDamage * falloff * jitter));

      this.hp[idx] -= dmg;
      if (this.hp[idx] <= 0) {
        this.destroyCellByIndex(idx);
        destroyedCount += 1;
        scoreGained += spec.score;
        if (mat === MaterialId.GLASS) glassDestroyed += 1;
        else if (mat === MaterialId.WOOD) woodDestroyed += 1;
        else if (mat === MaterialId.BRICK) brickDestroyed += 1;
        if (spec.loadBearing) {
          loadBearingDestroyed += 1;
        }
      }
    }

    if (destroyedCount > 0) {
      this.dirtyStructure = true;
    }

    return { destroyedCount, loadBearingDestroyed, clinked, scoreGained, glassDestroyed, woodDestroyed, brickDestroyed };
  }

  applyHeatDamage(
    idx: number,
    dmg: number,
  ): { destroyed: boolean; loadBearing: boolean; score: number } {
    const mat = this.material[idx] as MaterialId;
    if (mat === MaterialId.AIR || mat === MaterialId.STEEL || dmg <= 0) {
      return { destroyed: false, loadBearing: false, score: 0 };
    }
    this.fracDmg[idx] += dmg;
    const whole = Math.floor(this.fracDmg[idx]);
    if (whole < 1) {
      return { destroyed: false, loadBearing: false, score: 0 };
    }
    this.fracDmg[idx] -= whole;
    this.hp[idx] -= whole;
    if (this.hp[idx] <= 0) {
      const spec = MATERIALS[mat];
      this.destroyCellByIndex(idx);
      this.dirtyStructure = true;
      return { destroyed: true, loadBearing: spec.loadBearing, score: spec.score };
    }
    return { destroyed: false, loadBearing: false, score: 0 };
  }

  clearRenderDeltas(): void {
    this.removedCount = 0;
    this.addedExposedCount = 0;
  }
}
