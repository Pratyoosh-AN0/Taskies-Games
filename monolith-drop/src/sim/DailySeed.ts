import type { StageDef } from './BlockSim';
import { generateEndlessStage } from './EndlessGenerator';

export const DAILY_FLOORS = [1, 3, 6] as const;

export interface DailyGauntlet {
  dateKey: string;
  seed: number;
  stages: StageDef[];
  totalPar: number;
}

export function getUtcDateKey(date = new Date()): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

export function hashDailySeed(dateKey: string): number {
  const input = `daily:${dateKey}`;
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function generateDailyGauntlet(dateKey = getUtcDateKey()): DailyGauntlet {
  const seed = hashDailySeed(dateKey);
  const stages: StageDef[] = [];
  let totalPar = 0;

  for (let i = 0; i < DAILY_FLOORS.length; i++) {
    const floor = DAILY_FLOORS[i];
    const generated = generateEndlessStage(seed, floor);
    generated.stage.id = 2000 + i + 1;
    generated.stage.name = `Daily ${i + 1}/3`;
    stages.push(generated.stage);
    totalPar += generated.par;
  }

  return { dateKey, seed, stages, totalPar };
}
