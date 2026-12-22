import { GestureGuards } from '@shell/platform';
import type { RollDir } from '../sim/BlockSim';

export interface TumbleInputHandlers {
  onMove: (dir: RollDir) => void;
  onUndo: () => void;
  onRestart: () => void;
  onHint: () => void;
  onToggleMute: () => void;
  onTogglePause: () => void;
  onUserInteract: () => void;
  isGameplayBlocked: () => boolean;
}

const SWIPE_THRESHOLD_PX = 24;

function isTextInputTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}

function isUiControlTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return target.closest('[data-ui-control="true"]') !== null;
}

export class TumbleInput {
  private readonly gestureGuards: GestureGuards;
  private activePointerId: number | null = null;
  private startX = 0;
  private startY = 0;
  private swipeConsumed = false;
  private disposed = false;

  constructor(
    private readonly surface: HTMLElement,
    private readonly handlers: TumbleInputHandlers,
  ) {
    this.gestureGuards = new GestureGuards(surface);

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('blur', this.clearPointer);
    document.addEventListener('visibilitychange', this.onVisibilityChange);

    surface.addEventListener('pointerdown', this.onPointerDown);
    surface.addEventListener('pointermove', this.onPointerMove);
    surface.addEventListener('pointerup', this.onPointerUp);
    surface.addEventListener('pointercancel', this.onPointerCancel);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.gestureGuards.dispose();

    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('blur', this.clearPointer);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);

    this.surface.removeEventListener('pointerdown', this.onPointerDown);
    this.surface.removeEventListener('pointermove', this.onPointerMove);
    this.surface.removeEventListener('pointerup', this.onPointerUp);
    this.surface.removeEventListener('pointercancel', this.onPointerCancel);
  }

  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (
      event.code === 'ArrowUp' ||
      event.code === 'ArrowDown' ||
      event.code === 'ArrowLeft' ||
      event.code === 'ArrowRight' ||
      event.code === 'Space'
    ) {
      event.preventDefault();
    }

    if (event.repeat) return;
    this.handlers.onUserInteract();

    if (event.code === 'KeyP' || event.code === 'Escape') {
      event.preventDefault();
      this.handlers.onTogglePause();
      return;
    }

    if (event.code === 'KeyM') {
      event.preventDefault();
      this.handlers.onToggleMute();
      return;
    }

    if (isTextInputTarget(event.target)) return;
    if (this.handlers.isGameplayBlocked()) return;

    switch (event.code) {
      case 'KeyW':
      case 'ArrowUp':
        event.preventDefault();
        this.handlers.onMove('-Z');
        break;
      case 'KeyS':
      case 'ArrowDown':
        event.preventDefault();
        this.handlers.onMove('+Z');
        break;
      case 'KeyD':
      case 'ArrowRight':
        event.preventDefault();
        this.handlers.onMove('+X');
        break;
      case 'KeyA':
      case 'ArrowLeft':
        event.preventDefault();
        this.handlers.onMove('-X');
        break;
      case 'KeyZ':
        event.preventDefault();
        this.handlers.onUndo();
        break;
      case 'KeyR':
        event.preventDefault();
        this.handlers.onRestart();
        break;
      case 'KeyH':
        event.preventDefault();
        this.handlers.onHint();
        break;
    }
  };

  private readonly onPointerDown = (event: PointerEvent) => {
    this.handlers.onUserInteract();
    if (isUiControlTarget(event.target)) return;
    if (this.handlers.isGameplayBlocked()) return;
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    if (this.activePointerId !== null) return;

    this.activePointerId = event.pointerId;
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.swipeConsumed = false;
  };

  private readonly onPointerMove = (event: PointerEvent) => {
    if (event.pointerId !== this.activePointerId || this.swipeConsumed) return;
    if (this.handlers.isGameplayBlocked()) {
      this.clearPointer();
      return;
    }

    const dx = event.clientX - this.startX;
    const dy = event.clientY - this.startY;
    const dist = Math.hypot(dx, dy);

    if (dist < SWIPE_THRESHOLD_PX) return;

    this.swipeConsumed = true;
    if (Math.abs(dx) >= Math.abs(dy)) {
      this.handlers.onMove(dx > 0 ? '+X' : '-X');
    } else {
      this.handlers.onMove(dy > 0 ? '+Z' : '-Z');
    }
  };

  private readonly onPointerUp = (event: PointerEvent) => {
    if (event.pointerId === this.activePointerId) {
      this.clearPointer();
    }
  };

  private readonly onPointerCancel = (event: PointerEvent) => {
    if (event.pointerId === this.activePointerId) {
      this.clearPointer();
    }
  };

  private readonly onVisibilityChange = () => {
    if (document.hidden) {
      this.clearPointer();
    }
  };

  private readonly clearPointer = () => {
    this.activePointerId = null;
    this.swipeConsumed = false;
  };
}
