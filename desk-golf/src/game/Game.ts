import * as THREE from 'three';
import { FixedLoop, SafeStorage } from '@shell/headless';
import { AdaptiveDpr, GestureGuards, Haptics, LifecyclePause } from '@shell/platform';
import { createRenderer, disposeObject3D, resizeRenderer } from '@shell/three';
import { SoundFx } from '../audio/SoundFx';
import { CAMERA } from '../data/camera';
import { computeStars, HOLES, type HoleDef } from '../data/holes';
import { PHYSICS } from '../data/physics';
import { ProgressStore } from '../data/progress';
import { AimInput, type AimInputState } from '../input/AimInput';
import { getUtcDateKey, pickDailyHoleIndex } from '../sim/DailySeed';
import { GhostRecorder, sampleGhost } from '../sim/GhostRecorder';
import { GolfSim, type Club } from '../sim/GolfSim';
import { remixHole, shuffleRound } from '../sim/HoleRemixer';
import {
  computeHoleFingerprint,
  type GeneratedHole,
  type HoleArchetype,
} from '../sim/HoleGenerator';
import { sampleSurface } from '../sim/terrain';
import type { DeskGolfMode } from '../vite-env';
import { BallView, type AimVisual } from '../view/BallView';
import { CameraRig } from '../view/CameraRig';
import { ConfettiPool } from '../view/ConfettiPool';
import { CourseView } from '../view/CourseView';
import { ClubView } from '../view/ClubView';
import { EnvironmentView } from '../view/EnvironmentView';
import { PbrTextureLibrary } from '../view/PbrTextures';
import {
  getThemeById,
  isThemeId,
  THEME_IDS,
  THEME_STORAGE_KEY,
  type ThemeDef,
  type ThemeId,
} from '../view/ThemeConfig';

type GolfState = 'aiming' | 'rolling' | 'holed';

interface HoleScoreEntry {
  strokes: number;
  stars: 0 | 1 | 2 | 3;
}

type PauseReason = 'user' | 'hidden' | 'blur' | 'contextlost';

const NEUTRAL_INPUT: AimInputState = {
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

function freshEntropySeed(): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    return crypto.getRandomValues(new Uint32Array(1))[0] >>> 0;
  }
  return (Date.now() ^ Math.imul((Math.random() * 0xffffffff) >>> 0, 2654435761)) >>> 0;
}

const ROUND_LENGTH = 9;
const ROUND_OPENER_KEY = 'desk-golf:v1:last-round-opener';

function isClassicUrlRequested(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return new URLSearchParams(window.location.search).get('mode') === 'classic';
  } catch {
    return false;
  }
}

function formatScoreTitle(strokes: number, par: number): string {
  if (strokes === 1) return 'Hole in One!';
  const diff = strokes - par;
  if (diff <= -2) return 'Eagle!';
  if (diff === -1) return 'Birdie!';
  if (diff === 0) return 'Par';
  if (diff === 1) return 'Bogey';
  if (diff === 2) return 'Double Bogey';
  return `+${diff}`;
}

function formatStars(stars: number): string {
  return '★'.repeat(stars) + '☆'.repeat(3 - stars);
}

