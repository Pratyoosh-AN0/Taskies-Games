/** Every number that decides how the game feels. One unit is about a metre of battlefield, cartoon scale. */
export const T = {
  hz: 240,
  gravity: 20,

  /** The battlefield runs from -half to +half. Shells that fly past the edge by more than `lost` are gone. */
  half: 26,
  columns: 832,
  lost: 3,
  maxHeight: 15,

  /** Grass and soil rest at about 40 degrees; steeper slopes slide until they are this flat. */
  repose: 0.84,
  slideRate: 0.35,

  /** Fastest launch for an ordinary gun. At 45 degrees with no wind it carries about 45 units. */
  maxPower: 30,
  maxWind: 5,

  /** Height of the barrel pivot above the ground, for a normal-sized tank. */
  barrel: 1.0,
  /** Falls further than this hurt. */
  safeFall: 1.8,
  fallDamage: 3,
} as const;

// ------------------------------------------------------------------ weapons

/** How a shell behaves. The sim switches on this; the numbers live in each weapon. */
export type Mechanic =
  | 'blast' | 'spread' | 'burst' | 'split' | 'bounce' | 'roll' | 'skip' | 'dirt' | 'wall' | 'level'
  | 'dig' | 'fire' | 'erupt' | 'rain' | 'homing' | 'drill' | 'proximity' | 'repair'
  | 'airstrike' | 'jump' | 'shower' | 'chain' | 'quake' | 'boomerang' | 'sticky' | 'warp';

/** What the shell looks like in flight. */
export type Shape =
  | 'shell' | 'heavy' | 'nuke' | 'dart' | 'missile' | 'bomb' | 'canister' | 'ball' | 'wheel'
  | 'drill' | 'fire' | 'orb' | 'clod' | 'pellet' | 'kit' | 'warp' | 'mine';

export interface Weapon {
  id: string;
  name: string;
  line: string;
  mechanic: Mechanic;
  shape: Shape;
  /** Blast radius and damage of a dead-centre hit, for the shell or for each piece it makes. */
  radius: number;
  damage: number;
  /** Pieces, bounces, hops or blasts, depending on the mechanic. */
  count?: number;
  /** Degrees between pieces of a spread or burst. */
  spread?: number;
  /** Launch speed multiplier. */
  speed?: number;
  /** Gravity multiplier: below 1 floats. */
  gravity?: number;
  /** Homing strength, fuse distance, or wall height. */
  power?: number;
  colour: string;
  /** Shells this weapon gives when dealt. */
  ammo: number;
  /** In the shared pile the match deals from. Specials belong to a tank type instead. */
  pool?: boolean;
}

const w = (id: string, name: string, line: string, mechanic: Mechanic, shape: Shape, radius: number, damage: number, colour: string, extra: Partial<Weapon> = {}): Weapon =>
  ({ id, name, line, mechanic, shape, radius, damage, colour, ammo: 1, pool: true, ...extra });
const special = { pool: false, ammo: 2 };

