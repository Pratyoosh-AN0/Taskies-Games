import { FixedLoop, SafeStorage } from '@shell/headless';
import { AdaptiveDpr, GestureGuards, LifecyclePause } from '@shell/platform';
import { createRenderer, disposeObject3D, resizeRenderer } from '@shell/three';
import type * as THREE from 'three';
import type { CourseDef } from '../data/course';
import { CURATED_COURSES, getPaletteById } from '../data/courses';
import { FIXED_HZ } from '../data/physics';
import { resolveSelectedTrail, type TrailTheme } from '../data/trails';
import { SurfInput, type SurfInputCallbacks } from '../input/SurfInput';
import { DailyGoals } from '../sim/DailyGoals';
import { createDailyCourse } from '../sim/DailySeed';
import { EndlessController } from '../sim/EndlessController';
import { GhostRecorder } from '../sim/GhostRecorder';
import { generateVerifiedCourse } from '../sim/MapValidator';
import { MedalEvaluator } from '../sim/MedalEvaluator';
import { SplitTracker } from '../sim/SplitTracker';
import { SurfSim } from '../sim/SurfSim';
import { FinishOverlay } from '../ui/FinishOverlay';
import { Hud } from '../ui/Hud';
import { PauseOverlay } from '../ui/PauseOverlay';
import { PlayMenuOverlay, type CustomGeneratorConfig } from '../ui/PlayMenuOverlay';
import { CameraRig } from '../view/CameraRig';
import { GhostView } from '../view/GhostView';
import { SpeedVfx } from '../view/SpeedVfx';
import { TrailRibbon } from '../view/TrailRibbon';
import { WorldView } from '../view/WorldView';
import { SoundFx } from './SoundFx';

type PauseReason = 'user' | 'hidden' | 'blur' | 'contextlost' | 'menu';

declare global {
  interface Window {
    __SKY_SURF_DEBUG__?: () => {
      speedUnits: number;
      speedMs: number;
      stage: number;
      totalStages: number;
      distanceMeters: number;
      endlessMode: boolean;
      courseId: string;
      finished: boolean;
      practiceMode: boolean;
      contactMode: string;
      cameraMode: string;
      drawCalls: number;
      geometries: number;
      dpr: number;
      paused: boolean;
      touchSensitivity: number;
      mouseSensitivity: number;
      pos: { x: number; y: number; z: number };
      vel: { x: number; y: number; z: number };
      yaw: number;
      timerSeconds: number;
      resetCount: number;
      pointerLocked: boolean;
      muted: boolean;
      ghostVisible: boolean;
      ghostFrames: number;
      ribbonVisible: boolean;
      selectedTrail: string;
      onboardingVisible: boolean;
      dailyGoalsCompleted: number;
      triggerFinishForTest: () => void;
      advanceEndlessStageForTest: (targetStage: number) => void;
    };
  }
}

const TOUCH_SENS_KEY = 'sky-surf:v1:touchSensitivity';
const MOUSE_SENS_KEY = 'sky-surf:v1:mouseSensitivity';
const TRAIL_KEY = 'sky-surf:v1:selectedTrail';
const ONBOARDED_KEY = 'sky-surf:v1:onboarded';
const SPEED_MILESTONES = [750, 1000, 1250];

export class Game {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly storage = new SafeStorage();
  private readonly medalEvaluator = new MedalEvaluator(this.storage);
  private readonly dailyGoals = new DailyGoals(this.storage);
  private readonly endlessCtrl = new EndlessController(this.storage);
  private readonly dailyCourse = createDailyCourse();

