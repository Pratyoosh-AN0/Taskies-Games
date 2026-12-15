import { deepFreeze } from './freeze';

export type EnemyId =
  | 'mouse'
  | 'marble'
  | 'robot'
  | 'plane'
  | 'boss'
  | 'boss_blimp'
  | 'boss_golem';

export type MovementKind = 'path' | 'air';

export interface EnemyConfig {
  id: EnemyId;
  name: string;
  hp: number;
  speed: number;
  bounty: number;
  lifeCost: number;
  movement: MovementKind;
  flyHeight: number;
  isBoss: boolean;
  bossBaseWave?: number;
  bossTrait?: string;
  poolSize: number;
}

export const ENEMY_IDS: readonly EnemyId[] = deepFreeze([
  'mouse',
  'marble',
  'robot',
  'plane',
  'boss',
  'boss_blimp',
  'boss_golem',
]);

export const BOSS_IDS: readonly EnemyId[] = deepFreeze(['boss', 'boss_blimp', 'boss_golem']);

export const ENEMY_SCALING = deepFreeze({
  hpScalePerWave: 1.12,
} as const);

export const ENEMIES: Record<EnemyId, EnemyConfig> = deepFreeze({
  mouse: {
    id: 'mouse',
    name: 'Wind-up mouse',
    hp: 30,
    speed: 1.6,
    bounty: 5,
    lifeCost: 1,
    movement: 'path',
    flyHeight: 0,
    isBoss: false,
    poolSize: 96,
  },
  marble: {
    id: 'marble',
    name: 'Marble swarm',
    hp: 15,
    speed: 1.3,
    bounty: 3,
    lifeCost: 1,
    movement: 'path',
    flyHeight: 0,
    isBoss: false,
    poolSize: 128,
  },
  robot: {
    id: 'robot',
    name: 'Tin robot',
    hp: 150,
    speed: 0.7,
    bounty: 18,
    lifeCost: 1,
    movement: 'path',
    flyHeight: 0,
    isBoss: false,
    poolSize: 64,
  },
  plane: {
    id: 'plane',
    name: 'Paper plane',
    hp: 60,
    speed: 1.2,
    bounty: 12,
    lifeCost: 1,
    movement: 'air',
    flyHeight: 0.9,
    isBoss: false,
    poolSize: 64,
  },
  boss: {
    id: 'boss',
    name: 'Jack-in-the-box',
    hp: 1500,
    speed: 0.5,
    bounty: 150,
    lifeCost: 10,
    movement: 'path',
    flyHeight: 0,
    isBoss: true,
    bossBaseWave: 5,
    bossTrait: 'Spring Hop',
    poolSize: 4,
  },
  boss_blimp: {
    id: 'boss_blimp',
    name: 'Clockwork Zeppelin',
    hp: 750,
    speed: 0.26,
    bounty: 100,
    lifeCost: 10,
    movement: 'air',
    flyHeight: 1.05,
    isBoss: true,
    bossBaseWave: 5,
    bossTrait: 'Air Boss',
    poolSize: 4,
  },
  boss_golem: {
    id: 'boss_golem',
    name: 'Clockwork Tin Titan',
    hp: 2050,
    speed: 0.55,
    bounty: 260,
    lifeCost: 10,
    movement: 'path',
    flyHeight: 0,
    isBoss: true,
    bossBaseWave: 5,
    bossTrait: 'Toy Factory',
    poolSize: 4,
  },
});
