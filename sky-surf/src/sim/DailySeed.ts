import type { CourseDef } from '../data/course';
import { COURSE_PALETTES } from '../data/courses';
import { generateVerifiedCourse } from './MapValidator';

export function getTodayDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function hashDateSeed(dateKey: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i += 1) {
    h ^= dateKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 900000 + 100000;
}

export function createDailyCourse(date = new Date()): CourseDef {
  const dateKey = getTodayDateKey(date);
  const seed = hashDateSeed(dateKey);
  const palette = COURSE_PALETTES[seed % COURSE_PALETTES.length];
  return generateVerifiedCourse({
    id: `daily-${dateKey}`,
    name: `Daily Surf (${dateKey})`,
    seed,
    stageCount: 6,
    tier: 2,
    palette,
    mode: 'daily',
  });
}