  private activeCourse: CourseDef;
  private readonly sim: SurfSim;
  private ghostRecorder: GhostRecorder;
  private splitTracker: SplitTracker;
  private readonly soundFx: SoundFx;
  private readonly input: SurfInput;
  private readonly cameraRig: CameraRig;
  private readonly worldView: WorldView;
  private readonly ghostView: GhostView;
  private readonly speedVfx: SpeedVfx;
  private readonly trailRibbon: TrailRibbon;
  private activeTrail: TrailTheme;
  private readonly hud: Hud;
  private readonly pauseOverlay: PauseOverlay;
  private readonly finishOverlay: FinishOverlay;
  private readonly playMenu: PlayMenuOverlay;
  private readonly loop: FixedLoop;
  private readonly adaptiveDpr = new AdaptiveDpr({ maxDpr: 2, minDpr: 1 });
  private readonly lifecyclePause: LifecyclePause;
  private readonly gestureGuards: GestureGuards;

  private readonly pauseReasons = new Set<PauseReason>();
  private touchSensitivity: number;
  private mouseSensitivity: number;
  private firstFrameRendered = false;
  private onboarded: boolean;
  private onboardingElapsed = 0;
  private boostsInRun = 0;
  private readonly milestoneArmed = [true, true, true];
  private readonly milestoneLastFired = [-10, -10, -10];
  private tuningCleanup: (() => void) | null = null;
  private elapsedSec = 0;
  private lastSteer = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = createRenderer(canvas, { antialias: true, shadows: false });
    this.activeCourse = this.resolveInitialCourse();

    const isEndless = this.activeCourse.mode === 'endless';
    this.sim = new SurfSim(this.activeCourse, isEndless);
    this.ghostRecorder = new GhostRecorder(this.storage, this.activeCourse.id, !isEndless);
    this.splitTracker = new SplitTracker(this.storage, this.activeCourse.id);
    this.soundFx = new SoundFx(this.storage);

    const aspect = Math.max(0.35, canvas.clientWidth / Math.max(1, canvas.clientHeight));
    const isMobileViewport =
      aspect < 1 ||
      (typeof window.matchMedia === 'function' &&
        window.matchMedia('(pointer: coarse)').matches);
    this.cameraRig = new CameraRig(aspect, isMobileViewport ? 'third-person' : 'first-person');

    this.worldView = new WorldView(this.activeCourse, this.sim.builtRamps, this.cameraRig.playerMesh);
    this.ghostView = new GhostView();
    const savedGhostVisible = this.storage.getJson<boolean>(
      'sky-surf:v1:ghostVisible',
      true,
      (v): v is boolean => typeof v === 'boolean',
    );
    this.ghostView.setVisiblePref(savedGhostVisible);
    this.speedVfx = new SpeedVfx();
    const savedTrailId = this.storage.getJson<string>(
      TRAIL_KEY,
      'cyan-pulse',
      (v): v is string => typeof v === 'string',
    );
    this.activeTrail = resolveSelectedTrail(
      savedTrailId,
      this.medalEvaluator.getTotalMedalCount(),
      this.endlessCtrl.getPb().bestStages,
    );
    this.cameraRig.setTrailTheme(this.activeTrail);
    this.trailRibbon = new TrailRibbon(this.activeTrail.ribbonColor);
    this.trailRibbon.setVisible(this.cameraRig.getMode() === 'third-person');
    this.worldView.scene.add(this.ghostView.group, this.speedVfx.group, this.trailRibbon.mesh);

    this.touchSensitivity = this.storage.getJson<number>(
      TOUCH_SENS_KEY,
      1.0,
      (v): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0.5 && v <= 2.0,
    );
    this.mouseSensitivity = this.storage.getJson<number>(
      MOUSE_SENS_KEY,
      1.0,
      (v): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0.5 && v <= 2.0,
    );
    this.onboarded = this.storage.getJson<boolean>(
      ONBOARDED_KEY,
      false,
      (v): v is boolean => typeof v === 'boolean',
    );

    const restartRun = () => {
      this.finishOverlay.hide();
      this.pauseOverlay.hide();
      this.removePauseReason('user');
      this.trailRibbon.clear();
      this.resetRunTracking();
      if (this.sim.endlessMode) {
        const course = this.endlessCtrl.createInitialCourse();
        this.loadCourse(course, true);
      } else {
        this.sim.resetRun(true);
        this.ghostRecorder.resetRecording();
        this.splitTracker.resetRun();
      }
      this.soundFx.playReset();
    };

