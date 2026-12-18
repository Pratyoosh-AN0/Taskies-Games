export interface DailySeedInfo {
  dateKey: string;
  seed: number;
}

/**
 * Deterministic UTC date (YYYY-MM-DD) -> uint32 seed so all players get the
 * same Daily Seed run order on the same day.
 */
export function dailySeedForDate(date: Date = new Date()): DailySeedInfo {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const dateKey = `${year}-${month}-${day}`;

  // FNV-1a 32-bit hash
  let hash = 0x811c9dc5;
  for (let i = 0; i < dateKey.length; i += 1) {
    hash ^= dateKey.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return { dateKey, seed: (hash >>> 0) || 1 };
}
