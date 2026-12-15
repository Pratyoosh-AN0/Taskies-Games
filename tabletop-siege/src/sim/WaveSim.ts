import { RULES } from '../data/rules';
import { actFor, SPIKES, waveDefinitionFor, WAVES } from '../data/waves';
import type { EnemySim } from './EnemySim';
import type { GameEvents } from './GameEvents';
import type { RunModifiers } from './RunModifiers';

export type WavePhase = 'awaitStart' | 'spawning' | 'clearing' | 'intermission' | 'countdown';

interface ActiveGroupState {
  enemy: (typeof WAVES)[number]['groups'][number]['enemy'];
  totalCount: number;
  interval: number;
  delayRemaining: number;
  spawned: number;
  timer: number;
}

export class WaveSim {
  waveIndex = 0;
  phase: WavePhase = 'awaitStart';
  countdownLeft = 0;
  endlessMode = false;
  betweenWaveHook?: (waveNumber: number) => void;

  private groupStates: ActiveGroupState[] = [];

  get totalWaves(): number {
    return this.endlessMode ? this.currentWaveNumber : WAVES.length;
  }

  get currentWaveNumber(): number {
    return this.waveIndex + 1;
  }

  get canCall(): boolean {
    return this.phase === 'awaitStart' || this.phase === 'countdown';
  }

  callNext(modifiers: RunModifiers, events: GameEvents): { started: boolean; bonus: number } {
    if (this.phase === 'awaitStart') {
      this.beginSpawning(0, events);
      return { started: true, bonus: 0 };
    }
    if (this.phase === 'countdown') {
      const econ = modifiers.resolveEconomy();
      const bonus = Math.floor(econ.earlyCallCoinsPerSec * this.countdownLeft);
      this.countdownLeft = 0;
      this.beginSpawning(bonus, events);
      return { started: true, bonus };
    }
    return { started: false, bonus: 0 };
  }

  jumpToWave(waveNumber: number): void {
    const clamped = Math.max(1, Math.floor(waveNumber));
    this.endlessMode = clamped > WAVES.length;
    this.waveIndex = clamped - 1;
    this.phase = 'awaitStart';
    this.countdownLeft = 0;
    this.groupStates = [];
  }

  enterEndless(): void {
    this.endlessMode = true;
    this.waveIndex = WAVES.length;
    this.phase = 'countdown';
    this.countdownLeft = RULES.buildCountdown;
    this.groupStates = [];
  }

  update(
    dt: number,
    modifiers: RunModifiers,
    enemies: EnemySim,
    events: GameEvents,
    onWaveClear?: (wave: number, bonus: number) => void,
  ): 'ongoing' | 'allCleared' {
    if (this.phase === 'awaitStart') {
      return 'ongoing';
    }

    if (this.phase === 'countdown') {
      this.countdownLeft = Math.max(0, this.countdownLeft - dt);
      if (this.countdownLeft <= 0) {
        this.beginSpawning(0, events);
      }
      return 'ongoing';
    }

    if (this.phase === 'spawning') {
      const waveDef = waveDefinitionFor(this.currentWaveNumber)!;
      let anyPending = false;

      for (let i = 0; i < this.groupStates.length; i += 1) {
        const g = this.groupStates[i];
        if (g.spawned >= g.totalCount) continue;
        anyPending = true;

        if (g.delayRemaining > 0) {
          g.delayRemaining -= dt;
          if (g.delayRemaining > 0) continue;
          const leftover = -g.delayRemaining;
          g.delayRemaining = 0;
          g.timer -= leftover;
        } else {
          g.timer -= dt;
        }

        while (g.spawned < g.totalCount && g.timer <= 0) {
          const stats = modifiers.resolveEnemyStats(
            g.enemy,
            this.currentWaveNumber,
            waveDef.spike,
          );
          enemies.spawn(stats);
          g.spawned += 1;
          g.timer += g.interval;
        }
      }

      if (!anyPending || this.groupStates.every((g) => g.spawned >= g.totalCount)) {
        this.phase = 'clearing';
      }
    }

    if (this.phase === 'clearing' && enemies.activeCount === 0) {
      const clearedWave = this.currentWaveNumber;
      const econ = modifiers.resolveEconomy();
      const bonus = Math.max(
        0,
        Math.round(econ.waveClearBonusBase + econ.waveClearBonusPerWave * clearedWave),
      );
      onWaveClear?.(clearedWave, bonus);
      events.emit('waveClear', { wave: clearedWave, bonus });

      if (!this.endlessMode && this.waveIndex + 1 >= WAVES.length) {
        return 'allCleared';
      }

      // Explicit roguelike seam: waveClear -> intermission -> betweenWaveHook -> countdown
      this.phase = 'intermission';
      this.betweenWaveHook?.(clearedWave);

      this.waveIndex += 1;
      this.phase = 'countdown';
      this.countdownLeft = RULES.buildCountdown;
    }

    return 'ongoing';
  }

  reset(): void {
    this.waveIndex = 0;
    this.phase = 'awaitStart';
    this.countdownLeft = 0;
    this.endlessMode = false;
    this.groupStates = [];
  }

  private beginSpawning(earlyBonus: number, events: GameEvents): void {
    const waveDef = waveDefinitionFor(this.currentWaveNumber)!;
    const act = actFor(this.currentWaveNumber);
    const spike = waveDef.spike ? SPIKES[waveDef.spike] : undefined;
    const countMult = spike?.countMult ?? 1;
    const intervalMult = act.intervalMult * (spike?.intervalMult ?? 1);

    this.groupStates = waveDef.groups.map((g) => ({
      enemy: g.enemy,
      totalCount: Math.max(1, Math.round(g.count * countMult)),
      interval: Math.max(0.08, g.interval * intervalMult),
      delayRemaining: g.delay,
      spawned: 0,
      timer: 0,
    }));

    this.phase = 'spawning';
    events.emit('waveStart', { wave: this.currentWaveNumber, earlyBonus });
  }
}
