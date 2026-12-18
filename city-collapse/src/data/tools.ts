export type ToolId =
  | 'fists'
  | 'wooden_hammer'
  | 'ball_peen'
  | 'sledgehammer'
  | 'firecrackers'
  | 'dynamite'
  | 'flamethrower'
  | 'rpg'
  | 'missile_launcher';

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
  readonly knockbackMult: number;
  readonly chargeMaxSec: number;
  readonly chargeDamageMult: number;
  readonly chargeKnockbackMult: number;
  readonly isThrowable: boolean;
  readonly clusterCount: number;
  readonly fuseSec: number;
  readonly isContinuous: boolean;
  readonly salvoCount: number;
}

export const PHASE5_TOOLS: readonly ToolSpec[] = Object.freeze([
  Object.freeze({
    id: 'fists',
    name: 'Fists',
    tier: 1,
    damage: 1,
    radius: 0.8,
    range: 4.5,
    cooldownSec: 0.2,
    isProjectile: false,
    projectileSpeed: 0,
    meterThreshold: 0,
    knockbackMult: 1.0,
    chargeMaxSec: 0,
    chargeDamageMult: 1,
    chargeKnockbackMult: 1,
    isThrowable: false,
    clusterCount: 0,
    fuseSec: 0,
    isContinuous: false,
    salvoCount: 0,
  }),
  Object.freeze({
    id: 'wooden_hammer',
    name: 'Wooden Hammer',
    tier: 2,
    damage: 2,
    radius: 1.5,
    range: 5.0,
    cooldownSec: 0.34,
    isProjectile: false,
    projectileSpeed: 0,
    meterThreshold: 40,
    knockbackMult: 1.6,
    chargeMaxSec: 0,
    chargeDamageMult: 1,
    chargeKnockbackMult: 1,
    isThrowable: false,
    clusterCount: 0,
    fuseSec: 0,
    isContinuous: false,
    salvoCount: 0,
  }),
  Object.freeze({
    id: 'ball_peen',
    name: 'Ball Peen Hammer',
    tier: 2,
    damage: 4,
    radius: 0.6,
    range: 5.2,
    cooldownSec: 0.26,
    isProjectile: false,
    projectileSpeed: 0,
    meterThreshold: 100,
    knockbackMult: 0.7,
    chargeMaxSec: 0,
    chargeDamageMult: 1,
    chargeKnockbackMult: 1,
    isThrowable: false,
    clusterCount: 0,
    fuseSec: 0,
    isContinuous: false,
    salvoCount: 0,
  }),
  Object.freeze({
    id: 'sledgehammer',
    name: 'Sledgehammer',
    tier: 3,
    damage: 6,
    radius: 1.5,
    range: 5.5,
    cooldownSec: 0.42,
    isProjectile: false,
    projectileSpeed: 0,
    meterThreshold: 200,
    knockbackMult: 1.4,
    chargeMaxSec: 0.7,
    chargeDamageMult: 1.75,
    chargeKnockbackMult: 2.2,
    isThrowable: false,
    clusterCount: 0,
    fuseSec: 0,
    isContinuous: false,
    salvoCount: 0,
  }),
  Object.freeze({
    id: 'firecrackers',
    name: 'Firecrackers',
    tier: 3,
    damage: 3,
    radius: 1.2,
    range: 28,
    cooldownSec: 0.55,
    isProjectile: false,
    projectileSpeed: 17,
    meterThreshold: 360,
    knockbackMult: 1.0,
    chargeMaxSec: 0,
    chargeDamageMult: 1,
    chargeKnockbackMult: 1,
    isThrowable: true,
    clusterCount: 5,
    fuseSec: 0.55,
    isContinuous: false,
    salvoCount: 0,
  }),
  Object.freeze({
    id: 'dynamite',
    name: 'Dynamite',
    tier: 4,
    damage: 20,
    radius: 2.5,
    range: 28,
    cooldownSec: 0.75,
    isProjectile: false,
    projectileSpeed: 18,
    meterThreshold: 600,
    knockbackMult: 1.5,
    chargeMaxSec: 0,
    chargeDamageMult: 1,
    chargeKnockbackMult: 1,
    isThrowable: true,
    clusterCount: 1,
    fuseSec: 1.2,
    isContinuous: false,
    salvoCount: 0,
  }),
  Object.freeze({
    id: 'flamethrower',
    name: 'Flamethrower',
    tier: 4,
    damage: 1.5,
    radius: 1.4,
    range: 9.5,
    cooldownSec: 0,
    isProjectile: false,
    projectileSpeed: 0,
    meterThreshold: 1000,
    knockbackMult: 0.5,
    chargeMaxSec: 0,
    chargeDamageMult: 1,
    chargeKnockbackMult: 1,
    isThrowable: false,
    clusterCount: 0,
    fuseSec: 0,
    isContinuous: true,
    salvoCount: 0,
  }),
  Object.freeze({
    id: 'rpg',
    name: 'Prototype RPG',
    tier: 5,
    damage: 40,
    radius: 2.5,
    range: 85,
    cooldownSec: 0.65,
    isProjectile: true,
    projectileSpeed: 32,
    meterThreshold: 1600,
    knockbackMult: 1.8,
    chargeMaxSec: 0,
    chargeDamageMult: 1,
    chargeKnockbackMult: 1,
    isThrowable: false,
    clusterCount: 0,
    fuseSec: 0,
    isContinuous: false,
    salvoCount: 1,
  }),
  Object.freeze({
    id: 'missile_launcher',
    name: 'Missile Launcher',
    tier: 5,
    damage: 40,
    radius: 2.0,
    range: 90,
    cooldownSec: 0.95,
    isProjectile: true,
    projectileSpeed: 28,
    meterThreshold: 2600,
    knockbackMult: 1.8,
    chargeMaxSec: 0,
    chargeDamageMult: 1,
    chargeKnockbackMult: 1,
    isThrowable: false,
    clusterCount: 0,
    fuseSec: 0,
    isContinuous: false,
    salvoCount: 4,
  }),
]);

export const PHASE4_TOOLS: readonly ToolSpec[] = PHASE5_TOOLS;
export const PHASE3_TOOLS: readonly ToolSpec[] = PHASE5_TOOLS;
export const PHASE1_TOOLS: readonly ToolSpec[] = PHASE5_TOOLS;

export function getToolSpec(id: ToolId): ToolSpec {
  const found = PHASE5_TOOLS.find((t) => t.id === id);
  if (!found) {
    throw new Error(`Unknown tool id: ${id}`);
  }
  return found;
}

export function getUnlockedTools(meterScore: number): ToolSpec[] {
  return PHASE5_TOOLS.filter((t) => meterScore >= t.meterThreshold);
}

export function getNextToolSpec(meterScore: number): ToolSpec | null {
  for (const t of PHASE5_TOOLS) {
    if (meterScore < t.meterThreshold) return t;
  }
  return null;
}
