export type ToolId = 'fists' | 'sledgehammer' | 'rpg';

export interface ToolSpec {
  readonly id: ToolId;
  readonly name: string;
  readonly tier: number;
  readonly damage: number;
  readonly radius: number;
  readonly range: number;
  readonly cooldownSec: number;
  readonly isProjectile: boolean;
  readonly projectileSpeed: number;
  readonly meterThreshold: number;
}

export const PHASE3_TOOLS: readonly ToolSpec[] = Object.freeze([
  Object.freeze({
    id: 'fists',
    name: 'Fists',
    tier: 1,
    damage: 1,
    radius: 0.8,
    range: 4.5,
    cooldownSec: 0.22,
    isProjectile: false,
    projectileSpeed: 0,
    meterThreshold: 0,
  }),
  Object.freeze({
    id: 'sledgehammer',
    name: 'Sledgehammer',
    tier: 3, // Tier 3: breaks Glass/Wood/Brick, shops, mid-rises, cars; clinks on Concrete/Steel
    damage: 6,
    radius: 1.5,
    range: 5.5,
    cooldownSec: 0.38,
    isProjectile: false,
    projectileSpeed: 0,
    meterThreshold: 200,
  }),
  Object.freeze({
    id: 'rpg',
    name: 'Prototype RPG',
    tier: 5, // Breaks all materials including Tier 5 Steel
    damage: 40,
    radius: 2.5,
    range: 85,
    cooldownSec: 0.65,
    isProjectile: true,
    projectileSpeed: 32,
    meterThreshold: 1600,
  }),
]);

export const PHASE1_TOOLS: readonly ToolSpec[] = PHASE3_TOOLS;

export function getToolSpec(id: ToolId): ToolSpec {
  const found = PHASE3_TOOLS.find((t) => t.id === id);
  if (!found) {
    throw new Error(`Unknown tool id: ${id}`);
  }
  return found;
}

export function getUnlockedTools(meterScore: number): ToolSpec[] {
  return PHASE3_TOOLS.filter((t) => meterScore >= t.meterThreshold);
}

export function getNextToolSpec(meterScore: number): ToolSpec | null {
  for (const t of PHASE3_TOOLS) {
    if (meterScore < t.meterThreshold) return t;
  }
  return null;
}
