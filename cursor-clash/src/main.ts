import './styles.css';
import { Game } from './game/Game.ts';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
if (!canvas) {
  throw new Error('Missing #game-canvas');
}

const game = new Game(canvas);

window.addEventListener('beforeunload', () => {
  game.dispose();
});
