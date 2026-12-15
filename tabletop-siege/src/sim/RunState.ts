import { RunModifiers } from './RunModifiers';
import { createSeededRandom, hashSeed } from './rng';

export class RunState {
  readonly runSeed: number;
  readonly mapRng: () => number;
  readonly combatRng: () => number;
  readonly draftRng: () => number;
  readonly modifiers = new RunModifiers();

  constructor(runSeed: number) {
    this.runSeed = runSeed >>> 0;
    this.mapRng = createSeededRandom(hashSeed(this.runSeed, 'map'));
    this.combatRng = createSeededRandom(hashSeed(this.runSeed, 'combat'));
    this.draftRng = createSeededRandom(hashSeed(this.runSeed, 'draft'));
  }
}
