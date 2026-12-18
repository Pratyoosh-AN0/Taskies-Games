/**
 * Fixed-capacity object pool. All items are created up front, so acquire() and
 * release() never allocate. Exhausting the pool is a programming error and throws.
 */
export class ObjectPool<T> {
  readonly capacity: number;
  private readonly items: T[] = [];
  private readonly inUse: boolean[] = [];
  private readonly freeStack: number[] = [];
  private active = 0;

  constructor(
    capacity: number,
    factory: () => T,
    private readonly resetItem?: (item: T) => void,
  ) {
    if (!Number.isInteger(capacity) || capacity < 1) {
      throw new Error('ObjectPool capacity must be a positive integer');
    }
    this.capacity = capacity;
    for (let i = 0; i < capacity; i += 1) {
      this.items.push(factory());
      this.inUse.push(false);
    }
    for (let i = capacity - 1; i >= 0; i -= 1) this.freeStack.push(i);
  }

  get activeCount(): number {
    return this.active;
  }

  get freeCount(): number {
    return this.capacity - this.active;
  }

  acquire(): T {
    const index = this.freeStack.pop();
    if (index === undefined) throw new Error('ObjectPool exhausted');
    this.inUse[index] = true;
    this.active += 1;
    return this.items[index];
  }

  release(item: T): void {
    const index = this.items.indexOf(item);
    if (index < 0) throw new Error('ObjectPool.release: item does not belong to this pool');
    if (!this.inUse[index]) throw new Error('ObjectPool.release: item is not active');
    this.resetItem?.(item);
    this.inUse[index] = false;
    this.active -= 1;
    this.freeStack.push(index);
  }

  releaseAll(): void {
    this.freeStack.length = 0;
    for (let i = this.capacity - 1; i >= 0; i -= 1) {
      if (this.inUse[i]) {
        this.resetItem?.(this.items[i]);
        this.inUse[i] = false;
      }
      this.freeStack.push(i);
    }
    this.active = 0;
  }
}
