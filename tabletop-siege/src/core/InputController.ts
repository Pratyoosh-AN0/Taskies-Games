import type { BranchKey, TowerId } from '../data/towers';

export type GameIntent =
  | { type: 'tap'; clientX: number; clientY: number }
  | { type: 'pickTower'; towerId: TowerId }
  | { type: 'buildConfirm' }
  | { type: 'upgradeTower' }
  | { type: 'chooseBranch'; branch: BranchKey }
  | { type: 'toggleMergePick' }
  | { type: 'sellTower' }
  | { type: 'callWave' }
  | { type: 'cancel' }
  | { type: 'restart' }
  | { type: 'continueEndless' }
  | { type: 'setDifficulty'; difficulty: number }
  | { type: 'startPlay' }
  | { type: 'togglePause' }
  | { type: 'setSpeed'; speed: 1 | 2 }
  | { type: 'toggleSpeed' }
  | { type: 'toggleMute' }
  | { type: 'openMenu' }
  | { type: 'restartFromPause' }
  | { type: 'dismissTutorial' }
  | { type: 'resetTips' }
  | { type: 'spaceKey' }
  | { type: 'escapeKey' };

const TAP_SLOP_PX = 10;

export class InputController {
  private readonly queue: GameIntent[] = [];
  private activePointerId: number | null = null;
  private downX = 0;
  private downY = 0;

  private readonly onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    if (this.activePointerId !== null) return;
    this.activePointerId = event.pointerId;
    this.downX = event.clientX;
    this.downY = event.clientY;
  };

  private readonly onPointerUp = (event: PointerEvent) => {
    if (event.pointerId !== this.activePointerId) return;
    this.activePointerId = null;
    const dx = event.clientX - this.downX;
    const dy = event.clientY - this.downY;
    if (dx * dx + dy * dy <= TAP_SLOP_PX * TAP_SLOP_PX) {
      this.queue.push({ type: 'tap', clientX: event.clientX, clientY: event.clientY });
    }
  };

  private readonly onPointerCancel = (event: PointerEvent) => {
    if (event.pointerId === this.activePointerId) {
      this.activePointerId = null;
    }
  };

  private readonly onWindowBlur = () => {
    this.activePointerId = null;
  };

  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (event.repeat) return;
    if (event.code === 'Space') {
      event.preventDefault();
      this.queue.push({ type: 'spaceKey' });
    } else if (event.code === 'Escape') {
      this.queue.push({ type: 'escapeKey' });
    } else if (event.code === 'KeyP') {
      this.queue.push({ type: 'togglePause' });
    } else if (event.code === 'Digit1') {
      this.queue.push({ type: 'setSpeed', speed: 1 });
    } else if (event.code === 'Digit2') {
      this.queue.push({ type: 'setSpeed', speed: 2 });
    } else if (event.code === 'KeyM') {
      this.queue.push({ type: 'toggleMute' });
    } else if (event.code === 'KeyR') {
      this.queue.push({ type: 'restart' });
    }
  };

  constructor(private readonly canvas: HTMLCanvasElement) {
    canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointercancel', this.onPointerCancel);
    window.addEventListener('blur', this.onWindowBlur);
    window.addEventListener('keydown', this.onKeyDown);
  }

  pushIntent(intent: GameIntent): void {
    this.queue.push(intent);
  }

  drainIntents(): GameIntent[] {
    if (this.queue.length === 0) return [];
    return this.queue.splice(0, this.queue.length);
  }

  dispose(): void {
    this.canvas.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerCancel);
    window.removeEventListener('blur', this.onWindowBlur);
    window.removeEventListener('keydown', this.onKeyDown);
  }
}
