import './styles.css';
import { Game } from './game/Game';
import { startFpsReadout } from './view/fpsReadout';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
if (!canvas) {
  throw new Error('Missing #game-canvas element');
}

const game = new Game(canvas);
game.start();

if (new URLSearchParams(location.search).get('fps') === '1') {
  startFpsReadout();
}
