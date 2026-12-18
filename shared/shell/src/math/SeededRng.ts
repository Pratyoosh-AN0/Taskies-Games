/**
 * Mulberry32 deterministic PRNG with a single uint32 state, so a run can be
 * snapshotted with getState() and replayed exactly with setState().
 */
export class SeededRng {
  private state: number;

  constructor(seed: number) {
    this.state = SeededRng.normalize(seed);
  }

  private static normalize(seed: number): number {
    return Number.isFinite(seed) ? seed >>> 0 : 0;
  }

  getState(): number {
    return this.state;
  }

  setState(state: number): void {
    this.state = SeededRng.normalize(state);
  }

  /** Uniform float in [0, 1). */
  next(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  range(min: number, max: number): number {
    return min + (max - min) * this.next();
  }

  /** Uniform integer in [minInclusive, maxInclusive]. */
  int(minInclusive: number, maxInclusive: number): number {
    const lo = Math.ceil(minInclusive);
    const hi = Math.floor(maxInclusive);
    return lo + Math.floor(this.next() * (hi - lo + 1));
  }

  pick<T>(items: readonly T[]): T {
    if (items.length === 0) throw new Error('SeededRng.pick: empty list');
    return items[Math.min(items.length - 1, Math.floor(this.next() * items.length))];
  }

  /** Independent child generator. Does not advance this generator. */
  fork(salt: number): SeededRng {
    return new SeededRng((this.state ^ Math.imul(salt | 0, 0x9e3779b1)) >>> 0);
  }
}
