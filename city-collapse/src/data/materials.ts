export const enum MaterialId {
  AIR = 0,
  GLASS = 1,
  WOOD = 2,
  BRICK = 3,
  CONCRETE = 4,
  STEEL = 5,
}

export interface MaterialSpec {
  readonly id: MaterialId;
  readonly name: string;
  readonly tier: number;
  readonly hp: number;
  readonly loadBearing: boolean;
  readonly score: number;
  readonly mass: number;
  readonly colorHex: number;
}

export const MATERIALS: readonly MaterialSpec[] = Object.freeze([
  Object.freeze({
    id: MaterialId.AIR,
    name: 'Air',
    tier: 0,
    hp: 0,
    loadBearing: false,
    score: 0,
    mass: 0,
    colorHex: 0x000000,
  }),
  Object.freeze({
    id: MaterialId.GLASS,
    name: 'Glass',
    tier: 1,
    hp: 1,
    loadBearing: false,
    score: 1,
    mass: 0.4,
    colorHex: 0x8fd3e8,
  }),
  Object.freeze({
    id: MaterialId.WOOD,
    name: 'Wood',
    tier: 2,
    hp: 2,
    loadBearing: false,
    score: 2,
    mass: 0.7,
    colorHex: 0xc99a63,
  }),
  Object.freeze({
    id: MaterialId.BRICK,
    name: 'Brick',
    tier: 3,
    hp: 4,
    loadBearing: true,
    score: 4,
    mass: 1.4,
    colorHex: 0xd9735b,
  }),
  Object.freeze({
    id: MaterialId.CONCRETE,
    name: 'Concrete',
    tier: 4,
    hp: 8,
    loadBearing: true,
    score: 8,
    mass: 2.0,
    colorHex: 0xb7bdc2,
  }),
  Object.freeze({
    id: MaterialId.STEEL,
    name: 'Steel',
    tier: 5,
    hp: 16,
    loadBearing: true,
    score: 15,
    mass: 2.8,
    colorHex: 0x6b7a8f,
  }),
]);
