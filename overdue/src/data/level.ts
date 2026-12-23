/**
 * The mountain. x is right, y is up, the desk is y = 0. All solids are convex polygons or circles.
 * Reach from standing: a ledge up to about 2.5 above the surface you stand on.
 * The route zigzags on purpose: most of it hangs over something you already climbed.
 */
export type Look =
  | 'desk' | 'cabinet' | 'eraser' | 'book' | 'mug' | 'coffee' | 'tower' | 'stub' | 'ruler' | 'keyboard' | 'key'
  | 'pendulum' | 'box' | 'machine' | 'tray' | 'shelf' | 'globe' | 'tape' | 'trophy' | 'nail' | 'wall' | 'phone' | 'cactus'
  | 'lamp' | 'binder' | 'button' | 'note';

export interface Solid {
  look: Look;
  /** Counter-clockwise convex polygon, or a circle. */
  pts?: number[];
  c?: [number, number, number];
  /** Multiplies the friction of whatever touches it. */
  grip: number;
  bounce: number;
  tint: string;
  rotor: number;
  /** Visual depth scale. */
  z: number;
}

/** A hinged object: real rotation, real inertia. Shapes that name it are attached at angle 0. */
export interface Rotor {
  x: number;
  y: number;
  inertia: number;
  spring: number;
  damping: number;
  /** Torque per sin(angle): makes a pendulum hang. */
  hang: number;
  min: number;
  max: number;
}

export interface Zone { y: number; name: string }

export const ROTORS: Rotor[] = [];
export const SOLIDS: Solid[] = [];

interface Opt { grip?: number; bounce?: number; rotor?: number; z?: number }

function poly(look: Look, tint: string, pts: number[], o: Opt = {}): void {
  SOLIDS.push({ look, tint, pts, grip: o.grip ?? 1, bounce: o.bounce ?? 0, rotor: o.rotor ?? -1, z: o.z ?? 1 });
}
function box(look: Look, tint: string, x0: number, y0: number, x1: number, y1: number, o: Opt = {}): void {
  poly(look, tint, [x0, y0, x1, y0, x1, y1, x0, y1], o);
}
/** Box given by its centre line from (ax, ay) to (bx, by). */
function bar(look: Look, tint: string, ax: number, ay: number, bx: number, by: number, t: number, o: Opt = {}): void {
  const L = Math.hypot(bx - ax, by - ay), nx = (-(by - ay) / L) * t * 0.5, ny = ((bx - ax) / L) * t * 0.5;
  poly(look, tint, [ax - nx, ay - ny, bx - nx, by - ny, bx + nx, by + ny, ax + nx, ay + ny], o);
}
function ball(look: Look, tint: string, x: number, y: number, r: number, o: Opt = {}): void {
  SOLIDS.push({ look, tint, c: [x, y, r], grip: o.grip ?? 1, bounce: o.bounce ?? 0, rotor: o.rotor ?? -1, z: o.z ?? 1 });
}
function rotor(r: Partial<Rotor> & { x: number; y: number; inertia: number }): number {
  ROTORS.push({ spring: 0, damping: 0.4, hang: 0, min: -1e9, max: 1e9, ...r });
  return ROTORS.length - 1;
}

export const START = { x: 0.6, y: 0.5 };
export const GOAL = { x: 7.6, y: 41.0, r: 1.1 };

// ---------------------------------------------------------------- 1. Inbox
box('desk', '#a8683a', -26, -14, 38, 0, { z: 4 });
// The room's edges. The right one slopes back so nobody can get stranded behind the PC.
box('wall', '#38424f', -26, 0, -14.5, 62, { z: 2.4 });
poly('wall', '#38424f', [23.5, 0, 36, 0, 36, 34, 23.5, 15], { z: 2.4, grip: 0.3 });
box('cabinet', '#5b7f86', -14.5, 0, -1.4, 15.5, { z: 1.8, grip: 0.7 });
box('eraser', '#f2f0ea', 3.4, 0, 5.2, 0.75);
box('book', '#c4493c', 6.6, 0, 11.6, 1.1);
box('book', '#2f6f86', 7.7, 1.1, 12.0, 2.2);
bar('book', '#e2a93b', 8.7, 2.72, 12.1, 2.72, 1.0);
// Up to 40 cm is the warm-up: a staircase with no step taller than 1.8 and no pit to get stuck in.
// The stapler fills the gap between the books and the mug.
box('box', '#c8443a', 12.1, 0, 13.5, 3.0);
// A mug. You can fall in, but there is only a little coffee left, so you can always climb out.
box('mug', '#f6efe2', 13.5, 0, 13.78, 3.5);
box('mug', '#f6efe2', 15.42, 0, 15.7, 3.5);
box('coffee', '#4a2a18', 13.78, 0, 15.42, 2.75, { grip: 0.7 });
// A staircase of parcel and books in front of the PC: no step taller than 1.2
box('box', '#d98f6a', 15.7, 0, 18.2, 4.5);
box('book', '#3d6b55', 16.4, 4.5, 18.2, 5.6);
box('book', '#b5653a', 17.0, 5.6, 18.2, 6.7);
box('tower', '#2b3038', 18.2, 0, 23.5, 7.7, { z: 1.7, grip: 0.8 });
box('tray', '#c7ccd2', 18.2, 7.7, 19.5, 8.5);

