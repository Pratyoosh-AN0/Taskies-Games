import { MATERIALS, MaterialId } from '../data/materials';
import { SOLVER } from '../data/physics';
import type { VoxelGrid } from './VoxelGrid';

export interface DetachedChunkData {
  cellCount: number;
  exposedCount: number;
  pivotX: number;
  pivotY: number;
  pivotZ: number;
  comX: number;
  comY: number;
  comZ: number;
  leanX: number;
  leanZ: number;
  totalMass: number;
  // Local coordinates relative to pivot, stored into preallocated buffers
  localX: Int16Array;
  localY: Int16Array;
  localZ: Int16Array;
  matId: Uint8Array;
}

export interface SolveOutcome {
  chunkCount: number;
  dissolvedCount: number;
  solveMs: number;
}

// 5 directions only (+Y, +X, -X, +Z, -Z): NEVER propagate downward (-Y) so stalactites cannot hang in mid-air
const DIRS_DX = new Int8Array([0, 1, -1, 0, 0, 0]);
const DIRS_DY = new Int8Array([1, 0, 0, 0, 0, -1]);
const DIRS_DZ = new Int8Array([0, 0, 0, 1, -1, 0]);
const DIRS_COST = new Uint8Array([0, 1, 1, 1, 1, 1]);

/**
 * Zero-allocation structural integrity solver using:
 * 1) 3-queue 0-1 BFS support pass (max overhang <= 2)
 * 2) Per-slice overturning / CoM stability check so base cuts topple towers
 * 3) Attachment BFS (<= 3 steps) for non-load-bearing glass & wood
 * 4) Connected-component flood fill returning top 3 largest chunks
 */
export class StructureSim {
  private readonly maxCells = SOLVER.maxCellsPerBuilding;

  // Stamp-based visited/supported arrays (zero full-array fills per solve)
  private readonly supportStamp: Uint32Array;
  private readonly bestOverhang: Uint8Array;
  private readonly attachStamp: Uint32Array;
  private readonly attachDist: Uint8Array;
  private readonly compStamp: Uint32Array;
  private currentStamp = 1;

  // 3 preallocated overhang queues (0, 1, 2)
  private readonly q0: Int32Array;
  private readonly q1: Int32Array;
  private readonly q2: Int32Array;
  private readonly attachQueue: Int32Array;
  private readonly compQueue: Int32Array;
  private readonly compCells: Int32Array;

  // Per-slice overturning buffers (max height 64)
  private readonly sliceLbCount = new Int32Array(64);
  private readonly sliceMinX = new Int32Array(64);
  private readonly sliceMaxX = new Int32Array(64);
  private readonly sliceMinZ = new Int32Array(64);
  private readonly sliceMaxZ = new Int32Array(64);
  private readonly sliceSumLbX = new Float64Array(64);
  private readonly sliceSumLbZ = new Float64Array(64);
  private readonly sliceMass = new Float64Array(64);
  private readonly sliceSumMx = new Float64Array(64);
  private readonly sliceSumMz = new Float64Array(64);

  // Preallocated candidate component slots (top 3 kept)
  private readonly topComps: DetachedChunkData[];

  // Dissolved cell callback buffer
  readonly dissolvedX: Float32Array;
  readonly dissolvedY: Float32Array;
  readonly dissolvedZ: Float32Array;
  readonly dissolvedMat: Uint8Array;
  dissolvedCount = 0;

  constructor() {
    this.supportStamp = new Uint32Array(this.maxCells);
    this.bestOverhang = new Uint8Array(this.maxCells);
    this.attachStamp = new Uint32Array(this.maxCells);
    this.attachDist = new Uint8Array(this.maxCells);
    this.compStamp = new Uint32Array(this.maxCells);

    this.q0 = new Int32Array(this.maxCells * 2);
    this.q1 = new Int32Array(this.maxCells * 2);
    this.q2 = new Int32Array(this.maxCells * 2);
    this.attachQueue = new Int32Array(this.maxCells);
    this.compQueue = new Int32Array(this.maxCells);
    this.compCells = new Int32Array(this.maxCells);

    this.topComps = [];
    for (let i = 0; i < SOLVER.maxChunksPerSolve; i += 1) {
      this.topComps.push({
        cellCount: 0,
        exposedCount: 0,
        pivotX: 0,
        pivotY: 0,
        pivotZ: 0,
        comX: 0,
        comY: 0,
        comZ: 0,
        leanX: 0,
        leanZ: 0,
        totalMass: 0,
        localX: new Int16Array(this.maxCells),
        localY: new Int16Array(this.maxCells),
        localZ: new Int16Array(this.maxCells),
        matId: new Uint8Array(this.maxCells),
      });
    }

    this.dissolvedX = new Float32Array(this.maxCells);
    this.dissolvedY = new Float32Array(this.maxCells);
    this.dissolvedZ = new Float32Array(this.maxCells);
    this.dissolvedMat = new Uint8Array(this.maxCells);
  }

