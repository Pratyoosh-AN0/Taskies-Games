export interface AimInputState {
  aiming: boolean;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  released: boolean;
  restartPressed: boolean;
  nextPressed: boolean;
  cameraTogglePressed: boolean;
  muteTogglePressed: boolean;
  menuTogglePressed: boolean;
  orbitDeltaX: number;
  anyInteraction: boolean;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || typeof HTMLElement === 'undefined' || !(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * Silky slingshot pointer drag-aim + right-click/two-finger orbit + keyboard input.
 *
 * Left-click or single-touch drag anywhere on the canvas aims. Right-click
 * cancels an active drag or orbits the camera; Escape cancels mid-drag.
 */
export class AimInput {
  private readonly surface: HTMLElement;
  private activePointerId: number | null = null;
  private orbitPointerId: number | null = null;
  private readonly touchPositions = new Map<number, { x: number; y: number }>();
  private lastOrbitX = 0;
  private orbitDeltaX = 0;
  private startX = 0;
  private startY = 0;
  private currentX = 0;
  private currentY = 0;
  private aiming = false;
  private released = false;
  private restartPressed = false;
  private nextPressed = false;
  private cameraTogglePressed = false;
  private muteTogglePressed = false;
  private menuTogglePressed = false;
  private anyInteraction = false;
  private disposed = false;

  private readonly out: AimInputState = {
    aiming: false,
    startX: 0,
    startY: 0,
    currentX: 0,
    currentY: 0,
    released: false,
    restartPressed: false,
    nextPressed: false,
    cameraTogglePressed: false,
    muteTogglePressed: false,
    menuTogglePressed: false,
    orbitDeltaX: 0,
    anyInteraction: false,
  };

  constructor(
    surface: HTMLElement,
    private readonly isDragBlocked?: () => boolean,
  ) {
    this.surface = surface;
    this.surface.addEventListener('pointerdown', this.onPointerDown);
    this.surface.addEventListener('pointermove', this.onPointerMove);
    this.surface.addEventListener('pointerup', this.onPointerUp);
    this.surface.addEventListener('pointercancel', this.onPointerUp);
    this.surface.addEventListener('lostpointercapture', this.onPointerUp);
    this.surface.addEventListener('contextmenu', this.onContextMenu);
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
    this.out.nextPressed = this.nextPressed;
    this.out.cameraTogglePressed = this.cameraTogglePressed;
    this.out.muteTogglePressed = this.muteTogglePressed;
    this.out.menuTogglePressed = this.menuTogglePressed;
    this.out.orbitDeltaX = this.orbitDeltaX;
    this.out.anyInteraction = this.anyInteraction;

    this.released = false;
    this.restartPressed = false;
    this.nextPressed = false;
    this.cameraTogglePressed = false;
    this.muteTogglePressed = false;
    this.menuTogglePressed = false;
    this.orbitDeltaX = 0;
    this.anyInteraction = false;
    return this.out;
  }

  clear(): void {
    this.activePointerId = null;
    this.orbitPointerId = null;
    this.touchPositions.clear();
    this.aiming = false;
    this.released = false;
    this.restartPressed = false;
    this.nextPressed = false;
    this.cameraTogglePressed = false;
    this.muteTogglePressed = false;
    this.menuTogglePressed = false;
    this.orbitDeltaX = 0;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.surface.removeEventListener('pointerdown', this.onPointerDown);
    this.surface.removeEventListener('pointermove', this.onPointerMove);
    this.surface.removeEventListener('pointerup', this.onPointerUp);
    this.surface.removeEventListener('pointercancel', this.onPointerUp);
    this.surface.removeEventListener('lostpointercapture', this.onPointerUp);
    this.surface.removeEventListener('contextmenu', this.onContextMenu);
    window.removeEventListener('pointerup', this.onWindowPointerUp);
    window.removeEventListener('pointercancel', this.onWindowPointerUp);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('blur', this.onCancel);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.clear();
  }

  private readonly onContextMenu = (event: MouseEvent) => {
    event.preventDefault();
  };

  private readonly onPointerDown = (event: PointerEvent) => {
    if (this.disposed) return;
    if (event.target instanceof Element && event.target.closest('[data-ui-control]')) return;
    this.anyInteraction = true;

    if (event.pointerType === 'touch') {
      this.touchPositions.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (this.touchPositions.size >= 2) {
        // Two-finger gesture switches cleanly to yaw orbit and cancels aiming
        this.aiming = false;
        this.activePointerId = null;
        this.lastOrbitX = event.clientX;
        return;
      }
    }

    if (event.pointerType === 'mouse' && event.button === 2) {
      if (this.aiming) {
        // Right-click cancels active drag without firing
        this.aiming = false;
        this.activePointerId = null;
      } else {
        this.orbitPointerId = event.pointerId;
        this.lastOrbitX = event.clientX;
      }
      return;
    }

    if (this.isDragBlocked?.()) return;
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
    if (this.disposed) return;

    if (event.pointerType === 'touch' && this.touchPositions.has(event.pointerId)) {
      this.touchPositions.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (this.touchPositions.size >= 2) {
        this.orbitDeltaX += event.clientX - this.lastOrbitX;
        this.lastOrbitX = event.clientX;
        return;
      }
    }

    if (this.orbitPointerId === event.pointerId) {
      this.orbitDeltaX += event.clientX - this.lastOrbitX;
      this.lastOrbitX = event.clientX;
      return;
    }

    if (this.activePointerId !== event.pointerId) return;
    this.currentX = event.clientX;
    this.currentY = event.clientY;
  };

  private readonly onPointerUp = (event: PointerEvent) => {
    if (this.disposed) return;
    this.touchPositions.delete(event.pointerId);
    if (this.orbitPointerId === event.pointerId) {
      this.orbitPointerId = null;
    }
    if (this.activePointerId !== event.pointerId) return;
    this.released = true;
    this.aiming = false;
    this.activePointerId = null;
  };

  private readonly onWindowPointerUp = (event: PointerEvent) => {
    if (this.disposed) return;
    this.touchPositions.delete(event.pointerId);
    if (this.orbitPointerId === event.pointerId) {
      this.orbitPointerId = null;
    }
    if (this.activePointerId !== event.pointerId) return;
    this.released = true;
    this.aiming = false;
    this.activePointerId = null;
  };

  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (this.disposed || event.repeat) return;
    if (isEditableTarget(event.target)) return;
    this.anyInteraction = true;

    if (event.code === 'Escape') {
      if (this.aiming) {
        this.aiming = false;
        this.activePointerId = null;
      }
      return;
    }
    if (event.code === 'KeyV') {
      this.cameraTogglePressed = true;
      return;
    }
    if (event.code === 'KeyM') {
      this.muteTogglePressed = true;
      return;
    }
    if (event.code === 'KeyP') {
      this.menuTogglePressed = true;
      return;
    }
    if (event.code === 'Space' || event.code === 'KeyR') {
      event.preventDefault();
      this.restartPressed = true;
    } else if (event.code === 'Enter') {
      event.preventDefault();
      this.nextPressed = true;
    }
  };

  private readonly onCancel = () => {
    if (this.disposed) return;
    this.activePointerId = null;
    this.orbitPointerId = null;
    this.touchPositions.clear();
    this.aiming = false;
  };

  private readonly onVisibilityChange = () => {
    if (document.hidden) this.onCancel();
  };
}
