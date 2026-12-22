import { SeededRng } from '@shell/headless';
import {
  computeNextPose,
  getOccupiedCells,
  type BlockPose,
  type BridgeGroupDef,
  type GridCoord,
  type LayerDef,
  type RollDir,
  type StageDef,
  type SwitchDef,
  type TileKind,
} from './BlockSim';
import { solveStage } from './BfsSolver';

const ROLL_DIRS: readonly RollDir[] = ['+X', '-X', '+Z', '-Z'];
const MAX_ATTEMPTS = 12;
const PER_ATTEMPT_MAX_NODES = 6_000;
const CUMULATIVE_MAX_NODES = 25_000;

export interface EndlessTierSpec {
  tier: 1 | 2 | 3;
  layerCount: number;
  width: number;
  depth: number;
  minPar: number;
  maxPar: number;
  useFragile: boolean;
  useSwitchBridge: boolean;
}

export interface GeneratedEndlessResult {
  stage: StageDef;
  par: number;
  usedFallback: boolean;
}

export function getTierSpec(floorNumber: number): EndlessTierSpec {
  if (floorNumber <= 2) {
    return {
      tier: 1,
      layerCount: 1,
      width: 8,
      depth: 6,
      minPar: 6,
      maxPar: 14,
      useFragile: false,
      useSwitchBridge: false,
    };
  }
  if (floorNumber <= 5) {
    return {
      tier: 2,
      layerCount: 2,
      width: 9,
      depth: 6,
      minPar: 12,
      maxPar: 24,
      useFragile: true,
      useSwitchBridge: false,
    };
  }
  return {
    tier: 3,
    layerCount: floorNumber % 2 === 0 ? 3 : 2,
    width: 9,
    depth: 6,
    minPar: 16,
    maxPar: 34,
    useFragile: true,
    useSwitchBridge: true,
  };
}

function makeEmptyGrid(width: number, depth: number): TileKind[][] {
  const grid: TileKind[][] = [];
  for (let z = 0; z < depth; z++) {
    grid.push(new Array<TileKind>(width).fill('EMPTY'));
  }
  return grid;
}

function isPoseInside(pose: BlockPose, width: number, depth: number): boolean {
  const cells = getOccupiedCells(pose);
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i];
    if (c.x < 0 || c.x >= width || c.z < 0 || c.z >= depth) return false;
  }
  return true;
}

