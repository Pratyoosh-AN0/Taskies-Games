import { expect, test } from '@playwright/test';
import { SafeStorage } from '@shell/headless';
import {
  SKINS,
  getSkinById,
  getUnlockedSkins,
  isSkinUnlocked,
  loadSelectedSkin,
  saveSelectedSkin,
} from '../../src/data/skins';

test('Skin milestones unlock cumulatively without spending checkmarks and persist via SafeStorage', () => {
  expect(getUnlockedSkins(0).map((s) => s.id)).toEqual(['brand-green']);
  expect(getUnlockedSkins(25).map((s) => s.id)).toEqual(['brand-green', 'check-gold']);
  expect(getUnlockedSkins(250)).toHaveLength(SKINS.length);

  const midnight = getSkinById('midnight-ink');
  expect(midnight.eyeColor).toBe(0xffffff);
  expect(isSkinUnlocked(midnight, 174)).toBe(false);
  expect(isSkinUnlocked(midnight, 175)).toBe(true);

  const storage = new SafeStorage(null);
  saveSelectedSkin(storage, 'check-gold');
  expect(loadSelectedSkin(storage, 0).id).toBe('brand-green');
  expect(loadSelectedSkin(storage, 25).id).toBe('check-gold');
});
