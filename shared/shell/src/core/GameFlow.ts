export type GameFlowState = 'playing' | 'paused' | 'dead';

export interface GameFlowOptions {
  /** Milliseconds after death during which restart input is ignored. */
  deathInputGuardMs?: number;
}

export type GameFlowListener = (state: GameFlowState, previous: GameFlowState) => void;

/**
 * Tiny play / pause / dead state machine with a death-input guard.
 * Pure logic: no DOM, no three, and the clock is always passed in by the caller.
 */
export class GameFlow {
  private state: GameFlowState = 'playing';
  private deathAtMs = Number.NEGATIVE_INFINITY;
  private readonly guardMs: number;
  private readonly listeners: GameFlowListener[] = [];

  constructor(options: GameFlowOptions = {}) {
    const guard = options.deathInputGuardMs ?? 120;
    this.guardMs = Number.isFinite(guard) && guard >= 0 ? guard : 120;
  }

  getState(): GameFlowState {
    return this.state;
  }

  isPlaying(): boolean {
    return this.state === 'playing';
  }

  isDead(): boolean {
    return this.state === 'dead';
  }

  get deathInputGuardMs(): number {
    return this.guardMs;
  }

  /** Returns an unsubscribe function. */
  onStateChange(listener: GameFlowListener): () => void {
    this.listeners.push(listener);
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index >= 0) this.listeners.splice(index, 1);
    };
  }

  pause(): void {
    if (this.state === 'playing') this.setState('paused');
  }

  resume(): void {
    if (this.state === 'paused') this.setState('playing');
  }

  triggerDeath(nowMs: number): void {
    if (this.state === 'dead') return;
    this.deathAtMs = nowMs;
    this.setState('dead');
  }

  /** True once the death guard has elapsed. The caller must also require a fresh input edge. */
  canRestart(nowMs: number): boolean {
    return this.state === 'dead' && nowMs - this.deathAtMs >= this.guardMs;
  }

  restart(): boolean {
    if (this.state !== 'dead') return false;
    this.setState('playing');
    return true;
  }

  reset(): void {
    this.deathAtMs = Number.NEGATIVE_INFINITY;
    this.setState('playing');
  }

  private setState(next: GameFlowState): void {
    if (next === this.state) return;
    const previous = this.state;
    this.state = next;
    for (const listener of this.listeners) listener(next, previous);
  }
}