function carveLayer(
  rng: SeededRng,
  width: number,
  depth: number,
  spawn: GridCoord,
  walkSteps: number,
  useFragile: boolean,
  allowMultiGoal = false,
): { layer: LayerDef; walkPath: BlockPose[] } {
  const grid = makeEmptyGrid(width, depth);
  grid[spawn.z][spawn.x] = 'SOLID';

  // Ensure a small 2x2 pad around spawn for maneuverability
  const sx2 = spawn.x + 1 < width ? spawn.x + 1 : spawn.x - 1;
  const sz2 = spawn.z + 1 < depth ? spawn.z + 1 : spawn.z - 1;
  grid[spawn.z][sx2] = 'SOLID';
  grid[sz2][spawn.x] = 'SOLID';
  grid[sz2][sx2] = 'SOLID';

  let current: BlockPose = { x: spawn.x, z: spawn.z, orientation: 'UPRIGHT' };
  const walkPath: BlockPose[] = [current];
  let goal: GridCoord | null = null;

  for (let step = 0; step < walkSteps; step++) {
    const candidates: { dir: RollDir; next: BlockPose }[] = [];
    for (let d = 0; d < ROLL_DIRS.length; d++) {
      const dir = ROLL_DIRS[d];
      const next = computeNextPose(current, dir);
      if (isPoseInside(next, width, depth)) {
        candidates.push({ dir, next });
      }
    }
    if (candidates.length === 0) break;

    const chosen = rng.pick(candidates);
    current = chosen.next;
    walkPath.push(current);

    const cells = getOccupiedCells(current);
    for (let i = 0; i < cells.length; i++) {
      const c = cells[i];
      if (grid[c.z][c.x] === 'EMPTY') {
        grid[c.z][c.x] = 'SOLID';
      }
    }

    if (
      current.orientation === 'UPRIGHT' &&
      Math.abs(current.x - spawn.x) + Math.abs(current.z - spawn.z) >= 3
    ) {
      goal = { x: current.x, z: current.z };
    }
  }

  // Guarantee an upright goal separated from spawn
  if (!goal) {
    const gx = spawn.x < width / 2 ? width - 2 : 1;
    const gz = spawn.z < depth / 2 ? depth - 2 : 1;
    for (let x = Math.min(spawn.x, gx); x <= Math.max(spawn.x, gx); x++) {
      grid[spawn.z][x] = 'SOLID';
    }
    for (let z = Math.min(spawn.z, gz); z <= Math.max(spawn.z, gz); z++) {
      grid[z][gx] = 'SOLID';
    }
    goal = { x: gx, z: gz };
  }

  const goals: GridCoord[] = [goal];

  // Add a few extra solid islands/bridges near the carved path
  const extraPads = rng.int(2, 4);
  for (let p = 0; p < extraPads; p++) {
    const pose = rng.pick(walkPath);
    const ox = Math.min(width - 2, Math.max(0, pose.x));
    const oz = Math.min(depth - 2, Math.max(0, pose.z));
    grid[oz][ox] = 'SOLID';
    grid[oz][ox + 1] = 'SOLID';
    grid[oz + 1][ox] = 'SOLID';
  }

  // Optionally add a secondary goal on a distant upright pose in the walk
  if (allowMultiGoal && rng.next() < 0.28) {
    for (let i = Math.floor(walkPath.length / 2); i < walkPath.length - 1; i++) {
      const p = walkPath[i];
      if (
        p.orientation === 'UPRIGHT' &&
        (p.x !== spawn.x || p.z !== spawn.z) &&
        (p.x !== goal.x || p.z !== goal.z) &&
        grid[p.z][p.x] === 'SOLID'
      ) {
        grid[p.z][p.x] = 'GOAL';
        goals.push({ x: p.x, z: p.z });
        break;
      }
    }
  }

  // Optionally mark 1-2 flat-traversed interior cells as FRAGILE
  if (useFragile) {
    for (let i = 1; i < walkPath.length - 1; i++) {
      const pose = walkPath[i];
      if (pose.orientation === 'UPRIGHT') continue;
      if (rng.next() > 0.35) continue;
      const cells = getOccupiedCells(pose);
      for (const c of cells) {
        if (
          (c.x !== spawn.x || c.z !== spawn.z) &&
          !goals.some((g) => g.x === c.x && g.z === c.z) &&
          grid[c.z][c.x] === 'SOLID'
        ) {
          grid[c.z][c.x] = 'FRAGILE';
        }
      }
      break;
    }
  }

  grid[spawn.z][spawn.x] = 'SOLID';
  for (const g of goals) {
    grid[g.z][g.x] = 'GOAL';
  }

  return {
    layer: { width, depth, grid, spawn, goals },
    walkPath,
  };
}

