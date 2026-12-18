import { DebugGui } from '@shell/debug';
import { CAMERA } from '../data/camera';
import { CONTENT } from '../data/content';
import { PHYSICS } from '../data/physics';

export interface LiveTuning {
  gravity: number;
  jumpVelocity: number;
  doubleJumpVelocity: number;
  jumpCutMultiplier: number;
  slamVelocity: number;
  runSpeedMin: number;
  runSpeedMax: number;
  coyoteTime: number;
  jumpBufferTime: number;
  fov: number;
  cameraHeight: number;
  cameraDistance: number;
  leadFraction: number;
  nearMissMargin: number;
  overdriveDurationSec: number;
  overdriveSpeedBonus: number;
}

export function createDefaultTuning(): LiveTuning {
  return {
    gravity: PHYSICS.gravity,
    jumpVelocity: PHYSICS.jumpVelocity,
    doubleJumpVelocity: PHYSICS.doubleJumpVelocity,
    jumpCutMultiplier: PHYSICS.jumpCutMultiplier,
    slamVelocity: PHYSICS.slamVelocity,
    runSpeedMin: PHYSICS.runSpeedMin,
    runSpeedMax: PHYSICS.runSpeedMax,
    coyoteTime: PHYSICS.coyoteTime,
    jumpBufferTime: PHYSICS.jumpBufferTime,
    fov: CAMERA.fov,
    cameraHeight: CAMERA.height,
    cameraDistance: CAMERA.distance,
    leadFraction: CAMERA.leadFraction,
    nearMissMargin: CONTENT.flow.nearMissMargin,
    overdriveDurationSec: CONTENT.overdrive.durationSec,
    overdriveSpeedBonus: CONTENT.overdrive.speedBonus,
  };
}

/**
 * Dev-only live tuning panel backed by @shell/debug (lil-gui).
 * Never imported in production builds (gated behind `import.meta.env.DEV`).
 */
export class TuningPanel {
  private readonly debugGui = new DebugGui();
  readonly values: LiveTuning = createDefaultTuning();

  constructor(private readonly onApply: (tuning: LiveTuning) => void) {}

  async mount(): Promise<void> {
    const gui = await this.debugGui.init('Desktop Dash Tuning');

    const physFolder = gui.addFolder('Physics');
    const apply = () => this.onApply(this.values);
    physFolder.add(this.values, 'gravity', -70, -20, 1).onChange(apply);
    physFolder.add(this.values, 'jumpVelocity', 8, 22, 0.2).onChange(apply);
    physFolder.add(this.values, 'doubleJumpVelocity', 6, 18, 0.2).onChange(apply);
    physFolder.add(this.values, 'jumpCutMultiplier', 0.2, 0.8, 0.02).onChange(apply);
    physFolder.add(this.values, 'slamVelocity', -40, -14, 1).onChange(apply);
    physFolder.add(this.values, 'runSpeedMin', 5, 12, 0.5).onChange(apply);
    physFolder.add(this.values, 'runSpeedMax', 10, 20, 0.5).onChange(apply);
    physFolder.add(this.values, 'coyoteTime', 0.04, 0.16, 0.01).onChange(apply);
    physFolder.add(this.values, 'jumpBufferTime', 0.04, 0.18, 0.01).onChange(apply);

    const camFolder = gui.addFolder('Camera');
    camFolder.add(this.values, 'fov', 35, 65, 1).onChange(apply);
    camFolder.add(this.values, 'cameraHeight', 2, 6, 0.1).onChange(apply);
    camFolder.add(this.values, 'cameraDistance', 7, 16, 0.25).onChange(apply);
    camFolder.add(this.values, 'leadFraction', 0.05, 0.35, 0.01).onChange(apply);

    const flowFolder = gui.addFolder('Flow & Overdrive');
    flowFolder.add(this.values, 'nearMissMargin', 0.2, 1.2, 0.05).onChange(apply);
    flowFolder.add(this.values, 'overdriveDurationSec', 2, 8, 0.25).onChange(apply);
    flowFolder.add(this.values, 'overdriveSpeedBonus', 0, 5, 0.25).onChange(apply);

    const actions = {
      resetDefaults: () => {
        Object.assign(this.values, createDefaultTuning());
        gui.controllersRecursive().forEach((c: { updateDisplay(): void }) => c.updateDisplay());
        apply();
      },
      copyJson: () => {
        const json = JSON.stringify(this.values, null, 2);
        void navigator.clipboard?.writeText(json).catch(() => {});
      },
    };
    gui.add(actions, 'resetDefaults').name('Reset Defaults');
    gui.add(actions, 'copyJson').name('Copy JSON');
  }

  isOpen(): boolean {
    return this.debugGui.isOpen();
  }

  toggle(): boolean {
    return this.debugGui.toggle();
  }

  dispose(): void {
    this.debugGui.dispose();
  }
}