  getChunkResult(index: number): DetachedChunkData {
    return this.topComps[index];
  }

  solveBuilding(grid: VoxelGrid): SolveOutcome {
    const t0 = performance.now();
    grid.dirtyStructure = false;
    this.dissolvedCount = 0;

    if (grid.solidCount === 0) {
      return { chunkCount: 0, dissolvedCount: 0, solveMs: performance.now() - t0 };
    }

    this.currentStamp += 1;
    if (this.currentStamp >= 0xfffffffe) {
      this.supportStamp.fill(0);
      this.attachStamp.fill(0);
      this.compStamp.fill(0);
      this.currentStamp = 1;
    }
    const stamp = this.currentStamp;

    const nx = grid.nx;
    const ny = grid.ny;
    const nz = grid.nz;
    const strideY = grid.strideY;
    const matArr = grid.material;

    let h0 = 0;
    let tail0 = 0;
    let h1 = 0;
    let tail1 = 0;
    let h2 = 0;
    let tail2 = 0;

    // Pass 1: Seed ground-level (y = 0) load-bearing cells with overhang 0
    for (let z = 0; z < nz; z += 1) {
      for (let x = 0; x < nx; x += 1) {
        const idx = x + z * nx;
        const mat = matArr[idx];
        if (mat !== MaterialId.AIR && MATERIALS[mat].loadBearing) {
          this.supportStamp[idx] = stamp;
          this.bestOverhang[idx] = 0;
          this.q0[tail0] = idx;
          tail0 += 1;
        }
      }
    }

    // 3-queue 0-1 BFS for overhang <= 2
    while (h0 < tail0 || h1 < tail1 || h2 < tail2) {
      let idx: number;
      let curOv: number;
      if (h0 < tail0) {
        idx = this.q0[h0];
        h0 += 1;
        curOv = 0;
      } else if (h1 < tail1) {
        idx = this.q1[h1];
        h1 += 1;
        curOv = 1;
      } else {
        idx = this.q2[h2];
        h2 += 1;
        curOv = 2;
      }

      if (this.bestOverhang[idx] < curOv) continue;

      const y = (idx / strideY) | 0;
      const rem = idx - y * strideY;
      const z = (rem / nx) | 0;
      const x = rem - z * nx;

      for (let d = 0; d < 5; d += 1) {
        const nxx = x + DIRS_DX[d];
        const nyy = y + DIRS_DY[d];
        const nzz = z + DIRS_DZ[d];
        if (nxx < 0 || nxx >= nx || nyy < 0 || nyy >= ny || nzz < 0 || nzz >= nz) continue;

        const nIdx = nxx + nzz * nx + nyy * strideY;
        const nMat = matArr[nIdx];
        if (nMat === MaterialId.AIR || !MATERIALS[nMat].loadBearing) continue;

        const nextOv = curOv + DIRS_COST[d];
        if (nextOv > SOLVER.maxOverhang) continue;

        if (this.supportStamp[nIdx] !== stamp || nextOv < this.bestOverhang[nIdx]) {
          this.supportStamp[nIdx] = stamp;
          this.bestOverhang[nIdx] = nextOv;
          if (nextOv === 0) {
            this.q0[tail0] = nIdx;
            tail0 += 1;
          } else if (nextOv === 1) {
            this.q1[tail1] = nIdx;
            tail1 += 1;
          } else {
            this.q2[tail2] = nIdx;
            tail2 += 1;
          }
        }
      }
    }

    // Pass 2: Per-slice Support-Centroid offset + buckling stability check
    let highestSurvivingY = -1;
    for (let y = 0; y < ny; y += 1) {
      this.sliceLbCount[y] = 0;
      this.sliceMinX[y] = nx;
      this.sliceMaxX[y] = -1;
      this.sliceMinZ[y] = nz;
      this.sliceMaxZ[y] = -1;
      this.sliceSumLbX[y] = 0;
      this.sliceSumLbZ[y] = 0;
      this.sliceMass[y] = 0;
      this.sliceSumMx[y] = 0;
      this.sliceSumMz[y] = 0;

      const yOff = y * strideY;
      for (let z = 0; z < nz; z += 1) {
        const zOff = yOff + z * nx;
        for (let x = 0; x < nx; x += 1) {
          const idx = zOff + x;
          const mat = matArr[idx];
          if (mat === MaterialId.AIR) continue;

          if (this.supportStamp[idx] === stamp) {
            this.sliceLbCount[y] += 1;
            this.sliceSumLbX[y] += x + 0.5;
            this.sliceSumLbZ[y] += z + 0.5;
            if (x < this.sliceMinX[y]) this.sliceMinX[y] = x;
            if (x > this.sliceMaxX[y]) this.sliceMaxX[y] = x;
            if (z < this.sliceMinZ[y]) this.sliceMinZ[y] = z;
            if (z > this.sliceMaxZ[y]) this.sliceMaxZ[y] = z;
          }
          const m = MATERIALS[mat].mass;
          this.sliceMass[y] += m;
          this.sliceSumMx[y] += m * (x + 0.5);
          this.sliceSumMz[y] += m * (z + 0.5);
        }
      }
      if (this.sliceMass[y] > 0) {
        highestSurvivingY = y;
      }
    }

    // Scan top-down to find the highest unstable cut slice (yCut)
    let cutSliceY = -1;
    let pivotX = grid.ox + nx * 0.5;
    let pivotY = grid.oy;
    let pivotZ = grid.oz + nz * 0.5;
    let leanX = 0;
    let leanZ = 0;

    let suffixMass = 0;
    let suffixMx = 0;
    let suffixMz = 0;

    for (let y = ny - 1; y >= 0; y -= 1) {
      if (y < ny - 1 && suffixMass > 0 && grid.origSliceLb[y] > 0) {
        const lbRemaining = this.sliceLbCount[y];
        const origLb = grid.origSliceLb[y];
        const aboveCx = suffixMx / suffixMass;
        const aboveCz = suffixMz / suffixMass;
        const aboveLayers = highestSurvivingY - y;

        let unstable = false;
        let supportCx = nx * 0.5;
        let supportCz = nz * 0.5;
        if (lbRemaining > 0 && lbRemaining < origLb) {
          supportCx = this.sliceSumLbX[y] / lbRemaining;
          supportCz = this.sliceSumLbZ[y] / lbRemaining;
          const centroidOffset = Math.hypot(aboveCx - supportCx, aboveCz - supportCz);
          const ratio = lbRemaining / origLb;
          const slenderSpire =
            lbRemaining <= SOLVER.slenderSpireMaxLb &&
            aboveLayers >= SOLVER.slenderSpireMinLayers;
          if (
            centroidOffset > SOLVER.maxSupportCentroidOffset ||
            ratio < SOLVER.minSliceSupportRatio ||
            slenderSpire
          ) {
            unstable = true;
          }
        }

        if (unstable) {
          cutSliceY = y;
          const dx = aboveCx - supportCx;
          const dz = aboveCz - supportCz;
          const leanLen = Math.hypot(dx, dz);
          const dirX = leanLen > 0.05 ? dx : 1;
          const dirZ = leanLen > 0.05 ? dz : 0;

          if (Math.abs(dirX) >= Math.abs(dirZ)) {
            const pLocalX = dirX >= 0 ? this.sliceMaxX[y] + 1 : this.sliceMinX[y];
            pivotX = grid.ox + pLocalX;
            pivotZ = grid.oz + supportCz;
            leanX = dirX >= 0 ? 1 : -1;
            leanZ = 0;
          } else {
            const pLocalZ = dirZ >= 0 ? this.sliceMaxZ[y] + 1 : this.sliceMinZ[y];
            pivotX = grid.ox + supportCx;
            pivotZ = grid.oz + pLocalZ;
            leanX = 0;
            leanZ = dirZ >= 0 ? 1 : -1;
          }
          pivotY = grid.oy + y + 1;
        }
      }
      suffixMass += this.sliceMass[y];
      suffixMx += this.sliceSumMx[y];
      suffixMz += this.sliceSumMz[y];
    }

    // If a slice overturned, unmark all cells strictly above cutSliceY so they detach as one rigid chunk
    if (cutSliceY >= 0) {
      for (let y = cutSliceY + 1; y < ny; y += 1) {
        const yOff = y * strideY;
        for (let i = 0; i < strideY; i += 1) {
          this.supportStamp[yOff + i] = 0;
        }
      }
    }

    // Pass 3: Attach BFS (non-load-bearing cells stay attached <= 3 steps from supported LB cell)
    let aqHead = 0;
    let aqTail = 0;
    for (let i = 0; i < grid.totalCells; i += 1) {
      if (this.supportStamp[i] === stamp) {
        this.attachStamp[i] = stamp;
        this.attachDist[i] = 0;
        this.attachQueue[aqTail] = i;
        aqTail += 1;
      }
    }

    while (aqHead < aqTail) {
      const idx = this.attachQueue[aqHead];
      aqHead += 1;
      const dist = this.attachDist[idx];
      if (dist >= SOLVER.maxAttachDist) continue;

      const y = (idx / strideY) | 0;
      const rem = idx - y * strideY;
      const z = (rem / nx) | 0;
      const x = rem - z * nx;

      for (let d = 0; d < 5; d += 1) {
        const nxx = x + DIRS_DX[d];
        const nyy = y + DIRS_DY[d];
        const nzz = z + DIRS_DZ[d];
        if (nxx < 0 || nxx >= nx || nyy < 0 || nyy >= ny || nzz < 0 || nzz >= nz) continue;

        const nIdx = nxx + nzz * nx + nyy * strideY;
        const nMat = matArr[nIdx];
        if (nMat === MaterialId.AIR || MATERIALS[nMat].loadBearing) continue;

        if (this.attachStamp[nIdx] !== stamp) {
          this.attachStamp[nIdx] = stamp;
          this.attachDist[nIdx] = dist + 1;
          this.attachQueue[aqTail] = nIdx;
          aqTail += 1;
        }
      }
    }

    // Pass 4: Group all surviving cells where attachStamp !== stamp into connected components
    for (let c = 0; c < SOLVER.maxChunksPerSolve; c += 1) {
      this.topComps[c].cellCount = 0;
    }

    let numTop = 0;
    for (let startIdx = 0; startIdx < grid.totalCells; startIdx += 1) {
      if (matArr[startIdx] === MaterialId.AIR) continue;
      if (this.attachStamp[startIdx] === stamp || this.compStamp[startIdx] === stamp) continue;

      let cqHead = 0;
      let cqTail = 0;
      let compLen = 0;
      this.compStamp[startIdx] = stamp;
      this.compQueue[cqTail] = startIdx;
      cqTail += 1;

      while (cqHead < cqTail) {
        const idx = this.compQueue[cqHead];
        cqHead += 1;
        this.compCells[compLen] = idx;
        compLen += 1;

        const y = (idx / strideY) | 0;
        const rem = idx - y * strideY;
        const z = (rem / nx) | 0;
        const x = rem - z * nx;

        for (let d = 0; d < 6; d += 1) {
          const nxx = x + DIRS_DX[d];
          const nyy = y + DIRS_DY[d];
          const nzz = z + DIRS_DZ[d];
          if (nxx < 0 || nxx >= nx || nyy < 0 || nyy >= ny || nzz < 0 || nzz >= nz) continue;
          const nIdx = nxx + nzz * nx + nyy * strideY;
          if (
            matArr[nIdx] !== MaterialId.AIR &&
            this.attachStamp[nIdx] !== stamp &&
            this.compStamp[nIdx] !== stamp
          ) {
            this.compStamp[nIdx] = stamp;
            this.compQueue[cqTail] = nIdx;
            cqTail += 1;
          }
        }
      }

      // Check if this component qualifies for the top 3 largest chunks
      let insertAt = -1;
      if (numTop < SOLVER.maxChunksPerSolve) {
        insertAt = numTop;
        numTop += 1;
      } else {
        let minIdx = 0;
        for (let k = 1; k < SOLVER.maxChunksPerSolve; k += 1) {
          if (this.topComps[k].cellCount < this.topComps[minIdx].cellCount) {
            minIdx = k;
          }
        }
        if (compLen > this.topComps[minIdx].cellCount) {
          // Dissolve displaced smallest chunk
          this.dissolveChunk(this.topComps[minIdx]);
          insertAt = minIdx;
        }
      }

      if (insertAt >= 0) {
        this.populateChunk(
          grid,
          this.topComps[insertAt],
          this.compCells,
          compLen,
          cutSliceY,
          pivotX,
          pivotY,
          pivotZ,
          leanX,
          leanZ,
        );
      } else {
        this.dissolveCellList(grid, this.compCells, compLen);
      }
    }

    // Remove all unsupported cells from the static VoxelGrid
    let activeChunkCount = 0;
    for (let c = 0; c < numTop; c += 1) {
      if (this.topComps[c].cellCount > 0) {
        activeChunkCount += 1;
      }
    }

    // Compact scratch indices? No need, just destroy unsupported cells from grid
    for (let i = 0; i < grid.totalCells; i += 1) {
      if (matArr[i] !== MaterialId.AIR && this.attachStamp[i] !== stamp) {
        grid.destroyCellByIndex(i);
      }
    }
    // Clear dirtyStructure caused by removing detached cells themselves
    grid.dirtyStructure = false;

    return {
      chunkCount: activeChunkCount,
      dissolvedCount: this.dissolvedCount,
      solveMs: performance.now() - t0,
    };
  }

