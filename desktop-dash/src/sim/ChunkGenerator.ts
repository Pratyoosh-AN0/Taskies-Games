import { SeededRng } from '@shell/headless';
import {
  CHECKPOINT_CHUNK,
  CHUNKS,
  DIFFICULTY_CURVE,
  type ChunkDef,
  type ChunkDifficulty,
} from '../data/chunks';
import { OBSTACLES } from '../data/obstacles';

export interface ChunkGeneratorSnapshot {
  rngState: number;
  chunkIndex: number;
  nextChunkX: number;
  lastDifficulty: ChunkDifficulty;
  nextCheckpointX: number;
}

export interface GeneratedChunkPlacement {
  def: ChunkDef;
  startX: number;
  index: number;
}

export class ChunkGenerator {
  private readonly rng: SeededRng;
  private readonly startChunk: ChunkDef;
  private readonly byDifficulty = new Map<ChunkDifficulty, ChunkDef[]>();

  private chunkIndex = 0;
  private nextChunkX = 0;
  private lastDifficulty: ChunkDifficulty = 1;
  private nextCheckpointX: number = OBSTACLES.checkpoint.spacingUnits;

  constructor(
    seed: number,
    private readonly catalog: readonly ChunkDef[] = CHUNKS,
    private readonly checkpointChunk: ChunkDef = CHECKPOINT_CHUNK,
  ) {
    this.rng = new SeededRng(seed);
    const start = catalog.find((c) => c.startOnly) ?? catalog[0];
    if (!start) throw new Error('ChunkGenerator: empty chunk catalog');
    this.startChunk = start;

    for (const d of [1, 2, 3, 4, 5] as const) {
      this.byDifficulty.set(d, []);
    }
    for (const chunk of catalog) {
      if (chunk.startOnly) continue;
      this.byDifficulty.get(chunk.difficulty)?.push(chunk);
    }
  }

  reset(seed?: number): void {
    if (seed !== undefined) {
      this.rng.setState(seed >>> 0);
    }
    this.chunkIndex = 0;
    this.nextChunkX = 0;
    this.lastDifficulty = 1;
    this.nextCheckpointX = OBSTACLES.checkpoint.spacingUnits;
  }

  getNextChunkX(): number {
    return this.nextChunkX;
  }

  getSnapshot(): ChunkGeneratorSnapshot {
    return {
      rngState: this.rng.getState(),
      chunkIndex: this.chunkIndex,
      nextChunkX: this.nextChunkX,
      lastDifficulty: this.lastDifficulty,
      nextCheckpointX: this.nextCheckpointX,
    };
  }

  restoreSnapshot(snapshot: ChunkGeneratorSnapshot): void {
    this.rng.setState(snapshot.rngState);
    this.chunkIndex = snapshot.chunkIndex;
    this.nextChunkX = snapshot.nextChunkX;
    this.lastDifficulty = snapshot.lastDifficulty;
    this.nextCheckpointX = snapshot.nextCheckpointX;
  }

  nextChunk(): GeneratedChunkPlacement {
    const startX = this.nextChunkX;
    const index = this.chunkIndex;

    let def: ChunkDef;
    if (index === 0) {
      def = this.startChunk;
    } else if (startX >= this.nextCheckpointX) {
      def = this.checkpointChunk;
      this.nextCheckpointX = startX + this.checkpointChunk.width + OBSTACLES.checkpoint.spacingUnits;
    } else {
      const difficulty = this.pickDifficulty(startX);
      const pool = this.nonEmptyPool(difficulty);
      def = this.rng.pick(pool);
    }

    this.chunkIndex += 1;
    this.nextChunkX += def.width;
    this.lastDifficulty = def.difficulty;
    return { def, startX, index };
  }

  private pickDifficulty(distanceX: number): ChunkDifficulty {
    // Mandatory safe breather after any hard chunk (difficulty 4 or 5).
    if (this.lastDifficulty >= 4) {
      return this.rng.next() < 0.55 ? 1 : 2;
    }

    let weights = DIFFICULTY_CURVE[0].weights;
    for (let i = 0; i < DIFFICULTY_CURVE.length; i += 1) {
      if (distanceX >= DIFFICULTY_CURVE[i].fromX) {
        weights = DIFFICULTY_CURVE[i].weights;
      }
    }

    let total = 0;
    for (let i = 0; i < weights.length; i += 1) {
      if ((this.byDifficulty.get((i + 1) as ChunkDifficulty)?.length ?? 0) > 0) {
        total += weights[i];
      }
    }
    if (total <= 0) return 1;

    let roll = this.rng.next() * total;
    for (let i = 0; i < weights.length; i += 1) {
      const d = (i + 1) as ChunkDifficulty;
      if ((this.byDifficulty.get(d)?.length ?? 0) === 0) continue;
      roll -= weights[i];
      if (roll <= 0) return d;
    }
    return 1;
  }

  private nonEmptyPool(preferred: ChunkDifficulty): ChunkDef[] {
    const direct = this.byDifficulty.get(preferred);
    if (direct && direct.length > 0) return direct;
    for (let d = preferred; d >= 1; d -= 1) {
      const fallback = this.byDifficulty.get(d as ChunkDifficulty);
      if (fallback && fallback.length > 0) return fallback;
    }
    return [...this.catalog];
  }
}
