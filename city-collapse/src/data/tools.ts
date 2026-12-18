export type ToolId = 'sledgehammer' | 'rpg';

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
}

export const PHASE1_TOOLS: readonly ToolSpec[] = Object.freeze([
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
  }),
]);

export function getToolSpec(id: ToolId): ToolSpec {
  return PHASE1_TOOLS.find((t) => t.id === id) ?? PHASE1_TOOLS[0];
}
