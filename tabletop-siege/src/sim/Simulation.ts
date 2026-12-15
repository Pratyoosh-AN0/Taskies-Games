import type { EnemyId } from '../data/enemies';
import { generateMap } from '../data/mapGenerator';
import type { ParsedMap } from '../data/maps';
import { clampDifficulty, computeStars, DIFFICULTY } from '../data/rules';
import { TOWERS, type BranchKey, type TowerId } from '../data/towers';
import { EnemySim } from './EnemySim';
import { GameEvents } from './GameEvents';
import { HazardSim } from './HazardSim';
import { ProjectileSim } from './ProjectileSim';
import { RunState } from './RunState';
import { SimBoard } from './SimBoard';
import { TowerSim, type TowerRecord } from './TowerSim';
import { WaveSim, type WavePhase } from './WaveSim';

export type SimStateName = 'build' | 'wave' | 'won' | 'lost';

export interface StartRunOptions {
  presetMap?: ParsedMap;
  difficulty?: number;
}

export interface SimulationSnapshot {
  runSeed: number;
  mapSignature: string;
  mapFallback: boolean;
  pathCells: number;
  state: SimStateName;
  difficulty: number;
  endlessMode: boolean;
  wave: number;
  totalWaves: number;
  wavePhase: WavePhase;
  countdownLeft: number;
  coins: number;
  lives: number;
  maxLives: number;
  enemiesAlive: number;
  towers: number;
  bossActive: boolean;
  bossId: EnemyId | null;
  bossName: string;
  bossTrait: string;
  bossHpFrac: number;
}

export class Simulation {
  run: RunState;
  board: SimBoard;
  readonly enemies: EnemySim;
  readonly towers: TowerSim;
  readonly projectiles = new ProjectileSim();
  readonly hazards = new HazardSim();
  readonly waves = new WaveSim();
  readonly events = new GameEvents();

  state: SimStateName = 'build';
  difficulty: number = DIFFICULTY.default;
  coins = 200;
  lives = 20;
  maxLives = 20;
  elapsed = 0;

  constructor(initialSeed = 1, options?: StartRunOptions) {
    this.difficulty = clampDifficulty(options?.difficulty ?? DIFFICULTY.default);
    this.run = new RunState(initialSeed);
    this.applyDifficultyModifiers();
    this.board = this.buildBoard(this.run, options);
    this.enemies = new EnemySim(this.board);
    this.towers = new TowerSim(this.board);
    this.applyInitialEconomy();
    this.events.emit('runStart', {
      seed: this.run.runSeed,
      mapSignature: this.board.signature,
    });
  }

  startRun(seed: number, options?: StartRunOptions): void {
    this.difficulty = clampDifficulty(options?.difficulty ?? this.difficulty);
    this.run = new RunState(seed);
    this.applyDifficultyModifiers();
    this.board = this.buildBoard(this.run, options);
    this.enemies.setBoard(this.board);
    this.towers.setBoard(this.board);
    this.projectiles.reset();
    this.hazards.reset();
    this.waves.reset();
    this.elapsed = 0;
    this.state = 'build';
    this.applyInitialEconomy();
    this.events.emit('runStart', {
      seed: this.run.runSeed,
      mapSignature: this.board.signature,
    });
  }

