import type { SafeStorage } from '@shell/headless';
import { STORAGE_KEYS } from './content';

export interface PlayerSkin {
  id: string;
  name: string;
  bodyHex: string;
  bodyColor: number;
  eyeColor: number;
  /** Cumulative lifetime checkmarks required to unlock (no destructive spending). */
  requiredCheckmarks: number;
}

export const SKINS: readonly PlayerSkin[] = [
  {
    id: 'brand-green',
    name: 'Brand Green',
    bodyHex: '#2fae7a',
    bodyColor: 0x2fae7a,
    eyeColor: 0x17332b,
    requiredCheckmarks: 0,
  },
  {
    id: 'check-gold',
    name: 'Check Gold',
    bodyHex: '#FFC83D',
    bodyColor: 0xffc83d,
    eyeColor: 0x17332b,
    requiredCheckmarks: 25,
  },
  {
    id: 'mint-ice',
    name: 'Mint Ice',
    bodyHex: '#6EE7B7',
    bodyColor: 0x6ee7b7,
    eyeColor: 0x17332b,
    requiredCheckmarks: 50,
  },
  {
    id: 'coral-pop',
    name: 'Coral Pop',
    bodyHex: '#FB7185',
    bodyColor: 0xfb7185,
    eyeColor: 0x17332b,
    requiredCheckmarks: 100,
  },
  {
    id: 'midnight-ink',
    name: 'Midnight Ink',
    bodyHex: '#17332B',
    bodyColor: 0x17332b,
    eyeColor: 0xffffff,
    requiredCheckmarks: 175,
  },
  {
    id: 'sky-window',
    name: 'Sky Window',
    bodyHex: '#38BDF8',
    bodyColor: 0x38bdf8,
    eyeColor: 0x17332b,
    requiredCheckmarks: 250,
  },
] as const;

export function getSkinById(id: string): PlayerSkin {
  return SKINS.find((s) => s.id === id) ?? SKINS[0];
}

export function isSkinUnlocked(skin: PlayerSkin, totalCheckmarks: number): boolean {
  return totalCheckmarks >= skin.requiredCheckmarks;
}

export function getUnlockedSkins(totalCheckmarks: number): PlayerSkin[] {
  return SKINS.filter((s) => isSkinUnlocked(s, totalCheckmarks));
}

export function loadSelectedSkin(storage: SafeStorage, totalCheckmarks: number): PlayerSkin {
  const savedId = storage.getString(STORAGE_KEYS.selectedSkin);
  if (!savedId) return SKINS[0];
  const skin = getSkinById(savedId);
  return isSkinUnlocked(skin, totalCheckmarks) ? skin : SKINS[0];
}

export function saveSelectedSkin(storage: SafeStorage, skinId: string): void {
  storage.setString(STORAGE_KEYS.selectedSkin, skinId);
}
