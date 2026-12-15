import * as THREE from 'three';

const PITCH_RAD = THREE.MathUtils.degToRad(50);
const CAMERA_DIST = 28;

export class BoardCamera {
  readonly camera: THREE.OrthographicCamera;
  private readonly target = new THREE.Vector3(0, 0, 0);
  private readonly basePos = new THREE.Vector3();
  private readonly shakeOffset = new THREE.Vector3();
  private readonly projected = new THREE.Vector3();
  private readonly corners: THREE.Vector3[] = [];
  private _isPortrait = false;
  private trauma = 0;
  private shakePhase = 0;

  constructor(cols: number, rows: number) {
    this.camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 100);
    this.setOrientation(false);

    const halfW = cols / 2 + 0.55;
    const halfD = rows / 2 + 0.55;
    const minY = -0.15;
    const maxY = 0.85;
    for (const x of [-halfW, halfW]) {
      for (const y of [minY, maxY]) {
        for (const z of [-halfD, halfD]) {
          this.corners.push(new THREE.Vector3(x, y, z));
        }
      }
    }
  }

  get isPortrait(): boolean {
    return this._isPortrait;
  }

  get shakeAmount(): number {
    return this.trauma;
  }

  addShake(amount: number): void {
    this.trauma = Math.min(0.45, this.trauma + amount);
  }

  clearShake(): void {
    this.trauma = 0;
    this.shakeOffset.set(0, 0, 0);
    this.camera.position.copy(this.basePos);
  }

  updateShake(dt: number, reducedMotion: boolean, pausedForScreenshot: boolean): void {
    if (reducedMotion || pausedForScreenshot || this.trauma <= 0.0005) {
      if (this.trauma > 0 && reducedMotion) {
        this.trauma = 0;
      }
      this.shakeOffset.set(0, 0, 0);
      this.camera.position.copy(this.basePos);
      return;
    }

    this.shakePhase += dt * 48;
    const mag = this.trauma * 0.65;
    this.shakeOffset.set(
      Math.sin(this.shakePhase * 1.13) * mag,
      Math.cos(this.shakePhase * 1.47) * mag * 0.7,
      Math.sin(this.shakePhase * 0.89) * mag * 0.5,
    );
    this.camera.position.copy(this.basePos).add(this.shakeOffset);
    this.trauma = Math.max(0, this.trauma - dt * 0.85);
  }

  fit(width: number, height: number, topPadPx: number, bottomPadPx: number): void {
    const safeW = Math.max(1, width);
    const safeH = Math.max(1, height);
    const availH = Math.max(60, safeH - topPadPx - bottomPadPx);

    this.setOrientation(safeH > safeW);
    const inv = this.camera.matrixWorldInverse;

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const corner of this.corners) {
      this.projected.copy(corner).applyMatrix4(inv);
      minX = Math.min(minX, this.projected.x);
      maxX = Math.max(maxX, this.projected.x);
      minY = Math.min(minY, this.projected.y);
      maxY = Math.max(maxY, this.projected.y);
    }

    const boardW = maxX - minX;
    const boardH = maxY - minY;
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    const aspect = safeW / safeH;
    const availFracY = availH / safeH;
    const margin = 1.05;
    const frustumH = Math.max((boardH / availFracY) * margin, (boardW / aspect) * margin);
    const frustumW = frustumH * aspect;

    // Shift camera frustum vertically so the board center sits in the free area between top & bottom HUD bars.
    const centerNdcY = (bottomPadPx - topPadPx) / safeH;
    const camCenterY = midY - centerNdcY * (frustumH / 2);

    this.camera.left = midX - frustumW / 2;
    this.camera.right = midX + frustumW / 2;
    this.camera.top = camCenterY + frustumH / 2;
    this.camera.bottom = camCenterY - frustumH / 2;
    this.camera.updateProjectionMatrix();
    this.camera.position.copy(this.basePos).add(this.shakeOffset);
  }

  private setOrientation(portrait: boolean): void {
    this._isPortrait = portrait;
    this.camera.up.set(0, 1, 0);
    if (portrait) {
      // Orbit 90 deg around Y so Spawn (col 0, -X) maps to TOP and Cake (col 11, +X) maps to BOTTOM
      this.basePos.set(
        CAMERA_DIST * Math.cos(PITCH_RAD),
        CAMERA_DIST * Math.sin(PITCH_RAD),
        0,
      );
    } else {
      this.basePos.set(
        0,
        CAMERA_DIST * Math.sin(PITCH_RAD),
        CAMERA_DIST * Math.cos(PITCH_RAD),
      );
    }
    this.camera.position.copy(this.basePos);
    this.camera.lookAt(this.target);
    this.camera.updateMatrixWorld(true);
    this.camera.position.copy(this.basePos).add(this.shakeOffset);
  }
}
