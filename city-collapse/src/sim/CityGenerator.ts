import { SeededRng } from '@shell/headless';
import {
  midriseCellMaterial,
  shopCellMaterial,
  skyscraperCellMaterial,
} from '../data/buildings';
import {
  CELL_BUDGET,
  CITY_GRID,
  MIDRISE_DIMS,
  SHOP_DIMS,
  SKYSCRAPER_VARIANTS,
  type LotDims,
} from '../data/city';
import type { PropKind } from '../data/props';
import type { PropSim } from './PropSim';
import type { VoxelGrid } from './VoxelGrid';

type LotKind = 'empty' | 'shop' | 'midrise' | 'skyscraper';

interface LotSlot {
  col: number;
  row: number;
  kind: LotKind;
  dims: LotDims;
  variantIdx: number;
}

export const enum LotGroundKind {
  STANDARD = 0,
  PARK = 1,
  PLAZA = 2,
  INDUSTRIAL = 3,
}

export interface GeneratedCityResult {
  activeBuildingCount: number;
  totalSolidCells: number;
  hash: number;
  tallestBuildingIndex: number;
  spawnX: number;
  spawnY: number;
  spawnZ: number;
  spawnYaw: number;
  spawnPitch: number;
  lotGroundKinds: Uint8Array;
}