    const toggleMute = () => {
      const muted = this.soundFx.toggleMute();
      this.hud.setMuted(muted);
      return muted;
    };

    const toggleGhost = () => {
      const next = !this.ghostView.isVisiblePref();
      this.ghostView.setVisiblePref(next);
      this.storage.setJson('sky-surf:v1:ghostVisible', next);
      this.hud.setGhostVisible(next);
      return next;
    };

    const togglePause = () => {
      if (this.playMenu.isVisible() || this.finishOverlay.isVisible()) return;
      if (this.pauseReasons.has('user')) {
        this.pauseOverlay.hide();
        this.removePauseReason('user');
      } else {
        this.pauseOverlay.syncSettings({
          muted: this.soundFx.isMuted(),
          haptics: this.soundFx.isHapticsEnabled(),
          ghostVisible: this.ghostView.isVisiblePref(),
          touchSens: this.touchSensitivity,
          mouseSens: this.mouseSensitivity,
        });
        this.pauseOverlay.show();
        this.addPauseReason('user');
      }
    };

    const callbacks: SurfInputCallbacks = {
      onReset: restartRun,
      onToggleCamera: () => {
        const mode = this.cameraRig.toggleMode();
        this.hud.setCameraMode(mode);
        this.trailRibbon.clear();
        this.trailRibbon.setVisible(mode === 'third-person');
      },
      onToggleMute: () => {
        toggleMute();
      },
      onToggleGhost: () => {
        toggleGhost();
      },
      onTogglePause: togglePause,
      onJumpStage: (stage) => {
        if (this.sim.endlessMode) return;
        this.finishOverlay.hide();
        this.sim.jumpToStage(stage);
        this.ghostRecorder.resetRecording();
        this.splitTracker.resetRun();
        this.soundFx.playReset();
      },
    };

    const jumpBtn = document.getElementById('jump-btn');
    this.input = new SurfInput(canvas, jumpBtn, callbacks);
    this.input.setTouchSensitivity(this.touchSensitivity);
    this.input.setMouseSensitivity(this.mouseSensitivity);

    this.hud = new Hud({
      onRestart: callbacks.onReset,
      onToggleCamera: callbacks.onToggleCamera,
      onToggleMute: callbacks.onToggleMute,
      onToggleGhost: callbacks.onToggleGhost,
      onTogglePause: togglePause,
      onJumpStage: callbacks.onJumpStage,
      onOpenMenu: () => {
        this.pauseOverlay.hide();
        this.removePauseReason('user');
        this.addPauseReason('menu');
        this.playMenu.show(
          this.dailyCourse,
          this.endlessCtrl.getPb(),
          this.activeCourse.id,
          this.activeTrail.id,
          this.dailyGoals.getItems(),
        );
      },
    });
    this.hud.setCameraMode(this.cameraRig.getMode());
    this.hud.setMuted(this.soundFx.isMuted());
    this.hud.setGhostVisible(this.ghostView.isVisiblePref());

    this.pauseOverlay = new PauseOverlay({
      onResume: () => {
        this.pauseOverlay.hide();
        this.removePauseReason('user');
      },
      onRestart: restartRun,
      onOpenMenu: () => {
        this.pauseOverlay.hide();
        this.removePauseReason('user');
        this.addPauseReason('menu');
        this.playMenu.show(
          this.dailyCourse,
          this.endlessCtrl.getPb(),
          this.activeCourse.id,
          this.activeTrail.id,
          this.dailyGoals.getItems(),
        );
      },
      onToggleMute: toggleMute,
      onToggleHaptics: () => this.soundFx.toggleHaptics(),
      onToggleGhost: toggleGhost,
      onTouchSensitivityChange: (val) => {
        this.touchSensitivity = val;
        this.input.setTouchSensitivity(val);
        this.storage.setJson(TOUCH_SENS_KEY, val);
      },
      onMouseSensitivityChange: (val) => {
        this.mouseSensitivity = val;
        this.input.setMouseSensitivity(val);
        this.storage.setJson(MOUSE_SENS_KEY, val);
      },
    });

