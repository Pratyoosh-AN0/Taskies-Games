import { FixedLoop, SafeStorage } from '@shell/headless';
import { GestureGuards, LifecyclePause } from '@shell/platform';
import { createRenderer, disposeObject3D, resizeRenderer } from '@shell/three';
import type * as THREE from 'three';
import { PHASE1_COURSE } from '../data/course';
import { FIXED_HZ } from '../data/physics';
import { SurfInput, type SurfInputCallbacks } from '../input/SurfInput';
import { GhostRecorder } from '../sim/GhostRecorder';
import { SplitTracker } from '../sim/SplitTracker';
import { SurfSim } from '../sim/SurfSim';
import { FinishOverlay } from '../ui/FinishOverlay';
import { Hud } from '../ui/Hud';
import { CameraRig } from '../view/CameraRig';
import { GhostView } from '../view/GhostView';
import { SpeedVfx } from '../view/SpeedVfx';
import { WorldView } from '../view/WorldView';
import { SoundFx } from './SoundFx';

declare global {
  interface Window {
    __SKY_SURF_DEBUG__?: () => {
      speedUnits: number;
      speedMs: number;
      stage: number;
      totalStages: number;
      finished: boolean;
      practiceMode: boolean;
      contactMode: string;
      cameraMode: string;
      drawCalls: number;
      geometries: number;
      pos: { x: number; y: number; z: number };
      vel: { x: number; y: number; z: number };
      timerSeconds: number;
      resetCount: number;
      pointerLocked: boolean;
      muted: boolean;
      ghostVisible: boolean;
      ghostFrames: number;
      triggerFinishForTest: () => void;
    };
  }
}

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly storage = new SafeStorage();
  private readonly sim: SurfSim;
  private readonly ghostRecorder: GhostRecorder;
  private readonly splitTracker: SplitTracker;
  private readonly soundFx: SoundFx;
  private readonly input: SurfInput;
  private readonly cameraRig: CameraRig;
  private readonly worldView: WorldView;
  private readonly ghostView: GhostView;
  private readonly speedVfx: SpeedVfx;
  private readonly hud: Hud;
  private readonly finishOverlay: FinishOverlay;
  private readonly loop: FixedLoop;
  private readonly lifecyclePause: LifecyclePause;
  private readonly gestureGuards: GestureGuards;

  private tuningCleanup: (() => void) | null = null;
  private elapsedSec = 0;
  private lastSteer = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = createRenderer(canvas, { antialias: true, shadows: false });
    this.sim = new SurfSim(PHASE1_COURSE);
    this.ghostRecorder = new GhostRecorder(this.storage, PHASE1_COURSE.id);
    this.splitTracker = new SplitTracker(this.storage, PHASE1_COURSE.id);
    this.soundFx = new SoundFx(this.storage);

    const aspect = Math.max(0.35, canvas.clientWidth / Math.max(1, canvas.clientHeight));
    const isMobileViewport =
      aspect < 1 ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(pointer: coarse)').matches);
    this.cameraRig = new CameraRig(aspect, isMobileViewport ? 'third-person' : 'first-person');

    this.worldView = new WorldView(PHASE1_COURSE, this.sim.builtRamps, this.cameraRig.playerMesh);
    this.ghostView = new GhostView();
    const savedGhostVisible = this.storage.getJson<boolean>(
      'sky-surf:v1:ghostVisible',
      true,
      (v): v is boolean => typeof v === 'boolean',
    );
    this.ghostView.setVisiblePref(savedGhostVisible);
    this.speedVfx = new SpeedVfx();
    this.worldView.scene.add(this.ghostView.group, this.speedVfx.group);

    const restartRun = () => {
      this.finishOverlay.hide();
      this.sim.resetRun(true);
      this.ghostRecorder.resetRecording();
      this.splitTracker.resetRun();
      this.soundFx.playReset();
    };

    const callbacks: SurfInputCallbacks = {
      onReset: restartRun,
      onToggleCamera: () => {
        const mode = this.cameraRig.toggleMode();
        this.hud.setCameraMode(mode);
      },
      onToggleMute: () => {
        const muted = this.soundFx.toggleMute();
        this.hud.setMuted(muted);
      },
      onToggleGhost: () => {
        const next = !this.ghostView.isVisiblePref();
        this.ghostView.setVisiblePref(next);
        this.storage.setJson('sky-surf:v1:ghostVisible', next);
        this.hud.setGhostVisible(next);
      },
      onJumpStage: (stage) => {
        this.finishOverlay.hide();
        this.sim.jumpToStage(stage);
        this.ghostRecorder.resetRecording();
        this.splitTracker.resetRun();
        this.soundFx.playReset();
      },
    };

    const jumpBtn = document.getElementById('jump-btn');
    this.input = new SurfInput(canvas, jumpBtn, callbacks);
    this.hud = new Hud({
      onRestart: callbacks.onReset,
      onToggleCamera: callbacks.onToggleCamera,
      onToggleMute: callbacks.onToggleMute,
      onToggleGhost: callbacks.onToggleGhost,
      onJumpStage: callbacks.onJumpStage,
    });
    this.hud.setCameraMode(this.cameraRig.getMode());
    this.hud.setMuted(this.soundFx.isMuted());
    this.hud.setGhostVisible(this.ghostView.isVisiblePref());

    this.finishOverlay = new FinishOverlay(restartRun);

    this.loop = new FixedLoop(
      (fixedDt) => {
        const frameInput = this.input.sample();
        this.lastSteer = frameInput.steer;
        this.sim.step(fixedDt, frameInput);

        const ev = this.sim.lastEvents;
        if (ev.jumped) this.soundFx.playHop();
        if (ev.surfTouchdown) this.soundFx.playTouchdown();
        if (ev.boostHit) {
          this.soundFx.playBoost();
          this.cameraRig.addTrauma(0.32);
          this.speedVfx.emitBoostBurst(this.sim.pos.x, this.sim.pos.y, this.sim.pos.z);
        }
        if (ev.stageCleared !== null) {
          const split = this.splitTracker.recordStageSplit(
            ev.stageCleared,
            this.sim.timerSeconds,
            this.sim.practiceMode,
          );
          this.hud.showSplitDelta(split);
          this.soundFx.playSplit(split.delta === null || split.delta <= 0);
        }
        if (ev.killed) {
          this.soundFx.playReset();
        }

        if (this.sim.timerRunning && !this.sim.practiceMode) {
          this.ghostRecorder.recordFrame(
            this.sim.timerSeconds,
            this.sim.pos.x,
            this.sim.pos.y,
            this.sim.pos.z,
            this.sim.yaw,
          );
        }

        if (ev.runFinished) {
          this.completeRun();
        }
      },
      (alpha, rawDt) => {
        resizeRenderer(this.renderer, 2, (w, h) => this.cameraRig.resize(w, h));
        this.elapsedSec += rawDt;
        this.worldView.updateBoostRings(this.elapsedSec);
        const snap = this.sim.getSnapshot();
        this.cameraRig.update(snap, alpha, rawDt, this.lastSteer);
        this.speedVfx.update(snap, rawDt);

        const ghostSample =
          !snap.practiceMode && !snap.finished
            ? this.ghostRecorder.sampleAt(snap.timerSeconds)
            : null;
        this.ghostView.update(ghostSample);

        this.soundFx.updateContinuous(snap.speedUnits, snap.contactMode, snap.finished);
        this.hud.update(snap);
        this.renderer.render(this.worldView.scene, this.cameraRig.camera);
      },
      { fixedHz: FIXED_HZ, maxFrameDeltaSeconds: 0.08, maxSubSteps: 6 },
    );

    this.lifecyclePause = new LifecyclePause({
      onPause: () => {
        this.soundFx.setSilenced(true);
        this.loop.pause();
      },
      onResume: () => {
        this.soundFx.setSilenced(false);
        this.loop.resume();
      },
    });
    this.gestureGuards = new GestureGuards(canvas);

    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
    this.onResize();

    if (import.meta.env.DEV) {
      void import('../debug/TuningPanel').then(({ mountTuningPanel }) => {
        this.tuningCleanup = () => mountTuningPanel().dispose();
      });
    }

    window.__SKY_SURF_DEBUG__ = () => {
      const snap = this.sim.getSnapshot();
      return {
        speedUnits: snap.speedUnits,
        speedMs: snap.speedMs,
        stage: snap.stage,
        totalStages: snap.totalStages,
        finished: snap.finished,
        practiceMode: snap.practiceMode,
        contactMode: snap.contactMode,
        cameraMode: this.cameraRig.getMode(),
        drawCalls: this.renderer.info.render.calls,
        geometries: this.renderer.info.memory.geometries,
        pos: snap.pos,
        vel: snap.vel,
        timerSeconds: snap.timerSeconds,
        resetCount: snap.resetCount,
        pointerLocked: this.input.isPointerLocked(),
        muted: this.soundFx.isMuted(),
        ghostVisible: this.ghostView.isVisiblePref(),
        ghostFrames: this.ghostRecorder.getPbFrameCount(),
        triggerFinishForTest: () => {
          this.sim.finished = true;
          this.sim.timerRunning = false;
          this.sim.timerSeconds = Math.max(12.34, this.sim.timerSeconds);
          this.completeRun();
        },
      };
    };

    this.loop.start();
  }

  private completeRun(): void {
    const summary = this.splitTracker.finishRun(
      this.sim.timerSeconds,
      this.sim.topSpeedUnits,
      this.sim.practiceMode,
    );
    if (summary.isNewPb && !summary.practiceMode) {
      this.ghostRecorder.commitIfPb();
    }
    this.soundFx.playFinish(summary.isNewPb);
    this.finishOverlay.show(summary);
  }

  private readonly onResize = () => {
    resizeRenderer(this.renderer, 2, (w, h) => this.cameraRig.resize(w, h));
  };

  dispose(): void {
    this.loop.stop();
    this.lifecyclePause.dispose();
    this.gestureGuards.dispose();
    this.input.dispose();
    this.hud.dispose();
    this.finishOverlay.dispose();
    this.speedVfx.dispose();
    this.soundFx.dispose();
    this.tuningCleanup?.();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
    disposeObject3D(this.worldView.scene);
    this.renderer.dispose();
    delete window.__SKY_SURF_DEBUG__;
  }
}