  private populateChunk(
    grid: VoxelGrid,
    out: DetachedChunkData,
    cells: Int32Array,
    count: number,
    cutSliceY: number,
    cutPivotX: number,
    cutPivotY: number,
    cutPivotZ: number,
    cutLeanX: number,
    cutLeanZ: number,
  ): void {
    const nx = grid.nx;
    const strideY = grid.strideY;
    let totalMass = 0;
    let sumX = 0;
    let sumY = 0;
    let sumZ = 0;
    let minY = 9999;

    for (let i = 0; i < count; i += 1) {
      const idx = cells[i];
      const y = (idx / strideY) | 0;
      const rem = idx - y * strideY;
      const z = (rem / nx) | 0;
      const x = rem - z * nx;
      const mat = grid.material[idx];
      const m = MATERIALS[mat].mass;
      totalMass += m;
      sumX += (grid.ox + x + 0.5) * m;
      sumY += (grid.oy + y + 0.5) * m;
      sumZ += (grid.oz + z + 0.5) * m;
      if (y < minY) minY = y;
    }

    const comX = totalMass > 0 ? sumX / totalMass : grid.ox;
    const comY = totalMass > 0 ? sumY / totalMass : grid.oy;
    const comZ = totalMass > 0 ? sumZ / totalMass : grid.oz;

    let px = comX;
    let py = comY;
    let pz = comZ;
    let lx = 0;
    let lz = 0;

    if (cutSliceY >= 0 && minY > cutSliceY) {
      px = cutPivotX;
      py = cutPivotY;
      pz = cutPivotZ;
      lx = cutLeanX;
      lz = cutLeanZ;
    } else {
      px = comX;
      py = grid.oy + minY;
      pz = comZ;
    }

    out.cellCount = count;
    out.pivotX = px;
    out.pivotY = py;
    out.pivotZ = pz;
    out.comX = comX;
    out.comY = comY;
    out.comZ = comZ;
    out.leanX = lx;
    out.leanZ = lz;
    out.totalMass = totalMass;

    // Store ONLY exposed cells for visual rendering (inner cells don't need instances)
    let expCount = 0;
    const basePx = Math.round(px);
    const basePy = Math.round(py);
    const basePz = Math.round(pz);
    for (let i = 0; i < count; i += 1) {
      const idx = cells[i];
      if (grid.exposed[idx] === 0) continue;
      const y = (idx / strideY) | 0;
      const rem = idx - y * strideY;
      const z = (rem / nx) | 0;
      const x = rem - z * nx;
      out.localX[expCount] = grid.ox + x - basePx;
      out.localY[expCount] = grid.oy + y - basePy;
      out.localZ[expCount] = grid.oz + z - basePz;
      out.matId[expCount] = grid.material[idx];
      expCount += 1;
    }
    out.exposedCount = expCount;
  }