    this.playMenu = new PlayMenuOverlay(this.storage, this.medalEvaluator, {
      onSelectCurated: (course) => {
        this.loadCourse(course, false);
        this.removePauseReason('menu');
      },
      onSelectDaily: () => {
        this.loadCourse(this.dailyCourse, false);
        this.removePauseReason('menu');
      },
      onSelectEndless: () => {
        const course = this.endlessCtrl.createInitialCourse();
        this.loadCourse(course, true);
        this.removePauseReason('menu');
      },
      onPlayCustom: (cfg) => {
        this.launchCustomConfig(cfg);
        this.removePauseReason('menu');
      },
      onSelectTrail: (theme) => {
        this.activeTrail = theme;
        this.storage.setJson(TRAIL_KEY, theme.id);
        this.cameraRig.setTrailTheme(theme);
        this.trailRibbon.setColor(theme.ribbonColor);
      },
      onClose: () => {
        this.removePauseReason('menu');
      },
    });

    this.finishOverlay = new FinishOverlay({
      onRestart: restartRun,
      onNextRandom: () => {
        const seed = this.playMenu.rollRandomSeed();
        const cfg = this.playMenu.getConfig();
        cfg.seed = seed;
        this.launchCustomConfig(cfg);
      },
    });

    this.loop = new FixedLoop(
      (fixedDt) => {
        const frameInput = this.input.sample();
        this.lastSteer = frameInput.steer;
        this.sim.step(fixedDt, frameInput);

        if (!this.onboarded && this.firstFrameRendered && this.pauseReasons.size === 0) {
          this.onboardingElapsed += fixedDt;
          const usedControl =
            Math.abs(frameInput.steer) > 0.05 ||
            Math.abs(frameInput.lookDeltaYaw) > 0.01 ||
            frameInput.jumpPressed;
          if (usedControl || this.onboardingElapsed >= 5.0) {
            this.onboarded = true;
            this.storage.setJson(ONBOARDED_KEY, true);
            this.hud.setOnboardingText(null);
          }
        }

        const ev = this.sim.lastEvents;
        if (ev.jumped) this.soundFx.playHop();
        if (ev.surfTouchdown) this.soundFx.playTouchdown();
        if (ev.boostHit) {
          this.boostsInRun += 1;
          this.soundFx.playBoost();
          this.cameraRig.addTrauma(0.32);
          this.speedVfx.emitBoostBurst(this.sim.pos.x, this.sim.pos.y, this.sim.pos.z);
        }
        if (ev.stageCleared !== null) {
          if (this.sim.endlessMode) {
            this.handleEndlessStageAdvance(this.sim.stage);
            this.soundFx.playSplit(true);
          } else {
            const split = this.splitTracker.recordStageSplit(
              ev.stageCleared,
              this.sim.timerSeconds,
              this.sim.practiceMode,
            );
            this.hud.showSplitDelta(split);
            this.soundFx.playSplit(split.delta === null || split.delta <= 0);
          }
        }
        if (ev.killed && !this.sim.endlessMode) {
          this.resetRunTracking();
          this.soundFx.playReset();
        }

        const currSnap = this.sim.getSnapshot();
        this.checkSpeedMilestones(currSnap.speedUnits);
        const completedTickGoals = this.dailyGoals.evaluateTick(
          currSnap.speedUnits,
          this.sim.endlessMode ? this.sim.stage : 0,
          this.boostsInRun,
        );
        for (const g of completedTickGoals) {
          this.hud.showGoalToast(g.label);
        }

        if (this.sim.endlessMode) {
          const shift = this.endlessCtrl.checkOriginRebase(this.sim);
          if (shift) {
            this.worldView.applyOriginShift(shift.dx, shift.dy, shift.dz);
            this.cameraRig.applyOriginShift(shift.dx, shift.dy, shift.dz);
            this.speedVfx.applyOriginShift(shift.dx, shift.dy, shift.dz);
            this.trailRibbon.applyOriginShift(shift.dx, shift.dy, shift.dz);
          }
        } else if (this.sim.timerRunning && !this.sim.practiceMode) {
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
        if (!this.loop.isPaused()) {
          const perf = this.loop.getPerfMetrics();
          this.adaptiveDpr.sample(perf.fps, rawDt);
        }
        resizeRenderer(this.renderer, this.adaptiveDpr.getMaxDpr(), (w, h) =>
          this.cameraRig.resize(w, h),
        );
        this.elapsedSec += rawDt;
        this.worldView.updateBoostRings(this.elapsedSec);
        const snap = this.sim.getSnapshot();
        this.cameraRig.update(snap, alpha, rawDt, this.lastSteer);
        this.worldView.updateParallax(snap.pos.z);
        this.speedVfx.update(snap, rawDt);
        this.trailRibbon.pushPoint(snap.pos.x, snap.pos.y, snap.pos.z, snap.speedUnits);

        const ghostSample =
          !snap.endlessMode && !snap.practiceMode && !snap.finished
            ? this.ghostRecorder.sampleAt(snap.timerSeconds)
            : null;
        this.ghostView.update(ghostSample);

        this.soundFx.updateContinuous(
          snap.speedUnits,
          snap.contactMode,
          snap.finished || this.pauseReasons.size > 0,
        );
        this.hud.update(snap);
        this.renderer.render(this.worldView.scene, this.cameraRig.camera);

        if (!this.firstFrameRendered) {
          this.firstFrameRendered = true;
          document.getElementById('loading-overlay')?.classList.add('hidden');
          if (!this.onboarded) {
            const hint = isMobileViewport
              ? 'Drag to carve · Tap JUMP on ramps'
              : 'W/S Boost · A/D Carve · Space Jump';
            this.hud.setOnboardingText(hint);
          }
        }
      },
      { fixedHz: FIXED_HZ, maxFrameDeltaSeconds: 0.08, maxSubSteps: 6 },
    );

    this.lifecyclePause = new LifecyclePause({
      onPause: (reason) => {
        if (reason === 'hidden') {
          this.addPauseReason('hidden');
          // Promote to user pause during active run so returning from another app shows PauseOverlay
          if (!this.sim.finished && !this.playMenu.isVisible()) {
            this.pauseOverlay.syncSettings({
              muted: this.soundFx.isMuted(),
              haptics: this.soundFx.isHapticsEnabled(),
              ghostVisible: this.ghostView.isVisiblePref(),
              touchSens: this.touchSensitivity,
              mouseSens: this.mouseSensitivity,
            });
            this.pauseOverlay.show();
            this.addPauseReason('user');
          }
        } else {
          this.addPauseReason('blur');
        }
      },
      onResume: () => {
        this.removePauseReason('hidden');
        this.removePauseReason('blur');
      },
    });
    this.gestureGuards = new GestureGuards(canvas);

    this.canvas.addEventListener('webglcontextlost', this.onContextLost);
    this.canvas.addEventListener('webglcontextrestored', this.onContextRestored);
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
        distanceMeters: snap.distanceMeters,
        endlessMode: snap.endlessMode,
        courseId: this.activeCourse.id,
        finished: snap.finished,
        practiceMode: snap.practiceMode,
        contactMode: snap.contactMode,
        cameraMode: this.cameraRig.getMode(),
        drawCalls: this.renderer.info.render.calls,
        geometries: this.renderer.info.memory.geometries,
        dpr: this.renderer.getPixelRatio(),
        paused: this.pauseReasons.size > 0,
        touchSensitivity: this.touchSensitivity,
        mouseSensitivity: this.mouseSensitivity,
        pos: snap.pos,
        vel: snap.vel,
        yaw: snap.yaw,
        timerSeconds: snap.timerSeconds,
        resetCount: snap.resetCount,
        pointerLocked: this.input.isPointerLocked(),
        muted: this.soundFx.isMuted(),
        ghostVisible: this.ghostView.isVisiblePref(),
        ghostFrames: this.ghostRecorder.getPbFrameCount(),
        ribbonVisible: this.trailRibbon.mesh.visible,
        selectedTrail: this.activeTrail.id,
        onboardingVisible: this.hud.isOnboardingVisible(),
        dailyGoalsCompleted: this.dailyGoals.getCompletedCount(),
        triggerFinishForTest: () => {
          this.sim.finished = true;
          this.sim.timerRunning = false;
          this.sim.timerSeconds = Math.max(12.34, this.sim.timerSeconds);
          this.completeRun();
        },
        advanceEndlessStageForTest: (targetStage: number) => {
          if (!this.sim.endlessMode) return;
          while (this.sim.stage < targetStage) {
            this.sim.stage += 1;
            this.handleEndlessStageAdvance(this.sim.stage);
          }
        },
      };
    };

    this.loop.start();
  }

  private addPauseReason(reason: PauseReason): void {
    this.pauseReasons.add(reason);
    this.syncPauseState();
  }

  private removePauseReason(reason: PauseReason): void {
    this.pauseReasons.delete(reason);
    this.syncPauseState();
  }

  private syncPauseState(): void {
    const paused = this.pauseReasons.size > 0;
    this.soundFx.setSilenced(paused);
    this.adaptiveDpr.setSuspended(paused);
    if (paused) {
      this.input.clearAll();
      this.loop.pause();
    } else {
      this.loop.resume();
    }
  }

  private readonly onContextLost = (e: Event) => {
    e.preventDefault();
    this.addPauseReason('contextlost');
  };

  private readonly onContextRestored = () => {
    this.worldView.markTexturesNeedsUpdate();
    this.onResize();
    this.removePauseReason('contextlost');
  };

  private resolveInitialCourse(): CourseDef {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get('mode');
    if (mode === 'endless') {
      return this.endlessCtrl.createInitialCourse();
    }
    if (mode === 'daily') {
      return this.dailyCourse;
    }
    if (mode === 'custom') {
      const seed = Number.parseInt(params.get('seed') ?? '428193', 10) || 428193;
      const rawStages = Number.parseInt(params.get('stages') ?? '6', 10);
      const stages = rawStages === 4 || rawStages === 8 || rawStages === 12 ? rawStages : 6;
      const rawTier = Number.parseInt(params.get('tier') ?? '2', 10);
      const tier = rawTier === 1 || rawTier === 3 ? rawTier : 2;
      const themeId = params.get('theme') ?? 'sky-utopia';
      return generateVerifiedCourse({
        id: `custom-${seed}-${stages}-${tier}`,
        name: `Seed #${seed}`,
        seed,
        stageCount: stages,
        tier,
        palette: getPaletteById(themeId),
        mode: 'custom',
      });
    }
    return CURATED_COURSES[0];
  }

  private launchCustomConfig(cfg: CustomGeneratorConfig): void {
    const url = new URL(window.location.href);
    url.searchParams.set('mode', 'custom');
    url.searchParams.set('seed', String(cfg.seed));
    url.searchParams.set('stages', String(cfg.stages));
    url.searchParams.set('tier', String(cfg.tier));
    url.searchParams.set('theme', cfg.themeId);
    window.history.replaceState(null, '', url.toString());

    const course = generateVerifiedCourse({
      id: `custom-${cfg.seed}-${cfg.stages}-${cfg.tier}`,
      name: `Seed #${cfg.seed}`,
      seed: cfg.seed,
      stageCount: cfg.stages,
      tier: cfg.tier,
      palette: getPaletteById(cfg.themeId),
      mode: 'custom',
    });
    this.loadCourse(course, false);
  }

  private resetRunTracking(): void {
    this.boostsInRun = 0;
    for (let i = 0; i < SPEED_MILESTONES.length; i += 1) {
      this.milestoneArmed[i] = true;
      this.milestoneLastFired[i] = -10;
    }
  }

  private checkSpeedMilestones(speedUnits: number): void {
    for (let i = 0; i < SPEED_MILESTONES.length; i += 1) {
      const threshold = SPEED_MILESTONES[i];
      if (!this.milestoneArmed[i]) {
        if (speedUnits < threshold - 120) {
          this.milestoneArmed[i] = true;
        }
        continue;
      }
      if (speedUnits >= threshold && this.elapsedSec - this.milestoneLastFired[i] >= 1.5) {
        this.milestoneArmed[i] = false;
        this.milestoneLastFired[i] = this.elapsedSec;
        this.soundFx.playMilestone(i);
        this.hud.pulseSpeedometer();
      }
    }
  }

  private loadCourse(course: CourseDef, endlessMode: boolean): void {
    this.activeCourse = course;
    this.finishOverlay.hide();
    this.trailRibbon.clear();
    this.resetRunTracking();
    this.sim.setCourse(course, endlessMode);
    this.ghostRecorder = new GhostRecorder(this.storage, course.id, !endlessMode);
    this.splitTracker = new SplitTracker(this.storage, course.id);
    this.worldView.setCourse(course, this.sim.builtRamps);
    this.ghostView.update(null);
  }

  private handleEndlessStageAdvance(newStage: number): void {
    const res = this.endlessCtrl.onStageAdvance(newStage, this.sim);
    if (!res) return;
    this.worldView.appendStage(res.appended);
    if (res.evictedStage !== null) {
      this.worldView.evictStage(res.evictedStage);
    }
    if (res.palette) {
      this.worldView.setPalette(res.palette);
    }
  }

  private completeRun(): void {
    if (this.sim.endlessMode) {
      const stagesCleared = Math.max(0, this.sim.stage - 1);
      const res = this.endlessCtrl.recordRunEnd(
        stagesCleared,
        Math.round(this.sim.distanceMeters),
        this.sim.topSpeedUnits,
      );
      this.soundFx.playFinish(res.isNewPb);
      this.finishOverlay.showEndless(
        stagesCleared,
        Math.round(this.sim.distanceMeters),
        this.sim.topSpeedUnits,
        res.score,
        res.isNewPb,
        res.pb,
        this.dailyGoals.getItems(),
      );
      return;
    }

    const summary = this.splitTracker.finishRun(
      this.sim.timerSeconds,
      this.sim.topSpeedUnits,
      this.sim.practiceMode,
    );
    let medal = this.medalEvaluator.getCourseMedal(this.activeCourse.id);
    if (!summary.practiceMode) {
      medal = this.medalEvaluator.recordFinish(
        this.activeCourse.id,
        summary.finalTime,
        this.activeCourse.medals,
      );
    }
    const completedFinishGoals = this.dailyGoals.evaluateFinish({
      practiceMode: summary.practiceMode,
      courseMode: this.activeCourse.mode,
      medal,
    });
    for (const g of completedFinishGoals) {
      this.hud.showGoalToast(g.label);
    }
    if (summary.isNewPb && !summary.practiceMode) {
      this.ghostRecorder.commitIfPb();
    }
    this.soundFx.playFinish(summary.isNewPb);
    this.finishOverlay.show(summary, medal, this.dailyGoals.getItems());
  }

  private readonly onResize = () => {
    resizeRenderer(this.renderer, this.adaptiveDpr.getMaxDpr(), (w, h) =>
      this.cameraRig.resize(w, h),
    );
  };

  dispose(): void {
    this.loop.stop();
    this.lifecyclePause.dispose();
    this.gestureGuards.dispose();
    this.input.dispose();
    this.hud.dispose();
    this.pauseOverlay.dispose();
    this.playMenu.dispose();
    this.finishOverlay.dispose();
    this.speedVfx.dispose();
    this.trailRibbon.dispose();
    this.soundFx.dispose();
    this.tuningCleanup?.();
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestored);
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
    disposeObject3D(this.worldView.scene);
    this.renderer.dispose();
    delete window.__SKY_SURF_DEBUG__;
  }
}