export function generateSeededCity(
  seed: number,
  isMobile: boolean,
  buildings: VoxelGrid[],
  props: PropSim,
): GeneratedCityResult {
  const rng = new SeededRng(seed >>> 0 || 1);
  const maxBudget = isMobile ? CELL_BUDGET.mobile : CELL_BUDGET.desktop;
  const cols = CITY_GRID.cols;
  const rows = CITY_GRID.rows;

  const lots: LotSlot[] = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (c === CITY_GRID.spawnCol && r === CITY_GRID.spawnRow) {
        lots.push({ col: c, row: r, kind: 'empty', dims: SHOP_DIMS, variantIdx: -1 });
      } else if (c === CITY_GRID.frontShopCol && r === CITY_GRID.frontShopRow) {
        lots.push({ col: c, row: r, kind: 'shop', dims: SHOP_DIMS, variantIdx: -1 });
      } else {
        const roll = rng.next();
        if (roll < 0.34) {
          const vIdx = rng.int(0, SKYSCRAPER_VARIANTS.length - 1);
          lots.push({
            col: c,
            row: r,
            kind: 'skyscraper',
            dims: SKYSCRAPER_VARIANTS[vIdx],
            variantIdx: vIdx,
          });
        } else if (roll < 0.72) {
          lots.push({ col: c, row: r, kind: 'midrise', dims: MIDRISE_DIMS, variantIdx: -1 });
        } else {
          lots.push({ col: c, row: r, kind: 'shop', dims: SHOP_DIMS, variantIdx: -1 });
        }
      }
    }
  }

  // Guarantee at least one adjacent skyscraper pair for dominoes (col 2,row 1 & col 3,row 1)
  const domA = lots[1 * cols + 2];
  const domB = lots[1 * cols + 3];
  domA.kind = 'skyscraper';
  domA.variantIdx = 0; // 8x36x8
  domA.dims = SKYSCRAPER_VARIANTS[0];
  domB.kind = 'skyscraper';
  domB.variantIdx = 1 + rng.int(0, SKYSCRAPER_VARIANTS.length - 2); // strictly shorter/different
  domB.dims = SKYSCRAPER_VARIANTS[domB.variantIdx];

  // Enforce NO twin-tower layout: no two orthogonally adjacent skyscrapers share variantIdx
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const slot = lots[r * cols + c];
      if (slot.kind !== 'skyscraper') continue;
      const neighbors = [
        c > 0 ? lots[r * cols + (c - 1)] : null,
        c + 1 < cols ? lots[r * cols + (c + 1)] : null,
        r > 0 ? lots[(r - 1) * cols + c] : null,
        r + 1 < rows ? lots[(r + 1) * cols + c] : null,
      ];
      for (let attempt = 0; attempt < SKYSCRAPER_VARIANTS.length; attempt += 1) {
        const cand = (slot.variantIdx + attempt) % SKYSCRAPER_VARIANTS.length;
        const conflict = neighbors.some((nb) => nb && nb.kind === 'skyscraper' && nb.variantIdx === cand);
        if (!conflict) {
          slot.variantIdx = cand;
          slot.dims = SKYSCRAPER_VARIANTS[cand];
          break;
        }
      }
    }
  }

  // Populate buildings into preallocated VoxelGrid slots
  let activeCount = 0;
  let totalSolid = 0;
  const lotToBuildingIdx = new Int8Array(lots.length).fill(-1);

  for (let i = 0; i < lots.length; i += 1) {
    const slot = lots[i];
    if (slot.kind === 'empty') continue;

    const ox = CITY_GRID.originX + slot.col * CITY_GRID.lotPitch + Math.floor((10 - slot.dims.nx) * 0.5);
    const oz = CITY_GRID.originZ + slot.row * CITY_GRID.lotPitch + Math.floor((10 - slot.dims.nz) * 0.5);
    const grid = buildings[activeCount];
    const label = `${slot.kind}_${slot.col}_${slot.row}`;
    grid.reconfigure(label, ox, 0, oz, slot.dims.nx, slot.dims.ny, slot.dims.nz);

    if (slot.kind === 'skyscraper') {
      grid.populate(skyscraperCellMaterial);
    } else if (slot.kind === 'midrise') {
      grid.populate(midriseCellMaterial);
    } else {
      grid.populate(shopCellMaterial);
    }

    lotToBuildingIdx[i] = activeCount;
    totalSolid += grid.solidCount;
    activeCount += 1;
  }

  // Enforce cell budget: drop low-rises first (shops, then midrises, then excess skyscrapers)
  const dropOrder: LotKind[] = ['shop', 'midrise', 'skyscraper'];
  for (const targetKind of dropOrder) {
    if (totalSolid <= maxBudget) break;
    for (let i = lots.length - 1; i >= 0 && totalSolid > maxBudget; i -= 1) {
      const slot = lots[i];
      if (slot.kind !== targetKind) continue;
      // Keep the front shopfront & primary domino pair if possible
      if (slot.col === CITY_GRID.frontShopCol && slot.row === CITY_GRID.frontShopRow && targetKind === 'shop') {
        continue;
      }
      const bIdx = lotToBuildingIdx[i];
      if (bIdx < 0) continue;
      totalSolid -= buildings[bIdx].solidCount;
      buildings[bIdx].solidCount = 0;
      buildings[bIdx].exposedCount = 0;
      buildings[bIdx].material.fill(0, 0, buildings[bIdx].totalCells);
      buildings[bIdx].exposed.fill(0, 0, buildings[bIdx].totalCells);
      slot.kind = 'empty';
    }
  }

  // Compact active buildings so indices [0..activeCount-1] are non-empty
  let writeIdx = 0;
  for (let i = 0; i < activeCount; i += 1) {
    if (buildings[i].solidCount > 0) {
      if (writeIdx !== i) {
        const dst = buildings[writeIdx];
        const src = buildings[i];
        dst.reconfigure(src.name, src.ox, src.oy, src.oz, src.nx, src.ny, src.nz);
        dst.material.set(src.material.subarray(0, src.totalCells));
        dst.hp.set(src.hp.subarray(0, src.totalCells));
        dst.exposed.set(src.exposed.subarray(0, src.totalCells));
        dst.origSliceLb.set(src.origSliceLb.subarray(0, src.ny));
        dst.solidCount = src.solidCount;
        dst.exposedCount = src.exposedCount;
      }
      writeIdx += 1;
    }
  }
  activeCount = writeIdx;

  // Find tallest building for test hooks
  let tallestIdx = 0;
  let tallestH = -1;
  for (let i = 0; i < activeCount; i += 1) {
    if (buildings[i].ny > tallestH) {
      tallestH = buildings[i].ny;
      tallestIdx = i;
    }
  }

  // Spawn street & plaza props deterministically
  props.clear();
  const streetProps: PropKind[] = ['trash_can', 'crate', 'cafe_chair', 'mailbox', 'streetlamp'];
  const plazaX = CITY_GRID.originX + CITY_GRID.spawnCol * CITY_GRID.lotPitch + 5;
  const plazaZ = CITY_GRID.originZ + CITY_GRID.spawnRow * CITY_GRID.lotPitch + 5;

  // Guaranteed Tier-1 props & cars near spawn facing the front glass shopfront
  props.spawn('crate', plazaX, plazaZ - 9.6, 0.2);
  props.spawn('trash_can', plazaX - 1.4, plazaZ - 9.4, 0);
  props.spawn('crate', plazaX + 1.4, plazaZ - 9.4, 0.3);
  props.spawn('cafe_chair', plazaX - 0.8, plazaZ - 10.2, 0.6);
  props.spawn('cafe_chair', plazaX + 0.7, plazaZ - 10.2, -0.4);
  props.spawn('crate', plazaX - 2.6, plazaZ - 9.8, 0.15);
  props.spawn('trash_can', plazaX + 2.6, plazaZ - 9.6, 1.1);
  props.spawn('mailbox', plazaX - 3.6, plazaZ - 8.8, 0);
  props.spawn('cafe_chair', plazaX + 3.2, plazaZ - 8.8, 0.9);
  props.spawn('trash_can', plazaX + 0.2, plazaZ - 8.6, 2.0);
  props.spawn('car', plazaX + 5.2, plazaZ - 9.5, Math.PI * 0.5);
  props.spawn('car', plazaX - 5.4, plazaZ - 9.5, Math.PI * 0.5);

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const roadX = CITY_GRID.originX + c * CITY_GRID.lotPitch + 11.8;
      const roadZ = CITY_GRID.originZ + r * CITY_GRID.lotPitch + 5.0;
      if (rng.next() < 0.7) {
        const kind = rng.pick(streetProps);
        props.spawn(kind, roadX + rng.range(-0.6, 0.6), roadZ + rng.range(-2.5, 2.5), rng.range(0, Math.PI));
      }
      if (rng.next() < 0.45) {
        props.spawn('car', roadX + 0.4, roadZ + rng.range(-4, 4), rng.next() < 0.5 ? 0 : Math.PI * 0.5);
      }
    }
  }

  // Assign seed-driven ground archetypes for each of the 16 lots
  const lotGroundKinds = new Uint8Array(CITY_GRID.maxLots);
  let parkCount = 0;
  let industrialAssigned = false;
  for (let i = 0; i < lots.length; i += 1) {
    const slot = lots[i];
    if (slot.col === CITY_GRID.spawnCol && slot.row === CITY_GRID.spawnRow) {
      lotGroundKinds[i] = LotGroundKind.PLAZA;
    } else if (slot.kind === 'empty' && parkCount < 2) {
      lotGroundKinds[i] = LotGroundKind.PARK;
      parkCount += 1;
    } else if (slot.kind === 'shop' && !industrialAssigned && rng.next() < 0.65) {
      lotGroundKinds[i] = LotGroundKind.INDUSTRIAL;
      industrialAssigned = true;
    } else if (parkCount === 0 && slot.kind === 'shop') {
      lotGroundKinds[i] = LotGroundKind.PARK;
      parkCount += 1;
    }
  }
  // Guarantee at least 1 park & 1 industrial lot on every seed
  if (parkCount === 0) {
    const fallbackPark = (rng.int(0, 15) === CITY_GRID.spawnRow * 4 + CITY_GRID.spawnCol) ? 0 : rng.int(0, 15);
    lotGroundKinds[fallbackPark] = LotGroundKind.PARK;
  }
  if (!industrialAssigned) {
    for (let i = 0; i < lots.length; i += 1) {
      if (lotGroundKinds[i] === LotGroundKind.STANDARD) {
        lotGroundKinds[i] = LotGroundKind.INDUSTRIAL;
        break;
      }
    }
  }

  const hash = hashCity(buildings, activeCount, props);
  return {
    activeBuildingCount: activeCount,
    totalSolidCells: totalSolid,
    hash,
    tallestBuildingIndex: tallestIdx,
    spawnX: plazaX,
    spawnY: 0,
    spawnZ: plazaZ - 9.0,
    spawnYaw: 0,
    spawnPitch: 0.04,
    lotGroundKinds,
  };
}

export function hashCity(
  buildings: readonly VoxelGrid[],
  activeBuildingCount: number,
  props: PropSim,
): number {
  let h = 2166136261 >>> 0;
  const mix = (v: number) => {
    h ^= v | 0;
    h = Math.imul(h, 16777619) >>> 0;
  };

  mix(activeBuildingCount);
  for (let b = 0; b < activeBuildingCount; b += 1) {
    const g = buildings[b];
    mix(g.ox);
    mix(g.oz);
    mix(g.nx);
    mix(g.ny);
    mix(g.nz);
    mix(g.solidCount);
    for (let i = 0; i < g.totalCells; i += 7) {
      mix(g.material[i]);
    }
  }

  mix(props.activeCount);
  for (let i = 0; i < props.activeCount; i += 1) {
    const p = props.props[i];
    mix(Math.round(p.x * 100));
    mix(Math.round(p.z * 100));
    mix(p.tier);
    mix(p.score);
  }

  return h >>> 0;
}
