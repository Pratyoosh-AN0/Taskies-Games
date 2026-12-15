import '@fontsource/fredoka/600.css';
import './styles.css';
import { registerSW } from 'virtual:pwa-register';
import { Game } from './game/Game';

if (import.meta.env.PROD) {
  registerSW({ immediate: true });
}

const canvas = document.querySelector<HTMLCanvasElement>('#game-canvas');

if (!canvas) {
  throw new Error('Missing #game-canvas element.');
}

const game = new Game(canvas);
game.start();

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    game.dispose();
  });
}
