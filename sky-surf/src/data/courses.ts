import type { CourseDef, CoursePalette } from './course';
import { generateVerifiedCourse } from '../sim/MapValidator';

export const COURSE_PALETTES: CoursePalette[] = [
  {
    id: 'sky-utopia',
    name: 'Sky Utopia',
    skyTop: 0x0ea5e9,
    skyHorizon: 0xe0f2fe,
    skyBottom: 0x1e1b4b,
    fogColor: 0xdbeafe,
    chevronHex: '#38bdf8',
    rampBaseHex: '#1e293b',
    spineTrim: 0x22d3ee,
    padTrim: 0xf472b6,
    boostColor: 0xfacc15,
    gateColor: 0x38bdf8,
  },
  {
    id: 'kitsune-neon',
    name: 'Kitsune Neon',
    skyTop: 0x7c3aed,
    skyHorizon: 0xfda4af,
    skyBottom: 0x1f1135,
    fogColor: 0xfbcfe8,
    chevronHex: '#f472b6',
    rampBaseHex: '#1e1b4b',
    spineTrim: 0xfb7185,
    padTrim: 0xfbbf24,
    boostColor: 0x38bdf8,
    gateColor: 0xf472b6,
  },
  {
    id: 'stratosphere-apex',
    name: 'Stratosphere Apex',
    skyTop: 0x0f766e,
    skyHorizon: 0x99f6e4,
    skyBottom: 0x020617,
    fogColor: 0xccfbf1,
    chevronHex: '#34d399',
    rampBaseHex: '#0f172a',
    spineTrim: 0x2dd4bf,
    padTrim: 0xa78bfa,
    boostColor: 0xfacc15,
    gateColor: 0x34d399,
  },
];

export function getPaletteById(id: string): CoursePalette {
  return COURSE_PALETTES.find((p) => p.id === id) ?? COURSE_PALETTES[0];
}

export const CURATED_COURSES: CourseDef[] = [
  generateVerifiedCourse({
    id: 'sky-utopia',
    name: 'Sky Utopia',
    seed: 104201,
    stageCount: 6,
    tier: 1,
    palette: COURSE_PALETTES[0],
    mode: 'curated',
  }),
  generateVerifiedCourse({
    id: 'kitsune-neon',
    name: 'Kitsune Neon',
    seed: 208814,
    stageCount: 7,
    tier: 2,
    palette: COURSE_PALETTES[1],
    mode: 'curated',
  }),
  generateVerifiedCourse({
    id: 'stratosphere-apex',
    name: 'Stratosphere Apex',
    seed: 309977,
    stageCount: 8,
    tier: 3,
    palette: COURSE_PALETTES[2],
    mode: 'curated',
  }),
];
