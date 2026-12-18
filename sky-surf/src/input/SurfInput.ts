import type { SurfInputFrame } from '../sim/SurfSim';

export interface SurfInputCallbacks {
  onReset: () => void;
  onToggleCamera: () => void;
  onToggleMute: () => void;
  onToggleGhost: () => void;
  onTogglePause: () => void;
  onJumpStage: (stage: number) => void;
}

const BASE_MOUSE_SENSITIVITY = 0.0022;
const BASE_TOUCH_YAW_SENSITIVITY = 0.0042; // Smooth, controlled touch look without twitchy snaps

export class SurfInput {
  private readonly keys = new Set<string>();
  private pointerLocked = false;
  private lookDeltaYaw = 0;
  private lookDeltaPitch = 0;
  private touchSensitivity = 1.0;
  private mouseSensitivity = 1.0;

  private steerPointerId: number | null = null;
  private jumpPointerId: number | null = null;
  private lastTouchX = 0;
  private touchSteer = 0;
  private jumpQueued = false;
  private disposed = false;

  constructor(
    private readonly canvas: HTMLCanvasElement,
    private readonly jumpBtn: HTMLElement | null,
    private readonly callbacks: SurfInputCallbacks,
  ) {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.clearAllPointers);
    document.addEventListener('visibilitychange', this.onVisibilityChange);
    document.addEventListener('pointerlockchange', this.onPointerLockChange);
    document.addEventListener('mousemove', this.onMouseMove);

    this.canvas.addEventListener('click', this.onCanvasClick);
    this.canvas.addEventListener('pointerdown', this.onCanvasPointerDown);
    window.addEventListener('pointermove', this.onWindowPointerMove);
    window.addEventListener('pointerup', this.onWindowPointerUp);
    window.addEventListener('pointercancel', this.onWindowPointerUp);

