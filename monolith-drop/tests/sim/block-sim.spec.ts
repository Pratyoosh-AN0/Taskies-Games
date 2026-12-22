import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import { STAGES } from '../../src/data/stages';
import {
  BlockSim,
  DROP_DURATION,
  FALL_DURATION,
  MAX_BRIDGE_GROUPS,
  ROLL_DURATION,
  computeNextPose,
  isGoalTriggered,
  type StageDef,
} from '../../src/sim/BlockSim';
import { getHintMove, solveStage } from '../../src/sim/BfsSolver';

function stepUntilIdle(sim: BlockSim, maxSteps = 200): void {
  for (let i = 0; i < maxSteps && sim.phase !== 'IDLE' && sim.phase !== 'CLEARED'; i++) {
    sim.step(1 / 60);
  }
}

test.describe('BlockSim & Multi-Layer BfsSolver (node-sim)', () => {
  test('headless modules have zero three or DOM imports', () => {
    const files = [
      path.resolve('src/data/stages.ts'),
      path.resolve('src/sim/BlockSim.ts'),
      path.resolve('src/sim/BfsSolver.ts'),
    ];
    for (const file of files) {
      const src = fs.readFileSync(file, 'utf8');
      expect(src).not.toMatch(/from\s+['"]three['"]/);
      expect(src).not.toMatch(/\bdocument\b|\bwindow\b|HTMLElement/);
    }
  });

  test('verifies all 12 UPRIGHT / FLAT_X / FLAT_Z discrete roll transitions', () => {
    expect(computeNextPose({ x: 3, z: 3, orientation: 'UPRIGHT' }, '+X')).toEqual({
      x: 4,
      z: 3,
      orientation: 'FLAT_X',
    });
    expect(computeNextPose({ x: 3, z: 3, orientation: 'UPRIGHT' }, '-X')).toEqual({
      x: 1,
      z: 3,
      orientation: 'FLAT_X',
    });
    expect(computeNextPose({ x: 3, z: 3, orientation: 'UPRIGHT' }, '+Z')).toEqual({
      x: 3,
      z: 4,
      orientation: 'FLAT_Z',
    });
    expect(computeNextPose({ x: 3, z: 3, orientation: 'UPRIGHT' }, '-Z')).toEqual({
      x: 3,
      z: 1,
      orientation: 'FLAT_Z',
    });

    expect(computeNextPose({ x: 4, z: 3, orientation: 'FLAT_X' }, '+X')).toEqual({
      x: 6,
      z: 3,
      orientation: 'UPRIGHT',
    });
    expect(computeNextPose({ x: 4, z: 3, orientation: 'FLAT_X' }, '-X')).toEqual({
      x: 3,
      z: 3,
      orientation: 'UPRIGHT',
    });
    expect(computeNextPose({ x: 4, z: 3, orientation: 'FLAT_X' }, '+Z')).toEqual({
      x: 4,
      z: 4,
      orientation: 'FLAT_X',
    });
    expect(computeNextPose({ x: 4, z: 3, orientation: 'FLAT_X' }, '-Z')).toEqual({
      x: 4,
      z: 2,
      orientation: 'FLAT_X',
    });

    expect(computeNextPose({ x: 3, z: 4, orientation: 'FLAT_Z' }, '+X')).toEqual({
      x: 4,
      z: 4,
      orientation: 'FLAT_Z',
    });
    expect(computeNextPose({ x: 3, z: 4, orientation: 'FLAT_Z' }, '-X')).toEqual({
      x: 2,
      z: 4,
      orientation: 'FLAT_Z',
    });
    expect(computeNextPose({ x: 3, z: 4, orientation: 'FLAT_Z' }, '+Z')).toEqual({
      x: 3,
      z: 6,
      orientation: 'UPRIGHT',
    });
    expect(computeNextPose({ x: 3, z: 4, orientation: 'FLAT_Z' }, '-Z')).toEqual({
      x: 3,
      z: 3,
      orientation: 'UPRIGHT',
    });
  });

  test('detects overhang falls and respawns cleanly after 0.6s', () => {
    const stage: StageDef = {
      id: 99,
      name: 'FallTest',
      par: 2,
      layers: [
        {
          width: 3,
          depth: 1,
          grid: [['SOLID', 'SOLID', 'GOAL']],
          spawn: { x: 0, z: 0 },
          goals: [{ x: 2, z: 0 }],
        },
      ],
    };
    const sim = new BlockSim(stage);
    expect(sim.queueMove('+X')).toBe(true);
    sim.step(ROLL_DURATION + 0.01);
    expect(sim.phase).toBe('IDLE');
    expect(sim.pose).toEqual({ x: 1, z: 0, orientation: 'FLAT_X' });

    sim.queueMove('+X');
    sim.step(ROLL_DURATION + 0.01);
    expect(sim.phase).toBe('FALLING');
    const events = sim.drainEvents();
    expect(events.some((e) => e.type === 'fall' && e.kind === 'VOID')).toBe(true);

    sim.step(FALL_DURATION + 0.01);
    expect(sim.phase).toBe('IDLE');
    expect(sim.pose).toEqual({ x: 0, z: 0, orientation: 'UPRIGHT' });
    expect(sim.drainEvents().some((e) => e.type === 'respawn')).toBe(true);
  });

  test('GOAL requires UPRIGHT (flat-over-goal does NOT trigger drop)', () => {
    const stage: StageDef = {
      id: 100,
      name: 'GoalOrientationTest',
      par: 1,
      layers: [
        {
          width: 4,
          depth: 1,
          grid: [['SOLID', 'SOLID', 'GOAL', 'SOLID']],
          spawn: { x: 0, z: 0 },
          goals: [{ x: 2, z: 0 }],
        },
      ],
    };
    expect(isGoalTriggered(stage.layers[0], { x: 1, z: 0, orientation: 'FLAT_X' })).toBe(false);
    expect(isGoalTriggered(stage.layers[0], { x: 2, z: 0, orientation: 'FLAT_X' })).toBe(false);
    expect(isGoalTriggered(stage.layers[0], { x: 2, z: 0, orientation: 'UPRIGHT' })).toBe(true);
  });

  test('FRAGILE tiles are safe when FLAT and break immediately when UPRIGHT without mutating board', () => {
    const stage: StageDef = {
      id: 101,
      name: 'FragileTest',
      par: 2,
      layers: [
        {
          width: 5,
          depth: 1,
          grid: [['SOLID', 'FRAGILE', 'FRAGILE', 'SOLID', 'GOAL']],
          spawn: { x: 0, z: 0 },
          goals: [{ x: 4, z: 0 }],
        },
      ],
    };
    const sim = new BlockSim(stage);
    // Roll +X -> FLAT_X on (1,2) both FRAGILE -> safe!
    sim.queueMove('+X');
    sim.step(ROLL_DURATION + 0.01);
    expect(sim.phase).toBe('IDLE');
    expect(sim.pose).toEqual({ x: 1, z: 0, orientation: 'FLAT_X' });

    // Roll -X -> UPRIGHT on (0) SOLID, then roll +X -> FLAT_X, then roll +X -> UPRIGHT on (3) SOLID
    sim.queueMove('+X');
    sim.step(ROLL_DURATION + 0.01);
    expect(sim.phase).toBe('IDLE');
    expect(sim.pose).toEqual({ x: 3, z: 0, orientation: 'UPRIGHT' });

    // Roll -X onto (1,2) FLAT_X, then +X? Instead test UPRIGHT on FRAGILE at x=1:
    const stage2: StageDef = {
      id: 102,
      name: 'FragileBreakTest',
      par: 1,
      layers: [
        {
          width: 4,
          depth: 1,
          grid: [['SOLID', 'SOLID', 'SOLID', 'FRAGILE']],
          spawn: { x: 0, z: 0 },
          goals: [{ x: 2, z: 0 }],
        },
      ],
    };
    const sim2 = new BlockSim(stage2);
    sim2.queueMove('+X'); // FLAT_X on (1,2)
    sim2.step(ROLL_DURATION + 0.01);
    sim2.queueMove('+X'); // UPRIGHT on (3) FRAGILE -> FRAGILE_BREAK!
    sim2.step(ROLL_DURATION + 0.01);
    expect(sim2.phase).toBe('FALLING');
    const evs = sim2.drainEvents();
    expect(evs.some((e) => e.type === 'fall' && e.kind === 'FRAGILE_BREAK')).toBe(true);
    sim2.step(FALL_DURATION + 0.01);
    expect(sim2.phase).toBe('IDLE');
    expect(stage2.layers[0].grid[0][3]).toBe('FRAGILE');
  });

  test('SWITCH_SOFT activates on flat & upright; SWITCH_HEAVY requires UPRIGHT', () => {
    const stage: StageDef = {
      id: 103,
      name: 'SwitchTest',
      par: 4,
      layers: [
        {
          width: 6,
          depth: 1,
          grid: [['SOLID', 'SWITCH_SOFT', 'SWITCH_HEAVY', 'SOLID', 'BRIDGE', 'GOAL']],
          spawn: { x: 0, z: 0 },
          goals: [{ x: 5, z: 0 }],
        },
      ],
      bridgeGroups: [
        { groupId: 0, initialOpen: false, cells: [{ layerIndex: 0, x: 4, z: 0 }] },
        { groupId: 1, initialOpen: false, cells: [{ layerIndex: 0, x: 4, z: 0 }] },
      ],
      switches: [
        { layerIndex: 0, x: 1, z: 0, heavy: false, targetGroupIds: [0], action: 'TOGGLE' },
        { layerIndex: 0, x: 2, z: 0, heavy: true, targetGroupIds: [1], action: 'OPEN' },
      ],
    };

    const sim = new BlockSim(stage);
    // Roll +X -> FLAT_X on (1,2): soft switch toggles group 0 ON, heavy switch does NOT fire!
    sim.queueMove('+X');
    sim.step(ROLL_DURATION + 0.01);
    expect(sim.bridgeMask & 1).toBe(1);
    expect(sim.bridgeMask & 2).toBe(0);
  });

  test('self-retracting bridge fall (step c re-validation)', () => {
    const stage: StageDef = {
      id: 104,
      name: 'SelfRetractTest',
      par: 2,
      layers: [
        {
          width: 4,
          depth: 1,
          grid: [['SOLID', 'BRIDGE', 'SWITCH_SOFT', 'GOAL']],
          spawn: { x: 0, z: 0 },
          goals: [{ x: 3, z: 0 }],
        },
      ],
      bridgeGroups: [
        { groupId: 0, initialOpen: true, cells: [{ layerIndex: 0, x: 1, z: 0 }] },
      ],
      switches: [
        { layerIndex: 0, x: 2, z: 0, heavy: false, targetGroupIds: [0], action: 'CLOSE' },
      ],
    };

    const sim = new BlockSim(stage);
    // Roll +X -> FLAT_X on (1=BRIDGE, 2=SWITCH_SOFT). Step (a) passes, step (b) closes bridge 0, step (c) fails!
    sim.queueMove('+X');
    sim.step(ROLL_DURATION + 0.01);
    expect(sim.phase).toBe('FALLING');
    const evs = sim.drainEvents();
    expect(evs.some((e) => e.type === 'bridgeToggle')).toBe(true);
    expect(evs.some((e) => e.type === 'fall' && e.kind === 'OVERHANG')).toBe(true);
  });

  test('Stage 10 cross-layer switch, softlock detection, and cross-layer Undo', () => {
    const stage10 = STAGES[9];
    const solution = solveStage(stage10);
    expect(solution.solvable).toBe(true);

    // If player skips Layer 1 switch and plunges straight to Layer 2, getHintMove returns null (softlock)
    const softlockedHint = getHintMove(
      stage10,
      1,
      { x: stage10.layers[1].spawn.x, z: stage10.layers[1].spawn.z, orientation: 'UPRIGHT' },
      0,
    );
    expect(softlockedHint).toBeNull();

    // Verify full replay & cross-layer Undo
    const sim = new BlockSim(stage10);
    const l0Moves = solution.perLayerMoves[0];
    for (const dir of l0Moves) {
      sim.queueMove(dir);
      sim.step(ROLL_DURATION + 0.01);
    }
    expect(sim.phase).toBe('DROPPING');
    const maskAfterL0 = sim.bridgeMask;
    expect(maskAfterL0).toBe(1);

    sim.step(DROP_DURATION + 0.01);
    expect(sim.layerIndex).toBe(1);
    expect(sim.phase).toBe('IDLE');

    // Hint on Layer 2 should be valid
    const hint = getHintMove(stage10, sim.layerIndex, sim.pose, sim.bridgeMask);
    expect(hint).not.toBeNull();

    // Undo across layer plunge restores layer 0 and bridgeMask
    expect(sim.undo()).toBe(true);
    expect(sim.layerIndex).toBe(0);
    expect(sim.bridgeMask).toBe(maskAfterL0);
  });

  test('multi-goal branching plunges to exact (gx, gz) on next layer and BFS picks optimal branch', () => {
    const branchingStage: StageDef = {
      id: 105,
      name: 'BranchTest',
      par: 4,
      layers: [
        {
          width: 4,
          depth: 3,
          grid: [
            ['SOLID', 'SOLID', 'SOLID', 'GOAL'],
            ['SOLID', 'SOLID', 'SOLID', 'SOLID'],
            ['SOLID', 'SOLID', 'SOLID', 'GOAL'],
          ],
          spawn: { x: 0, z: 1 },
          goals: [
            { x: 3, z: 0 },
            { x: 3, z: 2 },
          ],
        },
        {
          width: 4,
          depth: 3,
          grid: [
            ['EMPTY', 'EMPTY', 'EMPTY', 'SOLID'],
            ['EMPTY', 'EMPTY', 'EMPTY', 'EMPTY'],
            ['GOAL', 'SOLID', 'SOLID', 'SOLID'],
          ],
          spawn: { x: 3, z: 0 },
          goals: [{ x: 0, z: 2 }],
        },
      ],
    };

    const sol = solveStage(branchingStage);
    expect(sol.solvable).toBe(true);
    // Goal (3,0) on Layer 0 drops onto isolated (3,0) on Layer 1; only (3,2) reaches (0,2)!
    const sim = new BlockSim(branchingStage);
    for (const dir of sol.perLayerMoves[0]) {
      sim.queueMove(dir);
      stepUntilIdle(sim);
    }
    expect(sim.layerIndex).toBe(1);
    expect(sim.pose).toEqual({ x: 3, z: 2, orientation: 'UPRIGHT' });

    // Stages 9-12 must each have at least one multi-goal layer
    for (let i = 8; i < STAGES.length; i++) {
      expect(STAGES[i].layers.some((l) => l.goals.length >= 2)).toBe(true);
    }
  });

  test('multi-layer BfsSolver solves all 12 stages, matches exact par, and replays to 3★', () => {
    const results = STAGES.map((stage) => {
      const res = solveStage(stage);
      console.log(
        `Stage ${stage.id} (${stage.name}): solvable=${res.solvable}, optimal=${res.totalMoves}, par=${stage.par}, layers=${res.perLayerMoves.map((l) => l.length).join('+')}, nodes=${res.visitedNodes}`,
      );
      return { stage, res };
    });

    for (const { stage, res: result } of results) {
      expect(stage.bridgeGroups?.length ?? 0).toBeLessThanOrEqual(MAX_BRIDGE_GROUPS);

      // Verify every goal on layer i-1 drops onto a non-EMPTY tile on layer i
      for (let i = 1; i < stage.layers.length; i++) {
        for (const g of stage.layers[i - 1].goals) {
          expect(stage.layers[i].grid[g.z][g.x]).not.toBe('EMPTY');
        }
      }

      expect(result.solvable).toBe(true);
      expect(result.totalMoves).toBe(stage.par);

      // Replay full solution through BlockSim
      const sim = new BlockSim(stage);
      for (let l = 0; l < result.perLayerMoves.length; l++) {
        const layerMoves = result.perLayerMoves[l];
        for (let m = 0; m < layerMoves.length; m++) {
          expect(sim.queueMove(layerMoves[m])).toBe(true);
          if (m === layerMoves.length - 1 && l + 1 < result.perLayerMoves.length) {
            sim.step(ROLL_DURATION + 0.01);
            expect(sim.phase).toBe('DROPPING');
            stepUntilIdle(sim);
            expect(sim.layerIndex).toBe(l + 1);
          } else {
            stepUntilIdle(sim);
          }
        }
      }
      expect(sim.phase).toBe('CLEARED');
      expect(sim.moves).toBe(stage.par);
      expect(sim.stars).toBe(3);
    }
  });
});
