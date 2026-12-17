import { ENEMIES, ENEMY_SCALING, type EnemyId } from './enemies';
import { deepFreeze } from './freeze';

export interface WaveGroup {
  enemy: EnemyId;
  count: number;
  interval: number;
  delay: number;
}

export type SpikeKind = 'surge' | 'rush';

export interface WaveDefinition {
  groups: readonly WaveGroup[];
  spike?: SpikeKind;
  boss?: boolean;
}

export interface ActTuning {
  act: 1 | 2 | 3;
  minWave: number;
  maxWave: number;
  hpMult: number;
  speedMult: number;
  intervalMult: number;
  bountyMult: number;
}

export const ACTS: readonly ActTuning[] = deepFreeze([
  { act: 1, minWave: 1, maxWave: 7, hpMult: 1.04, speedMult: 1.02, intervalMult: 1.0, bountyMult: 1.0 },
  { act: 2, minWave: 8, maxWave: 11, hpMult: 1.27, speedMult: 1.02, intervalMult: 0.85, bountyMult: 1.25 },
  { act: 3, minWave: 12, maxWave: 15, hpMult: 1.53, speedMult: 1.07, intervalMult: 0.8, bountyMult: 1.5 },
]);

export const SPIKES: Record<SpikeKind, { countMult?: number; intervalMult?: number; speedMult?: number }> =
  deepFreeze({
    surge: { countMult: 1.0, intervalMult: 0.72 },
    rush: { speedMult: 1.2 },
  });

export const WAVES: readonly WaveDefinition[] = deepFreeze([
  // Act 1 (Waves 1–7): introduce one enemy type per wave (W1-5) + smooth mixed warmup (W6-7)
  { groups: [{ enemy: 'mouse', count: 10, interval: 0.95, delay: 0 }] },
  {
    groups: [
      { enemy: 'mouse', count: 8, interval: 0.85, delay: 0 },
      { enemy: 'marble', count: 14, interval: 0.45, delay: 3 },
    ],
  },
  {
    groups: [
      { enemy: 'mouse', count: 10, interval: 0.8, delay: 0 },
      { enemy: 'robot', count: 3, interval: 2.4, delay: 3 },
    ],
  },
  {
    groups: [
      { enemy: 'mouse', count: 8, interval: 0.8, delay: 0 },
      { enemy: 'plane', count: 6, interval: 1.1, delay: 3 },
    ],
  },
  {
    boss: true,
    groups: [
      { enemy: 'boss', count: 1, interval: 1.0, delay: 2 },
      { enemy: 'mouse', count: 10, interval: 0.75, delay: 0 },
      { enemy: 'marble', count: 12, interval: 0.45, delay: 5 },
    ],
  },
  {
    groups: [
      { enemy: 'robot', count: 5, interval: 1.8, delay: 0 },
      { enemy: 'marble', count: 18, interval: 0.38, delay: 2 },
      { enemy: 'mouse', count: 10, interval: 0.7, delay: 5 },
    ],
  },
  {
    groups: [
      { enemy: 'plane', count: 8, interval: 0.9, delay: 0 },
      { enemy: 'robot', count: 5, interval: 1.6, delay: 2 },
      { enemy: 'marble', count: 14, interval: 0.4, delay: 5 },
    ],
  },

  // Act 2 (Waves 8–11): Surge spike, mixed armor+air pressure, Wave 10 Air Boss
  {
    spike: 'surge',
    groups: [
      { enemy: 'mouse', count: 24, interval: 0.32, delay: 0 },
      { enemy: 'marble', count: 36, interval: 0.22, delay: 2 },
      { enemy: 'robot', count: 5, interval: 1.6, delay: 4 },
      { enemy: 'plane', count: 6, interval: 0.85, delay: 5 },
    ],
  },
  {
    groups: [
      { enemy: 'robot', count: 9, interval: 1.3, delay: 0 },
      { enemy: 'plane', count: 10, interval: 0.8, delay: 2 },
      { enemy: 'marble', count: 24, interval: 0.28, delay: 4 },
    ],
  },
  {
    boss: true,
    groups: [
      { enemy: 'boss_blimp', count: 1, interval: 1.0, delay: 2 },
      { enemy: 'robot', count: 8, interval: 1.4, delay: 0 },
      { enemy: 'plane', count: 10, interval: 0.85, delay: 3 },
      { enemy: 'marble', count: 20, interval: 0.3, delay: 6 },
    ],
  },
  {
    groups: [
      { enemy: 'robot', count: 10, interval: 1.15, delay: 0 },
      { enemy: 'mouse', count: 20, interval: 0.4, delay: 2 },
      { enemy: 'marble', count: 32, interval: 0.24, delay: 4 },
      { enemy: 'plane', count: 8, interval: 0.8, delay: 6 },
    ],
  },

  // Act 3 (Waves 12–15): Climax, Rush spike, Finale Boss
  {
    groups: [
      { enemy: 'plane', count: 16, interval: 0.6, delay: 0 },
      { enemy: 'robot', count: 12, interval: 1.0, delay: 2 },
      { enemy: 'marble', count: 40, interval: 0.18, delay: 4 },
    ],
  },
  {
    spike: 'rush',
    groups: [
      { enemy: 'mouse', count: 40, interval: 0.22, delay: 0 },
      { enemy: 'marble', count: 60, interval: 0.14, delay: 1 },
      { enemy: 'marble', count: 60, interval: 0.14, delay: 3 },
      { enemy: 'robot', count: 8, interval: 1.2, delay: 5 },
    ],
  },
  {
    groups: [
      { enemy: 'robot', count: 16, interval: 0.85, delay: 0 },
      { enemy: 'plane', count: 16, interval: 0.6, delay: 2 },
      { enemy: 'marble', count: 50, interval: 0.16, delay: 3 },
      { enemy: 'mouse', count: 28, interval: 0.25, delay: 5 },
    ],
  },
  {
    boss: true,
    groups: [
      { enemy: 'boss_golem', count: 1, interval: 1.0, delay: 2 },
      { enemy: 'robot', count: 8, interval: 1.2, delay: 0 },
      { enemy: 'plane', count: 10, interval: 0.75, delay: 3 },
      { enemy: 'marble', count: 32, interval: 0.22, delay: 5 },
      { enemy: 'marble', count: 24, interval: 0.2, delay: 9 },
      { enemy: 'mouse', count: 20, interval: 0.3, delay: 6 },
    ],
  },
]);

