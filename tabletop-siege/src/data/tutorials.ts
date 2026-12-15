import { deepFreeze } from './freeze';
import type { TowerId } from './towers';

export type TutorialId = 'intro' | TowerId;

export interface TutorialSpec {
  id: TutorialId;
  title: string;
  roleTag: string;
  copy: string;
}

export type TowerTutorialSpec = TutorialSpec & { id: TowerId };

export const INTRO_TUTORIAL: TutorialSpec = deepFreeze({
  id: 'intro',
  title: 'How to Play',
  roleTag: 'Defend the Cake',
  copy: 'Tap any grass tile to place a toy tower, then press Start Wave. Stop the wind-up toys before they eat the birthday cake!',
});

export const TOWER_TUTORIALS: Record<TowerId, TowerTutorialSpec> = deepFreeze({
  dart: {
    id: 'dart',
    title: 'Dart Tower',
    roleTag: 'Air + Ground',
    copy: 'Fast all-rounder. Hits both ground toys and flying Paper Planes.',
  },
  mortar: {
    id: 'mortar',
    title: 'Mortar Tower',
    roleTag: 'Ground Splash',
    copy: 'Heavy splash vs. packed groups. Ground only — cannot hit Paper Planes.',
  },
  frost: {
    id: 'frost',
    title: 'Frost Tower',
    roleTag: 'Chill Slow',
    copy: 'Chills toys to slow them down so nearby towers land extra hits.',
  },
  tesla: {
    id: 'tesla',
    title: 'Tesla Tower',
    roleTag: 'Chain Lightning',
    copy: 'Chain lightning shreds swarms. Best placed inside tight path bends.',
  },
});

export const TUTORIALS: Record<TutorialId, TutorialSpec> = deepFreeze({
  intro: INTRO_TUTORIAL,
  ...TOWER_TUTORIALS,
});

export const FIRST_RUN_NUDGE = 'Tap any grass tile to place a tower';