// ---------------------------------------------------------------- 2. Hardware
bar('keyboard', '#dfe3e6', 17.4, 9.5, 8.8, 13.0, 0.5, { grip: 0.8 });
for (let i = 0; i < 6; i++) {
  const t = 0.1 + i * 0.158, kx = 17.4 - 8.6 * t, ky = 9.5 + 3.5 * t;
  bar('key', ['#ffffff', '#ffffff', '#f2a65a', '#ffffff', '#6cb3a4', '#ffffff'][i], kx + 0.39, ky + 0.25, kx - 0.13, ky + 0.46, 0.26);
}
const watch = rotor({ x: 6.3, y: 18.2, inertia: 9, hang: 70, damping: 1.1, min: -1.2, max: 1.2 });
ball('pendulum', '#d9a441', 6.3, 14.0, 0.62, { rotor: watch, z: 0.7 });
box('phone', '#23272e', 1.6, 13.9, 3.6, 14.3, { grip: 0.7 });

// ---------------------------------------------------------------- 3. Coffee corner
box('box', '#d98f6a', -6.6, 15.5, -4.4, 17.1);
box('box', '#7f9f6b', -9.0, 15.5, -6.6, 18.4);
box('machine', '#8c2f39', -14.5, 15.5, -10.4, 25, { z: 1.8, grip: 0.8 });
box('tray', '#c7ccd2', -10.4, 20.2, -9.3, 20.45);
box('machine', '#a63a45', -10.4, 22.0, -8.6, 22.5);
const cupA = rotor({ x: -6.3, y: 25.6, inertia: 6, hang: 50, damping: 1.0, min: -1.1, max: 1.1 });
ball('pendulum', '#7fb7be', -6.3, 22.4, 0.6, { rotor: cupA, z: 0.7 });
const cupB = rotor({ x: -3.1, y: 26.4, inertia: 6, hang: 50, damping: 1.0, min: -1.1, max: 1.1 });
ball('pendulum', '#e2a93b', -3.1, 23.2, 0.6, { rotor: cupB, z: 0.7 });

// ---------------------------------------------------------------- 4. The shelf
box('shelf', '#8a5632', -1.2, 23.3, 14.6, 23.75, { z: 1.5 });
ball('globe', '#bfe6f2', 3.0, 24.75, 1.05, { grip: 0.22 });
const tape = rotor({ x: 7.2, y: 25.2, inertia: 1.6, damping: 0.25 });
ball('tape', '#e9d9a8', 7.2, 25.2, 1.25, { rotor: tape, grip: 1.1 });
box('trophy', '#d9a441', 10.8, 23.75, 12.6, 26.4);
box('nail', '#c7ccd2', 12.2, 28.0, 13.5, 28.2, { z: 0.5 });
box('shelf', '#8a5632', 2.2, 28.7, 10.6, 29.1, { z: 1.5 });
ball('cactus', '#4f9a58', 6.8, 29.8, 0.75, { bounce: 0.9 });
box('book', '#6b4fa0', 2.2, 29.1, 3.4, 31.2);

// ---------------------------------------------------------------- 5. Last mile
// Up the lamp, onto the binder, onto the shelf: two steps, no chimney
bar('lamp', '#2e3440', 5.0, 32.6, 12.4, 36.4, 0.34, { grip: 0.75, z: 0.6 });
box('binder', '#3b6ea8', 12.6, 35.0, 14.0, 38.0);
box('shelf', '#8a5632', 5.6, 39.2, 12.6, 39.6, { z: 1.5 });
box('button', '#e5383b', 6.8, 39.6, 8.4, 40.1);

export const ZONES: Zone[] = [
  { y: 0, name: 'Inbox' },
  { y: 8.4, name: 'Hardware' },
  { y: 15.4, name: 'Coffee corner' },
  { y: 23.6, name: 'The shelf' },
  { y: 32, name: 'Last mile' },
];

/** Where flags get planted: the first time you come to rest above one, a fall can never cost more than this. */
export interface Checkpoint { y: number; zone: number }
export const CHECKPOINTS: Checkpoint[] = [
  { y: 4.2, zone: 0 },
  { y: 8.4, zone: 1 }, { y: 12.0, zone: 1 },
  { y: 15.4, zone: 2 }, { y: 19.5, zone: 2 },
  { y: 23.6, zone: 3 }, { y: 28.7, zone: 3 },
  { y: 32, zone: 4 }, { y: 35.8, zone: 4 },
];
