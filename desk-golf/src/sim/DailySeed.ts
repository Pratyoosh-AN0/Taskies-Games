import { SeededRng } from '@shell/headless';

export function getUtcDateKey(nowMs: number): string {
  const d = new Date(nowMs);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}${m}${day}`;
}

export function hashDateKey(dateKey: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < dateKey.length; i++) {
    hash ^= dateKey.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash ^ 0x9e3779b9) >>> 0;
}

export function pickDailyHoleIndex(dateKey: string, holeCount: number): number {
  if (holeCount <= 1) return 0;
  const rng = new SeededRng(hashDateKey(dateKey));
  return rng.int(0, holeCount - 1);
}
