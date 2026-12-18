import { MaterialId } from './materials';

export interface BuildingPlacement {
  readonly id: number;
  readonly name: string;
  readonly ox: number;
  readonly oy: number;
  readonly oz: number;
  readonly nx: number;
  readonly ny: number;
  readonly nz: number;
}

export const SKYSCRAPER_DIMS = Object.freeze({
  nx: 8,
  ny: 36,
  nz: 8,
} as const);

/**
 * Two hollow 8x8x36 skyscrapers spaced 10 units apart (inner faces at x=-5 and x=+5)
 * so toppling Tower A toward +X visibly leans and slams into Tower B.
 */
export const PHASE1_BUILDINGS: readonly BuildingPlacement[] = Object.freeze([
  Object.freeze({
    id: 0,
    name: 'Tower A',
    ox: -13,
    oy: 0,
    oz: -20,
    nx: SKYSCRAPER_DIMS.nx,
    ny: SKYSCRAPER_DIMS.ny,
    nz: SKYSCRAPER_DIMS.nz,
  }),
  Object.freeze({
    id: 1,
    name: 'Tower B',
    ox: 5,
    oy: 0,
    oz: -20,
    nx: SKYSCRAPER_DIMS.nx,
    ny: SKYSCRAPER_DIMS.ny,
    nz: SKYSCRAPER_DIMS.nz,
  }),
]);

export const PHASE1_SPAWN = Object.freeze({
  x: 0,
  y: 0,
  z: 10,
  yaw: 0,
  pitch: 0.16,
} as const);

export const LOT_BOUNDS = Object.freeze({
  size: 140,
  minX: -65,
  maxX: 65,
  minZ: -65,
  maxZ: 65,
} as const);

/**
 * Hollow skyscraper cell blueprint:
 * - Central 2x2 Steel (Tier 5) core
 * - Concrete corner columns + mid-edge piers + spandrel floor slabs every 3 cells
 * - Brick perimeter base ring on y=0..2 between columns
 * - Glass window bays on perimeter non-slab floors
 */
export function skyscraperCellMaterial(
  x: number,
  y: number,
  z: number,
  nx: number,
  ny: number,
  nz: number,
): MaterialId {
  const isCore = x >= 3 && x <= 4 && z >= 3 && z <= 4;
  if (isCore) return MaterialId.STEEL;

  const onPerimeter = x === 0 || x === nx - 1 || z === 0 || z === nz - 1;
  const isFloorSlab = y % 3 === 0 || y === ny - 1;
  if (isFloorSlab) {
    return onPerimeter ? MaterialId.CONCRETE : MaterialId.BRICK;
  }

  if (!onPerimeter) return MaterialId.AIR;

  const isCorner = (x === 0 || x === nx - 1) && (z === 0 || z === nz - 1);
  const isMidPier =
    ((x === 0 || x === nx - 1) && (z === 3 || z === 4)) ||
    ((z === 0 || z === nz - 1) && (x === 3 || x === 4));
  if (isCorner || isMidPier) {
    return MaterialId.CONCRETE;
  }

  if (y <= 2) {
    return MaterialId.BRICK;
  }

  return MaterialId.GLASS;
}

/**
 * 6x6x15 Brick Mid-rise:
 * Strictly <= 12 load-bearing (Brick) cells per slice (4 corners + 4 mid-edge + 2x2 core)
 * so Surgical bonus (<= 12 LB cuts) and Tier-3 Sledgehammer both work cleanly.
 */
export function midriseCellMaterial(
  x: number,
  y: number,
  z: number,
  nx: number,
  ny: number,
  nz: number,
): MaterialId {
  const cx0 = Math.floor((nx - 2) * 0.5);
  const cz0 = Math.floor((nz - 2) * 0.5);
  const isCore = x >= cx0 && x <= cx0 + 1 && z >= cz0 && z <= cz0 + 1;
  if (isCore) return MaterialId.BRICK;

  const isCorner = (x === 0 || x === nx - 1) && (z === 0 || z === nz - 1);
  const isMidPier =
    ((x === 0 || x === nx - 1) && z === cx0) ||
    ((z === 0 || z === nz - 1) && x === cz0);
  if (isCorner || isMidPier) return MaterialId.BRICK;

  const onPerimeter = x === 0 || x === nx - 1 || z === 0 || z === nz - 1;
  const isFloorSlab = y % 3 === 0 || y === ny - 1;
  if (isFloorSlab) {
    return MaterialId.WOOD;
  }

  if (!onPerimeter) return MaterialId.AIR;
  return MaterialId.GLASS;
}

/**
 * 5x5x6 Shopfront: Brick corner piers, Wood walls/roof, Glass shopfront windows.
 */
export function shopCellMaterial(
  x: number,
  y: number,
  z: number,
  nx: number,
  ny: number,
  nz: number,
): MaterialId {
  const isCorner = (x === 0 || x === nx - 1) && (z === 0 || z === nz - 1);
  if (isCorner) return MaterialId.BRICK;

  const onPerimeter = x === 0 || x === nx - 1 || z === 0 || z === nz - 1;
  if (y === ny - 1) return MaterialId.WOOD;
  if (y === 0 && onPerimeter) return MaterialId.WOOD;
  if (!onPerimeter) return MaterialId.AIR;

  // Front face (z === nz - 1) & side windows are Glass
  if (z === nz - 1 && y >= 1 && y <= ny - 2) return MaterialId.GLASS;
  if ((x === 0 || x === nx - 1) && y >= 2 && y <= ny - 2 && z >= 1 && z <= nz - 2) {
    return MaterialId.GLASS;
  }
  return MaterialId.WOOD;
}
