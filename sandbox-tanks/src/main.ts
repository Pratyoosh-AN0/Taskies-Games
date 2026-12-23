import './styles.css';
import { Game } from './game/Game.ts';

try {
  new Game(document.getElementById('game') as HTMLCanvasElement).start();
} catch (err) {
  console.error(err);
  document.getElementById('title-sub')!.textContent = 'This game needs WebGL, which this browser has turned off.';
  document.getElementById('btn-play')!.classList.add('hidden');
}
