import { deepFreeze } from './freeze';

export type TileKind = 'buildable' | 'path' | 'spawn' | 'end' | 'scenery';

export interface GridCoord {
  c: number;
  r: number;
}

export interface ParsedMap {
  id: string;
  name: string;
  cols: number;
  rows: number;
  rawRows: readonly string[];
  tiles: readonly (readonly TileKind[])[];
  spawn: GridCoord;
  end: GridCoord;
  path: readonly GridCoord[];
}

export interface MapDefinition {
  id: string;
  name: string;
  rows: readonly string[];
}

export const MAP_DEFINITIONS: Record<'kitchen', MapDefinition> = deepFreeze({
  kitchen: {
    id: 'kitchen',
    name: 'Kitchen Table',
    rows: [
      '.###....x...',
      'S#.#..x.....',
      '...#.###.##E',
      '.x.#.#.#.#..',
      '...#.#.#.#..',
      '...#.#.#.#x.',
      '...###.###..',
      '..x.......x.',
    ],
  },
});

const CHAR_TO_TILE: Record<string, TileKind> = {
  '.': 'buildable',
  '#': 'path',
  S: 'spawn',
  E: 'end',
  x: 'scenery',
};

const ORTHO_DIRS: readonly GridCoord[] = [
  { c: 1, r: 0 },
  { c: -1, r: 0 },
  { c: 0, r: 1 },
  { c: 0, r: -1 },
];

export function parseMap(def: MapDefinition): ParsedMap {
  const rowCount = def.rows.length;
  if (rowCount === 0) throw new Error(`Map ${def.id} has no rows`);
  const colCount = def.rows[0].length;
  const tiles: TileKind[][] = [];
  let spawn: GridCoord | null = null;
  let end: GridCoord | null = null;
  let totalPathTiles = 0;

  for (let r = 0; r < rowCount; r += 1) {
    const rowStr = def.rows[r];
    if (rowStr.length !== colCount) {
      throw new Error(`Map ${def.id} row ${r} length ${rowStr.length} !== ${colCount}`);
    }
    const rowTiles: TileKind[] = [];
    for (let c = 0; c < colCount; c += 1) {
      const ch = rowStr[c];
      const kind = CHAR_TO_TILE[ch];
      if (!kind) throw new Error(`Map ${def.id} has invalid tile '${ch}' at (${c},${r})`);
      if (kind === 'spawn') {
        if (spawn) throw new Error(`Map ${def.id} has multiple spawns`);
        spawn = { c, r };
      } else if (kind === 'end') {
        if (end) throw new Error(`Map ${def.id} has multiple ends`);
        end = { c, r };
      }
      if (kind === 'spawn' || kind === 'path' || kind === 'end') {
        totalPathTiles += 1;
      }
      rowTiles.push(kind);
    }
    tiles.push(rowTiles);
  }

  if (!spawn) throw new Error(`Map ${def.id} is missing spawn 'S'`);
  if (!end) throw new Error(`Map ${def.id} is missing end 'E'`);

  const visited = new Set<string>();
  const key = (c: number, r: number) => `${c},${r}`;
  const path: GridCoord[] = [spawn];
  visited.add(key(spawn.c, spawn.r));

  let curr = spawn;
  while (curr.c !== end.c || curr.r !== end.r) {
    const candidates: GridCoord[] = [];
    for (const dir of ORTHO_DIRS) {
      const nc = curr.c + dir.c;
      const nr = curr.r + dir.r;
      if (nc < 0 || nc >= colCount || nr < 0 || nr >= rowCount) continue;
      if (visited.has(key(nc, nr))) continue;
      const t = tiles[nr][nc];
      if (t === 'path' || t === 'end') {
        candidates.push({ c: nc, r: nr });
      }
    }
    if (candidates.length === 0) {
      throw new Error(`Map ${def.id} has a dead end at (${curr.c},${curr.r})`);
    }
    if (candidates.length > 1) {
      throw new Error(`Map ${def.id} has a branch at (${curr.c},${curr.r})`);
    }
    curr = candidates[0];
    visited.add(key(curr.c, curr.r));
    path.push(curr);
  }

  if (path.length !== totalPathTiles) {
    throw new Error(
      `Map ${def.id} has disconnected path tiles: walked ${path.length}, expected ${totalPathTiles}`,
    );
  }

  return deepFreeze({
    id: def.id,
    name: def.name,
    cols: colCount,
    rows: rowCount,
    rawRows: [...def.rows],
    tiles,
    spawn,
    end,
    path,
  });
}

export function mapSignature(parsed: ParsedMap): string {
  return parsed.rawRows.join('/');
}
