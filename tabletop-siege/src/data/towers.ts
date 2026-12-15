import { deepFreeze } from './freeze';

export type TowerId = 'dart' | 'mortar' | 'frost' | 'tesla';
export type BranchKey = 'A' | 'B';

export interface StatMod {
  stat: 'damage' | 'rate' | 'range' | 'splashRadius' | 'chainTargets';
  op: 'add' | 'mul' | 'set';
  value: number;
}

export interface SlowSpec {
  strength: number;
  duration: number;
}

export interface DeepFreezeSpec {
  chance: number;
  stunDuration: number;
  bossSlowStrength: number;
}

export interface BrittleSpec {
  duration: number;
  damageTakenMult: number;
}

export interface NapalmSpec {
  duration: number;
  dps: number;
  radius: number;
}

export interface OverloadSpec {
  everyNth: number;
  stunDuration: number;
  bossStunDuration: number;
}

export interface BranchConfig {
  key: BranchKey;
  name: string;
  costMult: number;
  summary: string;
  mods: readonly StatMod[];
  napalm?: NapalmSpec;
  deepFreeze?: DeepFreezeSpec;
  brittle?: BrittleSpec;
  overload?: OverloadSpec;
}

export type AttackConfig =
  | { kind: 'homing'; speed: number }
  | { kind: 'ballistic'; flightTime: number; splashRadius: number }
  | { kind: 'chain'; chainTargets: number; falloff: number; jumpRadius: number };

export interface TowerConfig {
  id: TowerId;
  name: string;
  cost: number;
  damage: number;
  rate: number;
  range: number;
  targets: {
    ground: boolean;
    air: boolean;
  };
  attack: AttackConfig;
  slow?: SlowSpec;
  upgrades: {
    level2: {
      costMult: number;
      mods: readonly StatMod[];
    };
    branches: {
      A: BranchConfig;
      B: BranchConfig;
    };
  };
}

export const TOWER_ORDER: readonly TowerId[] = deepFreeze(['dart', 'mortar', 'frost', 'tesla']);

export const TOWERS: Record<TowerId, TowerConfig> = deepFreeze({
  dart: {
    id: 'dart',
    name: 'Dart',
    cost: 50,
    damage: 8,
    rate: 2.0,
    range: 2.5,
    targets: { ground: true, air: true },
    attack: { kind: 'homing', speed: 12 },
    upgrades: {
      level2: {
        costMult: 0.8,
        mods: [
          { stat: 'damage', op: 'mul', value: 1.6 },
          { stat: 'range', op: 'add', value: 0.25 },
        ],
      },
      branches: {
        A: {
          key: 'A',
          name: 'Gatling',
          costMult: 1.5,
          summary: 'Rapid Swarm Shredder',
          mods: [{ stat: 'rate', op: 'mul', value: 2.0 }],
        },
        B: {
          key: 'B',
          name: 'Sniper',
          costMult: 1.5,
          summary: 'Boss & Air Killer',
          mods: [
            { stat: 'damage', op: 'mul', value: 3.0 },
            { stat: 'range', op: 'add', value: 2.0 },
            { stat: 'rate', op: 'mul', value: 0.5 },
          ],
        },
      },
    },
  },
  mortar: {
    id: 'mortar',
    name: 'Mortar',
    cost: 100,
    damage: 30,
    rate: 0.5,
    range: 3.0,
    targets: { ground: true, air: false },
    attack: { kind: 'ballistic', flightTime: 0.75, splashRadius: 1.0 },
    upgrades: {
      level2: {
        costMult: 0.8,
        mods: [
          { stat: 'damage', op: 'mul', value: 1.6 },
          { stat: 'range', op: 'add', value: 0.25 },
        ],
      },
      branches: {
        A: {
          key: 'A',
          name: 'Big Bertha',
          costMult: 1.5,
          summary: 'Huge Swarm Splash',
          mods: [{ stat: 'splashRadius', op: 'set', value: 1.8 }],
        },
        B: {
          key: 'B',
          name: 'Napalm',
          costMult: 1.5,
          summary: '3s Burning Ground',
          mods: [],
          napalm: { duration: 3.0, dps: 8, radius: 1.0 },
        },
      },
    },
  },
  frost: {
    id: 'frost',
    name: 'Frost',
    cost: 80,
    damage: 2,
    rate: 1.0,
    range: 2.0,
    targets: { ground: true, air: true },
    attack: { kind: 'homing', speed: 10 },
    slow: { strength: 0.35, duration: 1.5 },
    upgrades: {
      level2: {
        costMult: 0.8,
        mods: [
          { stat: 'damage', op: 'mul', value: 1.6 },
          { stat: 'range', op: 'add', value: 0.25 },
        ],
      },
      branches: {
        A: {
          key: 'A',
          name: 'Deep Freeze',
          costMult: 1.5,
          summary: 'Freezes & Slows Bosses',
          mods: [],
          deepFreeze: { chance: 0.2, stunDuration: 1.0, bossSlowStrength: 0.5 },
        },
        B: {
          key: 'B',
          name: 'Brittle',
          costMult: 1.5,
          summary: '+25% Team Damage',
          mods: [],
          brittle: { duration: 1.5, damageTakenMult: 1.25 },
        },
      },
    },
  },
  tesla: {
    id: 'tesla',
    name: 'Tesla',
    cost: 150,
    damage: 14,
    rate: 1.0,
    range: 2.0,
    targets: { ground: true, air: true },
    attack: { kind: 'chain', chainTargets: 3, falloff: 0.7, jumpRadius: 1.6 },
    upgrades: {
      level2: {
        costMult: 0.8,
        mods: [
          { stat: 'damage', op: 'mul', value: 1.6 },
          { stat: 'range', op: 'add', value: 0.25 },
        ],
      },
      branches: {
        A: {
          key: 'A',
          name: 'Storm',
          costMult: 1.5,
          summary: '6-Target Swarm Chain',
          mods: [{ stat: 'chainTargets', op: 'set', value: 6 }],
        },
        B: {
          key: 'B',
          name: 'Overload',
          costMult: 1.5,
          summary: 'Stuns Every 4th Shot',
          mods: [],
          overload: { everyNth: 4, stunDuration: 0.6, bossStunDuration: 0.3 },
        },
      },
    },
  },
});