function buildConstructiveCandidate(
  rng: SeededRng,
  floorNumber: number,
  spec: EndlessTierSpec,
  allowMultiGoal = false,
): StageDef {
  const layers: LayerDef[] = [];
  const bridgeGroups: BridgeGroupDef[] = [];
  const switches: SwitchDef[] = [];

  let entry: GridCoord = {
    x: rng.int(1, 2),
    z: rng.int(1, spec.depth - 2),
  };

  for (let l = 0; l < spec.layerCount; l++) {
    const steps = spec.tier === 1 ? rng.int(8, 13) : rng.int(9, 15);
    const { layer, walkPath } = carveLayer(
      rng,
      spec.width,
      spec.depth,
      entry,
      steps,
      spec.useFragile && l === spec.layerCount - 1,
      allowMultiGoal && l === spec.layerCount - 1,
    );

    if (spec.useSwitchBridge && l === 0 && bridgeGroups.length < 2 && walkPath.length >= 6) {
      // Pick an early solid cell for a soft switch and a later cell for a bridge
      const swPose = walkPath[2];
      const brPose = walkPath[Math.min(walkPath.length - 2, 4)];
      const swCell = getOccupiedCells(swPose)[0];
      const brCells = getOccupiedCells(brPose).filter(
        (c) =>
          (c.x !== layer.spawn.x || c.z !== layer.spawn.z) &&
          (c.x !== layer.goals[0].x || c.z !== layer.goals[0].z) &&
          (c.x !== swCell.x || c.z !== swCell.z),
      );
      if (
        brCells.length > 0 &&
        (swCell.x !== layer.spawn.x || swCell.z !== layer.spawn.z) &&
        (swCell.x !== layer.goals[0].x || swCell.z !== layer.goals[0].z)
      ) {
        const gId = bridgeGroups.length;
        layer.grid[swCell.z][swCell.x] = 'SWITCH_SOFT';
        for (const bc of brCells) {
          layer.grid[bc.z][bc.x] = 'BRIDGE';
        }
        bridgeGroups.push({
          groupId: gId,
          initialOpen: false,
          cells: brCells.map((c) => ({ layerIndex: l, x: c.x, z: c.z })),
        });
        switches.push({
          layerIndex: l,
          x: swCell.x,
          z: swCell.z,
          heavy: false,
          targetGroupIds: [gId],
          action: 'OPEN',
        });
      }
    }

    layers.push(layer);
    entry = { x: layer.goals[0].x, z: layer.goals[0].z };
  }

  return {
    id: 1000 + floorNumber,
    name: `Endless Floor ${floorNumber}`,
    par: spec.minPar,
    layers,
    bridgeGroups: bridgeGroups.length > 0 ? bridgeGroups : undefined,
    switches: switches.length > 0 ? switches : undefined,
  };
}

// Verified template bank (3 distinct templates per tier = 9 templates)
function parseTemplateLayer(rows: string[]): LayerDef {
  const depth = rows.length;
  const width = rows[0].length;
  const grid: TileKind[][] = [];
  let spawn: GridCoord = { x: 0, z: 0 };
  const goals: GridCoord[] = [];
  for (let z = 0; z < depth; z++) {
    const row: TileKind[] = [];
    for (let x = 0; x < width; x++) {
      const ch = rows[z][x];
      if (ch === '.') row.push('EMPTY');
      else if (ch === '#') row.push('SOLID');
      else if (ch === 'S') {
        row.push('SOLID');
        spawn = { x, z };
      } else if (ch === 'G') {
        row.push('GOAL');
        goals.push({ x, z });
      } else if (ch === 'F') row.push('FRAGILE');
      else if (ch === 'O') row.push('SWITCH_SOFT');
      else if (ch === 'X') row.push('SWITCH_HEAVY');
      else if (ch === 'B') row.push('BRIDGE');
      else row.push('EMPTY');
    }
    grid.push(row);
  }
  return { width, depth, grid, spawn, goals };
}

function transformCoord(
  c: GridCoord,
  w: number,
  d: number,
  flipX: boolean,
  flipZ: boolean,
): GridCoord {
  return {
    x: flipX ? w - 1 - c.x : c.x,
    z: flipZ ? d - 1 - c.z : c.z,
  };
}

function transformStage(stage: StageDef, flipX: boolean, flipZ: boolean): StageDef {
  const layers: LayerDef[] = stage.layers.map((layer) => {
    const grid = makeEmptyGrid(layer.width, layer.depth);
    for (let z = 0; z < layer.depth; z++) {
      for (let x = 0; x < layer.width; x++) {
        const nc = transformCoord({ x, z }, layer.width, layer.depth, flipX, flipZ);
        grid[nc.z][nc.x] = layer.grid[z][x];
      }
    }
    return {
      width: layer.width,
      depth: layer.depth,
      grid,
      spawn: transformCoord(layer.spawn, layer.width, layer.depth, flipX, flipZ),
      goals: layer.goals.map((g) => transformCoord(g, layer.width, layer.depth, flipX, flipZ)),
    };
  });

  const bridgeGroups = stage.bridgeGroups?.map((g) => ({
    ...g,
    cells: g.cells.map((c) => {
      const l = stage.layers[c.layerIndex];
      const nc = transformCoord(c, l.width, l.depth, flipX, flipZ);
      return { layerIndex: c.layerIndex, x: nc.x, z: nc.z };
    }),
  }));

  const switches = stage.switches?.map((sw) => {
    const l = stage.layers[sw.layerIndex];
    const nc = transformCoord(sw, l.width, l.depth, flipX, flipZ);
    return { ...sw, x: nc.x, z: nc.z };
  });

  return { ...stage, layers, bridgeGroups, switches };
}

