import type { ToolId } from '../data/tools';

export const WOOD_TO_UPGRADE = 5;
export const WOOD_WINDOW_SECONDS = 4;
export const OPENING_SECONDS = 30;

export interface OpeningInput {
  dt: number;
  elapsedSec: number;
  toolId: ToolId;
  glassBroken: number;
  woodBroken: number;
}

export interface OpeningOutput {
  promptText: string | null;
  grantTool: ToolId | null;
}

export class OpeningDirector {
  reset(): void {
    // TODO(Pratyoosh)
  }

  step(_input: Readonly<OpeningInput>, _out: OpeningOutput): void {
    // TODO(Pratyoosh)
  }
}