  private dissolveChunk(chunk: DetachedChunkData): void {
    for (let i = 0; i < chunk.exposedCount; i += 1) {
      if (this.dissolvedCount >= this.maxCells) break;
      const d = this.dissolvedCount;
      this.dissolvedX[d] = Math.round(chunk.pivotX) + chunk.localX[i] + 0.5;
      this.dissolvedY[d] = Math.round(chunk.pivotY) + chunk.localY[i] + 0.5;
      this.dissolvedZ[d] = Math.round(chunk.pivotZ) + chunk.localZ[i] + 0.5;
      this.dissolvedMat[d] = chunk.matId[i];
      this.dissolvedCount += 1;
    }
    chunk.cellCount = 0;
    chunk.exposedCount = 0;
  }

  private dissolveCellList(grid: VoxelGrid, cells: Int32Array, count: number): void {
    const nx = grid.nx;
    const strideY = grid.strideY;
    for (let i = 0; i < count; i += 1) {
      if (this.dissolvedCount >= this.maxCells) break;
      const idx = cells[i];
      if (grid.exposed[idx] === 0) continue;
      const y = (idx / strideY) | 0;
      const rem = idx - y * strideY;
      const z = (rem / nx) | 0;
      const x = rem - z * nx;
      const d = this.dissolvedCount;
      this.dissolvedX[d] = grid.ox + x + 0.5;
      this.dissolvedY[d] = grid.oy + y + 0.5;
      this.dissolvedZ[d] = grid.oz + z + 0.5;
      this.dissolvedMat[d] = grid.material[idx];
      this.dissolvedCount += 1;
    }
  }
}
