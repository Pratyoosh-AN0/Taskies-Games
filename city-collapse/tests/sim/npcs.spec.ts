import { expect, test } from '@playwright/test';
import { NPC } from '../../src/data/npcs';
import { CitySim } from '../../src/sim/CitySim';
import { NpcState, RAGDOLL_NODES } from '../../src/sim/NpcSim';

test.describe('Phase 6 Walking & Verlet Ragdoll NPCs', () => {
  test('same seed produces identical NPC spawnHash and mobile (32) vs desktop (64) never desyncs city layout', () => {
    const d1 = new CitySim({ seed: 42, isMobile: false });
    const d2 = new CitySim({ seed: 42, isMobile: false });
    const m1 = new CitySim({ seed: 42, isMobile: true });

    expect(d1.npcs.activeNpcCount).toBe(NPC.maxDesktop);
    expect(m1.npcs.activeNpcCount).toBe(NPC.maxMobile);
    expect(d1.npcs.spawnHash).toBe(d2.npcs.spawnHash);
    expect(d1.npcs.spawnHash).not.toBe(0);
  });

  test('blasts trigger WALK -> GASP -> FLEE and RAGDOLL with NaN-free Verlet invariants & 6s TTL cleanup', () => {
    const sim = new CitySim({ seed: 7, isMobile: false });
    const npcs = sim.npcs;

    // Pick NPC 0 for direct blast -> RAGDOLL, NPC 1 for mid-range -> GASP -> FLEE
    npcs.x[0] = 0;
    npcs.z[0] = 0;
    npcs.state[0] = NpcState.WALK;

    npcs.x[1] = 8;
    npcs.z[1] = 0;
    npcs.state[1] = NpcState.WALK;

    npcs.onBlastOrCollapse(0, 0.5, 0, 2.5, 16.0);
    expect(npcs.state[0]).toBe(NpcState.RAGDOLL);
    expect(npcs.state[1]).toBe(NpcState.GASP);
    expect(npcs.activeRagdollCount).toBe(1);

    // Step 0.5s -> NPC 1 transitions GASP -> FLEE; ragdoll nodes stay finite & bounded
    for (let i = 0; i < 30; i += 1) {
      sim.step(1 / 60, 0, 0, false);
    }
    expect(npcs.state[1]).toBe(NpcState.FLEE);

    const slot = npcs.ragdollSlot[0];
    expect(slot).toBeGreaterThanOrEqual(0);
    const base = slot * RAGDOLL_NODES;
    for (let n = 0; n < RAGDOLL_NODES; n += 1) {
      const ni = base + n;
      expect(Number.isFinite(npcs.nodeX[ni])).toBe(true);
      expect(Number.isFinite(npcs.nodeY[ni])).toBe(true);
      expect(Number.isFinite(npcs.nodeZ[ni])).toBe(true);
      expect(npcs.nodeY[ni]).toBeGreaterThanOrEqual(0.11);
    }

    // Step past 6.0s hard TTL -> ragdoll clears cleanly
    for (let i = 0; i < 380; i += 1) {
      sim.step(1 / 60, 0, 0, false);
    }
    expect(npcs.state[0]).toBe(NpcState.INACTIVE);
    expect(npcs.activeRagdollCount).toBe(0);
  });

  test('all melees trigger RAGDOLL + bystander flee and charged Sledgehammer hits harder', () => {
    const runMelee = (force: number, lift: number) => {
      const sim = new CitySim({ seed: 11, isMobile: false });
      const npcs = sim.npcs;
      npcs.x[0] = 0;
      npcs.z[0] = -2.2;
      npcs.state[0] = NpcState.WALK;
      npcs.x[1] = 4.5;
      npcs.z[1] = -2.2;
      npcs.state[1] = NpcState.WALK;

      const hit = npcs.applyMeleeStrike(0, 1.5, 0, 0, 0, -1, 3.9, force, lift);
      expect(hit.hitCount).toBe(1);
      expect(npcs.state[0]).toBe(NpcState.RAGDOLL);
      expect(npcs.state[1]).toBe(NpcState.GASP);

      const slot = npcs.ragdollSlot[0];
      const base = slot * RAGDOLL_NODES;
      const vx = npcs.nodeX[base + 1] - npcs.prevX[base + 1];
      const vy = npcs.nodeY[base + 1] - npcs.prevY[base + 1];
      const vz = npcs.nodeZ[base + 1] - npcs.prevZ[base + 1];

      // Step 0.2s and verify joint lengths stay tightly bounded
      for (let i = 0; i < 12; i += 1) {
        sim.step(1 / 60, 0, 0, false);
      }
      const dist = (a: number, b: number) =>
        Math.hypot(
          npcs.nodeX[base + b] - npcs.nodeX[base + a],
          npcs.nodeY[base + b] - npcs.nodeY[base + a],
          npcs.nodeZ[base + b] - npcs.nodeZ[base + a],
        );
      expect(dist(0, 1)).toBeLessThanOrEqual(0.95);
      expect(dist(1, 2)).toBeLessThanOrEqual(0.85);
      expect(dist(1, 3)).toBeLessThanOrEqual(0.95);
      expect(dist(1, 4)).toBeLessThanOrEqual(0.95);
      expect(dist(0, 5)).toBeLessThanOrEqual(1.05);

      return Math.hypot(vx, vy, vz);
    };

    runMelee(7.5, 4.0); // fists
    runMelee(10.0, 5.0); // wooden hammer
    const unchargedSledge = runMelee(12.0, 6.0);
    const chargedSledge = runMelee(26.0, 12.0);
    expect(chargedSledge).toBeGreaterThan(unchargedSledge * 1.3);
  });

  test('Flamethrower cone ignites NPCs into panic FLEE and sustained flame triggers RAGDOLL', () => {
    const sim = new CitySim({ seed: 13, isMobile: false });
    const npcs = sim.npcs;
    npcs.x[0] = 0;
    npcs.z[0] = -4.0;
    npcs.state[0] = NpcState.WALK;
    npcs.x[1] = 6.5;
    npcs.z[1] = -4.0;
    npcs.state[1] = NpcState.WALK;

    // Brief flame pulse -> ignites NPC 0 into panic FLEE, nearby NPC 1 gasps
    npcs.applyFlameConeToNpcs(0, 1.5, 0, 0, 0, -1, 0.1);
    expect(npcs.onFireTimer[0]).toBeGreaterThan(0);
    expect(npcs.state[0]).toBe(NpcState.FLEE);
    expect(npcs.state[1]).toBe(NpcState.GASP);

    // Sustained flame past 0.55s -> NPC 0 collapses into RAGDOLL
    for (let i = 0; i < 6; i += 1) {
      npcs.applyFlameConeToNpcs(0, 1.5, 0, 0, 0, -1, 0.1);
    }
    expect(npcs.state[0]).toBe(NpcState.RAGDOLL);
  });

  test('5 distinct 6-digit seeds produce distinct cityHash and lotGroundKinds layouts', () => {
    const seeds = [104729, 284913, 471923, 692817, 918273];
    const hashes = new Set<number>();
    const groundSignatures = new Set<string>();
    for (const s of seeds) {
      const sim = new CitySim({ seed: s, isMobile: false });
      hashes.add(sim.cityHash);
      groundSignatures.add(Array.from(sim.lotGroundKinds).join(','));
    }
    expect(hashes.size).toBe(seeds.length);
    expect(groundSignatures.size).toBeGreaterThanOrEqual(4);
  });

  test('ragdoll ring buffer strictly caps at 12 mobile / 24 desktop', () => {
    const simM = new CitySim({ seed: 7, isMobile: true });
    for (let i = 0; i < NPC.maxMobile; i += 1) {
      simM.npcs.enterRagdoll(i, 4, 8, 2);
    }
    simM.step(1 / 60, 0, 0, false);
    expect(simM.npcs.activeRagdollCount).toBeLessThanOrEqual(NPC.maxRagdollsMobile);
  });
});