export const WEAPONS: Record<string, Weapon> = Object.fromEntries([
  w('shell', 'Shell', 'The reliable one. Never runs out.', 'blast', 'shell', 1.3, 24, '#e8e2d0', { ammo: Infinity, pool: false }),
  // ---- big bangs
  w('big', 'Big One', 'A wide crater and a heavy hit.', 'blast', 'heavy', 2.2, 38, '#4a4f57'),
  w('mega', 'Mega Shell', 'Bigger than the Big One.', 'blast', 'heavy', 2.9, 46, '#3b3f45'),
  w('nuke', 'Mini Nuke', 'Small package, enormous bang.', 'blast', 'nuke', 3.6, 60, '#ffe14d'),
  w('tactical', 'Tactical Nuke', 'Clears half the hill.', 'blast', 'nuke', 4.6, 72, '#ffd000'),
  w('cratermaker', 'Crater Maker', 'Digs a vast hole. Not much bite.', 'blast', 'heavy', 4.2, 12, '#8d6e63'),
  w('sniper', 'Sniper', 'Very fast and flat. Small, nasty blast.', 'blast', 'dart', 0.6, 42, '#d9d9d9', { speed: 1.5 }),
  w('railslug', 'Rail Slug', 'Barely drops. Brutal if it connects.', 'blast', 'dart', 0.5, 50, '#9ad7ff', { speed: 1.8, gravity: 0.45 }),
  w('floater', 'Floater', 'Drifts on the wind. Hard to read.', 'blast', 'orb', 1.5, 30, '#c7a6ff', { gravity: 0.5 }),
  w('anvil', 'Anvil', 'Drops like a stone. Short range, big hit.', 'blast', 'bomb', 1.6, 40, '#5b5e66', { gravity: 1.5, speed: 1.2 }),
  // ---- fans and bursts
  w('triple', 'Triple', 'Three shells in a fan.', 'spread', 'shell', 1.0, 15, '#f2a65a', { count: 3, spread: 4.5 }),
  w('five', 'Five Fan', 'Five shells, wide fan.', 'spread', 'shell', 0.9, 11, '#f7c66b', { count: 5, spread: 4 }),
  w('seven', 'Seven Fan', 'Seven shells, very wide.', 'spread', 'pellet', 0.85, 9, '#ffd98a', { count: 7, spread: 3.5 }),
  w('widespread', 'Wide Spread', 'Three shells, far apart.', 'spread', 'shell', 1.1, 16, '#e8a860', { count: 3, spread: 9 }),
  w('shotgun', 'Scattergun', 'Six pellets at once. Best up close.', 'burst', 'pellet', 0.75, 9, '#e0c36a', { count: 6, spread: 7 }),
  w('rapid5', 'Rapid Five', 'Five quick shells, nearly together.', 'burst', 'shell', 0.9, 12, '#f0b45a', { count: 5, spread: 2.5 }),
  w('chaingun', 'Chain Gun', 'Ten little rounds in a stream.', 'burst', 'pellet', 0.6, 6, '#ffe08a', { count: 10, spread: 3 }),
  // ---- splitters
  w('cluster', 'Cluster', 'Splits into five at the top of its arc.', 'split', 'canister', 0.95, 12, '#c4493c', { count: 5 }),
  w('cluster3', 'Tri Cluster', 'Splits into three heavier bombs.', 'split', 'canister', 1.2, 18, '#d35d4c', { count: 3 }),
  w('cluster9', 'Cluster Nine', 'Nine little bombs.', 'split', 'canister', 0.85, 9, '#b23a30', { count: 9 }),
  w('mirv', 'MIRV', 'Four warheads, spread wide.', 'split', 'missile', 1.5, 19, '#e0e0e0', { count: 4 }),
  // ---- bouncers, rollers, skippers
  w('bouncer', 'Bouncer', 'Bounces three times, then goes off.', 'bounce', 'ball', 1.3, 28, '#6cb3a4', { count: 3 }),
  w('superball', 'Super Ball', 'Bounces six times.', 'bounce', 'ball', 1.1, 22, '#ff6fae', { count: 6 }),
  w('bowling', 'Bowling Ball', 'Two heavy bounces, then a big bang.', 'bounce', 'ball', 2.0, 36, '#2e2c30', { count: 2 }),
  w('roller', 'Roller', 'Lands, rolls downhill, and goes off.', 'roll', 'wheel', 1.5, 32, '#7f6bd6'),
  w('boulder', 'Boulder', 'A big roller with a big bang.', 'roll', 'wheel', 2.4, 42, '#8d8173'),
  w('skipper', 'Skipper', 'Skips along the ground, blasting each time.', 'skip', 'shell', 0.95, 11, '#4fb3e8', { count: 4 }),
  w('skimmer', 'Stone Skimmer', 'Seven small skips.', 'skip', 'pellet', 0.8, 8, '#7ccaf0', { count: 7 }),
  w('jumpbean', 'Jumping Bean', 'Hops toward the enemy three times.', 'jump', 'ball', 1.3, 26, '#9be564', { count: 3 }),
  w('leapfrog', 'Leap Frog', 'Five hops, blasting on each one.', 'jump', 'ball', 1.0, 14, '#5ccf6a', { count: 5, power: 1 }),
  // ---- fire
  w('napalm', 'Napalm', 'Fire that runs downhill and burns.', 'fire', 'fire', 0.6, 7, '#ff7b29', { count: 9 }),
  w('inferno', 'Inferno', 'Sixteen flames. Everything burns.', 'fire', 'fire', 0.7, 7, '#ff5a1f', { count: 16 }),
  w('firebomb', 'Fire Bomb', 'A blast, then five flames.', 'fire', 'bomb', 1.2, 10, '#ff9a3c', { count: 5, power: 1 }),
  w('volcano', 'Volcano', 'Erupts five more blasts where it lands.', 'erupt', 'heavy', 1.0, 13, '#ff5a1f', { count: 5 }),
  w('geyser', 'Geyser', 'Eight small blasts shoot up.', 'erupt', 'shell', 0.8, 9, '#ff8a4c', { count: 8 }),
  w('supervolcano', 'Super Volcano', 'Ten blasts rain around it.', 'erupt', 'nuke', 1.1, 12, '#e23a1a', { count: 10 }),
  // ---- from above
  w('hail', 'Hailstorm', 'Rains eight shells from the top of its arc.', 'rain', 'canister', 0.9, 10, '#bfe3ff', { count: 8 }),
  w('meteor', 'Meteor Shower', 'Twelve rocks from the top of its arc.', 'rain', 'canister', 1.0, 10, '#c9a27a', { count: 12 }),
  w('downpour', 'Downpour', 'Eighteen drops. Hard to dodge.', 'rain', 'canister', 0.7, 6, '#8fc7ff', { count: 18 }),
  w('airstrike', 'Air Strike', 'Where it lands, five bombs fall from the sky.', 'airstrike', 'missile', 1.2, 14, '#e5383b', { count: 5 }),
  w('carpet', 'Carpet Bomb', 'Nine bombs fall in a line.', 'airstrike', 'missile', 1.0, 10, '#c43030', { count: 9 }),
  w('breadcrumbs', 'Breadcrumbs', 'Drops bomblets all the way down.', 'shower', 'canister', 0.8, 8, '#f2c14e', { count: 8 }),
  w('bombtrail', 'Bomb Trail', 'Twelve bomblets along its path.', 'shower', 'canister', 0.7, 6, '#f0a030', { count: 12 }),
  // ---- clever ones
  w('seeker', 'Seeker', 'Steers itself toward the enemy as it falls.', 'homing', 'missile', 1.2, 24, '#9be564', { power: 7 }),
  w('heatseeker', 'Heat Seeker', 'Steers harder, hits harder.', 'homing', 'missile', 1.4, 30, '#ff8f5a', { power: 11 }),
  w('smartbomb', 'Smart Bomb', 'Guided and heavy.', 'homing', 'bomb', 2.0, 36, '#5a6bff', { power: 15 }),
  w('boomerang', 'Boomerang', 'Curves back toward you after the top.', 'boomerang', 'wheel', 1.4, 28, '#e2a93b'),
  w('sticky', 'Sticky Bomb', 'Sticks to a tank and goes off hard.', 'sticky', 'mine', 1.6, 38, '#7fdc5a'),
  w('chain', 'Chain Reaction', 'Five blasts march toward the enemy.', 'chain', 'canister', 1.1, 12, '#ffb000', { count: 5 }),
  w('dominoes', 'Domino Blast', 'Eight blasts in a row.', 'chain', 'canister', 0.9, 9, '#ffcc44', { count: 8 }),
  w('quake', 'Earthquake', 'Shakes the ground: everything nearby sinks.', 'quake', 'heavy', 5.0, 22, '#a47c48'),
  w('tremor', 'Tremor', 'A smaller quake.', 'quake', 'shell', 3.5, 16, '#c09a68'),
  w('driller', 'Driller', 'Hammers down through the ground in four blasts.', 'drill', 'drill', 0.95, 12, '#b07a3a', { count: 4 }),
  w('jackhammer', 'Jackhammer', 'Seven blasts, straight down.', 'drill', 'drill', 0.9, 10, '#8a5a2a', { count: 7 }),
  w('airburst', 'Air Burst', 'Goes off in the air when it gets close.', 'proximity', 'orb', 2.0, 28, '#f25f7a', { power: 1.9 }),
  w('flakcloud', 'Flak Cloud', 'A huge, weaker air burst.', 'proximity', 'orb', 3.0, 22, '#ff8fa3', { power: 2.6 }),
  // ---- ground shapers and tools
  w('dirtbomb', 'Dirt Bomb', 'Drops a hill. Bury them, or hide.', 'dirt', 'clod', 2.4, 0, '#c9a066'),
  w('dirtmountain', 'Dirt Mountain', 'A whole hill, right there.', 'dirt', 'clod', 3.6, 0, '#b48a5c'),
  w('wall', 'Dirt Wall', 'Raises a tall wall of earth.', 'wall', 'clod', 1.3, 0, '#a47c48', { power: 5.5 }),
  w('fortress', 'Fortress Wall', 'A narrow, very tall wall.', 'wall', 'clod', 1.0, 0, '#8a6a46', { power: 8.5 }),
  w('digger', 'Digger', 'Carves a trench along the ground.', 'dig', 'drill', 0.75, 6, '#8a6a46', { count: 9 }),
  w('trencher', 'Trencher', 'A long, deep trench.', 'dig', 'drill', 0.95, 5, '#7a5a36', { count: 16 }),
  w('leveler', 'Leveler', 'Flattens the ground where it lands.', 'level', 'clod', 3.2, 0, '#d6c08f'),
  w('repair', 'Repair Kit', 'Skip your shot: mend 25 health.', 'repair', 'kit', 0, 25, '#5ad17a'),
  w('hospital', 'Field Hospital', 'Skip your shot: mend 45 health.', 'repair', 'kit', 0, 45, '#3fbf6a'),
  w('teleport', 'Teleporter', 'Your tank jumps to where it lands.', 'warp', 'warp', 0, 0, '#b388ff'),
  // ---- specials: two per tank type
  w('twin', 'Twin Darts', 'Two fast, light shells.', 'spread', 'dart', 1.0, 22, '#9be564', { ...special, count: 2, spread: 1.4, speed: 1.15, ammo: 3 }),
  w('tracker', 'Tracker', 'A seeker that steers hard.', 'homing', 'missile', 1.3, 34, '#c7ff7a', { ...special, power: 13, ammo: 3 }),
  w('ricochet', 'Ricochet', 'Skips five times, harder each blast.', 'skip', 'shell', 1.0, 16, '#4fb3e8', { ...special, count: 5, ammo: 3 }),
  w('burst3', 'Triple Tap', 'Three quick shells, nearly together.', 'burst', 'shell', 1.0, 19, '#f2a65a', { ...special, count: 3, spread: 1.6 }),
  w('apfsds', 'Dart Round', 'Armour-piercing: fast, flat, brutal on a direct hit.', 'blast', 'dart', 0.6, 50, '#d9d9d9', { ...special, speed: 1.55 }),
  w('heat', 'HEAT Round', 'Shaped charge: a big, hot blast.', 'blast', 'heavy', 1.7, 40, '#ffb347', special),
  w('bigbore', 'Big Bore', 'Huge shell, huge crater.', 'blast', 'heavy', 2.7, 46, '#3b3f45', special),
  w('buster', 'Bunker Buster', 'Drills down in five heavy blasts.', 'drill', 'drill', 1.1, 15, '#b07a3a', { ...special, count: 5, ammo: 1 }),
  w('barrage', 'Barrage', 'Ten shells rain down from the top of the arc.', 'rain', 'canister', 1.0, 12, '#bfe3ff', { ...special, count: 10, ammo: 1 }),
  w('cluster7', 'Cluster Seven', 'Splits into seven at the top of its arc.', 'split', 'canister', 1.0, 14, '#c4493c', { ...special, count: 7 }),
  w('siege', 'Siege Shell', 'The howitzer\'s pride. Enormous.', 'blast', 'nuke', 3.3, 58, '#5b5f66', { ...special, ammo: 1 }),
  w('firestorm', 'Firestorm', 'Fourteen flames pour downhill.', 'fire', 'fire', 0.65, 8, '#ff7b29', { ...special, count: 14 }),
  w('flak', 'Flak', 'Bursts near the target, even in the air.', 'proximity', 'orb', 2.4, 42, '#f25f7a', { ...special, power: 2.2, speed: 1.1 }),
  w('quad', 'Quad Burst', 'Four quick shells.', 'burst', 'pellet', 0.9, 18, '#f7c66b', { ...special, count: 4, spread: 2.2 }),
].map((x) => [x.id, x]));