const ENDLESS_BOSS_ROTATION: readonly EnemyId[] = ['boss', 'boss_blimp', 'boss_golem'];

export function waveDefinitionFor(waveNumber: number): WaveDefinition | null {
  if (waveNumber < 1) return null;
  if (waveNumber <= WAVES.length) return WAVES[waveNumber - 1];

  const offset = waveNumber - WAVES.length - 1;
  const tier = Math.floor(offset / 5) + 1;
  const theme = offset % 5;

  const capMice = Math.min(45, 22 + tier * 5);
  const capMarble = Math.min(90, 44 + tier * 10);
  const capRobot = Math.min(28, 10 + tier * 4);
  const capPlane = Math.min(28, 10 + tier * 4);

  if (theme === 0) {
    return {
      spike: 'surge',
      groups: [
        { enemy: 'mouse', count: capMice, interval: 0.24, delay: 0 },
        { enemy: 'marble', count: capMarble, interval: 0.14, delay: 1.5 },
        { enemy: 'robot', count: Math.min(24, 6 + tier * 3), interval: 0.9, delay: 3 },
      ],
    };
  }
  if (theme === 1) {
    return {
      groups: [
        { enemy: 'plane', count: capPlane, interval: 0.5, delay: 0 },
        { enemy: 'robot', count: Math.min(26, 8 + tier * 3), interval: 0.95, delay: 2 },
        { enemy: 'mouse', count: Math.min(40, 18 + tier * 4), interval: 0.32, delay: 3.5 },
      ],
    };
  }
  if (theme === 2) {
    return {
      groups: [
        { enemy: 'robot', count: capRobot, interval: 0.8, delay: 0 },
        { enemy: 'plane', count: Math.min(24, 8 + tier * 3), interval: 0.58, delay: 2 },
        { enemy: 'marble', count: Math.min(80, 36 + tier * 8), interval: 0.16, delay: 4 },
      ],
    };
  }
  if (theme === 3) {
    return {
      spike: 'rush',
      groups: [
        { enemy: 'mouse', count: capMice, interval: 0.22, delay: 0 },
        { enemy: 'marble', count: capMarble, interval: 0.13, delay: 1 },
        { enemy: 'plane', count: Math.min(24, 10 + tier * 2), interval: 0.52, delay: 3 },
      ],
    };
  }

  // Boss milestone on waves 20, 25, 30...
  const bossIdx = Math.floor((waveNumber - 20) / 5);
  const primaryBoss = ENDLESS_BOSS_ROTATION[bossIdx % ENDLESS_BOSS_ROTATION.length];
  const groups: WaveGroup[] = [
    { enemy: primaryBoss, count: 1, interval: 1.0, delay: 2 },
    { enemy: 'robot', count: Math.min(24, 8 + tier * 2), interval: 1.0, delay: 0 },
    { enemy: 'plane', count: Math.min(22, 10 + tier * 2), interval: 0.65, delay: 2.5 },
    { enemy: 'marble', count: Math.min(72, 32 + tier * 8), interval: 0.18, delay: 4 },
  ];
  if (waveNumber >= 30) {
    const escortBoss = ENDLESS_BOSS_ROTATION[(bossIdx + 1) % ENDLESS_BOSS_ROTATION.length];
    groups.push({ enemy: escortBoss, count: 1, interval: 1.0, delay: 6 });
  }
  return { boss: true, groups };
}