function getFallbackTemplate(
  tier: 1 | 2 | 3,
  layerCount: number,
  variant: number,
  floorNumber: number,
): StageDef {
  const idx = variant % 3;
  if (tier === 1) {
    const bank: LayerDef[][] = [
      [
        parseTemplateLayer([
          '###.....',
          '#S####..',
          '######..',
          '...#####',
          '...##G##',
          '.....###',
        ]),
      ],
      [
        parseTemplateLayer([
          '..#####.',
          '###..###',
          '#S#..#G#',
          '###..###',
          '########',
          '........',
        ]),
      ],
      [
        parseTemplateLayer([
          '####....',
          '#S###...',
          '####.###',
          '..######',
          '..###G##',
          '.....###',
        ]),
      ],
    ];
    return { id: 1000 + floorNumber, name: `Endless Floor ${floorNumber}`, par: 8, layers: bank[idx] };
  }

  if (tier === 2) {
    const bank: LayerDef[][] = [
      [
        parseTemplateLayer([
          '###FF###.',
          '#S#FF#G#.',
          '###FF###.',
          '.######..',
        ]),
        parseTemplateLayer([
          '.....###.',
          '###..#S#.',
          '#G######.',
          '###..###.',
        ]),
      ],
      [
        parseTemplateLayer([
          '####.....',
          '#S######.',
          '####..###',
          '......#G#',
          '......###',
        ]),
        parseTemplateLayer([
          '......###',
          '...###FF#',
          '####..#S#',
          '#G##FF###',
          '####.....',
        ]),
      ],
      [
        parseTemplateLayer([
          '###..###.',
          '#S####G#.',
          '###..###.',
          '.######..',
        ]),
        parseTemplateLayer([
          '.....###.',
          '..###FS#.',
          '###..###.',
          '#G######.',
          '###......',
        ]),
      ],
    ];
    return { id: 1000 + floorNumber, name: `Endless Floor ${floorNumber}`, par: 16, layers: bank[idx] };
  }

  // Tier 3: match requested layerCount (2 or 3 layers)
  if (layerCount === 2) {
    if (idx === 0) {
      return {
        id: 1000 + floorNumber,
        name: `Endless Floor ${floorNumber}`,
        par: 18,
        layers: [
          parseTemplateLayer([
            '###..###.',
            '#S#BB#G#.',
            '#O#..###.',
            '###..###.',
          ]),
          parseTemplateLayer([
            '.....###.',
            '...###S#.',
            '####B###.',
            '#G##B###.',
            '#O##.....',
            '###......',
          ]),
        ],
        bridgeGroups: [
          { groupId: 0, initialOpen: false, cells: [{ layerIndex: 0, x: 3, z: 1 }, { layerIndex: 0, x: 4, z: 1 }] },
          { groupId: 1, initialOpen: false, cells: [{ layerIndex: 1, x: 4, z: 2 }, { layerIndex: 1, x: 4, z: 3 }] },
        ],
        switches: [
          { layerIndex: 0, x: 1, z: 2, heavy: false, targetGroupIds: [0], action: 'OPEN' },
          { layerIndex: 1, x: 1, z: 4, heavy: false, targetGroupIds: [1], action: 'OPEN' },
        ],
      };
    }
    if (idx === 1) {
      return {
        id: 1000 + floorNumber,
        name: `Endless Floor ${floorNumber}`,
        par: 20,
        layers: [
          parseTemplateLayer([
            '####..###',
            '#S##..#G#',
            '#O##..###',
            '#########',
          ]),
          parseTemplateLayer([
            '......###',
            '......#S#',
            '####BB###',
            '#G##..###',
            '###......',
          ]),
        ],
        bridgeGroups: [
          { groupId: 0, initialOpen: false, cells: [{ layerIndex: 1, x: 4, z: 2 }, { layerIndex: 1, x: 5, z: 2 }] },
        ],
        switches: [
          { layerIndex: 0, x: 1, z: 2, heavy: false, targetGroupIds: [0], action: 'OPEN' },
        ],
      };
    }
    return {
      id: 1000 + floorNumber,
      name: `Endless Floor ${floorNumber}`,
      par: 20,
      layers: [
        parseTemplateLayer([
          '####...###',
          '#S###BB#G#',
          '#X###FF###',
          '####.FF###',
        ]),
        parseTemplateLayer([
          '.......###',
          '....###XS#',
          '####BB####',
          '#G##FF####',
          '####......',
        ]),
      ],
      bridgeGroups: [
        { groupId: 0, initialOpen: false, cells: [{ layerIndex: 0, x: 5, z: 1 }, { layerIndex: 0, x: 6, z: 1 }] },
        { groupId: 1, initialOpen: false, cells: [{ layerIndex: 1, x: 4, z: 2 }, { layerIndex: 1, x: 5, z: 2 }] },
      ],
      switches: [
        { layerIndex: 0, x: 1, z: 2, heavy: true, targetGroupIds: [0], action: 'OPEN' },
        { layerIndex: 1, x: 7, z: 1, heavy: true, targetGroupIds: [1], action: 'OPEN' },
      ],
    };
  }

  if (idx === 0) {
    return {
      id: 1000 + floorNumber,
      name: `Endless Floor ${floorNumber}`,
      par: 24,
      layers: [
        parseTemplateLayer([
          '###FF###',
          '#S#FF#G#',
          '###FF###',
          '.######.',
        ]),
        parseTemplateLayer([
          '.....###',
          '####BBS#',
          '#G##..#O',
          '####..##',
        ]),
        parseTemplateLayer([
          '###.....',
          '#X#..###',
          '#S#BB###',
          '###..#G#',
          '.....###',
        ]),
      ],
      bridgeGroups: [
        { groupId: 0, initialOpen: false, cells: [{ layerIndex: 1, x: 4, z: 1 }, { layerIndex: 1, x: 5, z: 1 }] },
        { groupId: 1, initialOpen: false, cells: [{ layerIndex: 2, x: 3, z: 2 }, { layerIndex: 2, x: 4, z: 2 }] },
      ],
      switches: [
        { layerIndex: 1, x: 7, z: 2, heavy: false, targetGroupIds: [0], action: 'OPEN' },
        { layerIndex: 2, x: 1, z: 1, heavy: true, targetGroupIds: [1], action: 'OPEN' },
      ],
    };
  }
  if (idx === 1) {
    return {
      id: 1000 + floorNumber,
      name: `Endless Floor ${floorNumber}`,
      par: 28,
      layers: [
        parseTemplateLayer([
          '####..####',
          '#S#FF###G#',
          '#O#FF#####',
          '####..####',
          '..######..',
        ]),
        parseTemplateLayer([
          '......####',
          '......##S#',
          '####BB####',
          '#G##.X####',
          '###..####.',
        ]),
        parseTemplateLayer([
          '..........',
          '..........',
          '####......',
          '#S##.FF...',
          '####.FF...',
          '...BB#####',
          '...###G###',
          '......###.',
        ]),
      ],
      bridgeGroups: [
        { groupId: 0, initialOpen: false, cells: [{ layerIndex: 1, x: 4, z: 2 }, { layerIndex: 1, x: 5, z: 2 }] },
        { groupId: 1, initialOpen: false, cells: [{ layerIndex: 2, x: 3, z: 5 }, { layerIndex: 2, x: 4, z: 5 }] },
      ],
      switches: [
        { layerIndex: 0, x: 1, z: 2, heavy: false, targetGroupIds: [0], action: 'OPEN' },
        { layerIndex: 1, x: 5, z: 3, heavy: true, targetGroupIds: [1], action: 'OPEN' },
      ],
    };
  }
  return {
    id: 1000 + floorNumber,
    name: `Endless Floor ${floorNumber}`,
    par: 22,
    layers: [
      parseTemplateLayer([
        '###..####',
        '#S#######',
        '###..##G#',
        '.....####',
      ]),
      parseTemplateLayer([
        '.....####',
        '###..####',
        '#G#####S#',
        '###..####',
        '......###',
      ]),
      parseTemplateLayer([
        '###......',
        '######...',
        '#S###.###',
        '.########',
        '..###G##.',
        '.....###.',
      ]),
    ],
  };
}

