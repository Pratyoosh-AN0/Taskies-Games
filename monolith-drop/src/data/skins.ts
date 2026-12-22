export type SkinId =
  | 'oxidized-copper'
  | 'brushed-titanium'
  | 'burnished-gold'
  | 'obsidian-damascus';

export interface SkinDef {
  id: SkinId;
  name: string;
  requiredStars: number;
  colorHex: number;
  emissiveHex: number;
  emissiveIntensity: number;
  metalness: number;
  roughness: number;
  swatchHex: string;
}

export const DEFAULT_SKIN_ID: SkinId = 'oxidized-copper';

export const SKINS: readonly SkinDef[] = [
  {
    id: 'oxidized-copper',
    name: 'Oxidized Copper',
    requiredStars: 0,
    colorHex: 0xffffff,
    emissiveHex: 0x000000,
    emissiveIntensity: 0,
    metalness: 0.82,
    roughness: 0.42,
    swatchHex: '#a66341',
  },
  {
    id: 'brushed-titanium',
    name: 'Brushed Titanium',
    requiredStars: 9,
    colorHex: 0xc2d4e8,
    emissiveHex: 0x0b121c,
    emissiveIntensity: 0.25,
    metalness: 0.9,
    roughness: 0.28,
    swatchHex: '#9cb4cc',
  },
  {
    id: 'burnished-gold',
    name: 'Burnished Gold',
    requiredStars: 18,
    colorHex: 0xf7cf74,
    emissiveHex: 0x261704,
    emissiveIntensity: 0.28,
    metalness: 0.88,
    roughness: 0.28,
    swatchHex: '#e5b853',
  },
  {
    id: 'obsidian-damascus',
    name: 'Obsidian Damascus',
    requiredStars: 27,
    colorHex: 0x8d82a8,
    emissiveHex: 0x3a2038,
    emissiveIntensity: 0.55,
    metalness: 0.86,
    roughness: 0.22,
    swatchHex: '#6c5680',
  },
];

export function isSkinId(value: unknown): value is SkinId {
  return (
    value === 'oxidized-copper' ||
    value === 'brushed-titanium' ||
    value === 'burnished-gold' ||
    value === 'obsidian-damascus'
  );
}

export function getSkinById(id: SkinId): SkinDef {
  for (let i = 0; i < SKINS.length; i++) {
    if (SKINS[i].id === id) return SKINS[i];
  }
  return SKINS[0];
}

export function isSkinUnlocked(id: SkinId, totalStars: number): boolean {
  return totalStars >= getSkinById(id).requiredStars;
}

export function resolveUnlockedSkin(id: unknown, totalStars: number): SkinId {
  if (isSkinId(id) && isSkinUnlocked(id, totalStars)) {
    return id;
  }
  return DEFAULT_SKIN_ID;
}
