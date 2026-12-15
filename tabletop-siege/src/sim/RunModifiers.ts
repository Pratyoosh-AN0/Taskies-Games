import { ENEMIES, type EnemyId, type MovementKind } from '../data/enemies';
import { deepFreeze as freezeDeep } from '../data/freeze';
import { MERGE_RULES, RULES } from '../data/rules';
import {
  TOWERS,
  type BranchKey,
  type BrittleSpec,
  type DeepFreezeSpec,
  type NapalmSpec,
  type OverloadSpec,
  type SlowSpec,
  type StatMod,
  type TowerId,
} from '../data/towers';
import { actFor, hpFor, SPIKES, type SpikeKind } from '../data/waves';

export type ModifierScope = 'tower' | 'enemy' | 'economy';
export type ModifierOp = 'add' | 'mul' | 'set';

export interface Modifier {
  id: string;
  scope: ModifierScope;
  filter?: string;
  stat: string;
  op: ModifierOp;
  value: number;
}

export interface ResolvedTowerStats {
  id: TowerId;
  name: string;
  cost: number;
  damage: number;
  rate: number;
  range: number;
  targets: { ground: boolean; air: boolean };
  attackKind: 'homing' | 'ballistic' | 'chain';
  projectileSpeed: number;
  flightTime: number;
  splashRadius: number;
  chainTargets: number;
  chainFalloff: number;
  jumpRadius: number;
  slow: SlowSpec | null;
  deepFreeze: DeepFreezeSpec | null;
  brittle: BrittleSpec | null;
  napalm: NapalmSpec | null;
  overload: OverloadSpec | null;
}

export interface ResolvedEnemyStats {
  id: EnemyId;
  hp: number;
  speed: number;
  bounty: number;
  lifeCost: number;
  movement: MovementKind;
  flyHeight: number;
  isBoss: boolean;
}

export interface ResolvedEconomy {
  startCoins: number;
  startLives: number;
  earlyCallCoinsPerSec: number;
  waveClearBonusBase: number;
  waveClearBonusPerWave: number;
  sellRefund: number;
  bountyMult: number;
}

function applyOp(current: number, op: ModifierOp, value: number): number {
  if (op === 'add') return current + value;
  if (op === 'mul') return current * value;
  return value;
}

function applyStatMod(target: Record<string, number>, mod: StatMod | Modifier): void {
  if (mod.stat in target) {
    target[mod.stat] = applyOp(target[mod.stat], mod.op, mod.value);
  }
}

export class RunModifiers {
  private readonly list: Modifier[] = [];
  private _version = 1;
  private readonly towerCache = new Map<string, ResolvedTowerStats>();
  private economyCache: { version: number; value: ResolvedEconomy } | null = null;

  get version(): number {
    return this._version;
  }

  add(mod: Modifier): void {
    this.remove(mod.id);
    this.list.push({ ...mod });
    this.invalidate();
  }

  remove(id: string): void {
    const idx = this.list.findIndex((m) => m.id === id);
    if (idx !== -1) {
      this.list.splice(idx, 1);
      this.invalidate();
    }
  }

  clear(): void {
    if (this.list.length === 0) return;
    this.list.length = 0;
    this.invalidate();
  }

  resolveTowerStats(
    id: TowerId,
    level: 1 | 2 | 3,
    branch?: BranchKey,
    mergeRank: 0 | 1 | 2 = 0,
  ): ResolvedTowerStats {
    const cached = this.resolveTowerStatsReadonly(id, level, branch, mergeRank);
    return {
      ...cached,
      targets: { ...cached.targets },
      slow: cached.slow ? { ...cached.slow } : null,
      deepFreeze: cached.deepFreeze ? { ...cached.deepFreeze } : null,
      brittle: cached.brittle ? { ...cached.brittle } : null,
      napalm: cached.napalm ? { ...cached.napalm } : null,
      overload: cached.overload ? { ...cached.overload } : null,
    };
  }