function createThemePmrem(renderer: THREE.WebGLRenderer, theme: ThemeDef): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(theme.skyHorizon);
  const topLight = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: theme.sunColor, side: THREE.DoubleSide }),
  );
  topLight.position.y = 10;
  topLight.rotation.x = Math.PI / 2;
  envScene.add(topLight);

  const groundBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshBasicMaterial({ color: theme.hemiGround, side: THREE.DoubleSide }),
  );
  groundBounce.position.y = -6;
  groundBounce.rotation.x = Math.PI / 2;
  envScene.add(groundBounce);

  const rt = pmrem.fromScene(envScene, 0.04);
  disposeObject3D(envScene);
  pmrem.dispose();
  return rt.texture;
}

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly cameraRig: CameraRig;
  private readonly pbr: PbrTextureLibrary;
  private readonly pmremCache = new Map<ThemeId, THREE.Texture>();
  private readonly sunLight: THREE.DirectionalLight;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly fog: THREE.Fog;
  private readonly storage = new SafeStorage();
  private readonly progress = new ProgressStore(this.storage);
  private readonly soundFx: SoundFx;
  private readonly haptics: Haptics;
  private readonly adaptiveDpr: AdaptiveDpr;
  private readonly lifecycle: LifecyclePause;
  private readonly gestureGuards: GestureGuards;
  private readonly pauseReasons = new Set<PauseReason>();
  private loadingComplete = false;
  private readonly sim: GolfSim;
  private readonly envView: EnvironmentView;
  private readonly courseView: CourseView;
  private readonly ballView: BallView;
  private activeThemeId: ThemeId;
  private biomeTour = false;
  private readonly confetti = new ConfettiPool();
  private readonly ghostRecorder = new GhostRecorder();
  private readonly input: AimInput;
  private readonly loop: FixedLoop;
  private readonly resizeObserver: ResizeObserver;
  private readonly reducedMotion: boolean;
  private readonly hitPoint = new THREE.Vector3();

  // DOM HUD & overlays
  private readonly holeLabelEl = document.getElementById('hud-hole-label');
  private readonly parLabelEl = document.getElementById('hud-par-label');
  private readonly strokesEl = document.getElementById('hud-strokes');
  private readonly bankPillEl = document.getElementById('hud-bank-pill');
  private readonly bankEl = document.getElementById('hud-bank');
  private readonly nextRandomBtn = document.getElementById('btn-next-random') as HTMLButtonElement | null;
  private readonly cameraBtn = document.getElementById('btn-camera') as HTMLButtonElement | null;
  private readonly muteBtn = document.getElementById('btn-mute') as HTMLButtonElement | null;
  private readonly hapticsBtn = document.getElementById('btn-haptics') as HTMLButtonElement | null;
  private readonly modesBtn = document.getElementById('btn-modes') as HTMLButtonElement | null;
  private readonly restartBtn = document.getElementById('btn-restart') as HTMLButtonElement | null;
  private readonly scorecardBtn = document.getElementById('btn-scorecard') as HTMLButtonElement | null;
  private readonly inkToastEl = document.getElementById('ink-toast');
  private readonly aimCueEl = document.getElementById('aim-cue');
  private readonly completeOverlayEl = document.getElementById('hole-complete-overlay');
  private readonly completeEyebrowEl = document.getElementById('hole-complete-eyebrow');
  private readonly completeTitleEl = document.getElementById('hole-complete-title');
  private readonly completeStarsEl = document.getElementById('hole-complete-stars');
  private readonly completeSummaryEl = document.getElementById('hole-complete-summary');
  private readonly retryBtn = document.getElementById('btn-retry') as HTMLButtonElement | null;
  private readonly nextHoleBtn = document.getElementById('btn-next-hole') as HTMLButtonElement | null;
  private readonly modesOverlayEl = document.getElementById('modes-overlay');
  private readonly modesCloseBtn = document.getElementById('btn-modes-close') as HTMLButtonElement | null;
  private readonly modeInfiniteBtn = document.getElementById('btn-mode-infinite') as HTMLButtonElement | null;
  private readonly modeCourseBtn = document.getElementById('btn-mode-course') as HTMLButtonElement | null;
  private readonly modeSurvivalBtn = document.getElementById('btn-mode-survival') as HTMLButtonElement | null;
  private readonly modeDailyBtn = document.getElementById('btn-mode-daily') as HTMLButtonElement | null;
  private readonly biomeTourBtn = document.getElementById('btn-biome-tour') as HTMLButtonElement | null;
  private readonly themeBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-id]'));
  private readonly survivalPbLabelEl = document.getElementById('survival-pb-label');
  private readonly dailyStatusLabelEl = document.getElementById('daily-status-label');
  private readonly survivalOverOverlayEl = document.getElementById('survival-over-overlay');
  private readonly survivalOverSummaryEl = document.getElementById('survival-over-summary');
  private readonly survivalRetryBtn = document.getElementById('btn-survival-retry') as HTMLButtonElement | null;
  private readonly survivalCourseBtn = document.getElementById('btn-survival-course') as HTMLButtonElement | null;
  private readonly scorecardOverlayEl = document.getElementById('scorecard-overlay');
  private readonly scorecardCloseBtn = document.getElementById(
    'btn-scorecard-close',
  ) as HTMLButtonElement | null;
  private readonly scorecardBodyEl = document.getElementById('scorecard-body');
  private readonly scorecardTotalParEl = document.getElementById('scorecard-total-par');
  private readonly scorecardTotalStrokesEl = document.getElementById('scorecard-total-strokes');
  private readonly scorecardTotalStarsEl = document.getElementById('scorecard-total-stars');
  private readonly playAgainBtn = document.getElementById('btn-play-again') as HTMLButtonElement | null;

  private mode: DeskGolfMode = 'infinite';
  private club: Club = 'putter';
  private orbitHold: -1 | 0 | 1 = 0;
  private readonly clubView = new ClubView();
  /** The current random round: nine holes that have never existed before. */
  private roundHoles: Array<GeneratedHole | null> = Array(ROUND_LENGTH).fill(null);
  private roundScores: Array<HoleScoreEntry | null> = Array(ROUND_LENGTH).fill(null);
  private roundOrder: number[] = [];
  private nextDealt: { slot: number; hole: GeneratedHole } | null = null;
  private runSeed = freshEntropySeed();
  private infiniteHoleNumber = 1;
  private activeGenerated: GeneratedHole | null = null;
  private activeHoleDef: HoleDef = HOLES[0];
  private holeIndex = 0;
  private holeScores: Array<HoleScoreEntry | null> = HOLES.map(() => null);
  private scorecardOpen = false;
  private modesOpen = false;
  private survivalBank: number = PHYSICS.survivalStartBank;
  private survivalCleared = 0;
  private survivalGameOver = false;
  private dailyDateKey = getUtcDateKey(Date.now());
  private dailyLocked = false;
  private activeGhostFrames: readonly number[] | null = null;
  private ghostPlaybackTime = 0;
  private slowMoTimer = 0;
  private timeScale = 1;
  private cueDismissed = false;

  private state: GolfState = 'aiming';
  private strokes = 0;
  private lastInkCount = 0;
  private inkToastTimer = 0;
  private lastInput: AimInputState = { ...NEUTRAL_INPUT };
  private lastAim: AimVisual | null = null;
  private renderedBallX: number = HOLES[0].tee.x;
  private renderedBallY = 1.6;
  private renderedBallZ: number = HOLES[0].tee.z;
  private pausedForScreenshot = false;
  private frame = 0;
  private elapsed = 0;
  private fixedSteps = 0;
  private disposed = false;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.renderer = createRenderer(canvas, {
      toneMapping: THREE.NeutralToneMapping,
      toneMappingExposure: 1.0,
      shadows: true,
    });
    this.renderer.shadowMap.type = THREE.PCFShadowMap;

    const storedTheme = this.storage.getJson<string>(THEME_STORAGE_KEY, 'pine-valley');
    this.activeThemeId = isThemeId(storedTheme) ? storedTheme : 'pine-valley';
    const initialTheme = getThemeById(this.activeThemeId);

    this.soundFx = new SoundFx(this.storage);
    this.soundFx.setThemeAmbience(this.activeThemeId);
    this.haptics = new Haptics({
      storage: this.storage,
      storageKey: 'desk-golf:v1:haptics',
    });
    const maxDpr = typeof window !== 'undefined' ? Math.min(2, window.devicePixelRatio || 1) : 1;
    this.adaptiveDpr = new AdaptiveDpr({ maxDpr, minDpr: 1 });
    this.gestureGuards = new GestureGuards(canvas);
    this.lifecycle = new LifecyclePause({
      onPause: (reason) => this.addPauseReason(reason),
      onResume: (reason) => {
        if (reason === 'blur' && typeof document !== 'undefined' && !document.hidden) {
          this.removePauseReason('blur');
        } else if (reason === 'hidden') {
          this.removePauseReason('hidden');
        }
      },
    });

    this.pbr = new PbrTextureLibrary(this.renderer);
    const initialBundle = this.pbr.getThemeBundle(initialTheme);

    this.scene.background = new THREE.Color(initialTheme.skyHorizon);
    this.fog = new THREE.Fog(initialTheme.fogColor, initialTheme.fogNear, initialTheme.fogFar);
    this.scene.fog = this.fog;
    this.scene.environment = this.getOrCreatePmrem(initialTheme);
    this.scene.environmentIntensity = 0.32; // reflections only; the lamp does the lighting

    this.camera = new THREE.PerspectiveCamera(CAMERA.fov, 1, CAMERA.near, CAMERA.far);
    this.cameraRig = new CameraRig(this.camera, this.reducedMotion);

    this.mode = isClassicUrlRequested() ? 'course' : 'infinite';
    this.runSeed = freshEntropySeed();
    if (this.mode === 'infinite') {
      this.dealHole();
    } else {
      this.activeGenerated = null;
      this.activeHoleDef = HOLES[0];
    }

    this.sim = new GolfSim(PHYSICS, this.activeHoleDef);
    this.envView = new EnvironmentView(initialTheme, initialBundle);
    this.courseView = new CourseView(this.activeHoleDef, initialTheme, initialBundle);
    this.renderer.initTexture(initialBundle.water); // otherwise the first water hole hitches
    this.ballView = new BallView(this.pbr.ballDimpleBump, this.reducedMotion);

    this.scene.add(this.envView.group);
    this.scene.add(this.courseView.group);
    this.scene.add(this.ballView.group);
    this.scene.add(this.confetti.mesh);

    this.hemiLight = new THREE.HemisphereLight(
      initialTheme.hemiSky,
      initialTheme.hemiGround,
      initialTheme.hemiIntensity,
    );
    this.scene.add(this.hemiLight);

    const isMobileViewport = typeof window !== 'undefined' && window.innerWidth <= 900;
    const shadowSize = isMobileViewport ? 1024 : 2048;
    this.sunLight = new THREE.DirectionalLight(initialTheme.sunColor, initialTheme.sunIntensity);
    this.sunLight.position.set(12, 15, -7); // from the lamp's corner, so shadows fall towards the player
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(shadowSize, shadowSize);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 42;
    this.sunLight.shadow.camera.left = -14;
    this.sunLight.shadow.camera.right = 14;
    this.sunLight.shadow.camera.top = 13;
    this.sunLight.shadow.camera.bottom = -13;
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.025;
    this.scene.add(this.sunLight);
    // Cool window light from the player's side keeps the near faces of the course readable
    const windowFill = new THREE.DirectionalLight('#cfe0ff', 0.75);
    windowFill.position.set(-6, 5, 14);
    this.scene.add(windowFill);
    this.scene.add(this.clubView.group);

    this.input = new AimInput(
      canvas,
      () =>
        this.scorecardOpen ||
        this.modesOpen ||
        this.survivalGameOver ||
        this.sim.sinking ||
        this.sim.holed ||
        this.dailyLocked,
    );

    this.bindUiControls();

    this.loop = new FixedLoop(
      (fixedDt) => this.fixedUpdate(fixedDt),
      (alpha, rawDt) => this.render(alpha, rawDt),
      {
        fixedHz: PHYSICS.fixedHz,
        maxFrameDeltaSeconds: PHYSICS.maxFrameDeltaSeconds,
        maxSubSteps: PHYSICS.maxSubSteps,
      },
    );

    this.handleResize();
    this.cameraRig.onHoleLoaded(this.activeHoleDef, true);
    this.activeGhostFrames =
      this.mode === 'course' ? this.progress.getGhost(this.activeHoleDef.id) : null;
    this.renderedBallX = this.sim.x;
    this.renderedBallY = this.sim.y;
    this.renderedBallZ = this.sim.z;
    this.ballView.resetTo(this.sim.x, this.sim.y, this.sim.z);
    this.syncHud();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(canvas);
    window.addEventListener('resize', this.handleResize);
    window.addEventListener('orientationchange', this.handleResize);
    window.addEventListener('focus', this.onWindowFocus);
    canvas.addEventListener('webglcontextlost', this.onContextLost);
    canvas.addEventListener('webglcontextrestored', this.onContextRestored);

    this.loadingComplete = true;
    this.syncSettingsUi();
    this.installTestHooks();
    this.publishDiagnostics();
  }

  private get currentHole(): HoleDef {
    return this.activeHoleDef;
  }

  start(): void {
    this.loop.start();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.loop.stop();
    this.resizeObserver.disconnect();
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('orientationchange', this.handleResize);
    window.removeEventListener('focus', this.onWindowFocus);
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.onContextRestored);
    this.lifecycle.dispose();
    this.gestureGuards.dispose();
    this.soundFx.dispose();
    this.input.dispose();
    this.envView.dispose();
    this.courseView.dispose();
    this.ballView.dispose();
    this.pbr.dispose();
    for (const tex of this.pmremCache.values()) tex.dispose();
    this.pmremCache.clear();
    disposeObject3D(this.scene);
    this.renderer.dispose();
    delete window.__THREE_GAME_TEST_HOOKS__;
    delete window.__THREE_GAME_DIAGNOSTICS__;
  }

  private bindUiControls(): void {
    this.nextRandomBtn?.addEventListener('click', () => {
      this.nextRandomBtn?.blur();
      this.soundFx.playUiClick();
      this.nextRandomHole(true); // the dice deals a whole new round
    });
    // Hold to turn the camera: the phone version of right-drag on a PC
    for (const [id, dir] of [['btn-orbit-left', -1], ['btn-orbit-right', 1]] as const) {
      const btn = document.getElementById(id);
      if (!btn) continue;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.orbitHold = dir;
        try { btn.setPointerCapture(e.pointerId); } catch { /* synthetic events */ }
      });
      for (const end of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
        btn.addEventListener(end, () => { if (this.orbitHold === dir) this.orbitHold = 0; });
      }
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    const clubBtn = document.getElementById('btn-club');
    clubBtn?.addEventListener('click', () => {
      clubBtn.blur();
      this.soundFx.playUiClick();
      this.setClub(this.club === 'putter' ? 'chip' : 'putter');
    });
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyC' && !e.repeat) this.setClub(this.club === 'putter' ? 'chip' : 'putter');
    });
    this.cameraBtn?.addEventListener('click', () => {
      this.cameraBtn?.blur();
      this.soundFx.playUiClick();
      this.toggleCamera();
    });
    this.muteBtn?.addEventListener('click', () => {
      this.muteBtn?.blur();
      this.soundFx.toggleMute();
      this.syncSettingsUi();
    });
    this.hapticsBtn?.addEventListener('click', () => {
      this.hapticsBtn?.blur();
      const next = this.haptics.toggle();
      if (next) this.haptics.vibrate(12);
      this.soundFx.playUiClick();
      this.syncSettingsUi();
    });
    this.modesBtn?.addEventListener('click', () => {
      this.modesBtn?.blur();
      this.setModesOpen(!this.modesOpen);
    });
    this.modesCloseBtn?.addEventListener('click', () => {
      this.modesCloseBtn?.blur();
      this.setModesOpen(false);
    });
    this.modeInfiniteBtn?.addEventListener('click', () => {
      this.modeInfiniteBtn?.blur();
      this.startMode('infinite');
    });
    this.modeCourseBtn?.addEventListener('click', () => {
      this.modeCourseBtn?.blur();
      this.startMode('course');
    });
    this.modeSurvivalBtn?.addEventListener('click', () => {
      this.modeSurvivalBtn?.blur();
      this.startMode('survival');
    });
    this.modeDailyBtn?.addEventListener('click', () => {
      this.modeDailyBtn?.blur();
      this.startMode('daily');
    });
    this.biomeTourBtn?.addEventListener('click', () => {
      this.biomeTourBtn?.blur();
      this.biomeTour = !this.biomeTour;
      if (this.biomeTour) {
        const tourIdx = Math.floor(this.holeIndex / 3) % THEME_IDS.length;
        this.applyTheme(THEME_IDS[tourIdx], false);
      }
      this.syncThemeUi();
    });
    for (const btn of this.themeBtns) {
      btn.addEventListener('click', () => {
        btn.blur();
        const tid = btn.dataset.themeId;
        if (isThemeId(tid)) {
          this.biomeTour = false;
          this.applyTheme(tid, true);
        }
      });
    }
    this.syncThemeUi();
    this.survivalRetryBtn?.addEventListener('click', () => {
      this.survivalRetryBtn?.blur();
      this.startMode('survival');
    });
    this.survivalCourseBtn?.addEventListener('click', () => {
      this.survivalCourseBtn?.blur();
      this.startMode('course');
    });
    this.restartBtn?.addEventListener('click', () => {
      this.restartBtn?.blur();
      if (this.mode === 'survival' && this.survivalGameOver) {
        this.startMode('survival');
      } else if (!this.dailyLocked) {
        this.restartHole();
      }
    });
    this.scorecardBtn?.addEventListener('click', () => {
      this.scorecardBtn?.blur();
      this.setScorecardOpen(!this.scorecardOpen);
    });
    this.retryBtn?.addEventListener('click', () => {
      this.retryBtn?.blur();
      if (this.mode === 'course') {
        this.restartHole();
      }
    });
    this.nextHoleBtn?.addEventListener('click', () => {
      this.nextHoleBtn?.blur();
      this.advanceFromComplete();
    });
    this.scorecardCloseBtn?.addEventListener('click', () => {
      this.scorecardCloseBtn?.blur();
      this.setScorecardOpen(false);
    });
    this.playAgainBtn?.addEventListener('click', () => {
      this.playAgainBtn?.blur();
      this.playAgain();
    });
  }

  private getOrCreatePmrem(theme: ThemeDef): THREE.Texture {
    let tex = this.pmremCache.get(theme.id);
    if (!tex) {
      tex = createThemePmrem(this.renderer, theme);
      this.pmremCache.set(theme.id, tex);
    }
    return tex;
  }

  private applyTheme(id: ThemeId, persist = true): void {
    this.activeThemeId = id;
    if (persist) {
      this.storage.setJson(THEME_STORAGE_KEY, id);
    }
    const theme = getThemeById(id);
    const bundle = this.pbr.getThemeBundle(theme);
    this.scene.background = new THREE.Color(theme.skyHorizon);
    this.fog.color.set(theme.fogColor);
    this.fog.near = theme.fogNear;
    this.fog.far = theme.fogFar;
    this.scene.environment = this.getOrCreatePmrem(theme);
    this.hemiLight.color.set(theme.hemiSky);
    this.hemiLight.groundColor.set(theme.hemiGround);
    this.hemiLight.intensity = theme.hemiIntensity;
    this.sunLight.color.set(theme.sunColor);
    this.sunLight.intensity = theme.sunIntensity;
    this.envView.applyTheme(theme, bundle);
    this.courseView.applyTheme(theme, bundle);
    this.renderer.initTexture(bundle.water);
    this.soundFx.setThemeAmbience(id);
    this.syncThemeUi();
  }

  private syncThemeUi(): void {
    for (const btn of this.themeBtns) {
      btn.classList.toggle('active', btn.dataset.themeId === this.activeThemeId);
    }
    if (this.biomeTourBtn) {
      this.biomeTourBtn.classList.toggle('active', this.biomeTour);
      this.biomeTourBtn.textContent = this.biomeTour ? 'Desk Tour: On' : 'Desk Tour: Off';
    }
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
    this.adaptiveDpr.setSuspended(paused);
    if (paused) {
      this.loop.pause();
      this.soundFx.updateRollAudio(0, 'fairway', false, true);
    } else {
      this.loop.resume();
    }
  }

  private syncSettingsUi(): void {
    const muted = this.soundFx.isMuted();
    if (this.muteBtn) {
      this.muteBtn.textContent = muted ? '🔇' : '🔊';
      this.muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    }
    const hapticsOn = this.haptics.isEnabled();
    if (this.hapticsBtn) {
      this.hapticsBtn.textContent = hapticsOn ? 'Haptics: On' : 'Haptics: Off';
      this.hapticsBtn.classList.toggle('active', hapticsOn);
    }
  }

  private readonly onWindowFocus = () => {
    if (typeof document !== 'undefined' && !document.hidden) {
      this.removePauseReason('blur');
    }
  };

  private readonly onContextLost = (e: Event) => {
    e.preventDefault();
    this.addPauseReason('contextlost');
  };

  private readonly onContextRestored = () => {
    this.removePauseReason('contextlost');
    this.handleResize();
  };

  private readonly handleResize = (): void => {
    const width = Math.max(1, this.canvas.clientWidth);
    const height = Math.max(1, this.canvas.clientHeight);
    resizeRenderer(this.renderer, this.adaptiveDpr.getMaxDpr());
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  };

  private toggleCamera(): 'follow' | 'overview' {
    const mode = this.cameraRig.toggleMode();
    if (this.cameraBtn) {
      this.cameraBtn.textContent = mode === 'overview' ? 'Follow' : 'Overview';
    }
    return mode;
  }

  private resetSlowMo(): void {
    this.slowMoTimer = 0;
    this.timeScale = 1;
  }

  private fixedUpdate(dt: number): void {
    this.lastInput = this.input.sample();

    if (!this.pausedForScreenshot) {
      if (this.lastInput.aiming) {
        this.cameraRig.clearShake();
      }
      if (this.lastInput.anyInteraction) {
        this.cameraRig.skipIntro();
        if (typeof document !== 'undefined' && !document.hidden) {
          this.removePauseReason('blur');
        }
      }
      if (this.lastInput.orbitDeltaX !== 0) {
        this.cameraRig.applyOrbit(this.lastInput.orbitDeltaX);
      }
      if (this.orbitHold !== 0) {
        // About 80 degrees a second, the same as a brisk right-drag
        this.cameraRig.applyOrbit(this.orbitHold * 255 * dt);
      }
      if (this.lastInput.cameraTogglePressed) {
        this.toggleCamera();
      }
      if (this.lastInput.muteTogglePressed) {
        this.soundFx.toggleMute();
        this.syncSettingsUi();
      }
      if (this.lastInput.menuTogglePressed) {
        this.setModesOpen(!this.modesOpen);
      }

      if (this.slowMoTimer > 0) {
        this.slowMoTimer = Math.max(0, this.slowMoTimer - dt);
        if (this.slowMoTimer <= 0) {
          this.timeScale = 1;
        }
      }

      const simDt = dt * this.timeScale;

      if (this.inkToastTimer > 0) {
        this.inkToastTimer = Math.max(0, this.inkToastTimer - dt);
        if (this.inkToastTimer <= 0) {
          this.inkToastEl?.classList.add('hidden');
        }
      }

      if (this.lastInput.restartPressed) {
        if (this.scorecardOpen) {
          this.setScorecardOpen(false);
        } else if (this.modesOpen) {
          this.setModesOpen(false);
        } else if (this.mode === 'survival' && this.survivalGameOver) {
          this.startMode('survival');
        } else if (!this.dailyLocked) {
          this.restartHole();
        }
      } else if (
        this.lastInput.nextPressed &&
        this.state === 'holed' &&
        !this.scorecardOpen &&
        !this.modesOpen &&
        !this.dailyLocked
      ) {
        this.advanceFromComplete();
      }

      const modalOpen = this.scorecardOpen || this.modesOpen || this.survivalGameOver || this.dailyLocked;
      if (!modalOpen && this.state === 'aiming' && this.lastInput.released) {
        const shot = this.resolveAim(
          this.lastInput.startX,
          this.lastInput.startY,
          this.lastInput.currentX,
          this.lastInput.currentY,
        );
        if (shot && !shot.inDeadZone) {
          const speed = shot.pullFraction * PHYSICS.maxLaunchSpeed;
          this.sim.shoot(shot.dirX, shot.dirZ, speed, this.club);
          this.clubView.strike();
          this.soundFx.playPutt(shot.pullFraction, this.sim.x);
          this.soundFx.resetAimTick();
          this.strokes += 1;
          if (!this.cueDismissed) {
            this.cueDismissed = true;
            this.aimCueEl?.classList.add('hidden');
          }
          if (this.mode === 'survival') {
            this.survivalBank = Math.max(0, this.survivalBank - 1);
          }
          this.syncHud();
        }
      }

      const wasCaptured = this.sim.sinking || this.sim.holed;
      this.sim.step(simDt);

      // Audio, squash, shake & tactile impact cues from GolfSim
      if (this.sim.lastImpactKind === 'wall') {
        this.soundFx.playWallBounce(this.sim.lastImpactSpeed, this.activeThemeId, this.sim.x);
        this.ballView.triggerImpactSquash(
          this.sim.lastImpactNx,
          this.sim.lastImpactNz,
          this.sim.lastImpactSpeed,
        );
        if (this.sim.lastImpactSpeed > 7.5) {
          this.haptics.vibrate(14);
          this.cameraRig.addTrauma(Math.min(0.65, (this.sim.lastImpactSpeed - 6.0) / 10));
        }
      } else if (this.sim.lastImpactKind === 'bumper') {
        this.soundFx.playMugBounce(this.sim.lastImpactSpeed, this.sim.x);
        this.ballView.triggerImpactSquash(
          this.sim.lastImpactNx,
          this.sim.lastImpactNz,
          this.sim.lastImpactSpeed,
        );
        if (this.sim.lastImpactSpeed > 6.5) this.haptics.vibrate(14);
        if (this.sim.lastImpactSpeed > 7.5) {
          this.cameraRig.addTrauma(Math.min(0.7, (this.sim.lastImpactSpeed - 5.5) / 10));
        }
      } else if (this.sim.lastImpactKind === 'gate') {
        this.soundFx.playGateBounce(this.sim.lastImpactSpeed, this.sim.x);
        this.ballView.triggerImpactSquash(
          this.sim.lastImpactNx,
          this.sim.lastImpactNz,
          this.sim.lastImpactSpeed,
        );
        if (this.sim.lastImpactSpeed > 6.5) this.haptics.vibrate(12);
        if (this.sim.lastImpactSpeed > 7.5) {
          this.cameraRig.addTrauma(Math.min(0.6, (this.sim.lastImpactSpeed - 6.0) / 10));
        }
      } else if (this.sim.lastImpactKind === 'boost') {
        this.soundFx.playBoost(this.sim.x);
        this.haptics.vibrate(16);
      } else if (this.sim.lastImpactKind === 'ink') {
        this.soundFx.playInkSplash(this.sim.x);
        this.ballView.clearTrail();
        this.haptics.vibrate([20, 30, 15]);
      }
      if (this.sim.landingImpactSpeed > 1.2) {
        this.soundFx.playDropLand(this.sim.landingImpactSpeed, this.sim.x);
        this.ballView.triggerImpactSquash(0, 0, this.sim.landingImpactSpeed);
      }
      if (this.sim.cupRattleJustTriggered) {
        this.soundFx.playCupRattle(this.currentHole.cup.x);
      }
      this.soundFx.updateRollAudio(
        this.sim.speed,
        this.sim.currentSurfaceKind,
        this.sim.grounded,
        this.pauseReasons.size > 0,
      );

      this.ghostRecorder.recordStep(simDt, this.sim.x, this.sim.z, this.sim.moving);
      if (this.activeGhostFrames && !this.sim.holed && !this.sim.sinking) {
        this.ghostPlaybackTime += simDt;
      }

      // Apply ink penalty via delta so penalties can never be dropped or double-counted
      const inkDelta = this.sim.inkHazardCount - this.lastInkCount;
      if (inkDelta > 0) {
        this.strokes += inkDelta;
        if (this.mode === 'survival') {
          this.survivalBank = Math.max(0, this.survivalBank - inkDelta);
        }
        this.lastInkCount = this.sim.inkHazardCount;
        this.inkToastTimer = 1.4;
        if (this.inkToastEl) this.inkToastEl.textContent = this.sim.lastHazard === 'out' ? 'Out of bounds! +1' : 'In the water! +1';
        this.inkToastEl?.classList.remove('hidden');
        this.syncHud();
      }

      if (this.sim.sinking || this.sim.holed) {
        this.state = 'holed';
        if (!wasCaptured) {
          this.onHoleCompleted();
        }
      } else if (this.sim.moving) {
        this.state = 'rolling';
      } else {
        this.state = 'aiming';
        if (this.mode === 'survival' && this.survivalBank <= 0 && !this.survivalGameOver) {
          this.triggerSurvivalGameOver();
        }
      }
    }

    this.fixedSteps += 1;
    this.elapsed += dt;
  }

  private onHoleCompleted(): void {
    this.input.clear();
    const h = this.currentHole;
    const stars = computeStars(this.strokes, h.par);
    this.soundFx.playCupDrop(this.strokes, h.par, h.cup.x);
    this.haptics.vibrate([12, 24, 28]);

    if (this.strokes === 1) {
      this.confetti.trigger(h.cup.x, h.cup.z);
      if (!this.reducedMotion) {
        this.slowMoTimer = PHYSICS.holeInOneSlowMoSeconds;
        this.timeScale = PHYSICS.holeInOneSlowMoScale;
      }
    }

    if (this.mode === 'infinite') {
      this.roundScores[this.infiniteHoleNumber - 1] = { strokes: this.strokes, stars };
    } else if (this.mode === 'course') {
      this.holeScores[this.holeIndex] = { strokes: this.strokes, stars };
      this.progress.recordCourseHole(h.id, this.strokes, stars);
      this.progress.saveGhostIfBest(h.id, this.strokes, this.ghostRecorder.getFrames());
    } else if (this.mode === 'survival') {
      this.survivalCleared += 1;
      const bonus = this.strokes === 1 ? PHYSICS.survivalAceBonus : PHYSICS.survivalClearBonus;
      this.survivalBank += bonus;
      this.progress.recordSurvivalClear(this.survivalCleared);
    } else if (this.mode === 'daily') {
      this.progress.recordDailyResult(this.dailyDateKey, h.id, this.strokes, stars);
      this.dailyLocked = true;
    }

    this.showHoleCompleteOverlay(stars);
    this.syncHud();
  }

  private triggerSurvivalGameOver(): void {
    this.survivalGameOver = true;
    this.input.clear();
    const best = this.progress.recordSurvivalClear(this.survivalCleared);
    if (this.survivalOverSummaryEl) {
      this.survivalOverSummaryEl.textContent = `Holes Cleared: ${this.survivalCleared} · Best: ${best}`;
    }
    this.survivalOverOverlayEl?.classList.remove('hidden');
  }

  private showHoleCompleteOverlay(stars: 0 | 1 | 2 | 3): void {
    const h = this.currentHole;
    if (this.completeEyebrowEl) {
      this.completeEyebrowEl.textContent = `Hole ${this.mode === 'infinite' ? this.infiniteHoleNumber : this.holeIndex + 1} · ${h.name}`;
    }
    if (this.completeTitleEl) {
      this.completeTitleEl.textContent = formatScoreTitle(this.strokes, h.par);
    }
    if (this.completeStarsEl) {
      this.completeStarsEl.textContent = formatStars(stars);
    }
    if (this.completeSummaryEl) {
      if (this.mode === 'survival') {
        const bonus = this.strokes === 1 ? PHYSICS.survivalAceBonus : PHYSICS.survivalClearBonus;
        this.completeSummaryEl.textContent = `Strokes: ${this.strokes} · Bank +${bonus} (${this.survivalBank} left)`;
      } else {
        this.completeSummaryEl.textContent = `Strokes: ${this.strokes} · Par: ${h.par}`;
      }
    }
    if (this.retryBtn) {
      this.retryBtn.style.display = this.mode === 'course' ? '' : 'none';
    }
    if (this.nextHoleBtn) {
      if (this.mode === 'survival') {
        this.nextHoleBtn.textContent = 'Next Hole';
      } else if (this.mode === 'infinite') {
        this.nextHoleBtn.textContent = this.infiniteHoleNumber < ROUND_LENGTH ? 'Next Hole' : 'Scorecard';
      } else if (this.mode === 'daily') {
        this.nextHoleBtn.textContent = 'Back to Course';
      } else {
        this.nextHoleBtn.textContent = this.holeIndex + 1 < HOLES.length ? 'Next Hole' : 'Scorecard';
      }
    }
    this.completeOverlayEl?.classList.remove('hidden');
  }

  private hideHoleCompleteOverlay(): void {
    this.completeOverlayEl?.classList.add('hidden');
  }

  private advanceFromComplete(): void {
    this.resetSlowMo();
    this.hideHoleCompleteOverlay();
    if (this.mode === 'infinite') {
      if (this.infiniteHoleNumber < ROUND_LENGTH) this.nextRandomHole(false);
      else this.setScorecardOpen(true);
    } else if (this.mode === 'survival') {
      this.loadHole((this.holeIndex + 1) % HOLES.length);
    } else if (this.mode === 'daily') {
      this.startMode('course');
    } else if (this.holeIndex + 1 < HOLES.length) {
      this.loadHole(this.holeIndex + 1);
    } else {
      this.setScorecardOpen(true);
    }
  }

  /**
   * Deals the next hole of the round from a fresh cryptographic seed. The generator only returns
   * holes its solver can finish within par. Redrawing keeps a round varied: never the same kind of
   * hole twice in a row, and at most two of a kind in nine.
   */
  private dealHole(): void {
    const n = this.infiniteHoleNumber - 1;
    if (n === 0) {
      // A new round: crypto-shuffled order of the nine designed holes
      this.roundHoles.fill(null);
      this.roundScores.fill(null);
      const last = this.storage.getJson<number>(ROUND_OPENER_KEY, -1);
      this.roundOrder = shuffleRound(freshEntropySeed(), last);
      this.storage.setJson(ROUND_OPENER_KEY, this.roundOrder[0]);
      this.nextDealt = null;
    }
    const pick = this.nextDealt?.slot === n ? this.nextDealt.hole : remixHole(freshEntropySeed(), n, this.roundOrder);
    this.nextDealt = null;
    this.runSeed = pick.seed;
    this.activeGenerated = pick;
    this.roundHoles[n] = pick;
    this.activeHoleDef = pick.hole;
    // Remix the next hole while this one is being played, so Next Hole never waits on the solver
    if (n + 1 < ROUND_LENGTH) {
      const slot = n + 1;
      const order = this.roundOrder;
      setTimeout(() => {
        if (this.roundOrder === order && this.infiniteHoleNumber - 1 === slot - 1) {
          this.nextDealt = { slot, hole: remixHole(freshEntropySeed(), slot, order) };
        }
      }, 1200);
    }
  }

  nextRandomHole(resetNumber = false): void {
    this.resetSlowMo();
    this.mode = 'infinite';
    this.infiniteHoleNumber = resetNumber || this.infiniteHoleNumber >= ROUND_LENGTH ? 1 : this.infiniteHoleNumber + 1;
    this.dealHole();
    this.loadActiveHole(true);
  }

  private loadActiveHole(immediateCamera = false): void {
    const h = this.activeHoleDef;
    this.sim.setHole(h);
    this.courseView.buildHole(h);
    this.cameraRig.onHoleLoaded(h, immediateCamera);
    this.confetti.reset();
    this.ghostRecorder.reset();
    this.activeGhostFrames = this.mode === 'course' ? this.progress.getGhost(h.id) : null;
    this.ghostPlaybackTime = 0;
    this.strokes = 0;
    this.lastInkCount = 0;
    this.inkToastTimer = 0;
    this.inkToastEl?.classList.add('hidden');
    this.state = 'aiming';
    this.lastAim = null;
    this.input.clear();
    this.lastInput = { ...NEUTRAL_INPUT };
    this.hideHoleCompleteOverlay();
    this.setScorecardOpen(false);
    this.renderedBallX = this.sim.x;
    this.renderedBallY = this.sim.y;
    this.renderedBallZ = this.sim.z;
    this.ballView.resetTo(this.sim.x, this.sim.y, this.sim.z);
    this.syncHud();
  }

  startMode(mode: DeskGolfMode, dateKeyOverride?: string): void {
    this.resetSlowMo();
    this.mode = mode;
    this.setModesOpen(false);
    this.setScorecardOpen(false);
    this.survivalOverOverlayEl?.classList.add('hidden');
    this.survivalGameOver = false;
    this.dailyLocked = false;

    if (mode === 'infinite') {
      this.infiniteHoleNumber = 1;
      this.dealHole();
      this.loadActiveHole(true);
    } else if (mode === 'survival') {
      this.survivalBank = PHYSICS.survivalStartBank;
      this.survivalCleared = 0;
      this.loadHole(0);
    } else if (mode === 'daily') {
      this.dailyDateKey = dateKeyOverride ?? getUtcDateKey(Date.now());
      const dailyIdx = pickDailyHoleIndex(this.dailyDateKey, HOLES.length);
      this.loadHole(dailyIdx);
      const existing = this.progress.getDailyResult(this.dailyDateKey);
      if (existing) {
        this.dailyLocked = true;
        this.strokes = existing.strokes;
        this.showHoleCompleteOverlay(existing.stars);
      }
    } else {
      this.holeScores = HOLES.map(() => null);
      this.loadHole(0);
    }
    this.syncHud();
  }

  private loadHole(index: number): void {
    this.resetSlowMo();
    const clamped = Math.max(0, Math.min(HOLES.length - 1, Math.floor(index)));
    this.holeIndex = clamped;
    this.activeGenerated = null;
    this.activeHoleDef = HOLES[clamped];
    const h = this.activeHoleDef;
    this.sim.setHole(h);
    if (this.biomeTour) {
      const tourTheme = THEME_IDS[Math.floor(clamped / 3) % THEME_IDS.length];
      if (tourTheme !== this.activeThemeId) {
        this.applyTheme(tourTheme, false);
      }
    }
    this.courseView.buildHole(h);
    this.cameraRig.onHoleLoaded(h, false);
    this.confetti.reset();
    this.ghostRecorder.reset();
    this.activeGhostFrames = this.mode === 'course' ? this.progress.getGhost(h.id) : null;
    this.ghostPlaybackTime = 0;
    this.strokes = 0;
    this.lastInkCount = 0;
    this.inkToastTimer = 0;
    this.inkToastEl?.classList.add('hidden');
    this.state = 'aiming';
    this.lastAim = null;
    this.input.clear();
    this.lastInput = { ...NEUTRAL_INPUT };
    this.hideHoleCompleteOverlay();
    this.setScorecardOpen(false);
    this.renderedBallX = this.sim.x;
    this.renderedBallY = this.sim.y;
    this.renderedBallZ = this.sim.z;
    this.ballView.resetTo(this.sim.x, this.sim.y, this.sim.z);
    this.syncHud();
  }

  private restartHole(): void {
    this.resetSlowMo();
    this.sim.reset();
    if (this.mode === 'course') {
      this.holeScores[this.holeIndex] = null;
      this.activeGhostFrames = this.progress.getGhost(this.currentHole.id);
    }
    this.confetti.reset();
    this.ghostRecorder.reset();
    this.ghostPlaybackTime = 0;
    this.strokes = 0;
    this.lastInkCount = 0;
    this.inkToastTimer = 0;
    this.inkToastEl?.classList.add('hidden');
    this.state = 'aiming';
    this.lastAim = null;
    this.input.clear();
    this.lastInput = { ...NEUTRAL_INPUT };
    this.hideHoleCompleteOverlay();
    this.renderedBallX = this.sim.x;
    this.renderedBallY = this.sim.y;
    this.renderedBallZ = this.sim.z;
    this.ballView.resetTo(this.sim.x, this.sim.y, this.sim.z);
    this.syncHud();
  }

  private playAgain(): void {
    this.startMode(this.mode === 'infinite' ? 'infinite' : 'course');
  }

  private setClub(club: Club): void {
    this.club = club;
    const btn = document.getElementById('btn-club');
    if (btn) {
      btn.dataset.club = club;
      btn.setAttribute('aria-label', club === 'chip' ? 'Club: chip. Switch to putter' : 'Club: putter. Switch to chip');
      btn.querySelector('span')!.textContent = club === 'chip' ? 'Chip' : 'Putt';
    }
    if (!this.cueDismissed && this.aimCueEl) {
      this.aimCueEl.textContent = club === 'chip' ? 'Drag back to chip over things' : 'Drag back anywhere to putt';
    }
  }

  private setModesOpen(open: boolean): void {
    this.modesOpen = open;
    if (open) {
      this.input.clear();
      this.setScorecardOpen(false);
      if (this.survivalPbLabelEl) {
        this.survivalPbLabelEl.textContent = `Best: ${this.progress.getSurvivalPb()}`;
      }
      if (this.dailyStatusLabelEl) {
        const res = this.progress.getDailyResult(this.dailyDateKey);
        this.dailyStatusLabelEl.textContent = res ? `${res.strokes} strokes (${res.stars}★)` : 'Unplayed';
      }
      this.modesOverlayEl?.classList.remove('hidden');
    } else {
      this.modesOverlayEl?.classList.add('hidden');
    }
  }

  private setScorecardOpen(open: boolean): void {
    this.scorecardOpen = open;
    if (open) {
      this.input.clear();
      this.modesOpen = false;
      this.modesOverlayEl?.classList.add('hidden');
      this.renderScorecard();
      this.scorecardOverlayEl?.classList.remove('hidden');
    } else {
      this.scorecardOverlayEl?.classList.add('hidden');
    }
  }

  private renderScorecard(): void {
    if (!this.scorecardBodyEl) return;
    this.scorecardBodyEl.innerHTML = '';

    let totalPar = 0;
    let totalStrokes = 0;
    let totalStars = 0;
    let anyCompleted = false;

    const random = this.mode === 'infinite';
    for (let i = 0; i < (random ? ROUND_LENGTH : HOLES.length); i++) {
      const h = random ? (this.roundHoles[i]?.hole ?? { name: 'Not dealt yet', par: 0 }) : HOLES[i];
      const entry = random ? this.roundScores[i] : this.holeScores[i];
      totalPar += h.par;

      const tr = document.createElement('tr');
      const tdHole = document.createElement('td');
      tdHole.textContent = `${i + 1}. ${h.name}`;
      const tdPar = document.createElement('td');
      tdPar.textContent = h.par ? String(h.par) : '—';
      const tdStrokes = document.createElement('td');
      const tdStars = document.createElement('td');

      if (entry) {
        anyCompleted = true;
        totalStrokes += entry.strokes;
        totalStars += entry.stars;
        tdStrokes.textContent = String(entry.strokes);
        tdStars.textContent = formatStars(entry.stars);
      } else {
        tdStrokes.textContent = '—';
        tdStars.textContent = '—';
      }

      tr.appendChild(tdHole);
      tr.appendChild(tdPar);
      tr.appendChild(tdStrokes);
      tr.appendChild(tdStars);
      this.scorecardBodyEl.appendChild(tr);
    }

    if (this.scorecardTotalParEl) {
      this.scorecardTotalParEl.textContent = String(totalPar);
    }
    if (this.scorecardTotalStrokesEl) {
      this.scorecardTotalStrokesEl.textContent = anyCompleted ? String(totalStrokes) : '—';
    }
    if (this.scorecardTotalStarsEl) {
      this.scorecardTotalStarsEl.textContent = anyCompleted ? `${totalStars} ★` : '—';
    }
  }

  private syncHud(): void {
    const h = this.currentHole;
    if (this.holeLabelEl) {
      const prefix =
        this.mode === 'infinite' && this.activeGenerated
          ? `Hole ${this.infiniteHoleNumber}/${ROUND_LENGTH}`
          : this.mode === 'survival'
            ? `Survival #${this.survivalCleared + 1}`
            : this.mode === 'daily'
              ? `Daily`
              : `Hole ${this.holeIndex + 1}/${HOLES.length}`;
      this.holeLabelEl.textContent = `${prefix} · ${h.name}`;
    }
    if (this.parLabelEl) {
      this.parLabelEl.textContent = `Par ${h.par}`;
    }
    if (this.strokesEl) {
      this.strokesEl.textContent = String(this.strokes);
    }
    if (this.bankPillEl && this.bankEl) {
      this.bankPillEl.classList.toggle('hidden', this.mode !== 'survival');
      this.bankEl.textContent = String(this.survivalBank);
    }
    if (this.cameraBtn) {
      this.cameraBtn.textContent = this.cameraRig.mode === 'overview' ? 'Follow' : 'Overview';
    }
  }

  private render(alpha: number, rawDt = 1 / 60): void {
    const ballX = THREE.MathUtils.lerp(this.sim.prevX, this.sim.x, alpha);
    const ballY = THREE.MathUtils.lerp(this.sim.prevY, this.sim.y, alpha);
    const ballZ = THREE.MathUtils.lerp(this.sim.prevZ, this.sim.z, alpha);
    this.renderedBallX = ballX;
    this.renderedBallY = ballY;
    this.renderedBallZ = ballZ;

    this.cameraRig.update(rawDt, ballX, ballY, ballZ, this.currentHole, Math.hypot(this.sim.vx, this.sim.vy, this.sim.vz));

    this.lastAim = this.computeAimVisual();
    const groundY = sampleSurface(this.currentHole, ballX, ballZ, ballY).y;
    this.ballView.update(
      ballX,
      ballY,
      ballZ,
      this.lastAim,
      this.sim.holed || this.sim.sinking,
      rawDt,
      this.sim.speed,
      groundY,
    );
    const ghostPos =
      this.activeGhostFrames && !this.sim.holed && !this.sim.sinking
        ? sampleGhost(this.activeGhostFrames, this.ghostPlaybackTime)
        : null;
    this.ballView.updateGhost(ghostPos);

    const drawn = this.lastAim && !this.lastAim.inDeadZone ? this.lastAim : null;
    this.clubView.update(
      rawDt,
      this.club,
      { x: ballX, y: ballY, z: ballZ },
      drawn ? { dirX: drawn.dirX, dirZ: drawn.dirZ, pull: drawn.pullFraction } : null,
    );
    this.envView.update(rawDt, this.reducedMotion);
    this.courseView.updateDynamicProps(this.sim.simTime, rawDt, ballX, ballZ, this.reducedMotion);
    this.confetti.update(rawDt);

    this.renderer.render(this.scene, this.camera);
    this.frame += 1;
    this.publishDiagnostics();
  }

  private computeAimVisual(): AimVisual | null {
    if (
      this.scorecardOpen ||
      this.modesOpen ||
      this.survivalGameOver ||
      this.dailyLocked ||
      this.state !== 'aiming' ||
      !this.lastInput.aiming
    ) {
      return null;
    }
    const shot = this.resolveAim(
      this.lastInput.startX,
      this.lastInput.startY,
      this.lastInput.currentX,
      this.lastInput.currentY,
    );
    if (!shot) return null;

    const dots = shot.inDeadZone
      ? undefined
      : this.sim.predictAimPath(shot.dirX, shot.dirZ, shot.pullFraction * PHYSICS.maxLaunchSpeed, 18, this.club);
    if (!shot.inDeadZone) {
      this.soundFx.playAimTick(shot.pullFraction);
    }

    return {
      active: true,
      inDeadZone: shot.inDeadZone,
      dirX: shot.dirX,
      dirZ: shot.dirZ,
      pullFraction: shot.pullFraction,
      landing: this.club === 'chip',
      dots,
    };
  }

  /**
   * Maps screen-space slingshot drag (dx, dy) into camera-aligned world XZ
   * direction & normalized pull fraction [0, 1].
   */
  private resolveAim(
    startX: number,
    startY: number,
    currentX: number,
    currentY: number,
  ): { dirX: number; dirZ: number; pullFraction: number; inDeadZone: boolean } | null {
    const dx = currentX - startX;
    const dy = currentY - startY;
    const pullPx = Math.hypot(dx, dy);
    if (pullPx < PHYSICS.aimDeadZonePx) {
      return { dirX: 0, dirZ: -1, pullFraction: 0, inDeadZone: true };
    }

    const { fwdX, fwdZ, rightX, rightZ } = this.cameraRig.getGroundBasis();
    const wx = dy * fwdX - dx * rightX;
    const wz = dy * fwdZ - dx * rightZ;
    const wLen = Math.hypot(wx, wz);
    if (wLen < 1e-6) return null;

    const pullFraction = Math.min(
      1,
      (pullPx - PHYSICS.aimDeadZonePx) / (PHYSICS.aimMaxPullPx - PHYSICS.aimDeadZonePx),
    );
    return {
      dirX: wx / wLen,
      dirZ: wz / wLen,
      // Slightly more power early in the pull, so gentle putts reach the slope instead of dying on it
      pullFraction: Math.max(0.08, Math.pow(pullFraction, 0.9)),
      inDeadZone: false,
    };
  }

  private screenPointOf(worldX: number, worldZ: number, worldY = 0): { x: number; y: number } {
    this.hitPoint.set(worldX, worldY, worldZ);
    this.hitPoint.project(this.camera);
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((this.hitPoint.x + 1) / 2) * rect.width + rect.left,
      y: ((1 - this.hitPoint.y) / 2) * rect.height + rect.top,
    };
  }

  private installTestHooks(): void {
    window.__THREE_GAME_TEST_HOOKS__ = {
      setState: (name: string) => {
        if (name !== 'playing') {
          throw new Error(`Unknown state: ${name}`);
        }
        this.pausedForScreenshot = false;
        this.startMode('course');
        this.publishDiagnostics();
        return { state: name };
      },
      setPausedForScreenshot: (paused: boolean) => {
        this.pausedForScreenshot = paused;
      },
      screenPointOf: (worldX: number, worldZ: number) => this.screenPointOf(worldX, worldZ, this.sim.y),
      loadHole: (index: number) => {
        this.loadHole(index);
        this.cameraRig.skipIntro();
        this.cameraRig.snapToFollow(this.sim.x, this.sim.y, this.sim.z, this.currentHole);
        this.publishDiagnostics();
      },
      openScorecard: (open: boolean) => {
        this.setScorecardOpen(open);
        this.publishDiagnostics();
      },
      startMode: (mode: DeskGolfMode, dateKey?: string) => {
        this.startMode(mode, dateKey);
        this.cameraRig.skipIntro();
        this.cameraRig.snapToFollow(this.sim.x, this.sim.y, this.sim.z, this.currentHole);
        this.publishDiagnostics();
      },
      toggleCamera: () => {
        const mode = this.toggleCamera();
        this.publishDiagnostics();
        return mode;
      },
      setTheme: (id: string) => {
        if (isThemeId(id)) {
          this.biomeTour = false;
          this.applyTheme(id, true);
          this.publishDiagnostics();
        }
      },
      skipIntro: () => {
        this.cameraRig.skipIntro();
        this.cameraRig.snapToFollow(this.sim.x, this.sim.y, this.sim.z, this.currentHole);
      },
      shoot: (dirX: number, dirZ: number, speed: number, club: Club = 'putter') => {
        if (this.state !== 'aiming') return false;
        this.sim.shoot(dirX, dirZ, speed, club);
        this.strokes += 1;
        this.state = 'rolling';
        this.syncHud();
        return true;
      },
      ballOnScreen: () => this.screenPointOf(this.sim.x, this.sim.z, this.sim.y),
      sinkBall: () => {
        this.sim.reset();
        this.strokes = 1;
        this.sim.x = this.currentHole.cup.x;
        this.sim.z = this.currentHole.cup.z + 0.2;
        this.sim.y = this.sim.cupY;
        this.sim.vz = -0.6;
        this.sim.moving = true;
      },
      nextRandomHole: () => {
        this.nextRandomHole(false);
        this.cameraRig.skipIntro();
        this.cameraRig.snapToFollow(this.sim.x, this.sim.y, this.sim.z, this.currentHole);
        this.publishDiagnostics();
      },
      getModeState: () => ({
        mode: this.mode,
        survivalBank: this.survivalBank,
        survivalCleared: this.survivalCleared,
        survivalGameOver: this.survivalGameOver,
        dailyDateKey: this.dailyDateKey,
        dailyLocked: this.dailyLocked,
      }),
    };
  }

  private publishDiagnostics(): void {
    const info = this.renderer.info;
    const h = this.currentHole;
    let totalStrokes = 0;
    let totalPar = 0;
    let totalStars = 0;
    for (let i = 0; i < HOLES.length; i++) {
      totalPar += HOLES[i].par;
      const entry = this.holeScores[i];
      if (entry) {
        totalStrokes += entry.strokes;
        totalStars += entry.stars;
      }
    }

    window.__THREE_GAME_DIAGNOSTICS__ = {
      frame: this.frame,
      elapsed: this.elapsed,
      fixedSteps: this.fixedSteps,
      loadingComplete: this.loadingComplete,
      muted: this.soundFx.isMuted(),
      hapticsEnabled: this.haptics.isEnabled(),
      paused: this.pausedForScreenshot || this.pauseReasons.size > 0,
      mode: this.mode,
      state: this.state,
      strokes: this.strokes,
      holeIndex: this.holeIndex,
      holeCount: HOLES.length,
      holeName: h.name,
      par: h.par,
      stars: this.holeScores[this.holeIndex]?.stars ?? 0,
      runSeed: this.runSeed,
      holeArchetype: this.activeGenerated?.archetype ?? (`classic-${h.id}` as HoleArchetype),
      holeFingerprint:
        this.activeGenerated?.fingerprint ?? computeHoleFingerprint(h, 'terrace-drop'),
      wallCount: h.walls.length,
      obstacleSummary: `W:${h.walls.length} B:${h.bumpers.length} Z:${h.zones.length} G:${h.gates?.length ?? 0}`,
      inkResets: this.sim.inkHazardCount,
      inSticky: this.sim.inSticky,
      inRamp: this.sim.inRamp,
      simTime: this.sim.simTime,
      timeScale: this.timeScale,
      sinking: this.sim.sinking,
      cameraMode: this.cameraRig.mode,
      themeId: this.activeThemeId,
      biomeTour: this.biomeTour,
      scorecardOpen: this.scorecardOpen,
      modesOpen: this.modesOpen,
      survivalBank: this.survivalBank,
      survivalCleared: this.survivalCleared,
      survivalBest: this.progress.getSurvivalPb(),
      survivalGameOver: this.survivalGameOver,
      dailyDateKey: this.dailyDateKey,
      dailyLocked: this.dailyLocked,
      ghostActive: Boolean(this.activeGhostFrames && this.activeGhostFrames.length > 0),
      totalStrokes,
      totalPar,
      totalStars,
      ball: {
        x: this.renderedBallX,
        y: this.renderedBallY,
        z: this.renderedBallZ,
        vx: this.sim.vx,
        vz: this.sim.vz,
        speed: this.sim.speed,
        moving: this.sim.moving,
        holed: this.sim.holed,
      },
      aim: this.lastAim
        ? {
            active: this.lastAim.active,
            inDeadZone: this.lastAim.inDeadZone,
            directionX: this.lastAim.dirX,
            directionZ: this.lastAim.dirZ,
            pull: this.lastAim.pullFraction * PHYSICS.maxPull,
          }
        : { active: false, inDeadZone: false, directionX: 0, directionZ: 0, pull: 0 },
      camera: {
        x: this.camera.position.x,
        y: this.camera.position.y,
        z: this.camera.position.z,
      },
      course: {
        halfWidth: h.halfWidth,
        halfDepth: h.halfDepth,
        teeX: h.tee.x,
        teeZ: h.tee.z,
        cupX: h.cup.x,
        cupZ: h.cup.z,
      },
      perf: this.loop.getPerfMetrics(),
      renderer: {
        calls: info.render.calls,
        triangles: info.render.triangles,
        geometries: info.memory.geometries,
        textures: info.memory.textures,
      },
      canvas: {
        clientWidth: this.canvas.clientWidth,
        clientHeight: this.canvas.clientHeight,
        width: this.canvas.width,
        height: this.canvas.height,
        dpr: this.renderer.getPixelRatio(),
      },
    };
  }
}
