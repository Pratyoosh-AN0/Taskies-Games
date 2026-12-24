export const MAX_PLAYERS = 10;
export const HALF = 6.5;          // half road width, metres
export const STEP = 1 / 60;       // physics step
export const SEND_HZ = 30;        // network rate, both directions
export const COLORS = ['#ff6b5e', '#5bc0f8', '#ffd84d', '#5fe3a1', '#b79cff', '#ff9f45', '#ff8ac9', '#f4f1e8', '#2fd3c9', '#c5ec4b'];
export const COLOR_NAMES = ['Coral', 'Sky', 'Lemon', 'Mint', 'Lilac', 'Orange', 'Pink', 'White', 'Teal', 'Lime'];
export const LAPS = [1, 3, 5, 10];
export const GRIDS = [0, 4, 6, 8, 10];
export const PACES = { easy: 0.8, quick: 0.9, fierce: 0.985 };
export const WEARS = { off: 0, normal: 1, fast: 2 };
export const TIMES = ['day', 'sunset', 'overcast', 'dusk', 'rain'];
export const ENVS = ['country', 'town', 'forest', 'coast', 'hills'];
export const ENV_NAMES = { country: 'Countryside', town: 'Old town', forest: 'Forest', coast: 'Coast', hills: 'Mountains' };
export const LIMIT = HALF + 1.7;       // further out than this deletes the lap
export const F_BRAKE = 1, F_SLIDE = 2, F_OFF = 4, F_PIT = 8, F_LOCK = 16, F_BOOST = 32, F_AUTO = 128;
