import type { ToolId } from '../data/tools';

/** "Quickly": this many wood blocks within this many seconds earns the sledgehammer. */
export const WOOD_TO_UPGRADE = 5;
export const WOOD_WINDOW_SECONDS = 4;
/** The opening's tutorial ladder only runs in the first half minute of a run. */
export const OPENING_SECONDS = 30;
/** Smashing about one window pane by hand earns the ball-peen hammer. */
export const GLASS_TO_UPGRADE = 3;

/** After the sledgehammer the same idea repeats: break enough, fast, and the next tool arrives, up to the RPG. */
export const LADDER: readonly { tool: ToolId; next: ToolId; measure: 'brick' | 'cells'; count: number; windowSec: number; prompt: string }[] = [
  { tool: 'sledgehammer', next: 'firecrackers', measure: 'brick', count: 6, windowSec: 5, prompt: 'Sledgehammer! Smash 6 brick in 5 seconds' },
  { tool: 'firecrackers', next: 'dynamite', measure: 'cells', count: 14, windowSec: 5, prompt: 'Firecrackers! Blow up 14 blocks in 5 seconds' },
  { tool: 'dynamite', next: 'flamethrower', measure: 'cells', count: 30, windowSec: 5, prompt: 'Dynamite! Blast 30 blocks in 5 seconds' },
  { tool: 'flamethrower', next: 'rpg', measure: 'cells', count: 30, windowSec: 5, prompt: 'Flamethrower! Wreck 30 blocks in 5 seconds' },
];

export interface OpeningInput {
  dt: number;
  elapsedSec: number;
  toolId: ToolId;
  /** Running totals since the run began, counting only what the player's own hits destroyed. */
  glassBroken: number;
  woodBroken: number;
  brickBroken: number;
  cellsBroken: number;
  /** Tools the run has already unlocked, so the ladder never grants one twice. */
  unlocked: ReadonlySet<ToolId>;
}

export interface OpeningOutput {
  promptText: string | null;
  grantTool: ToolId | null;
}

type Stage = 'glass' | 'wood' | 'ladder' | 'done';

/**
 * The first thirty seconds: smash glass by hand, get a ball-peen hammer; smash wood fast, get a
 * sledgehammer; and so on up the tool list to the RPG. Pure logic: it reads counts and writes
 * a prompt and, now and then, a tool to grant. CitySim does the granting.
 */
export class OpeningDirector {
  private stage: Stage = 'glass';
  private rung = 0;
  /** Recent breaks for the current speed challenge: when, and how many. */
  private readonly recent: { t: number; n: number }[] = [];
  private last = { glass: 0, wood: 0, brick: 0, cells: 0 };

  reset(): void {
    this.stage = 'glass';
    this.rung = 0;
    this.recent.length = 0;
    this.last = { glass: 0, wood: 0, brick: 0, cells: 0 };
  }

  get finished(): boolean { return this.stage === 'done'; }

  step(input: Readonly<OpeningInput>, out: OpeningOutput): void {
    out.grantTool = null;
    const d = {
      glass: input.glassBroken - this.last.glass,
      wood: input.woodBroken - this.last.wood,
      brick: input.brickBroken - this.last.brick,
      cells: input.cellsBroken - this.last.cells,
    };
    this.last = { glass: input.glassBroken, wood: input.woodBroken, brick: input.brickBroken, cells: input.cellsBroken };
    if (this.stage === 'done') { out.promptText = null; return; }
    // Past the first half minute the normal meter takes over
    if (input.elapsedSec > OPENING_SECONDS) { this.finish(out); return; }

    switch (this.stage) {
      case 'glass':
        out.promptText = 'Smash the glass with your fists!';
        if (input.glassBroken >= GLASS_TO_UPGRADE) {
          this.grant('ball_peen', input, out);
          this.stage = 'wood';
          this.recent.length = 0;
        }
        break;
      case 'wood': {
        const got = this.inWindow(input.elapsedSec, d.wood, WOOD_WINDOW_SECONDS);
        out.promptText = `Ball Peen Hammer! Smash ${WOOD_TO_UPGRADE} wood in ${WOOD_WINDOW_SECONDS} seconds (${Math.min(got, WOOD_TO_UPGRADE)}/${WOOD_TO_UPGRADE})`;
        if (got >= WOOD_TO_UPGRADE) {
          this.grant('sledgehammer', input, out);
          this.stage = 'ladder';
          this.rung = 0;
          this.recent.length = 0;
        }
        break;
      }
      case 'ladder': {
        // Skip any rung whose prize the run already has
        while (this.rung < LADDER.length && input.unlocked.has(LADDER[this.rung].next)) { this.rung++; this.recent.length = 0; }
        if (this.rung >= LADDER.length) { this.finish(out); return; }
        const r = LADDER[this.rung];
        const got = this.inWindow(input.elapsedSec, r.measure === 'brick' ? d.brick : d.cells, r.windowSec);
        out.promptText = `${r.prompt} (${Math.min(got, r.count)}/${r.count})`;
        if (got >= r.count) {
          this.grant(r.next, input, out);
          this.rung++;
          this.recent.length = 0;
          if (this.rung >= LADDER.length) this.finish(out, true);
        }
        break;
      }
    }
  }

  /** Adds this step's breaks and returns how many fell inside the window. */
  private inWindow(now: number, added: number, windowSec: number): number {
    if (added > 0) this.recent.push({ t: now, n: added });
    while (this.recent.length && now - this.recent[0].t > windowSec) this.recent.shift();
    let sum = 0;
    for (const r of this.recent) sum += r.n;
    return sum;
  }

  private grant(tool: ToolId, input: Readonly<OpeningInput>, out: OpeningOutput): void {
    if (!input.unlocked.has(tool)) out.grantTool = tool;
  }

  private finish(out: OpeningOutput, keepGrant = false): void {
    this.stage = 'done';
    out.promptText = null;
    if (!keepGrant) out.grantTool = null;
  }
}
