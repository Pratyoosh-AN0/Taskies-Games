export interface AimInputState {
  aiming: boolean;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  released: boolean;
  restartPressed: boolean;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || typeof HTMLElement === 'undefined' || !(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * Pointer drag-aim + keyboard restart input for Desk Golf.
 *
 * One pointer at a time: `pointerdown` starts an aim at the press position,
 * `pointermove` updates the drag point, and `pointerup` latches `released`
 * (carrying the final drag positions). A second pointer is ignored while a
 * drag is active. Space / R latch `restartPressed`. Blur and tab-hide cancel
 * the in-progress aim without firing a shot.
 */
export class AimInput {
  private readonly surface: HTMLElement;
  private activePointerId: number | null = null;
  private startX = 0;
  private startY = 0;
  private currentX = 0;
  private currentY = 0;
  private aiming = false;
  private released = false;
  private restartPressed = false;
  private disposed = false;
  private readonly out: AimInputState = {
    aiming: false,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    released: false,
    restartPressed: false,
  };

  constructor(surface: HTMLElement) {
    this.surface = surface;
    this.surface.addEventListener('pointerdown', this.onPointerDown);
    this.surface.addEventListener('pointermove', this.onPointerMove);
    this.surface.addEventListener('pointerup', this.onPointerUp);
    this.surface.addEventListener('pointercancel', this.onPointerUp);
    this.surface.addEventListener('lostpointercapture', this.onPointerUp);
    window.addEventListener('pointerup', this.onWindowPointerUp);
    window.addEventListener('pointercancel', this.onWindowPointerUp);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('blur', this.onCancel);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
  }

  sample(): Readonly<AimInputState> {
    this.out.aiming = this.aiming;
    this.out.startX = this.startX;
    this.out.startY = this.startY;
    this.out.currentX = this.currentX;
    this.out.currentY = this.currentY;
    this.out.released = this.released;
    this.out.restartPressed = this.restartPressed;
    this.released = false;
    this.restartPressed = false;
    return this.out;
  }

  clear(): void {
    this.activePointerId = null;
    this.aiming = false;
    this.released = false;
    this.restartPressed = false;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.surface.removeEventListener('pointerdown', this.onPointerDown);
    this.surface.removeEventListener('pointermove', this.onPointerMove);
    this.surface.removeEventListener('pointerup', this.onPointerUp);
    this.surface.removeEventListener('pointercancel', this.onPointerUp);
    this.surface.removeEventListener('lostpointercapture', this.onPointerUp);
    window.removeEventListener('pointerup', this.onWindowPointerUp);
    window.removeEventListener('pointercancel', this.onWindowPointerUp);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('blur', this.onCancel);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.clear();
  }

  private readonly onPointerDown = (event: PointerEvent) => {
    if (this.disposed) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (this.activePointerId !== null) return;

    this.activePointerId = event.pointerId;
    this.startX = event.clientX;
    this.startY = event.clientY;
    this.currentX = event.clientX;
    this.currentY = event.clientY;
    this.aiming = true;

    try {
      this.surface.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic events and some browsers do not allow capture here.
    }
  };

  private readonly onPointerMove = (event: PointerEvent) => {
    if (this.disposed || this.activePointerId !== event.pointerId) return;
    this.currentX = event.clientX;
    this.currentY = event.clientY;
  };

  private readonly onPointerUp = (event: PointerEvent) => {
    if (this.disposed || this.activePointerId !== event.pointerId) return;
    this.released = true;
    this.aiming = false;
    this.activePointerId = null;
  };

  private readonly onWindowPointerUp = (event: PointerEvent) => {
    if (this.disposed || this.activePointerId !== event.pointerId) return;
    this.released = true;
    this.aiming = false;
    this.activePointerId = null;
  };

  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (this.disposed || event.repeat) return;
    if (isEditableTarget(event.target)) return;
    if (event.code === 'Space' || event.code === 'KeyR') {
      event.preventDefault();
      this.restartPressed = true;
    }
  };

  private readonly onCancel = () => {
    if (this.disposed) return;
    this.activePointerId = null;
    this.aiming = false;
  };

  private readonly onVisibilityChange = () => {
    if (document.hidden) this.onCancel();
  };
}
