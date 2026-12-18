export interface LotDims {
  readonly nx: number;
  readonly ny: number;
  readonly nz: number;
}

export const CITY_GRID = Object.freeze({
  cols: 4,
  rows: 4,
  lotPitch: 15,
  originX: -30,
  originZ: -45,
  maxLots: 16,
  spawnCol: 1,
  spawnRow: 3,
  frontShopCol: 1,
  frontShopRow: 2,
} as const);

export const CELL_BUDGET = Object.freeze({
  desktop: 20_000,
  mobile: 12_000,
} as const);

export const REBUILD_BUDGET = Object.freeze({
  desktopMs: 20,
  mobileMs: 60,
  wipeDurationSec: 0.3,
} as const);

export const MAX_CASCADE_GENERATION = 3;

export const SKYSCRAPER_VARIANTS: readonly LotDims[] = Object.freeze([
  Object.freeze({ nx: 8, ny: 36, nz: 8 }),
  Object.freeze({ nx: 8, ny: 30, nz: 7 }),
  Object.freeze({ nx: 7, ny: 27, nz: 8 }),
  Object.freeze({ nx: 8, ny: 24, nz: 8 }),
  Object.freeze({ nx: 7, ny: 33, nz: 7 }),
]);

export const MIDRISE_DIMS: LotDims = Object.freeze({ nx: 6, ny: 15, nz: 6 });
export const SHOP_DIMS: LotDims = Object.freeze({ nx: 5, ny: 6, nz: 5 });
