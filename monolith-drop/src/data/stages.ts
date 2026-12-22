import type {
  GridCoord,
  LayerDef,
  StageDef,
  TileKind,
} from '../sim/BlockSim';

function parseLayer(rows: string[], fallbackSpawn?: GridCoord): LayerDef {
  const depth = rows.length;
  const width = rows[0].length;
  const grid: TileKind[][] = [];
  let spawn: GridCoord | null = fallbackSpawn ?? null;
  const goals: GridCoord[] = [];

  for (let z = 0; z < depth; z++) {
    const rowStr = rows[z];
    if (rowStr.length !== width) {
      throw new Error(`Layer row ${z} length ${rowStr.length} does not match width ${width}`);
    }
    const row: TileKind[] = [];
    for (let x = 0; x < width; x++) {
      const ch = rowStr[x];
      switch (ch) {
        case '.':
          row.push('EMPTY');
          break;
        case '#':
          row.push('SOLID');
          break;
        case 'S':
          row.push('SOLID');
          spawn = { x, z };
          break;
        case 'G':
          row.push('GOAL');
          goals.push({ x, z });
          break;
        case 'F':
          row.push('FRAGILE');
          break;
        case 'O':
          row.push('SWITCH_SOFT');
          break;
        case 'X':
          row.push('SWITCH_HEAVY');
          break;
        case 'B':
          row.push('BRIDGE');
          break;
        default:
          throw new Error(`Unknown tile char '${ch}' at (${x}, ${z})`);
      }
    }
    grid.push(row);
  }

  if (!spawn || goals.length === 0) {
    throw new Error('Layer must define both spawn (S) and at least one goal (G)');
  }

  return { width, depth, grid, spawn, goals };
}

