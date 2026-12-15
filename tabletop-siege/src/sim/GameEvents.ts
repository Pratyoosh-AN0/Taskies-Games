import type { EnemyId } from '../data/enemies';
import type { BranchKey, TowerId } from '../data/towers';

export interface GameEventMap {
  runStart: { seed: number; mapSignature: string };
  waveStart: { wave: number; earlyBonus: number };
  waveClear: { wave: number; bonus: number };
  bossKill: { wave: number };
  towerBuild: { id: number; towerId: TowerId; c: number; r: number; cost: number };
  towerUpgrade: { id: number; level: 2 | 3; branch?: BranchKey; mergeRank?: 0 | 1 | 2 };
  towerMerge: {
    targetId: number;
    partnerId: number;
    towerId: TowerId;
    level: 1 | 2 | 3;
    mergeRank: 0 | 1 | 2;
    fromX: number;
    fromZ: number;
    toX: number;
    toZ: number;
  };
  towerFire: {
    id: number;
    towerId: TowerId;
    x: number;
    z: number;
    isBallistic: boolean;
    isOverload: boolean;
  };
  projectileImpact: {
    towerId: TowerId;
    x: number;
    y: number;
    z: number;
    splashRadius: number;
    isNapalm: boolean;
  };
  bossAbility: { bossId: EnemyId; kind: 'hop' | 'summon'; x: number; y: number; z: number };
  endlessStart: { wave: number };
  towerSell: { id: number; refund: number };
  enemyHit: { uid: number; enemyId: EnemyId; damage: number; x: number; y: number; z: number };
  enemyKill: {
    uid: number;
    enemyId: EnemyId;
    bounty: number;
    x: number;
    y: number;
    z: number;
    isBoss: boolean;
  };
  cakeDamaged: { lifeCost: number; lives: number; maxLives: number };
  win: { livesLeft: number; stars: number };
  lose: { wave: number };
}

type Listener<K extends keyof GameEventMap> = (payload: GameEventMap[K]) => void;

export class GameEvents {
  private readonly listeners = new Map<keyof GameEventMap, Set<Listener<never>>>();

  on<K extends keyof GameEventMap>(event: K, listener: Listener<K>): () => void {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(listener as Listener<never>);
    return () => {
      set?.delete(listener as Listener<never>);
    };
  }

  emit<K extends keyof GameEventMap>(event: K, payload: GameEventMap[K]): void {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const listener of set) {
      (listener as Listener<K>)(payload);
    }
  }

  clear(): void {
    this.listeners.clear();
  }
}