export function generateEndlessStage(
  seed: number,
  floorNumber: number,
): GeneratedEndlessResult {
  const floor = Math.max(1, Math.floor(floorNumber));
  const spec = getTierSpec(floor);
  const floorRng = new SeededRng(seed).fork(floor);
  let cumulativeNodes = 0;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    if (cumulativeNodes >= CUMULATIVE_MAX_NODES) break;
    const attemptRng = floorRng.fork(attempt + 1);
    const candidate = buildConstructiveCandidate(attemptRng, floor, spec);
    const sol = solveStage(candidate, PER_ATTEMPT_MAX_NODES);
    cumulativeNodes += sol.visitedNodes;

    if (sol.solvable && sol.totalMoves >= spec.minPar && sol.totalMoves <= spec.maxPar) {
      candidate.par = sol.totalMoves;
      return { stage: candidate, par: sol.totalMoves, usedFallback: false };
    }
  }

  // Deterministic rotated/mirrored fallback from verified template bank
  const variant = floorRng.int(0, 2);
  const flipX = floorRng.next() >= 0.5;
  const flipZ = floorRng.next() >= 0.5;
  const fallback = transformStage(
    getFallbackTemplate(spec.tier, spec.layerCount, variant, floor),
    flipX,
    flipZ,
  );
  const sol = solveStage(fallback, PER_ATTEMPT_MAX_NODES);
  fallback.par = sol.solvable ? sol.totalMoves : spec.minPar;
  return { stage: fallback, par: fallback.par, usedFallback: true };
}