export const POOL = Object.values(WEAPONS).filter((x) => x.pool).map((x) => x.id);
/** How many pile weapons each match deals to both players. */
export const DEAL = 10;

// ------------------------------------------------------------------ tank types

export interface TankClass {
  id: string;
  name: string;
  role: string;
  health: number;
  /** Damage taken is multiplied by this: below 1 is armour, above 1 is thin skin. */
  armour: number;
  /** How far it can drive in one turn, and how fast. */
  fuel: number;
  speed: number;
  /** Steepest slope it can climb, as rise over run. */
  climb: number;
  /** Lowest and highest barrel elevation, in degrees above level. */
  minElevation: number;
  maxElevation: number;
  /** Muzzle velocity multiplier: longer barrels throw further. */
  velocity: number;
  /** Hitbox and model size. */
  size: number;
  specials: [string, string];
  colour: string;
}

export const TANKS: TankClass[] = [
  { id: 'scout', name: 'Scout', role: 'Fast and fragile. Drives far, hits light.', health: 98, armour: 0.95, fuel: 12, speed: 4.2, climb: 1.35, minElevation: 0, maxElevation: 80, velocity: 1.05, size: 0.78, specials: ['twin', 'tracker'], colour: '#8bc34a' },
  { id: 'light', name: 'Light Tank', role: 'Quick, nimble and tricky.', health: 102, armour: 0.92, fuel: 9, speed: 3.5, climb: 1.2, minElevation: 0, maxElevation: 85, velocity: 1.05, size: 0.92, specials: ['ricochet', 'burst3'], colour: '#4fc3c8' },
  { id: 'mbt', name: 'Main Battle Tank', role: 'Tough all-rounder with a deadly direct shot.', health: 102, armour: 0.86, fuel: 6, speed: 2.7, climb: 1.0, minElevation: 0, maxElevation: 72, velocity: 1.1, size: 1.0, specials: ['apfsds', 'heat'], colour: '#5d8f3a' },
  { id: 'heavy', name: 'Heavy Tank', role: 'A rolling bunker. Slow, huge gun.', health: 112, armour: 0.9, fuel: 3.5, speed: 1.8, climb: 0.85, minElevation: 0, maxElevation: 62, velocity: 1.0, size: 1.18, specials: ['bigbore', 'buster'], colour: '#6d6f4b' },
  { id: 'artillery', name: 'Artillery', role: 'Long range lobs. Cannot fire flat.', health: 92, armour: 1.0, fuel: 5, speed: 2.3, climb: 0.95, minElevation: 25, maxElevation: 85, velocity: 1.15, size: 1.0, specials: ['barrage', 'cluster7'], colour: '#c9a23f' },
  { id: 'howitzer', name: 'Howitzer', role: 'Huge arcs, huge shells. Barely moves.', health: 85, armour: 1.0, fuel: 2.5, speed: 1.5, climb: 0.8, minElevation: 40, maxElevation: 88, velocity: 1.25, size: 1.1, specials: ['siege', 'firestorm'], colour: '#8d6e63' },
  { id: 'aa', name: 'Anti-Aircraft', role: 'Rapid, fast shells that burst near targets.', health: 112, armour: 0.9, fuel: 7, speed: 3.0, climb: 1.05, minElevation: 5, maxElevation: 88, velocity: 1.35, size: 1.0, specials: ['flak', 'quad'], colour: '#7e57c2' },
];

export const TANK = Object.fromEntries(TANKS.map((t) => [t.id, t])) as Record<string, TankClass>;

export type Difficulty = 'easy' | 'normal' | 'hard';

/** How far the computer misses on purpose: aim and power noise, how fast it corrects, and how long it seems to think. */
export const AI: Record<Difficulty, { angle: number; power: number; learn: number; floor: number; think: number }> = {
  easy:   { angle: 8, power: 0.10, learn: 0.88, floor: 0.5, think: 1.1 },
  normal: { angle: 5, power: 0.07, learn: 0.8, floor: 0.38, think: 0.9 },
  hard:   { angle: 3, power: 0.042, learn: 0.72, floor: 0.32, think: 0.75 },
};
