export type ThemeId = 'pine-valley' | 'mayan-temple' | 'sakura-garden' | 'sunset-coast';

export const THEME_STORAGE_KEY = 'desk-golf:v1:theme';

export interface ThemeDef {
  id: ThemeId;
  name: string;
  skyTop: string;
  skyHorizon: string;
  fogColor: string;
  fogNear: number;
  fogFar: number;
  groundColor: string;
  turfLight: string;
  turfDark: string;
  railStyle: 'oak' | 'limestone' | 'cedar' | 'travertine';
  railBase: string;
  railGrain: string;
  railTrim: string;
  skirtColor: string;
  waterColor: string;
  waterShallow: string;
  sunColor: string;
  sunIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  accentColor: string;
  propColor: string;
  hillColor: string;
  petals: boolean;
}

export const THEME_IDS: readonly ThemeId[] = [
  'pine-valley',
  'mayan-temple',
  'sakura-garden',
  'sunset-coast',
];

export const THEMES: Record<ThemeId, ThemeDef> = {
  'pine-valley': {
    id: 'pine-valley',
    name: 'Oak Study',
    skyTop: '#d7c4a5',
    skyHorizon: '#f4ead8',
    fogColor: '#ebd9be',
    fogNear: 28,
    fogFar: 74,
    groundColor: '#8d5b34',
    turfLight: '#2e9e62',
    turfDark: '#268a54',
    railStyle: 'oak',
    railBase: '#6b4226',
    railGrain: '#4d2e19',
    railTrim: '#d8b46a',
    skirtColor: '#3f2818',
    waterColor: '#0d1428',
    waterShallow: '#283d70',
    sunColor: '#fff5e0',
    sunIntensity: 2.35,
    hemiSky: '#fff2db',
    hemiGround: '#593b24',
    hemiIntensity: 0.92,
    accentColor: '#d9a441',
    propColor: '#5c3c24',
    hillColor: '#b58d63',
    petals: false,
  },
  'mayan-temple': {
    id: 'mayan-temple',
    name: 'Drafting Studio',
    skyTop: '#c2d3e0',
    skyHorizon: '#edf3f7',
    fogColor: '#d9e3eb',
    fogNear: 28,
    fogFar: 72,
    groundColor: '#4e6073',
    turfLight: '#2d8b7d',
    turfDark: '#25786b',
    railStyle: 'limestone',
    railBase: '#aeb8c2',
    railGrain: '#87939e',
    railTrim: '#f0b849',
    skirtColor: '#2f3b47',
    waterColor: '#0a1a3a',
    waterShallow: '#1f4587',
    sunColor: '#f5f9ff',
    sunIntensity: 2.4,
    hemiSky: '#e8f1f8',
    hemiGround: '#3d4c5c',
    hemiIntensity: 0.95,
    accentColor: '#f0b849',
    propColor: '#3b4a59',
    hillColor: '#6f8294',
    petals: false,
  },
  'sakura-garden': {
    id: 'sakura-garden',
    name: 'Birch Atelier',
    skyTop: '#eadfd8',
    skyHorizon: '#faf5f0',
    fogColor: '#f2e8e1',
    fogNear: 28,
    fogFar: 74,
    groundColor: '#cbb296',
    turfLight: '#4aa673',
    turfDark: '#3f9264',
    railStyle: 'cedar',
    railBase: '#5d4032',
    railGrain: '#442e23',
    railTrim: '#f5efe6',
    skirtColor: '#3b2920',
    waterColor: '#0b0d14',
    waterShallow: '#262f42',
    sunColor: '#fff6ee',
    sunIntensity: 2.25,
    hemiSky: '#fff5ec',
    hemiGround: '#75624e',
    hemiIntensity: 0.95,
    accentColor: '#e89cb0',
    propColor: '#d99aa8',
    hillColor: '#b59d82',
    petals: true,
  },
  'sunset-coast': {
    id: 'sunset-coast',
    name: 'Mahogany Lounge',
    skyTop: '#3e2e28',
    skyHorizon: '#8a624a',
    fogColor: '#6e4e3b',
    fogNear: 26,
    fogFar: 72,
    groundColor: '#4f2c21',
    turfLight: '#288f5b',
    turfDark: '#207a4d',
    railStyle: 'travertine',
    railBase: '#633728',
    railGrain: '#47251a',
    railTrim: '#d98a5f',
    skirtColor: '#301a13',
    waterColor: '#110e18',
    waterShallow: '#2f2740',
    sunColor: '#ffd4a3',
    sunIntensity: 2.45,
    hemiSky: '#ffe0c2',
    hemiGround: '#3d241b',
    hemiIntensity: 0.85,
    accentColor: '#d98a5f',
    propColor: '#8c5a44',
    hillColor: '#5c3c2f',
    petals: false,
  },
};

export function isThemeId(value: unknown): value is ThemeId {
  return (
    value === 'pine-valley' ||
    value === 'mayan-temple' ||
    value === 'sakura-garden' ||
    value === 'sunset-coast'
  );
}

export function getThemeById(id: ThemeId): ThemeDef {
  return THEMES[id] ?? THEMES['pine-valley'];
}
