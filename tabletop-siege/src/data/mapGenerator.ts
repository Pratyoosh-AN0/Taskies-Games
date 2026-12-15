import { MAP_DEFINITIONS, parseMap, type GridCoord, type ParsedMap } from './maps';

const COLS = 12;
const ROWS = 8;
const MIN_PATH_LEN = 28;
const MAX_PATH_LEN = 36;
const MIN_TURNS = 5;
const MAX_ATTEMPTS = 200;
const MAX_STEPS_PER_ATTEMPT = 6000;

const DIRS: readonly GridCoord[] = [
  { c: 1, r: 0 },
  { c: 0, r: 1 },
  { c: 0, r: -1 },
  { c: -1, r: 0 },
];

export interface GeneratedMapResult {
  map: ParsedMap;
  fallback: boolean;
  attempts: number;
}

export function countPathTurns(path: readonly GridCoord[]): number {
  let turns = 0;
  for (let i = 2; i < path.length; i += 1) {
    const dc1 = path[i - 1].c - path[i - 2].c;
    const dr1 = path[i - 1].r - path[i - 2].r;
    const dc2 = path[i].c - path[i - 1].c;
    const dr2 = path[i].r - path[i - 1].r;
    if (dc1 !== dc2 || dr1 !== dr2) {
      turns += 1;
    }
  }
  return turns;
}

export function hasPathBlobOrSelfTouch(path: readonly GridCoord[]): boolean {
  const indexByKey = new Map<string, number>();
  for (let i = 0; i < path.length; i += 1) {
    indexByKey.set(`${path[i].c},${path[i].r}`, i);
  }
  for (let i = 0; i < path.length; i += 1) {
    const cell = path[i];
    for (const dir of DIRS) {
      const nIdx = indexByKey.get(`${cell.c + dir.c},${cell.r + dir.r}`);
      if (nIdx !== undefined && Math.abs(nIdx - i) > 1) {
        return true;
      }
    }
  }
  return false;
}

function tryBuildPath(rng: () => number): GridCoord[] | null {
  const rS = 1 + Math.floor(rng() * 6);
  const rE = 1 + Math.floor(rng() * 6);
  const spawn: GridCoord = { c: 0, r: rS };
  const first: GridCoord = { c: 1, r: rS };
  const goalEntry: GridCoord = { c: 10, r: rE };
  const end: GridCoord = { c: 11, r: rE };

  const path: GridCoord[] = [spawn, first];
  const occupied = new Set<string>([`${spawn.c},${spawn.r}`, `${first.c},${first.r}`]);
  let steps = 0;

  const isAdjacentToOlder = (c: number, r: number, prevIdx: number): boolean => {
    for (const dir of DIRS) {
      const nc = c + dir.c;
      const nr = r + dir.r;
      const k = `${nc},${nr}`;
      if (!occupied.has(k)) continue;
      // Only path[prevIdx] may be orthogonally adjacent
      const prev = path[prevIdx];
      if (nc !== prev.c || nr !== prev.r) {
        return true;
      }
    }
    return false;
  };

  const dfs = (): boolean => {
    steps += 1;
    if (steps > MAX_STEPS_PER_ATTEMPT) return false;

    const curr = path[path.length - 1];
    if (curr.c === goalEntry.c && curr.r === goalEntry.r) {
      const totalLen = path.length + 1; // + end
      if (totalLen < MIN_PATH_LEN || totalLen > MAX_PATH_LEN) return false;
      const full = [...path, end];
      return countPathTurns(full) >= MIN_TURNS;
    }

    const minRemain = Math.abs(goalEntry.c - curr.c) + Math.abs(goalEntry.r - curr.r);
    if (path.length + minRemain + 1 > MAX_PATH_LEN) {
      return false;
    }

    const candidates: { c: number; r: number; score: number }[] = [];
    for (const dir of DIRS) {
      const nc = curr.c + dir.c;
      const nr = curr.r + dir.r;
      if (nc < 1 || nc > 10 || nr < 0 || nr >= ROWS) continue;
      const key = `${nc},${nr}`;
      if (occupied.has(key)) continue;
      if (isAdjacentToOlder(nc, nr, path.length - 1)) continue;

      // Also check that if this is goalEntry, end is not adjacent to any already-placed path cell
      if (nc === goalEntry.c && nr === goalEntry.r) {
        let endTouchesOccupied = false;
        for (const d2 of DIRS) {
          if (occupied.has(`${end.c + d2.c},${end.r + d2.r}`)) {
            endTouchesOccupied = true;
            break;
          }
        }
        if (endTouchesOccupied) continue;
      }

      // Do not step onto goalEntry too early since we cannot leave without self-touching
      if (nc === goalEntry.c && nr === goalEntry.r && path.length + 2 < MIN_PATH_LEN) {
        continue;
      }

      const distToGoal = Math.abs(goalEntry.c - nc) + Math.abs(goalEntry.r - nr);
      if (path.length + 1 + distToGoal + 1 > MAX_PATH_LEN) continue;

      const currDistToGoal = Math.abs(goalEntry.c - curr.c) + Math.abs(goalEntry.r - curr.r);
      let heuristic = 0;
      if (path.length < MIN_PATH_LEN - 4) {
        const verticalBonus = nr !== curr.r ? 0.8 : 0;
        const targetCol = 1 + (path.length / 26) * 9;
        const colDelta = Math.abs(curr.c - targetCol) - Math.abs(nc - targetCol);
        heuristic = verticalBonus + colDelta * 0.45 + rng() * 2.0;
      } else {
        heuristic = -0.6 * (distToGoal - currDistToGoal) + rng() * 1.6;
      }
      candidates.push({ c: nc, r: nr, score: heuristic });
    }

    candidates.sort((a, b) => b.score - a.score);

    for (const next of candidates) {
      path.push({ c: next.c, r: next.r });
      occupied.add(`${next.c},${next.r}`);
      if (dfs()) return true;
      occupied.delete(`${next.c},${next.r}`);
      path.pop();
      if (steps > MAX_STEPS_PER_ATTEMPT) return false;
    }

    return false;
  };

  if (!dfs()) return null;
  path.push(end);
  return path;
}

