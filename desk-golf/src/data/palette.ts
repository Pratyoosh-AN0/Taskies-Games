export const PALETTE = {
  felt: '#2fae7a',
  wood: '#B9855B',
  paper: '#FFFFFF',
  ink: '#17332B',
  flag: '#E5484D',
  gold: '#FFC83D',
} as const;

export type PaletteConfig = typeof PALETTE;