    if (this.jumpBtn) {
      this.jumpBtn.addEventListener('pointerdown', this.onJumpPointerDown);
    }
  }

  sample(): SurfInputFrame {
    let keySteer = 0;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) keySteer -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) keySteer += 1;

    let forward = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) forward += 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) forward -= 1;

    const steer = Math.max(-1, Math.min(1, keySteer + this.touchSteer));
    const lookDeltaYaw = this.lookDeltaYaw;
    const lookDeltaPitch = this.lookDeltaPitch;
    const jumpPressed = this.jumpQueued;

    this.lookDeltaYaw = 0;
    this.lookDeltaPitch = 0;
    this.jumpQueued = false;
    this.touchSteer *= 0.7;
    if (Math.abs(this.touchSteer) < 0.02) {
      this.touchSteer = 0;
    }

    return {
      steer,
      forward,
      jumpPressed,
      pointerLocked: this.pointerLocked,
      lookDeltaYaw,
      lookDeltaPitch,
    };
  }

  isPointerLocked(): boolean {
    return this.pointerLocked;
  }

  setTouchSensitivity(scale: number): void {
    this.touchSensitivity = Math.max(0.5, Math.min(2.0, scale));
  }

  setMouseSensitivity(scale: number): void {
    this.mouseSensitivity = Math.max(0.5, Math.min(2.0, scale));
  }

  clearAll(): void {
    this.clearAllPointers();
    this.lookDeltaYaw = 0;
    this.lookDeltaPitch = 0;
    this.jumpQueued = false;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.clearAllPointers);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    document.removeEventListener('pointerlockchange', this.onPointerLockChange);
    document.removeEventListener('mousemove', this.onMouseMove);
    this.canvas.removeEventListener('click', this.onCanvasClick);
    this.canvas.removeEventListener('pointerdown', this.onCanvasPointerDown);
    window.removeEventListener('pointermove', this.onWindowPointerMove);
    window.removeEventListener('pointerup', this.onWindowPointerUp);
    window.removeEventListener('pointercancel', this.onWindowPointerUp);
    if (this.jumpBtn) {
      this.jumpBtn.removeEventListener('pointerdown', this.onJumpPointerDown);
    }
  }

  private readonly onKeyDown = (e: KeyboardEvent) => {
    const active = document.activeElement;
    if (
      active &&
      (active.tagName === 'INPUT' ||
        active.tagName === 'TEXTAREA' ||
        active.tagName === 'SELECT')
    ) {
      return;
    }
    if (e.repeat) return;
    if (e.code === 'Space') {
      this.jumpQueued = true;
      return;
    }
    if (e.code === 'KeyR') {
      this.callbacks.onReset();
      return;
    }
    if (e.code === 'KeyC') {
      this.callbacks.onToggleCamera();
      return;
    }
    if (e.code === 'KeyM') {
      this.callbacks.onToggleMute();
      return;
    }
    if (e.code === 'KeyG') {
      this.callbacks.onToggleGhost();
      return;
    }
    if (e.code === 'KeyP') {
      this.callbacks.onTogglePause();
      return;
    }
    if (e.code === 'Escape' && !this.pointerLocked) {
      this.callbacks.onTogglePause();
      return;
    }
    if (e.code === 'Digit1') {
      this.callbacks.onJumpStage(1);
      return;
    }
    if (e.code === 'Digit2') {
      this.callbacks.onJumpStage(2);
      return;
    }
    if (e.code === 'Digit3') {
      this.callbacks.onJumpStage(3);
      return;
    }
    this.keys.add(e.code);
  };

  private readonly onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
  };

  private readonly onVisibilityChange = () => {
    if (document.hidden) {
      this.clearAllPointers();
    }
  };

  private readonly clearAllPointers = () => {
    this.keys.clear();
    this.steerPointerId = null;
    this.jumpPointerId = null;
    this.touchSteer = 0;
  };

  private readonly onCanvasClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-ui-control]')) return;
    if (
      !this.pointerLocked &&
      this.steerPointerId === null &&
      typeof this.canvas.requestPointerLock === 'function'
    ) {
      try {
        const res = this.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
        if (res && typeof res.catch === 'function') {
          res.catch(() => {});
        }
      } catch {
        // Pointer lock may be unavailable in automated/mobile browsers
      }
    }
  };

  private readonly onPointerLockChange = () => {
    this.pointerLocked = document.pointerLockElement === this.canvas;
  };

  private readonly onMouseMove = (e: MouseEvent) => {
    if (!this.pointerLocked) return;
    this.lookDeltaYaw += e.movementX * BASE_MOUSE_SENSITIVITY * this.mouseSensitivity;
    this.lookDeltaPitch += e.movementY * BASE_MOUSE_SENSITIVITY * this.mouseSensitivity;
  };

  private readonly onJumpPointerDown = (e: PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (this.jumpPointerId !== null) return;
    this.jumpPointerId = e.pointerId;
    this.jumpQueued = true;
  };

  private readonly onCanvasPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-ui-control]')) return;
    if (this.steerPointerId !== null) return;
    this.steerPointerId = e.pointerId;
    this.lastTouchX = e.clientX;
    this.touchSteer = 0;
  };

  private readonly onWindowPointerMove = (e: PointerEvent) => {
    if (e.pointerId !== this.steerPointerId) return;
    const rawDx = e.clientX - this.lastTouchX;
    this.lastTouchX = e.clientX;
    if (Math.abs(rawDx) < 0.01) return;

    // Clamp per-event spikes so touch-sampling bursts never jolt the camera
    const stepDx = Math.max(-45, Math.min(45, rawDx));
    this.lookDeltaYaw += stepDx * BASE_TOUCH_YAW_SENSITIVITY * this.touchSensitivity;
    this.touchSteer = Math.max(-1, Math.min(1, stepDx / 16));
  };

  private readonly onWindowPointerUp = (e: PointerEvent) => {
    if (e.pointerId === this.jumpPointerId) {
      this.jumpPointerId = null;
    }
    if (e.pointerId === this.steerPointerId) {
      this.steerPointerId = null;
      this.touchSteer = 0;
    }
  };
}