export function generateMap(rng: () => number): GeneratedMapResult {
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const path = tryBuildPath(rng);
    if (!path) continue;
    if (path.length < MIN_PATH_LEN || path.length > MAX_PATH_LEN) continue;
    if (countPathTurns(path) < MIN_TURNS) continue;
    if (hasPathBlobOrSelfTouch(path)) continue;

    const grid: string[][] = Array.from({ length: ROWS }, () => Array(COLS).fill('.'));
    const pathSet = new Set<string>();
    for (let i = 0; i < path.length; i += 1) {
      const cell = path[i];
      pathSet.add(`${cell.c},${cell.r}`);
      if (i === 0) grid[cell.r][cell.c] = 'S';
      else if (i === path.length - 1) grid[cell.r][cell.c] = 'E';
      else grid[cell.r][cell.c] = '#';
    }

    const spawn = path[0];
    const end = path[path.length - 1];
    const sceneryCandidates: GridCoord[] = [];
    for (let r = 0; r < ROWS; r += 1) {
      for (let c = 0; c < COLS; c += 1) {
        if (pathSet.has(`${c},${r}`)) continue;
        const nearSpawn = Math.abs(c - spawn.c) + Math.abs(r - spawn.r) <= 1;
        const nearEnd = Math.abs(c - end.c) + Math.abs(r - end.r) <= 1;
        if (nearSpawn || nearEnd) continue;
        sceneryCandidates.push({ c, r });
      }
    }

    const targetScenery = 4 + Math.floor(rng() * 3); // 4..6
    if (sceneryCandidates.length < targetScenery) continue;

    for (let i = sceneryCandidates.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = sceneryCandidates[i];
      sceneryCandidates[i] = sceneryCandidates[j];
      sceneryCandidates[j] = tmp;
    }
    for (let i = 0; i < targetScenery; i += 1) {
      const s = sceneryCandidates[i];
      grid[s.r][s.c] = 'x';
    }

    const rows = grid.map((row) => row.join(''));
    try {
      const parsed = parseMap({
        id: 'procedural',
        name: 'Tabletop Arena',
        rows,
      });
      return { map: parsed, fallback: false, attempts: attempt };
    } catch {
      // retry on unexpected parse failure
    }
  }

  return {
    map: parseMap(MAP_DEFINITIONS.kitchen),
    fallback: true,
    attempts: MAX_ATTEMPTS,
  };
}
