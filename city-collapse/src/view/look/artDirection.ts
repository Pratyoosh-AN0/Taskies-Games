/** One place for every colour decision. "Golden-hour toy city": warm key light, cool shadows. */
export const ART = {
  sunDir: [0.62, 0.56, 0.5] as const,
  sunHex: 0xffd9a0,
  sunIntensity: 3.0,
  skyFillHex: 0xd4def2,
  groundFillHex: 0xd8a98c,
  fillIntensity: 2.3,
  skyTopHex: 0x2f7fd0,
  skyMidHex: 0x8cc9ee,
  horizonHex: 0xffdcb4,
  fogDensity: 0.0085,
  exposure: 1.0,
} as const;

export interface FacadePalette {
  readonly wall: number;
  readonly trim: number;
  readonly base: number;
  readonly accent: number;
}

/** Each building gets ONE cohesive palette instead of colours scattered per cell. */
export const FACADES: readonly FacadePalette[] = [
  { wall: 0xe8795a, trim: 0xfff0da, base: 0x7a3b36, accent: 0xf6b48f },
  { wall: 0xf4e3c3, trim: 0xd98e5f, base: 0x8a5a44, accent: 0xffffff },
  { wall: 0x4fa3a5, trim: 0xf7ead2, base: 0x2b5a66, accent: 0x8fd0c8 },
  { wall: 0xf2b84b, trim: 0xfff4dc, base: 0x9a5a2e, accent: 0xffd98a },
  { wall: 0xe9a3a0, trim: 0xfff3ea, base: 0x8c4c58, accent: 0xf8cfc6 },
  { wall: 0x6f86b8, trim: 0xf1ead9, base: 0x38456e, accent: 0xa9b9dc },
];

export const CAR_COLORS = [0xe8503a, 0xf5b82e, 0x2f9fb3, 0xf4efe4, 0x5a6fb5, 0x63b06a] as const;
export const GLASS_HEX = 0x5fa9c4;
