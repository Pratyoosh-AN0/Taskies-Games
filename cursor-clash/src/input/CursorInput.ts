import * as THREE from 'three';
import { GestureGuards } from '@shell/platform';
import type { PlayerInputState } from '../sim/ArenaSim.ts';

export interface CursorInputOptions {
  canvas: HTMLCanvasElement;
  parryButton: HTMLElement;
  dashButton: HTMLElement;
  camera: THREE.Camera;
  onRestart: () => void;
}

export class CursorInput {
  private readonly canvas: HTMLCanvasElement;
  private readonly parryButton: HTMLElement;
  private readonly dashButton: HTMLElement;
  private readonly camera: THREE.Camera;
  private readonly onRestart: () => void;
  private readonly gestureGuards: GestureGuards;

  private readonly raycaster = new THREE.Raycaster();
  private readonly groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private readonly ndc = new THREE.Vector2();
  private readonly hitPoint = new THREE.Vector3();

  private readonly keysDown = new Set<string>();
  private steerPointerId: number | null = null;
  private steerIsTouch = false;

  private pointerTargetX: number | null = null;
  private pointerTargetZ: number | null = null;
  private aimX = 0;
  private aimZ = -1;

  private parryQueued = false;
  private dashQueued = false;

  private readonly state: PlayerInputState = {
    moveX: 0,
    moveZ: 0,
    targetX: null,
    targetZ: null,
    aimX: 0,
    aimZ: -1,
    parryPressed: false,
    dashPressed: false,
  };

  constructor(options: CursorInputOptions) {
    this.canvas = options.canvas;
    this.parryButton = options.parryButton;
    this.dashButton = options.dashButton;
    this.camera = options.camera;
    this.onRestart = options.onRestart;
    this.gestureGuards = new GestureGuards(this.canvas);

    this.bindEvents();
  }

  private bindEvents(): void {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.clearAllInputs);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);

    this.canvas.addEventListener('pointerdown', this.handleCanvasPointerDown);
    window.addEventListener('pointermove', this.handleWindowPointerMove);
    window.addEventListener('pointerup', this.handleWindowPointerUp);
    window.addEventListener('pointercancel', this.handleWindowPointerUp);
    this.canvas.addEventListener('contextmenu', this.handleContextMenu);

    this.parryButton.addEventListener('pointerdown', this.handleParryBtnDown);
    this.dashButton.addEventListener('pointerdown', this.handleDashBtnDown);
  }

  private handleContextMenu = (e: MouseEvent): void => {
    e.preventDefault();
  };

  private handleVisibilityChange = (): void => {
    if (document.hidden) {
      this.clearAllInputs();
    }
  };

  private clearAllInputs = (): void => {
    this.keysDown.clear();
    this.steerPointerId = null;
    this.parryQueued = false;
    this.dashQueued = false;
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    const code = e.code;
    if (code === 'KeyR') {
      if (!e.repeat) {
        this.onRestart();
      }
      return;
    }
    if (code === 'Space') {
      e.preventDefault();
      if (!e.repeat) {
        this.parryQueued = true;
      }
      return;
    }
    if (code === 'ShiftLeft' || code === 'ShiftRight' || code === 'KeyE') {
      if (!e.repeat) {
        this.dashQueued = true;
      }
      return;
    }
    this.keysDown.add(code);
    // Keyboard movement overrides pointer target
    if (
      code === 'KeyW' ||
      code === 'KeyA' ||
      code === 'KeyS' ||
      code === 'KeyD' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      this.pointerTargetX = null;
      this.pointerTargetZ = null;
    }
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keysDown.delete(e.code);
  };

  private handleParryBtnDown = (e: PointerEvent): void => {
    e.preventDefault();
    e.stopPropagation();
    this.parryQueued = true;
  };

  private handleDashBtnDown = (e: PointerEvent): void => {
    e.preventDefault();
    e.stopPropagation();
    this.dashQueued = true;
  };

  private handleCanvasPointerDown = (e: PointerEvent): void => {
    const targetEl = e.target as HTMLElement | null;
    if (targetEl && targetEl.closest('[data-ui-control="true"]')) {
      return;
    }

    if (e.pointerType === 'mouse') {
      if (e.button === 2) {
        this.dashQueued = true;
        return;
      }
      if (e.button === 0) {
        this.parryQueued = true;
        this.projectPointer(e.clientX, e.clientY, false);
        return;
      }
    }

    if (this.steerPointerId === null) {
      this.steerPointerId = e.pointerId;
      this.steerIsTouch = e.pointerType === 'touch';
      this.projectPointer(e.clientX, e.clientY, this.steerIsTouch);
    }
  };

  private handleWindowPointerMove = (e: PointerEvent): void => {
    if (e.pointerType === 'mouse') {
      this.projectPointer(e.clientX, e.clientY, false);
      return;
    }
    if (e.pointerId === this.steerPointerId) {
      this.projectPointer(e.clientX, e.clientY, this.steerIsTouch);
    }
  };

  private handleWindowPointerUp = (e: PointerEvent): void => {
    if (e.pointerId === this.steerPointerId) {
      this.steerPointerId = null;
      this.steerIsTouch = false;
    }
  };

  private projectPointer(clientX: number, clientY: number, isTouch: boolean): void {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.ndc, this.camera);
    if (this.raycaster.ray.intersectPlane(this.groundPlane, this.hitPoint)) {
      this.pointerTargetX = this.hitPoint.x;
      // 0.75 u screen-up (-Z) offset on touch so finger does not hide avatar
      this.pointerTargetZ = this.hitPoint.z - (isTouch ? 0.75 : 0);
    }
  }

  public sample(playerX: number, playerZ: number): PlayerInputState {
    let moveX = 0;
    let moveZ = 0;
    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) moveX -= 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) moveX += 1;
    if (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp')) moveZ -= 1;
    if (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown')) moveZ += 1;

    const kLen = Math.hypot(moveX, moveZ);
    if (kLen > 0) {
      moveX /= kLen;
      moveZ /= kLen;
      this.state.targetX = null;
      this.state.targetZ = null;
      this.aimX = moveX;
      this.aimZ = moveZ;
    } else if (this.pointerTargetX !== null && this.pointerTargetZ !== null) {
      this.state.targetX = this.pointerTargetX;
      this.state.targetZ = this.pointerTargetZ;
      const dx = this.pointerTargetX - playerX;
      const dz = this.pointerTargetZ - playerZ;
      const d = Math.hypot(dx, dz);
      if (d > 0.15) {
        this.aimX = dx / d;
        this.aimZ = dz / d;
      }
    } else {
      this.state.targetX = null;
      this.state.targetZ = null;
    }

    this.state.moveX = moveX;
    this.state.moveZ = moveZ;
    this.state.aimX = this.aimX;
    this.state.aimZ = this.aimZ;
    this.state.parryPressed = this.parryQueued;
    this.state.dashPressed = this.dashQueued;

    this.parryQueued = false;
    this.dashQueued = false;

    return this.state;
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('blur', this.clearAllInputs);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);

    this.canvas.removeEventListener('pointerdown', this.handleCanvasPointerDown);
    window.removeEventListener('pointermove', this.handleWindowPointerMove);
    window.removeEventListener('pointerup', this.handleWindowPointerUp);
    window.removeEventListener('pointercancel', this.handleWindowPointerUp);
    this.canvas.removeEventListener('contextmenu', this.handleContextMenu);

    this.parryButton.removeEventListener('pointerdown', this.handleParryBtnDown);
    this.dashButton.removeEventListener('pointerdown', this.handleDashBtnDown);
    this.gestureGuards.dispose();
  }
}