export const STAGES: StageDef[] = [
  // Stage 1: Warm-up (1 layer)
  {
    id: 1,
    name: 'First Plunge',
    par: 7,
    layers: [
      parseLayer([
        '###......',
        '#S####...',
        '######...',
        '...######',
        '...###G##',
        '......###',
      ]),
    ],
  },
  // Stage 2: Upright alignment twist (1 layer)
  {
    id: 2,
    name: 'Corner Twist',
    par: 9,
    layers: [
      parseLayer([
        '..######.',
        '..##..##.',
        '####..###',
        '#S##...G#',
        '####..###',
        '..#####..',
      ]),
    ],
  },
  // Stage 3: Twin Slabs (2 layers)
  {
    id: 3,
    name: 'Twin Slabs',
    par: 28,
    layers: [
      parseLayer([
        '####.....',
        '#S######.',
        '####..###',
        '......#G#',
        '......###',
      ]),
      parseLayer([
        '......###',
        '......###',
        '...######',
        '####..#S#',
        '#G##..###',
        '####.....',
      ]),
    ],
  },
  // Stage 4: Narrow Arch (2 layers)
  {
    id: 4,
    name: 'Narrow Arch',
    par: 33,
    layers: [
      parseLayer([
        '..#####..',
        '.##...##.',
        '###...###',
        '#S#...#G#',
        '#########',
      ]),
      parseLayer([
        '.........',
        '......###',
        '....#####',
        '.######S#',
        '###...###',
        '#G#..###.',
        '###......',
      ]),
    ],
  },
  // Stage 5: Tri-Vault (3 layers)
  {
    id: 5,
    name: 'Tri-Vault',
    par: 16,
    layers: [
      parseLayer([
        '###..####',
        '#S#######',
        '###..##G#',
        '.....####',
      ]),
      parseLayer([
        '.....####',
        '###..####',
        '#G#####S#',
        '###..####',
        '......###',
      ]),
      parseLayer([
        '###......',
        '######...',
        '#S###.###',
        '.########',
        '..###G##.',
        '.....###.',
      ]),
    ],
  },
  // Stage 6: Monolith Core (3 layers)
  {
    id: 6,
    name: 'Monolith Core',
    par: 31,
    layers: [
      parseLayer([
        '####..###',
        '#S##..#G#',
        '#########',
        '..###.##.',
        '..#####..',
      ]),
      parseLayer([
        '......###',
        '....###S#',
        '#########',
        '###..###.',
        '#G#..###.',
        '###......',
      ]),
      parseLayer([
        '.........',
        '.........',
        '.........',
        '####.....',
        '#S###....',
        '######...',
        '...######',
        '..###.###',
        '..##G####',
        '....###..',
      ]),
    ],
  },
  // Stage 7: Glass Walk (1 layer — FRAGILE tiles)
  {
    id: 7,
    name: 'Glass Walk',
    par: 8,
    layers: [
      parseLayer([
        '###FFF####',
        '#S#FFF#G##',
        '###FFF####',
        '..######..',
      ]),
    ],
  },
  // Stage 8: Copper Latch (2 layers — SWITCH_SOFT + BRIDGE)
  {
    id: 8,
    name: 'Copper Latch',
    par: 16,
    layers: [
      parseLayer([
        '###..###.',
        '#S#BB#G#.',
        '#O#..###.',
        '###..###.',
      ]),
      parseLayer([
        '.....###.',
        '...###S#.',
        '####B###.',
        '#G##B###.',
        '#O##.....',
        '###......',
      ]),
    ],
    bridgeGroups: [
      {
        groupId: 0,
        initialOpen: false,
        cells: [
          { layerIndex: 0, x: 3, z: 1 },
          { layerIndex: 0, x: 4, z: 1 },
        ],
      },
      {
        groupId: 1,
        initialOpen: false,
        cells: [
          { layerIndex: 1, x: 4, z: 2 },
          { layerIndex: 1, x: 4, z: 3 },
        ],
      },
    ],
    switches: [
      {
        layerIndex: 0,
        x: 1,
        z: 2,
        heavy: false,
        targetGroupIds: [0],
        action: 'OPEN',
      },
      {
        layerIndex: 1,
        x: 1,
        z: 4,
        heavy: false,
        targetGroupIds: [1],
        action: 'OPEN',
      },
    ],
  },
  // Stage 9: Heavy Seal (2 layers — SWITCH_HEAVY + FRAGILE + dual goals)
  {
    id: 9,
    name: 'Heavy Seal',
    par: 20,
    layers: [
      parseLayer([
        '####...###',
        '#S###BB#G#',
        '#X###FF###',
        '####.FF##G',
      ]),
      parseLayer([
        '.......###',
        '....###XS#',
        '####BB####',
        '#G##FF####',
        '####......',
      ]),
    ],
    bridgeGroups: [
      {
        groupId: 0,
        initialOpen: false,
        cells: [
          { layerIndex: 0, x: 5, z: 1 },
          { layerIndex: 0, x: 6, z: 1 },
        ],
      },
      {
        groupId: 1,
        initialOpen: false,
        cells: [
          { layerIndex: 1, x: 4, z: 2 },
          { layerIndex: 1, x: 5, z: 2 },
        ],
      },
    ],
    switches: [
      {
        layerIndex: 0,
        x: 1,
        z: 2,
        heavy: true,
        targetGroupIds: [0],
        action: 'OPEN',
      },
      {
        layerIndex: 1,
        x: 7,
        z: 1,
        heavy: true,
        targetGroupIds: [1],
        action: 'OPEN',
      },
    ],
  },
  // Stage 10: Cross-Vault (2 layers — Layer 1 switch opens Layer 2 bridge + dual goals)
  {
    id: 10,
    name: 'Cross-Vault',
    par: 22,
    layers: [
      parseLayer([
        '####..###',
        '#S##..#G#',
        '#O##..###',
        '#######G#',
      ]),
      parseLayer([
        '......###',
        '......#S#',
        '####BB###',
        '#G##..###',
        '###......',
      ]),
    ],
    bridgeGroups: [
      {
        groupId: 0,
        initialOpen: false,
        cells: [
          { layerIndex: 1, x: 4, z: 2 },
          { layerIndex: 1, x: 5, z: 2 },
        ],
      },
    ],
    switches: [
      {
        layerIndex: 0,
        x: 1,
        z: 2,
        heavy: false,
        targetGroupIds: [0],
        action: 'OPEN',
      },
    ],
  },
  // Stage 11: Shatter Spire (3 layers — FRAGILE + SWITCH_SOFT + SWITCH_HEAVY + multi-goal)
  {
    id: 11,
    name: 'Shatter Spire',
    par: 38,
    layers: [
      parseLayer([
        '###FF###',
        '#S#FF#G#',
        '###FF#G#',
        '.######.',
      ]),
      parseLayer([
        '.....###',
        '####BBS#',
        '#G##..#O',
        '#G##..##',
      ]),
      parseLayer([
        '###.....',
        '#X#..###',
        '#S#BB###',
        '###..#G#',
        '.....###',
      ]),
    ],
    bridgeGroups: [
      {
        groupId: 0,
        initialOpen: false,
        cells: [
          { layerIndex: 1, x: 4, z: 1 },
          { layerIndex: 1, x: 5, z: 1 },
        ],
      },
      {
        groupId: 1,
        initialOpen: false,
        cells: [
          { layerIndex: 2, x: 3, z: 2 },
          { layerIndex: 2, x: 4, z: 2 },
        ],
      },
    ],
    switches: [
      {
        layerIndex: 1,
        x: 7,
        z: 2,
        heavy: false,
        targetGroupIds: [0],
        action: 'OPEN',
      },
      {
        layerIndex: 2,
        x: 1,
        z: 1,
        heavy: true,
        targetGroupIds: [1],
        action: 'OPEN',
      },
    ],
  },
  // Stage 12: Obsidian Citadel (3 layers — Finale combining all mechanics + multi-goal)
  {
    id: 12,
    name: 'Obsidian Citadel',
    par: 31,
    layers: [
      parseLayer([
        '####..####',
        '#S#FF###G#',
        '#O#FF#####',
        '####..##G#',
        '..######..',
      ]),
      parseLayer([
        '......####',
        '......##S#',
        '####BB####',
        '#G##.X####',
        '#G#..####.',
      ]),
      parseLayer([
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
      {
        groupId: 0,
        initialOpen: false,
        cells: [
          { layerIndex: 1, x: 4, z: 2 },
          { layerIndex: 1, x: 5, z: 2 },
        ],
      },
      {
        groupId: 1,
        initialOpen: false,
        cells: [
          { layerIndex: 2, x: 3, z: 5 },
          { layerIndex: 2, x: 4, z: 5 },
        ],
      },
    ],
    switches: [
      {
        layerIndex: 0,
        x: 1,
        z: 2,
        heavy: false,
        targetGroupIds: [0],
        action: 'OPEN',
      },
      {
        layerIndex: 1,
        x: 5,
        z: 3,
        heavy: true,
        targetGroupIds: [1],
        action: 'OPEN',
      },
    ],
  },
];
