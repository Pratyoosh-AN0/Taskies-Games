export type PropKind =
  | 'trash_can'
  | 'crate'
  | 'cafe_chair'
  | 'mailbox'
  | 'streetlamp'
  | 'car';

export interface PropSpec {
  readonly kind: PropKind;
  readonly tier: number;
  readonly hp: number;
  readonly score: number;
  readonly sx: number;
  readonly sy: number;
  readonly sz: number;
  readonly colorHex: number;
  readonly accentHex: number;
  readonly knockbackScale: number;
  readonly isCar: boolean;
}

export const MAX_PROPS = 96;

export const PROP_SPECS: Record<PropKind, PropSpec> = Object.freeze({
  trash_can: Object.freeze({
    kind: 'trash_can',
    tier: 1,
    hp: 1,
    score: 22,
    sx: 0.6,
    sy: 0.9,
    sz: 0.6,
    colorHex: 0x5c7280,
    accentHex: 0x5c7280,
    knockbackScale: 1.2,
    isCar: false,
  }),
  crate: Object.freeze({
    kind: 'crate',
    tier: 1,
    hp: 1,
    score: 24,
    sx: 0.85,
    sy: 0.85,
    sz: 0.85,
    colorHex: 0xc99a63,
    accentHex: 0xc99a63,
    knockbackScale: 1.1,
    isCar: false,
  }),
  cafe_chair: Object.freeze({
    kind: 'cafe_chair',
    tier: 1,
    hp: 1,
    score: 18,
    sx: 0.55,
    sy: 0.8,
    sz: 0.55,
    colorHex: 0xd9735b,
    accentHex: 0xd9735b,
    knockbackScale: 1.35,
    isCar: false,
  }),
  mailbox: Object.freeze({
    kind: 'mailbox',
    tier: 2,
    hp: 2,
    score: 10,
    sx: 0.5,
    sy: 1.2,
    sz: 0.5,
    colorHex: 0x457b9d,
    accentHex: 0x457b9d,
    knockbackScale: 0.9,
    isCar: false,
  }),
  streetlamp: Object.freeze({
    kind: 'streetlamp',
    tier: 2,
    hp: 3,
    score: 12,
    sx: 0.32,
    sy: 4.2,
    sz: 0.32,
    colorHex: 0x4b5d67,
    accentHex: 0xffc83d,
    knockbackScale: 0.85,
    isCar: false,
  }),
  car: Object.freeze({
    kind: 'car',
    tier: 3,
    hp: 6,
    score: 25,
    sx: 1.85,
    sy: 0.8,
    sz: 3.6,
    colorHex: 0xe05a47,
    accentHex: 0x8fd3e8,
    knockbackScale: 1.45,
    isCar: true,
  }),
});

export const PROP_KINDS: readonly PropKind[] = Object.freeze([
  'trash_can',
  'crate',
  'cafe_chair',
  'mailbox',
  'streetlamp',
  'car',
]);