export function formatSeedTag(seed: number): string {
  const hex = ((seed >>> 0) & 0xffff).toString(16).toUpperCase().padStart(4, '0');
  return `#${hex}`;
}

export function generateRandomDropStage(
  seed: number,
  preferredTier?: 1 | 2 | 3,
): GeneratedEndlessResult {
  const normalizedSeed = seed >>> 0;
  const rootRng = new SeededRng(normalizedSeed);
  const tier: 1 | 2 | 3 = preferredTier ?? (rootRng.int(1, 3) as 1 | 2 | 3);
  const layerCount = tier === 1 ? 1 : tier === 2 ? 2 : rootRng.next() < 0.5 ? 3 : 2;
  const spec: EndlessTierSpec =
    tier === 1
      ? getTierSpec(1)
      : tier === 2
        ? getTierSpec(3)
        : {
            ...getTierSpec(6),
            layerCount,
          };

  const tag = formatSeedTag(normalizedSeed);
  let cumulativeNodes = 0;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    if (cumulativeNodes >= CUMULATIVE_MAX_NODES) break;
    const attemptRng = rootRng.fork(attempt + 101);
    const candidate = buildConstructiveCandidate(attemptRng, 1, spec, true);
    candidate.id = 2000 + (normalizedSeed % 10000);
    candidate.name = `Random Drop ${tag}`;
    const sol = solveStage(candidate, PER_ATTEMPT_MAX_NODES);
    cumulativeNodes += sol.visitedNodes;

    if (sol.solvable && sol.totalMoves >= spec.minPar && sol.totalMoves <= spec.maxPar) {
      candidate.par = sol.totalMoves;
      return { stage: candidate, par: sol.totalMoves, usedFallback: false };
    }
  }

  const variant = rootRng.int(0, 2);
  const flipX = rootRng.next() >= 0.5;
  const flipZ = rootRng.next() >= 0.5;
  const fallback = transformStage(
    getFallbackTemplate(spec.tier, spec.layerCount, variant, 1),
    flipX,
    flipZ,
  );
  fallback.id = 2000 + (normalizedSeed % 10000);
  fallback.name = `Random Drop ${tag}`;
  const sol = solveStage(fallback, PER_ATTEMPT_MAX_NODES);
  fallback.par = sol.solvable ? sol.totalMoves : spec.minPar;
  return { stage: fallback, par: fallback.par, usedFallback: true };
}