  /**
   * Safeguard 4: strictly frozen cached stats for zero-allocation hot combat loops.
   */
  resolveTowerStatsReadonly(
    id: TowerId,
    level: 1 | 2 | 3,
    branch?: BranchKey,
    mergeRank: 0 | 1 | 2 = 0,
  ): ResolvedTowerStats {
    const cacheKey = `${id}:${level}:${branch ?? '-'}:${mergeRank}:${this._version}`;
    let cached = this.towerCache.get(cacheKey);
    if (!cached) {
      const cfg = TOWERS[id];
      const numeric: Record<string, number> = {
        cost: cfg.cost,
        damage: cfg.damage,
        rate: cfg.rate,
        range: cfg.range,
        splashRadius: cfg.attack.kind === 'ballistic' ? cfg.attack.splashRadius : 0,
        chainTargets: cfg.attack.kind === 'chain' ? cfg.attack.chainTargets : 1,
      };

      if (level >= 2) {
        for (const mod of cfg.upgrades.level2.mods) {
          applyStatMod(numeric, mod);
        }
      }

      let deepFreeze: DeepFreezeSpec | null = null;
      let brittle: BrittleSpec | null = null;
      let napalm: NapalmSpec | null = null;
      let overload: OverloadSpec | null = null;

      if (level === 3 && branch) {
        const branchCfg = cfg.upgrades.branches[branch];
        for (const mod of branchCfg.mods) {
          applyStatMod(numeric, mod);
        }
        deepFreeze = branchCfg.deepFreeze ? { ...branchCfg.deepFreeze } : null;
        brittle = branchCfg.brittle ? { ...branchCfg.brittle } : null;
        napalm = branchCfg.napalm ? { ...branchCfg.napalm } : null;
        overload = branchCfg.overload ? { ...branchCfg.overload } : null;
      }

      if (mergeRank > 0) {
        numeric.damage *= MERGE_RULES.damageMultPerRank ** mergeRank;
        numeric.rate *= MERGE_RULES.rateMultPerRank ** mergeRank;
        numeric.range += MERGE_RULES.rangeAddPerRank * mergeRank;
      }

      for (const mod of this.list) {
        if (mod.scope !== 'tower') continue;
        if (mod.filter && mod.filter !== id) continue;
        applyStatMod(numeric, mod);
      }

      const built: ResolvedTowerStats = freezeDeep({
        id,
        name: level === 3 && branch ? cfg.upgrades.branches[branch].name : cfg.name,
        cost: Math.max(1, Math.round(numeric.cost)),
        damage: numeric.damage,
        rate: Math.max(0.05, numeric.rate),
        range: Math.max(0.25, numeric.range),
        targets: { ground: cfg.targets.ground, air: cfg.targets.air },
        attackKind: cfg.attack.kind,
        projectileSpeed: cfg.attack.kind === 'homing' ? cfg.attack.speed : 0,
        flightTime: cfg.attack.kind === 'ballistic' ? cfg.attack.flightTime : 0,
        splashRadius: Math.max(0, numeric.splashRadius),
        chainTargets: Math.max(1, Math.round(numeric.chainTargets)),
        chainFalloff: cfg.attack.kind === 'chain' ? cfg.attack.falloff : 1,
        jumpRadius: cfg.attack.kind === 'chain' ? cfg.attack.jumpRadius : 0,
        slow: cfg.slow ? { ...cfg.slow } : null,
        deepFreeze,
        brittle,
        napalm,
        overload,
      });
      this.towerCache.set(cacheKey, built);
      return built;
    }

    return cached;
  }

  resolveEnemyStats(
    id: EnemyId,
    waveNumber: number,
    spike?: SpikeKind,
  ): ResolvedEnemyStats {
    const cfg = ENEMIES[id];
    const act = actFor(waveNumber);
    const spikeSpeedMult = spike && SPIKES[spike].speedMult ? SPIKES[spike].speedMult! : 1;

    const numeric: Record<string, number> = {
      hp: hpFor(cfg.hp, waveNumber, cfg.isBoss, cfg.bossBaseWave ?? 5),
      speed: cfg.speed * act.speedMult * spikeSpeedMult,
      bounty: cfg.bounty * act.bountyMult,
      lifeCost: cfg.lifeCost,
    };

    for (const mod of this.list) {
      if (mod.scope !== 'enemy') continue;
      if (mod.filter && mod.filter !== id) continue;
      applyStatMod(numeric, mod);
    }

    return {
      id,
      hp: Math.max(1, Math.round(numeric.hp)),
      speed: Math.max(0.1, numeric.speed),
      bounty: Math.max(0, Math.round(numeric.bounty)),
      lifeCost: Math.max(1, Math.round(numeric.lifeCost)),
      movement: cfg.movement,
      flyHeight: cfg.flyHeight,
      isBoss: cfg.isBoss,
    };
  }

  resolveEconomy(): ResolvedEconomy {
    if (!this.economyCache || this.economyCache.version !== this._version) {
      const numeric: Record<string, number> = {
        startCoins: RULES.startCoins,
        startLives: RULES.startLives,
        earlyCallCoinsPerSec: RULES.earlyCallCoinsPerSec,
        waveClearBonusBase: RULES.waveClearBonusBase,
        waveClearBonusPerWave: RULES.waveClearBonusPerWave,
        sellRefund: RULES.sellRefund,
        bountyMult: 1,
      };

      for (const mod of this.list) {
        if (mod.scope !== 'economy') continue;
        applyStatMod(numeric, mod);
      }

      this.economyCache = {
        version: this._version,
        value: {
          startCoins: Math.max(0, Math.round(numeric.startCoins)),
          startLives: Math.max(1, Math.round(numeric.startLives)),
          earlyCallCoinsPerSec: Math.max(0, numeric.earlyCallCoinsPerSec),
          waveClearBonusBase: Math.max(0, numeric.waveClearBonusBase),
          waveClearBonusPerWave: Math.max(0, numeric.waveClearBonusPerWave),
          sellRefund: Math.max(0, Math.min(1, numeric.sellRefund)),
          bountyMult: Math.max(0, numeric.bountyMult),
        },
      };
    }

    return { ...this.economyCache.value };
  }

  private invalidate(): void {
    this._version += 1;
    this.towerCache.clear();
    this.economyCache = null;
  }
}
