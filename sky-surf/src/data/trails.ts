export interface TrailTheme {
  id: string;
  name: string;
  orbColor: number;
  orbEmissive: number;
  finColor: number;
  finEmissive: number;
  ribbonColor: number;
  reqMedals: number;
  reqEndlessStage: number;
}

export const TRAIL_THEMES: TrailTheme[] = [
  {
    id: 'cyan-pulse',
    name: 'Cyan Pulse',
    orbColor: 0x38bdf8,
    orbEmissive: 0x0284c7,
    finColor: 0xf472b6,
    finEmissive: 0xdb2777,
    ribbonColor: 0x22d3ee,
    reqMedals: 0,
    reqEndlessStage: 0,
  },
  {
    id: 'kitsune-neon',
    name: 'Kitsune Neon',
    orbColor: 0xf472b6,
    orbEmissive: 0xdb2777,
    finColor: 0xfbbf24,
    finEmissive: 0xd97706,
    ribbonColor: 0xf472b6,
    reqMedals: 2,
    reqEndlessStage: 5,
  },
  {
    id: 'solar-flare',
    name: 'Solar Flare',
    orbColor: 0xfacc15,
    orbEmissive: 0xea580c,
    finColor: 0xfb7185,
    finEmissive: 0xe11d48,
    ribbonColor: 0xfbbf24,
    reqMedals: 4,
    reqEndlessStage: 10,
  },
  {
    id: 'aurora-prism',
    name: 'Aurora Prism',
    orbColor: 0x34d399,
    orbEmissive: 0x059669,
    finColor: 0xa78bfa,
    finEmissive: 0x7c3aed,
    ribbonColor: 0x34d399,
    reqMedals: 6,
    reqEndlessStage: 15,
  },
  {
    id: 'apex-void',
    name: 'Apex Void',
    orbColor: 0xe2e8f0,
    orbEmissive: 0x6366f1,
    finColor: 0x22d3ee,
    finEmissive: 0x0ea5e9,
    ribbonColor: 0xa78bfa,
    reqMedals: 9,
    reqEndlessStage: 25,
  },
];

export function isTrailUnlocked(
  theme: TrailTheme,
  totalMedals: number,
  bestEndlessStages: number,
): boolean {
  return totalMedals >= theme.reqMedals || bestEndlessStages >= theme.reqEndlessStage;
}

export function resolveSelectedTrail(
  selectedId: string | null | undefined,
  totalMedals: number,
  bestEndlessStages: number,
): TrailTheme {
  const found = TRAIL_THEMES.find((t) => t.id === selectedId);
  if (found && isTrailUnlocked(found, totalMedals, bestEndlessStages)) {
    return found;
  }
  return TRAIL_THEMES[0];
}
