import { expect, test } from '@playwright/test';
import { GameFlow, ObjectPool, SafeStorage, SeededRng } from '@shell/headless';

test('GameFlow transitions and enforces the death-input guard', () => {
  const flow = new GameFlow({ deathInputGuardMs: 120 });
  const transitions: string[] = [];
  const unsubscribe = flow.onStateChange((next, prev) => {
    transitions.push(`${prev}->${next}`);
  });

  expect(flow.getState()).toBe('playing');
  expect(flow.isPlaying()).toBe(true);

  flow.pause();
  expect(flow.getState()).toBe('paused');
  flow.resume();
  expect(flow.getState()).toBe('playing');

  flow.triggerDeath(1000);
  expect(flow.getState()).toBe('dead');
  expect(flow.canRestart(1000)).toBe(false);
  expect(flow.canRestart(1119)).toBe(false);
  expect(flow.canRestart(1120)).toBe(true);

  expect(flow.restart()).toBe(true);
  expect(flow.getState()).toBe('playing');
  expect(transitions).toEqual([
    'playing->paused',
    'paused->playing',
    'playing->dead',
    'dead->playing',
  ]);

  unsubscribe();
  flow.pause();
  expect(transitions).toHaveLength(4);
});

test('SeededRng is deterministic, supports getState/setState replay, and forks cleanly', () => {
  const a = new SeededRng(4242);
  const b = new SeededRng(4242);
  for (let i = 0; i < 10; i += 1) {
    expect(a.next()).toBe(b.next());
  }

  const saved = a.getState();
  const seq1 = [a.next(), a.int(1, 5), a.range(10, 20), a.pick(['x', 'y', 'z'])];

  a.setState(saved);
  const seq2 = [a.next(), a.int(1, 5), a.range(10, 20), a.pick(['x', 'y', 'z'])];
  expect(seq2).toEqual(seq1);

  const stateBeforeFork = a.getState();
  const child1 = a.fork(7);
  const child2 = a.fork(7);
  expect(a.getState()).toBe(stateBeforeFork);
  expect(child1.next()).toBe(child2.next());
});

test('ObjectPool preallocates, reuses instances, and resets cleanly', () => {
  let created = 0;
  let resets = 0;
  const pool = new ObjectPool(
    3,
    () => ({ id: ++created, value: 0 }),
    (item) => {
      item.value = 0;
      resets += 1;
    },
  );

  expect(created).toBe(3);
  expect(pool.capacity).toBe(3);
  expect(pool.activeCount).toBe(0);
  expect(pool.freeCount).toBe(3);

  const item1 = pool.acquire();
  item1.value = 99;
  const item2 = pool.acquire();
  const item3 = pool.acquire();
  expect(pool.activeCount).toBe(3);
  expect(pool.freeCount).toBe(0);
  expect(() => pool.acquire()).toThrow(/exhausted/i);

  pool.release(item1);
  expect(item1.value).toBe(0);
  expect(resets).toBe(1);
  expect(pool.activeCount).toBe(2);

  const reused = pool.acquire();
  expect(reused).toBe(item1);
  expect(created).toBe(3);

  pool.releaseAll();
  expect(pool.activeCount).toBe(0);
  expect(pool.freeCount).toBe(3);
  expect(item2.value).toBe(0);
  expect(item3.value).toBe(0);
});

test('SafeStorage falls back to memory, validates parsed JSON shapes, and never throws', () => {
  const throwingStorage = {
    getItem() {
      throw new Error('blocked');
    },
    setItem() {
      throw new Error('quota');
    },
    removeItem() {
      throw new Error('blocked');
    },
  } as unknown as Storage;

  const store = new SafeStorage(throwingStorage);
  store.setJson('k:v1:pb', { best: 120 });
  const valid = store.getJson(
    'k:v1:pb',
    { best: 0 },
    (v): v is { best: number } =>
      Boolean(v) && typeof v === 'object' && typeof (v as { best?: unknown }).best === 'number',
  );
  expect(valid).toEqual({ best: 120 });

  store.setString('k:v1:bad', '{"best":"oops"}');
  const rejected = store.getJson(
    'k:v1:bad',
    { best: 0 },
    (v): v is { best: number } =>
      Boolean(v) && typeof v === 'object' && typeof (v as { best?: unknown }).best === 'number',
  );
  expect(rejected).toEqual({ best: 0 });
});