export interface WavePreview {
  wave: number;
  counts: readonly { enemy: EnemyId; count: number }[];
  hasAir: boolean;
  isBoss: boolean;
  spike?: SpikeKind;
}

export function wavePreview(waveNumber: number): WavePreview | null {
  const def = waveDefinitionFor(waveNumber);
  if (!def) return null;
  const spike = def.spike;
  const countMult = spike && SPIKES[spike].countMult ? SPIKES[spike].countMult! : 1;

  const order: EnemyId[] = [];
  const totals = new Map<EnemyId, number>();
  for (const g of def.groups) {
    const qty = Math.max(1, Math.round(g.count * countMult));
    if (!totals.has(g.enemy)) {
      order.push(g.enemy);
      totals.set(g.enemy, qty);
    } else {
      totals.set(g.enemy, totals.get(g.enemy)! + qty);
    }
  }

  const counts = order.map((enemy) => ({ enemy, count: totals.get(enemy)! }));
  const hasAir = order.some((id) => ENEMIES[id].movement === 'air');
  const isBoss = Boolean(def.boss || order.some((id) => ENEMIES[id].isBoss));

  return {
    wave: waveNumber,
    counts,
    hasAir,
    isBoss,
    spike,
  };
}

export function actFor(waveNumber: number): ActTuning {
  if (waveNumber > WAVES.length) {
    const extra = waveNumber - WAVES.length;
    return {
      act: 3,
      minWave: 16,
      maxWave: 9999,
      hpMult: 1.5 + extra * 0.08,
      speedMult: Math.min(1.32, 1.06 + extra * 0.015),
      intervalMult: Math.max(0.55, 0.8 - extra * 0.015),
      bountyMult: 1.5,
    };
  }
  for (const act of ACTS) {
    if (waveNumber >= act.minWave && waveNumber <= act.maxWave) {
      return act;
    }
  }
  return ACTS[ACTS.length - 1];
}

export function hpFor(
  baseHp: number,
  waveNumber: number,
  isBoss = false,
  bossBaseWave = 5,
): number {
  const act = actFor(waveNumber);
  const exponent = isBoss ? Math.max(0, waveNumber - bossBaseWave) : Math.max(0, waveNumber - 1);
  return Math.round(baseHp * ENEMY_SCALING.hpScalePerWave ** exponent * act.hpMult);
}
