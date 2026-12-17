import type { BranchKey, TowerId } from '../data/towers';
import type { Simulation } from './Simulation';

export type BotPolicy = 'mixed' | 'novice' | 'experienced' | `mono:${TowerId}:${BranchKey}`;

export interface CoinsEarnedSnapshot {
  5?: number;
  10?: number;
  15?: number;
}

export interface BotRunResult {
  policy: BotPolicy;
  seed: number;
  won: boolean;
  waveReached: number;
  livesLeft: number;
  bossKilledWave5: boolean;
  totalCoinsEarned: number;
  coinsEarnedByWave: CoinsEarnedSnapshot;
  secondsSimulated: number;
}

export function runBot(
  sim: Simulation,
  policy: BotPolicy,
  options: { maxSeconds?: number; dt?: number } = {},
): BotRunResult {
  const maxSeconds = options.maxSeconds ?? 600;
  const dt = options.dt ?? 1 / 30;
  const stepsMax = Math.ceil(maxSeconds / dt);

  let bossKilledWave5 = false;
  let totalCoinsEarned = sim.coins;
  const coinsEarnedByWave: CoinsEarnedSnapshot = {};

  const offBoss = sim.events.on('bossKill', ({ wave }) => {
    if (wave === 5) bossKilledWave5 = true;
  });
  const offKill = sim.events.on('enemyKill', ({ bounty }) => {
    const econ = sim.run.modifiers.resolveEconomy();
    totalCoinsEarned += Math.round(bounty * econ.bountyMult);
  });
  const offClear = sim.events.on('waveClear', ({ wave, bonus }) => {
    totalCoinsEarned += bonus;
    if (wave === 5) coinsEarnedByWave[5] = totalCoinsEarned;
    else if (wave === 10) coinsEarnedByWave[10] = totalCoinsEarned;
    else if (wave === 15) coinsEarnedByWave[15] = totalCoinsEarned;
  });

  const ranked25 = sim.board.rankedBuildableTiles(2.5);
  const ranked30 = sim.board.rankedBuildableTiles(3.0);
  const ranked20 = sim.board.rankedBuildableTiles(2.0);
  const rankedAir25 = sim.board.rankedAntiAirTiles(2.5);
  const rankedAir20 = sim.board.rankedAntiAirTiles(2.0);

  const firstFreeTile = (ranked: typeof ranked25) => {
    for (let i = 0; i < ranked.length; i += 1) {
      const t = ranked[i];
      if (!sim.towers.isOccupied(t.c, t.r)) return t;
    }
    return null;
  };

  const countByType = (type: TowerId): number => {
    let n = 0;
    for (const t of sim.towers.towers) {
      if (t.towerId === type) n += 1;
    }
    return n;
  };

  const upgradeCheapest = (preferBranch: Record<TowerId, BranchKey>): boolean => {
    let bestAction: { id: number; kind: 'L2' | 'L3'; branch?: BranchKey; cost: number } | null =
      null;
    for (const t of sim.towers.towers) {
      if (t.level === 1) {
        const cost = sim.upgradeCost(t.id);
        if (cost !== null && sim.coins >= cost) {
          if (!bestAction || cost < bestAction.cost) {
            bestAction = { id: t.id, kind: 'L2', cost };
          }
        }
      } else if (t.level === 2) {
        const br = preferBranch[t.towerId];
        const cost = sim.branchCost(t.id, br);
        if (cost !== null && sim.coins >= cost) {
          if (!bestAction || cost < bestAction.cost) {
            bestAction = { id: t.id, kind: 'L3', branch: br, cost };
          }
        }
      }
    }
    if (!bestAction) return false;
    if (bestAction.kind === 'L2') return sim.upgradeTower(bestAction.id);
    return sim.chooseBranch(bestAction.id, bestAction.branch!);
  };

  const chooseMixedBranch = (id: number): BranchKey => {
    const rec = sim.towers.getById(id);
    if (!rec) return 'A';
    if (rec.towerId === 'dart') {
      // First 2 Darts -> Gatling (DPS), 3rd -> Sniper (global anti-air/boss finish)
      const snipers = sim.towers.towers.filter(
        (t) => t.towerId === 'dart' && t.level === 3 && t.branch === 'B',
      ).length;
      const gatlings = sim.towers.towers.filter(
        (t) => t.towerId === 'dart' && t.level === 3 && t.branch === 'A',
      ).length;
      return gatlings >= 2 && snipers < 1 ? 'B' : 'A';
    }
    if (rec.towerId === 'frost') {
      const hasBrittle = sim.towers.towers.some(
        (t) => t.towerId === 'frost' && t.level === 3 && t.branch === 'B',
      );
      return hasBrittle ? 'A' : 'B'; // Brittle first (+25% dmg), then Deep Freeze
    }
    if (rec.towerId === 'mortar') {
      const hasNapalm = sim.towers.towers.some(
        (t) => t.towerId === 'mortar' && t.level === 3 && t.branch === 'B',
      );
      return hasNapalm ? 'A' : 'B'; // Napalm first, then Big Bertha
    }
    const storms = sim.towers.towers.filter(
      (t) => t.towerId === 'tesla' && t.level === 3 && t.branch === 'A',
    ).length;
    const overloads = sim.towers.towers.filter(
      (t) => t.towerId === 'tesla' && t.level === 3 && t.branch === 'B',
    ).length;
    return storms >= 2 && overloads < 1 ? 'B' : 'A';
  };

  const upgradeOne = (type: TowerId): boolean => {
    for (const t of sim.towers.towers) {
      if (t.towerId !== type || t.level === 3) continue;
      if (t.level === 1) {
        const c = sim.upgradeCost(t.id);
        if (c !== null && sim.coins >= c) return sim.upgradeTower(t.id);
      } else {
        const br = chooseMixedBranch(t.id);
        const c = sim.branchCost(t.id, br);
        if (c !== null && sim.coins >= c) return sim.chooseBranch(t.id, br);
      }
    }
    return false;
  };

  const hasUnupgraded = (type?: TowerId): boolean =>
    sim.towers.towers.some((t) => (!type || t.towerId === type) && t.level < 3);

  const spendMixed = (waveNum: number): void => {
    for (let guard = 0; guard < 18; guard += 1) {
      let didSomething = false;
      const darts = countByType('dart');
      const mortars = countByType('mortar');
      const frosts = countByType('frost');
      const teslas = countByType('tesla');

      // Core Act 1 spine: 1 Dart -> 1 Mortar -> 1 Frost -> 2nd Dart (air) -> upgrade Frost/Mortar/Dart -> 1st Tesla
      if (darts < 1) {
        const tile = firstFreeTile(ranked25);
        if (tile && sim.placeTower('dart', tile.c, tile.r)) didSomething = true;
      } else if (waveNum >= 2 && mortars < 1) {
        const tile = firstFreeTile(ranked30);
        if (tile && sim.placeTower('mortar', tile.c, tile.r)) didSomething = true;
      } else if (waveNum >= 3 && frosts < 1) {
        const tile = firstFreeTile(ranked20);
        if (tile && sim.placeTower('frost', tile.c, tile.r)) didSomething = true;
      } else if (waveNum >= 4 && darts < 2) {
        const tile = firstFreeTile(rankedAir25);
        if (tile && sim.placeTower('dart', tile.c, tile.r)) didSomething = true;
      } else if (waveNum >= 5 && teslas < 1) {
        const tile = firstFreeTile(rankedAir20);
        if (tile && sim.placeTower('tesla', tile.c, tile.r)) didSomething = true;
      } else if (
        hasUnupgraded('frost') ||
        hasUnupgraded('mortar') ||
        hasUnupgraded('dart') ||
        hasUnupgraded('tesla')
      ) {
        // Upgrade existing towers before adding Act 2/3 copies
        if (
          upgradeOne('frost') ||
          upgradeOne('mortar') ||
          upgradeOne('dart') ||
          upgradeOne('tesla')
        ) {
          didSomething = true;
        }
      } else if (waveNum >= 7 && darts < 3) {
        const tile = firstFreeTile(rankedAir25);
        if (tile && sim.placeTower('dart', tile.c, tile.r)) didSomething = true;
      } else if (waveNum >= 8 && mortars < 2) {
        const tile = firstFreeTile(ranked30);
        if (tile && sim.placeTower('mortar', tile.c, tile.r)) didSomething = true;
      } else if (waveNum >= 9 && teslas < 2) {
        const tile = firstFreeTile(rankedAir20);
        if (tile && sim.placeTower('tesla', tile.c, tile.r)) didSomething = true;
      } else if (waveNum >= 10 && frosts < 2) {
        const tile = firstFreeTile(ranked20);
        if (tile && sim.placeTower('frost', tile.c, tile.r)) didSomething = true;
      } else if (waveNum >= 11) {
        // Act 3 scaling: alternate Tesla (air+chain) and Mortar (Big Bertha/Napalm) & Dart (Gatling)
        const nextType: TowerId =
          teslas <= mortars + 1
            ? 'tesla'
            : mortars <= darts
              ? 'mortar'
              : 'dart';
        const ranked =
          nextType === 'mortar'
            ? ranked30
            : nextType === 'tesla'
              ? rankedAir20
              : rankedAir25;
        const tile = firstFreeTile(ranked);
        if (tile && sim.placeTower(nextType, tile.c, tile.r)) didSomething = true;
      }

      if (!didSomething) break;
    }
  };

  const spendMono = (towerId: TowerId, branch: BranchKey): void => {
    const ranked =
      towerId === 'mortar' ? ranked30 : towerId === 'dart' ? ranked25 : ranked20;
    const monoBranches: Record<TowerId, BranchKey> = {
      dart: branch,
      mortar: branch,
      frost: branch,
      tesla: branch,
    };

    for (let guard = 0; guard < 16; guard += 1) {
      let didSomething = false;
      const tile = firstFreeTile(ranked);
      if (sim.towers.count < 4 && tile && sim.placeTower(towerId, tile.c, tile.r)) {
        didSomething = true;
      } else if (upgradeCheapest(monoBranches)) {
        didSomething = true;
      } else if (tile && sim.placeTower(towerId, tile.c, tile.r)) {
        didSomething = true;
      }
      if (!didSomething) break;
    }
  };

  const spendNovice = (waveNum: number): void => {
    // First-time reactive player: builds un-merged base Dart/Mortar on mediocre slots, upgrades haphazardly, late anti-air
    const dartTiles = ranked25;
    const mortarTiles = ranked30;
    const lastFree = (arr: typeof ranked25) => {
      for (let i = Math.floor(arr.length * 0.45); i < arr.length; i += 1) {
        if (!sim.towers.isOccupied(arr[i].c, arr[i].r)) return arr[i];
      }
      return firstFreeTile(arr);
    };

    for (let guard = 0; guard < 10; guard += 1) {
      let didSomething = false;
      if (countByType('dart') < 3) {
        const t = lastFree(dartTiles);
        if (t && sim.placeTower('dart', t.c, t.r)) didSomething = true;
      } else if (waveNum >= 3 && countByType('mortar') < 3) {
        const t = lastFree(mortarTiles);
        if (t && sim.placeTower('mortar', t.c, t.r)) didSomething = true;
      } else if (waveNum >= 6 && sim.towers.count < 10) {
        const type: TowerId = sim.towers.count % 2 === 0 ? 'mortar' : 'dart';
        const t = lastFree(type === 'mortar' ? mortarTiles : dartTiles);
        if (t && sim.placeTower(type, t.c, t.r)) didSomething = true;
      } else if (upgradeCheapest({ dart: 'B', mortar: 'A', frost: 'A', tesla: 'B' })) {
        didSomething = true;
      }
      if (!didSomething) break;
    }
  };

  const tileRank = new Map<string, number>();
  for (let i = 0; i < ranked25.length; i += 1) {
    tileRank.set(`${ranked25[i].c},${ranked25[i].r}`, i);
  }

  const tryMergeDuplicates = (): boolean => {
    if (sim.towers.count < 11 || sim.coins < 150) return false;
    for (let i = 0; i < sim.towers.towers.length; i += 1) {
      const a = sim.towers.towers[i];
      if (a.towerId === 'frost' || a.level < 2 || a.mergeRank >= 1) continue;
      const partners = sim.towers.findMergePartners(a.id);
      if (partners.length > 0) {
        const b = partners[0];
        const rankA = tileRank.get(`${a.c},${a.r}`) ?? 999;
        const rankB = tileRank.get(`${b.c},${b.r}`) ?? 999;
        const [targetId, partnerId] = rankA <= rankB ? [a.id, b.id] : [b.id, a.id];
        return sim.mergeTowers(targetId, partnerId);
      }
    }
    return false;
  };

  const spendExperienced = (waveNum: number): void => {
    spendMixed(waveNum);
    if (waveNum >= 12 && tryMergeDuplicates()) {
      spendMixed(waveNum);
    }
  };

  const spend = () => {
    const waveNum = sim.waves.currentWaveNumber;
    if (policy === 'mixed') {
      spendMixed(waveNum);
      if (waveNum >= 12 && tryMergeDuplicates()) {
        spendMixed(waveNum);
      }
    } else if (policy === 'novice') {
      spendNovice(waveNum);
    } else if (policy === 'experienced') {
      spendExperienced(waveNum);
    } else {
      const [, typeStr, brStr] = policy.split(':') as ['mono', TowerId, BranchKey];
      spendMono(typeStr, brStr);
    }
  };

  let steps = 0;
  const spendsMidWave = policy === 'mixed' || policy === 'experienced';
  const midWaveInterval = Math.max(1, Math.round(1 / dt));
  while (steps < stepsMax && (sim.state === 'build' || sim.state === 'wave')) {
    if (sim.waves.canCall) {
      spend();
      const callRes = sim.callWave();
      if (callRes.started && callRes.bonus > 0) {
        totalCoinsEarned += callRes.bonus;
      }
    } else if (spendsMidWave && steps % midWaveInterval === 0) {
      spend();
    }
    sim.step(dt);
    steps += 1;
  }

  offBoss();
  offKill();
  offClear();

  return {
    policy,
    seed: sim.run.runSeed,
    won: sim.state === 'won',
    waveReached: sim.waves.currentWaveNumber,
    livesLeft: sim.lives,
    bossKilledWave5,
    totalCoinsEarned,
    coinsEarnedByWave,
    secondsSimulated: steps * dt,
  };
}