  step(dt: number): void {
    if (this.state !== 'build' && this.state !== 'wave') return;
    this.elapsed += dt;

    const waveOutcome = this.waves.update(
      dt,
      this.run.modifiers,
      this.enemies,
      this.events,
      (_wave, bonus) => {
        if (bonus > 0) this.coins += bonus;
      },
    );
    if (this.waves.phase === 'countdown' || this.waves.phase === 'awaitStart') {
      this.state = 'build';
    } else if (this.waves.phase === 'spawning' || this.waves.phase === 'clearing') {
      this.state = 'wave';
    }

    const onKill = (bounty: number) => {
      const econ = this.run.modifiers.resolveEconomy();
      this.coins += Math.round(bounty * econ.bountyMult);
    };

    this.enemies.update(
      dt,
      (leaked) => {
        this.lives = Math.max(0, this.lives - leaked.lifeCost);
        this.events.emit('cakeDamaged', {
          lifeCost: leaked.lifeCost,
          lives: this.lives,
          maxLives: this.maxLives,
        });
        if (this.lives === 0 && (this.state === 'build' || this.state === 'wave')) {
          this.state = 'lost';
          this.events.emit('lose', { wave: this.waves.currentWaveNumber });
        }
      },
      this.events,
    );

    if (this.lives <= 0) return;

    this.towers.update(
      dt,
      this.run.modifiers,
      this.enemies,
      this.projectiles,
      this.events,
      this.waves.currentWaveNumber,
      onKill,
    );
    this.projectiles.update(
      dt,
      this.enemies,
      this.hazards,
      this.events,
      this.run.combatRng,
      this.waves.currentWaveNumber,
      onKill,
    );
    this.hazards.update(
      dt,
      this.enemies,
      this.events,
      this.waves.currentWaveNumber,
      onKill,
    );
    this.enemies.updateBurn(dt, this.events, this.waves.currentWaveNumber, onKill);
    this.enemies.processBossAbilities(this.run.modifiers, this.waves.currentWaveNumber, this.events);

    if (waveOutcome === 'allCleared' && this.lives > 0 && this.state === 'wave') {
      this.state = 'won';
      const stars = computeStars(this.lives);
      this.events.emit('win', { livesLeft: this.lives, stars });
    }
  }

  placeTower(towerId: TowerId, c: number, r: number): TowerRecord | null {
    if (this.state !== 'build' && this.state !== 'wave') return null;
    const stats = this.run.modifiers.resolveTowerStats(towerId, 1);
    if (this.coins < stats.cost) return null;

    const rec = this.towers.place(towerId, c, r, stats.cost);
    if (!rec) return null;
    this.coins -= stats.cost;
    this.events.emit('towerBuild', {
      id: rec.id,
      towerId,
      c,
      r,
      cost: stats.cost,
    });
    return rec;
  }

  upgradeCost(id: number): number | null {
    return this.towers.upgradeCost(id);
  }

  branchCost(id: number, branch: BranchKey): number | null {
    return this.towers.branchCost(id, branch);
  }

  upgradeTower(id: number): boolean {
    if (this.state !== 'build' && this.state !== 'wave') return false;
    const cost = this.towers.upgradeCost(id);
    if (cost === null || this.coins < cost) return false;
    const rec = this.towers.upgradeToLevel2(id, cost);
    if (!rec) return false;
    this.coins -= cost;
    this.events.emit('towerUpgrade', { id, level: 2 });
    return true;
  }

  chooseBranch(id: number, branch: BranchKey): boolean {
    if (this.state !== 'build' && this.state !== 'wave') return false;
    const cost = this.towers.branchCost(id, branch);
    if (cost === null || this.coins < cost) return false;
    const rec = this.towers.chooseBranch(id, branch, cost);
    if (!rec) return false;
    this.coins -= cost;
    this.events.emit('towerUpgrade', { id, level: 3, branch, mergeRank: rec.mergeRank });
    return true;
  }

  mergeTowers(targetId: number, partnerId: number): boolean {
    if (this.state !== 'build' && this.state !== 'wave') return false;
    const res = this.towers.merge(targetId, partnerId);
    if (!res) return false;
    this.events.emit('towerMerge', {
      targetId: res.target.id,
      partnerId,
      towerId: res.target.towerId,
      level: res.target.level,
      mergeRank: res.target.mergeRank,
      fromX: res.fromX,
      fromZ: res.fromZ,
      toX: res.target.x,
      toZ: res.target.z,
    });
    return true;
  }

  continueEndless(): boolean {
    if (this.state !== 'won') return false;
    this.waves.enterEndless();
    this.state = 'build';
    this.events.emit('endlessStart', { wave: this.waves.currentWaveNumber });
    return true;
  }

  sellRefund(id: number): number {
    const rec = this.towers.getById(id);
    if (!rec) return 0;
    const econ = this.run.modifiers.resolveEconomy();
    return Math.floor(rec.spent * econ.sellRefund);
  }

  sellTower(id: number): number {
    if (this.state !== 'build' && this.state !== 'wave') return 0;
    const rec = this.towers.getById(id);
    if (!rec) return 0;
    const refund = this.sellRefund(id);
    this.towers.remove(id);
    this.coins += refund;
    this.events.emit('towerSell', { id, refund });
    return refund;
  }

  callWave(): { started: boolean; bonus: number } {
    if (this.state !== 'build' || !this.waves.canCall) {
      return { started: false, bonus: 0 };
    }
    const res = this.waves.callNext(this.run.modifiers, this.events);
    if (res.started) {
      if (res.bonus > 0) this.coins += res.bonus;
      this.state = 'wave';
    }
    return res;
  }

  jumpToWave(waveNumber: number): void {
    this.enemies.reset();
    this.projectiles.reset();
    this.hazards.reset();
    this.waves.jumpToWave(waveNumber);
    this.state = 'build';
  }

  bossInfo(): {
    active: boolean;
    bossId: EnemyId | null;
    bossName: string;
    bossTrait: string;
    frac: number;
    hp: number;
    maxHp: number;
  } {
    const info = this.enemies.activeBoss();
    return {
      active: info.active,
      bossId: info.bossId,
      bossName: info.bossName,
      bossTrait: info.bossTrait,
      frac: info.active && info.maxHp > 0 ? Math.max(0, Math.min(1, info.hp / info.maxHp)) : 0,
      hp: Math.ceil(info.hp),
      maxHp: info.maxHp,
    };
  }

  towerCost(towerId: TowerId): number {
    return this.run.modifiers.resolveTowerStats(towerId, 1).cost;
  }

  towerBranchLabel(towerId: TowerId, branch: BranchKey): string {
    return TOWERS[towerId].upgrades.branches[branch].name;
  }

  snapshot(): SimulationSnapshot {
    const boss = this.bossInfo();
    return {
      runSeed: this.run.runSeed,
      mapSignature: this.board.signature,
      mapFallback: this.board.fallback,
      pathCells: this.board.map.path.length,
      state: this.state,
      difficulty: this.difficulty,
      endlessMode: this.waves.endlessMode,
      wave: this.waves.currentWaveNumber,
      totalWaves: this.waves.totalWaves,
      wavePhase: this.waves.phase,
      countdownLeft: this.waves.countdownLeft,
      coins: this.coins,
      lives: this.lives,
      maxLives: this.maxLives,
      enemiesAlive: this.enemies.activeCount,
      towers: this.towers.count,
      bossActive: boss.active,
      bossId: boss.bossId,
      bossName: boss.bossName,
      bossTrait: boss.bossTrait,
      bossHpFrac: boss.frac,
    };
  }

  private applyDifficultyModifiers(): void {
    if (this.difficulty === 1) return;
    this.run.modifiers.add({
      id: 'difficulty:hp',
      scope: 'enemy',
      stat: 'hp',
      op: 'mul',
      value: this.difficulty,
    });
    this.run.modifiers.add({
      id: 'difficulty:speed',
      scope: 'enemy',
      stat: 'speed',
      op: 'mul',
      value: 1 + (this.difficulty - 1) * DIFFICULTY.speedSlope,
    });
  }

  private buildBoard(run: RunState, options?: StartRunOptions): SimBoard {
    if (options?.presetMap) {
      return new SimBoard(options.presetMap, false);
    }
    const gen = generateMap(run.mapRng);
    return new SimBoard(gen.map, gen.fallback);
  }

  private applyInitialEconomy(): void {
    const econ = this.run.modifiers.resolveEconomy();
    this.coins = econ.startCoins;
    this.lives = econ.startLives;
    this.maxLives = econ.startLives;
  }
}
