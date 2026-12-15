import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { BoardCamera } from '../core/BoardCamera';
import { InputController } from '../core/InputController';
import { Loop } from '../core/Loop';
import { createRenderer, resizeRenderer } from '../core/Renderer';
import type { EnemyId } from '../data/enemies';
import type { GridCoord } from '../data/maps';
import { clampDifficulty, computeStars } from '../data/rules';
import { TOWER_ORDER, TOWERS, type BranchKey, type TowerId } from '../data/towers';
import type { TutorialId } from '../data/tutorials';
import { nextRunSeed } from '../sim/rng';
import { Simulation } from '../sim/Simulation';
import { AudioSystem } from '../systems/AudioSystem';
import { DebugTools, type DebugTuning } from '../systems/DebugTools';
import { Hud, type InspectHudData } from '../systems/Hud';
import {
  loadSave,
  markIntroTutorialSeen,
  markNudgeSeen,
  markTutorialSeen,
  recordEndlessBestWave,
  recordStyleStars,
  resetTutorials,
  setDifficultySetting,
  setMutedSetting,
  type SaveDataV1,
} from '../systems/Storage';
import { disposeObject3D } from '../utils/dispose';
import { BoardView } from '../view/BoardView';
import { EnemyView } from '../view/EnemyView';
import { HazardView } from '../view/HazardView';
import { HealthBarView } from '../view/HealthBarView';
import { LightningView } from '../view/LightningView';
import { PreviewView } from '../view/PreviewView';
import { ProjectileView } from '../view/ProjectileView';
import { TowerView } from '../view/TowerView';
import { VfxView } from '../view/VfxView';

const ENEMY_BURST_COLOR: Record<EnemyId, number> = {
  mouse: 0x8d99ae,
  marble: 0x4cc9f0,
  robot: 0xffc857,
  plane: 0xfdf6e7,
  boss: 0xd90429,
  boss_blimp: 0x3f6e9a,
  boss_golem: 0xff6b35,
};

function randomSeed32(): number {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return buf[0] === 0 ? 1 : buf[0];
}

function readUrlSeed(): number | null {
  const raw = new URLSearchParams(window.location.search).get('seed');
  if (raw === null || raw.trim() === '') return null;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return null;
  const n = Math.floor(Math.abs(parsed)) >>> 0;
  return n === 0 ? 1 : n;
}

export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly envTarget: THREE.WebGLRenderTarget;
  private readonly urlSeedPinned: boolean;
  private readonly sim: Simulation;
  private readonly boardCamera: BoardCamera;
  private readonly boardView: BoardView;
  private readonly enemyView = new EnemyView();
  private readonly healthBarView = new HealthBarView();
  private readonly towerView = new TowerView();
  private readonly projectileView = new ProjectileView();
  private readonly hazardView = new HazardView();
  private readonly lightningView = new LightningView();
  private readonly previewView = new PreviewView();
  private readonly vfxView = new VfxView();

  private readonly input: InputController;
  private readonly audio = new AudioSystem();
  private readonly hud = new Hud();
  private readonly loop = new Loop(
    (delta, elapsed) => this.update(delta, elapsed),
    () => this.render(),
  );

  private readonly mobileLite: boolean =
    (window.matchMedia?.('(pointer: coarse)').matches ?? false) ||
    Math.min(window.innerWidth, window.innerHeight) <= 500;
  private readonly tuning: DebugTuning = {
    exposure: 1.05,
    maxDpr: this.mobileLite ? 1.5 : 2,
    timeScale: 1,
    enemyHpMult: 1,
    enemySpeedMult: 1,
    towerDamageMult: 1,
    bountyMult: 1,
  };
  private readonly debugTools: DebugTools;
  private readonly tmpProjVec = new THREE.Vector3();

  private save: SaveDataV1;
  private screen: 'title' | 'playing' = 'title';
  private paused = false;
  private tutorialPaused = false;
  private activeTutorial: TutorialId | null = null;
  private pendingIntroAfterDropIn = false;
  private gameSpeed: 1 | 2 = 1;
  private lastRunNewBest = false;

  private frame = 0;
  private visualElapsed = 0;
  private selectedBuildTile: GridCoord | null = null;
  private selectedTowerId: number | null = null;
  private mergeSourceId: number | null = null;
  private pickedTower: TowerId = 'dart';
  private pausedForScreenshot = false;
  private reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  private lastSafePad = { top: 58, bottom: 70 };

  private readonly onResizeBound = () => this.fitViewport(true);
  private readonly onVisibilityChange = () => {
    if (document.hidden && this.screen === 'playing' && this.sim.state === 'wave' && !this.paused) {
      this.paused = true;
      this.clearMergePick();
      this.syncHud();
      this.publishDiagnostics();
    }
  };

  private readonly onCallWaveClick = () => this.input.pushIntent({ type: 'callWave' });
  private readonly onSpeedClick = () => this.input.pushIntent({ type: 'toggleSpeed' });
  private readonly onPauseClick = () => this.input.pushIntent({ type: 'togglePause' });
  private readonly onMuteClick = () => this.input.pushIntent({ type: 'toggleMute' });
  private readonly onBuildClick = () => this.input.pushIntent({ type: 'buildConfirm' });
  private readonly onCancelBuildClick = () => this.input.pushIntent({ type: 'cancel' });
  private readonly onUpgradeClick = () => this.input.pushIntent({ type: 'upgradeTower' });
  private readonly onMergeClick = () => this.input.pushIntent({ type: 'toggleMergePick' });
  private readonly onBranchAClick = () =>
    this.input.pushIntent({ type: 'chooseBranch', branch: 'A' });
  private readonly onBranchBClick = () =>
    this.input.pushIntent({ type: 'chooseBranch', branch: 'B' });
  private readonly onSellClick = () => this.input.pushIntent({ type: 'sellTower' });
  private readonly onCloseInspectClick = () => this.input.pushIntent({ type: 'cancel' });
  private readonly onTutorialGotItClick = () =>
    this.input.pushIntent({ type: 'dismissTutorial' });
  private readonly onDifficultyInput = () => {
    const val = Number(this.hud.difficultySlider.value);
    this.input.pushIntent({ type: 'setDifficulty', difficulty: val });
  };
  private readonly onPlayClick = () => this.input.pushIntent({ type: 'startPlay' });
  private readonly onResumeClick = () => this.input.pushIntent({ type: 'togglePause' });
  private readonly onPauseRestartClick = () =>
    this.input.pushIntent({ type: 'restartFromPause' });
  private readonly onResetTipsClick = () => this.input.pushIntent({ type: 'resetTips' });
  private readonly onMenuClick = () => this.input.pushIntent({ type: 'openMenu' });
  private readonly onEndlessClick = () => this.input.pushIntent({ type: 'continueEndless' });
  private readonly onReplayClick = () => this.input.pushIntent({ type: 'restart' });
  private readonly pickHandlers = new Map<TowerId, () => void>();

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.save = loadSave();
    this.audio.setMuted(this.save.settings.muted);

    const urlSeed = readUrlSeed();
    this.urlSeedPinned = urlSeed !== null;
    this.sim = new Simulation(urlSeed ?? randomSeed32(), {
      difficulty: this.save.settings.difficulty,
    });

    this.renderer = createRenderer(canvas);
    this.renderer.toneMappingExposure = this.tuning.exposure;
    this.scene.background = new THREE.Color(0x6e452b);

    // Guardrail 5: bake RoomEnvironment IBL once and dispose PMREMGenerator + RoomEnvironment immediately
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envTarget = pmrem.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envTarget.texture;
    this.scene.environmentIntensity = 0.42;
    roomEnv.dispose();
    pmrem.dispose();

    this.boardCamera = new BoardCamera(this.sim.board.cols, this.sim.board.rows);
    this.boardView = new BoardView(this.sim.board);

    this.input = new InputController(canvas);
    this.setupLighting();

    this.scene.add(this.boardView.group);
    this.scene.add(this.hazardView.mesh);
    this.scene.add(this.towerView.group);
    this.scene.add(this.previewView.group);
    this.scene.add(this.previewView.mergeHighlightMesh);
    this.scene.add(this.enemyView.group);
    this.scene.add(this.projectileView.mesh);
    this.scene.add(this.lightningView.mesh);
    this.scene.add(this.vfxView.group);
    this.scene.add(this.healthBarView.group);

    this.bindSimEvents();
    this.bindUi();

    this.debugTools = new DebugTools(this.tuning, {
      onRenderChange: () => {
        this.renderer.toneMappingExposure = this.tuning.exposure;
        this.fitViewport(true);
      },
      onBalanceChange: () => this.applyDebugBalanceModifiers(),
      onJumpWave: (w) => {
        this.screen = 'playing';
        this.paused = false;
        this.boardView.skipDropIn();
        this.sim.jumpToWave(w);
        this.syncViews(0);
        this.syncHud();
      },
      onGrantCoins: (amt) => {
        this.sim.coins += amt;
        this.syncHud();
      },
      onStressTest: (count) => this.runStressScenario(count),
      getReadout: () => ({
        fps: this.loop.getPerfMetrics().fps,
        calls: this.renderer.info.render.calls,
        triangles: this.renderer.info.render.triangles,
        enemiesAlive: this.sim.enemies.activeCount,
      }),
    });

    window.addEventListener('resize', this.onResizeBound);
    window.addEventListener('orientationchange', this.onResizeBound);
    document.addEventListener('visibilitychange', this.onVisibilityChange);

    this.fitViewport(true);
    this.installTestHooks();
    this.syncViews(0);
    this.syncHud();
    this.publishDiagnostics();
  }

  start(): void {
    this.loop.start();
  }

  dispose(): void {
    this.loop.stop();
    window.removeEventListener('resize', this.onResizeBound);
    window.removeEventListener('orientationchange', this.onResizeBound);
    document.removeEventListener('visibilitychange', this.onVisibilityChange);
    this.hud.callWaveBtn.removeEventListener('click', this.onCallWaveClick);
    this.hud.speedBtn.removeEventListener('click', this.onSpeedClick);
    this.hud.pauseBtn.removeEventListener('click', this.onPauseClick);
    this.hud.muteBtn.removeEventListener('click', this.onMuteClick);
    this.hud.buildBtn.removeEventListener('click', this.onBuildClick);
    this.hud.cancelBuildBtn.removeEventListener('click', this.onCancelBuildClick);
    this.hud.upgradeBtn.removeEventListener('click', this.onUpgradeClick);
    this.hud.mergeBtn.removeEventListener('click', this.onMergeClick);
    this.hud.branchABtn.removeEventListener('click', this.onBranchAClick);
    this.hud.branchBBtn.removeEventListener('click', this.onBranchBClick);
    this.hud.sellBtn.removeEventListener('click', this.onSellClick);
    this.hud.closeInspectBtn.removeEventListener('click', this.onCloseInspectClick);
    this.hud.tutorialGotItBtn.removeEventListener('click', this.onTutorialGotItClick);
    this.hud.difficultySlider.removeEventListener('input', this.onDifficultyInput);
    this.hud.playBtn.removeEventListener('click', this.onPlayClick);
    this.hud.titleMuteBtn.removeEventListener('click', this.onMuteClick);
    this.hud.resumeBtn.removeEventListener('click', this.onResumeClick);
    this.hud.pauseRestartBtn.removeEventListener('click', this.onPauseRestartClick);
    this.hud.pauseMuteBtn.removeEventListener('click', this.onMuteClick);
    this.hud.resetTipsBtn.removeEventListener('click', this.onResetTipsClick);
    this.hud.pauseMenuBtn.removeEventListener('click', this.onMenuClick);
    this.hud.endlessBtn.removeEventListener('click', this.onEndlessClick);
    this.hud.replayBtn.removeEventListener('click', this.onReplayClick);
    this.hud.endMenuBtn.removeEventListener('click', this.onMenuClick);
    for (const [id, fn] of this.pickHandlers) {
      this.hud.pickButtons[id].removeEventListener('click', fn);
    }
    this.hud.dispose();
    this.input.dispose();
    this.sim.events.clear();
    this.debugTools.dispose();
    this.audio.dispose();
    this.boardView.dispose();
    this.towerView.dispose();
    this.vfxView.dispose();
    this.envTarget.dispose();
    disposeObject3D(this.scene);
    this.renderer.dispose();
  }

  private setupLighting(): void {
    const hemi = new THREE.HemisphereLight(0xfff5e4, 0x6b442a, 0.95);
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xfff2d6, 1.35);
    dir.position.set(8, 14, 7);
    dir.castShadow = true;
    const shadowSize = this.mobileLite ? 512 : 1024;
    dir.shadow.mapSize.set(shadowSize, shadowSize);
    dir.shadow.camera.near = 1;
    dir.shadow.camera.far = 36;
    dir.shadow.camera.left = -9;
    dir.shadow.camera.right = 9;
    dir.shadow.camera.top = 7;
    dir.shadow.camera.bottom = -7;
    dir.shadow.bias = -0.0005;
    this.scene.add(dir);
  }

  private bindSimEvents(): void {
    const rng = () => this.sim.run.combatRng();

    this.sim.events.on('towerBuild', ({ id, c, r }) => {
      if (!this.save.seenNudge) {
        this.save = markNudgeSeen();
      }
      this.audio.woodClick(rng);
      const pos = this.sim.board.tileCenter(c, r);
      this.towerView.triggerPop(id);
      this.vfxView.spawnRing(pos.x, pos.z, 0.72, 0xffc857, 0.28);
    });

    this.sim.events.on('towerUpgrade', ({ id }) => {
      const rec = this.sim.towers.getById(id);
      if (rec) {
        this.audio.upgradeChime(rec.level === 3 ? 3 : 2, rng);
        this.towerView.triggerPop(id);
        this.vfxView.spawnRing(rec.x, rec.z, 0.85, 0x8dbf67, 0.34);
        this.vfxView.spawnSparks(rec.x, 0.45, rec.z, 6, 0xffc857);
      }
    });

    this.sim.events.on('towerMerge', ({ targetId, fromX, fromZ, toX, toZ }) => {
      this.audio.mergeChord(rng);
      this.towerView.triggerPop(targetId);
      this.vfxView.spawnRing(fromX, fromZ, 0.65, 0xffc857, 0.28);
      this.vfxView.spawnRing(toX, toZ, 1.05, 0xff6b8b, 0.42);
      this.vfxView.spawnSparks(toX, 0.55, toZ, 12, 0xffc857);
    });

    this.sim.events.on('towerSell', () => {
      this.audio.sellClink(rng);
    });

    this.sim.events.on('towerFire', ({ id, towerId, isOverload }) => {
      this.towerView.triggerFire(id);
      this.audio.towerFire(towerId, isOverload, rng);
    });

    this.sim.events.on('projectileImpact', ({ towerId, x, y, z, splashRadius, isNapalm }) => {
      if (towerId === 'mortar' && splashRadius > 0) {
        this.audio.mortarImpact(isNapalm, rng);
        this.boardCamera.addShake(0.08);
        this.vfxView.spawnRing(x, z, splashRadius, isNapalm ? 0xff6b35 : 0xffc857, 0.32);
        if (isNapalm) {
          this.vfxView.spawnSparks(x, y, z, this.mobileLite ? 4 : 7, 0xff6b35);
        }
      } else if (towerId === 'frost' && !this.mobileLite) {
        this.vfxView.spawnSparks(x, y, z, 3, 0x90e0ef);
      }
    });

    this.sim.events.on('enemyHit', ({ uid }) => {
      const rec = this.sim.enemies.getRecord(uid);
      if (rec) {
        this.enemyView.triggerHit(rec.allIndex);
      }
    });

    this.sim.events.on('enemyKill', ({ enemyId, bounty, x, y, z, isBoss }) => {
      this.audio.enemyPop(isBoss, rng);
      const colorHex = ENEMY_BURST_COLOR[enemyId] ?? 0xffc857;
      const chunkCount = isBoss ? (this.mobileLite ? 14 : 24) : this.mobileLite ? 4 : 7;
      this.vfxView.spawnBurst(x, y, z, chunkCount, colorHex, isBoss ? 4.0 : 2.5);
      if (isBoss) {
        this.vfxView.spawnRing(x, z, 1.9, 0xffc857, 0.48);
        this.boardCamera.addShake(0.24);
      }
      if (bounty > 0 && this.screen === 'playing') {
        const pt = this.worldToScreen(x, y + 0.25, z);
        const coinCount = isBoss ? 4 : 1;
        this.hud.spawnFlyingCoins(pt.x, pt.y, coinCount, this.reducedMotion);
      }
    });

    this.sim.events.on('bossAbility', ({ kind, x, y, z }) => {
      this.audio.bossAbility(kind, rng);
      this.vfxView.spawnRing(x, z, 1.2, kind === 'hop' ? 0xffc857 : 0x4cc9f0, 0.36);
      this.vfxView.spawnSparks(x, y + 0.3, z, 6, 0xff6b8b);
    });

    this.sim.events.on('cakeDamaged', () => {
      this.audio.cakeBite(rng);
      this.hud.flashCakeDamage();
      const cp = this.boardView.cakeWorldPos;
      this.vfxView.spawnBurst(cp.x, cp.y, cp.z, 10, 0xff6b8b, 2.2);
    });

    this.sim.events.on('waveStart', ({ wave }) => {
      this.audio.waveHorn(wave % 5 === 0, rng);
    });

    this.sim.events.on('waveClear', ({ wave }) => {
      // Guardrail 3: persist Endless best wave on every cleared wave mid-run
      if (this.sim.waves.endlessMode) {
        const res = recordEndlessBestWave(wave);
        this.save = res.save;
      }
    });

    this.sim.events.on('endlessStart', () => {
      this.audio.waveHorn(true, rng);
    });

    this.sim.events.on('lose', ({ wave }) => {
      this.clearSelection();
      this.paused = false;
      this.lastRunNewBest = false;
      this.audio.defeatStinger();
      if (this.sim.waves.endlessMode) {
        const res = recordEndlessBestWave(Math.max(15, wave - 1));
        this.save = res.save;
      }
    });

    this.sim.events.on('win', ({ stars }) => {
      this.clearSelection();
      this.paused = false;
      this.audio.victoryFanfare();
      const starRes = recordStyleStars('kitchen', stars);
      const endRes = recordEndlessBestWave(15);
      this.save = endRes.save;
      this.lastRunNewBest = starRes.isNewBest;
    });
  }

  private bindUi(): void {
    this.hud.callWaveBtn.addEventListener('click', this.onCallWaveClick);
    this.hud.speedBtn.addEventListener('click', this.onSpeedClick);
    this.hud.pauseBtn.addEventListener('click', this.onPauseClick);
    this.hud.muteBtn.addEventListener('click', this.onMuteClick);
    this.hud.buildBtn.addEventListener('click', this.onBuildClick);
    this.hud.cancelBuildBtn.addEventListener('click', this.onCancelBuildClick);
    this.hud.upgradeBtn.addEventListener('click', this.onUpgradeClick);
    this.hud.mergeBtn.addEventListener('click', this.onMergeClick);
    this.hud.branchABtn.addEventListener('click', this.onBranchAClick);
    this.hud.branchBBtn.addEventListener('click', this.onBranchBClick);
    this.hud.sellBtn.addEventListener('click', this.onSellClick);
    this.hud.closeInspectBtn.addEventListener('click', this.onCloseInspectClick);
    this.hud.tutorialGotItBtn.addEventListener('click', this.onTutorialGotItClick);
    this.hud.difficultySlider.addEventListener('input', this.onDifficultyInput);
    this.hud.playBtn.addEventListener('click', this.onPlayClick);
    this.hud.titleMuteBtn.addEventListener('click', this.onMuteClick);
    this.hud.resumeBtn.addEventListener('click', this.onResumeClick);
    this.hud.pauseRestartBtn.addEventListener('click', this.onPauseRestartClick);
    this.hud.pauseMuteBtn.addEventListener('click', this.onMuteClick);
    this.hud.resetTipsBtn.addEventListener('click', this.onResetTipsClick);
    this.hud.pauseMenuBtn.addEventListener('click', this.onMenuClick);
    this.hud.endlessBtn.addEventListener('click', this.onEndlessClick);
    this.hud.replayBtn.addEventListener('click', this.onReplayClick);
    this.hud.endMenuBtn.addEventListener('click', this.onMenuClick);

    for (const id of TOWER_ORDER) {
      const fn = () => this.input.pushIntent({ type: 'pickTower', towerId: id });
      this.pickHandlers.set(id, fn);
      this.hud.pickButtons[id].addEventListener('click', fn);
    }
  }

  private update(deltaSeconds: number, _elapsedSeconds: number): void {
    this.fitViewport(false);

    this.processIntents();

    const activelyRunning =
      this.screen === 'playing' &&
      !this.paused &&
      !this.tutorialPaused &&
      !this.pausedForScreenshot;

    if (activelyRunning && this.boardView.isDroppingIn) {
      const finished = this.boardView.updateDropIn(deltaSeconds, () =>
        this.audio.woodClick(() => this.sim.run.combatRng()),
      );
      if (finished) {
        this.onDropInCompleted();
      }
    }

    const scaledDt = activelyRunning ? deltaSeconds * this.gameSpeed * this.tuning.timeScale : 0;
    if (activelyRunning && !this.boardView.isDroppingIn) {
      this.sim.step(scaledDt);
    }

    if (activelyRunning) {
      this.visualElapsed += deltaSeconds * this.gameSpeed;
    }

    this.boardCamera.updateShake(deltaSeconds, this.reducedMotion, this.pausedForScreenshot);
    this.vfxView.update(scaledDt, this.reducedMotion);
    this.hud.updateEffects(
      activelyRunning ? deltaSeconds : 0,
      this.reducedMotion,
      () => this.audio.coinClink(() => this.sim.run.combatRng()),
    );
    this.syncViews(scaledDt);
    this.syncHud();
    this.publishDiagnostics();
  }

  private render(): void {
    this.frame += 1;
    this.renderer.render(this.scene, this.boardCamera.camera);
    this.publishDiagnostics();
  }

  private processIntents(): void {
    const intents = this.input.drainIntents();
    for (const intent of intents) {
      // Guardrail 4: tap/key during drop-in skips drop-in cleanly and consumes that same input
      if (
        this.screen === 'playing' &&
        this.boardView.isDroppingIn &&
        (intent.type === 'tap' || intent.type === 'spaceKey' || intent.type === 'escapeKey')
      ) {
        this.boardView.skipDropIn();
        this.onDropInCompleted();
        continue;
      }

      switch (intent.type) {
        case 'setDifficulty':
          if (this.screen === 'title') {
            this.save = setDifficultySetting(intent.difficulty);
            this.sim.startRun(this.sim.run.runSeed, {
              difficulty: this.save.settings.difficulty,
            });
            this.boardView.rebuild(this.sim.board);
            this.towerView.reset();
            this.enemyView.reset();
            this.vfxView.reset();
            this.hud.resetEffects();
          }
          break;
        case 'startPlay':
          void this.audio.unlock();
          this.screen = 'playing';
          this.paused = false;
          this.closeTutorial();
          this.beginDropInOrIntro();
          break;
        case 'togglePause':
          if (this.screen === 'playing' && (this.sim.state === 'build' || this.sim.state === 'wave')) {
            this.paused = !this.paused;
            if (this.paused) {
              this.closeTutorial();
              this.clearMergePick();
            }
          }
          break;
        case 'setSpeed':
          if (this.screen === 'playing') {
            this.gameSpeed = intent.speed;
          }
          break;
        case 'toggleSpeed':
          this.gameSpeed = this.gameSpeed === 1 ? 2 : 1;
          break;
        case 'toggleMute':
          this.toggleMute();
          break;
        case 'openMenu':
          this.clearSelection();
          this.paused = false;
          this.boardView.skipDropIn();
          this.pendingIntroAfterDropIn = false;
          this.screen = 'title';
          if (this.sim.state === 'won' || this.sim.state === 'lost') {
            this.restartWithSeed(this.nextSeed(), false);
            this.screen = 'title';
          }
          break;
        case 'restartFromPause':
          this.restartWithSeed(this.nextSeed(), true);
          this.screen = 'playing';
          break;
        case 'dismissTutorial':
          this.closeTutorial();
          break;
        case 'resetTips':
          this.save = resetTutorials();
          break;
        case 'tap':
          this.handleTap(intent.clientX, intent.clientY);
          break;
        case 'pickTower':
          this.handlePickTower(intent.towerId);
          break;
        case 'buildConfirm':
          this.tryBuildSelected();
          break;
        case 'upgradeTower':
          if (this.selectedTowerId !== null) {
            this.clearMergePick();
            this.sim.upgradeTower(this.selectedTowerId);
            this.refreshPreview();
          }
          break;
        case 'toggleMergePick':
          this.toggleMergePicking();
          break;
        case 'chooseBranch':
          if (this.selectedTowerId !== null) {
            this.clearMergePick();
            this.sim.chooseBranch(this.selectedTowerId, intent.branch);
            this.refreshPreview();
          }
          break;
        case 'sellTower':
          if (this.selectedTowerId !== null) {
            this.sim.sellTower(this.selectedTowerId);
            this.clearSelection();
          }
          break;
        case 'cancel':
          if (this.mergeSourceId !== null) {
            this.clearMergePick();
          } else {
            this.clearSelection();
          }
          break;
        case 'callWave':
          if (this.screen === 'playing' && !this.paused && !this.boardView.isDroppingIn) {
            this.closeTutorial();
            this.clearMergePick();
            this.sim.callWave();
          }
          break;
        case 'continueEndless':
          if (this.screen === 'playing' && this.sim.state === 'won') {
            this.clearSelection();
            this.sim.continueEndless();
          }
          break;
        case 'restart':
          if (this.screen === 'playing' && (this.sim.state === 'won' || this.sim.state === 'lost')) {
            this.restartWithSeed(this.nextSeed(), true);
            this.screen = 'playing';
          }
          break;
        case 'spaceKey':
          this.handleSpaceKey();
          break;
        case 'escapeKey':
          this.handleEscapeKey();
          break;
      }
    }
  }

  private beginDropInOrIntro(): void {
    this.boardView.startDropIn(this.reducedMotion);
    if (this.boardView.isDroppingIn) {
      this.pendingIntroAfterDropIn = true;
    } else {
      this.pendingIntroAfterDropIn = false;
      this.openIntroTutorialIfNeeded();
    }
  }

  private onDropInCompleted(): void {
    if (this.pendingIntroAfterDropIn) {
      this.pendingIntroAfterDropIn = false;
      this.openIntroTutorialIfNeeded();
    }
  }

  private handleSpaceKey(): void {
    if (this.screen === 'title') {
      void this.audio.unlock();
      this.screen = 'playing';
      this.paused = false;
      this.closeTutorial();
      this.beginDropInOrIntro();
      return;
    }
    // Consume Space strictly to dismiss an active tutorial without calling waves or toggling pause
    if (this.activeTutorial !== null) {
      this.closeTutorial();
      return;
    }
    if (this.sim.state === 'won' || this.sim.state === 'lost') return;
    if (this.paused) {
      this.paused = false;
      return;
    }
    if (this.sim.state === 'build' && this.sim.waves.canCall) {
      this.clearMergePick();
      this.sim.callWave();
    } else if (this.sim.state === 'wave') {
      this.clearMergePick();
      this.paused = true;
    }
  }

  private handleEscapeKey(): void {
    if (this.screen !== 'playing') return;
    // Consume Esc strictly to dismiss an active tutorial without deselecting the tile
    if (this.activeTutorial !== null) {
      this.closeTutorial();
      return;
    }
    if (this.mergeSourceId !== null) {
      this.clearMergePick();
      return;
    }
    if (this.paused) {
      this.paused = false;
      return;
    }
    this.clearSelection();
  }

  private handleTap(clientX: number, clientY: number): void {
    if (this.screen !== 'playing' || this.paused) return;
    if (this.activeTutorial === 'intro') return;
    if (this.sim.state !== 'build' && this.sim.state !== 'wave') return;
    const coord = this.boardView.screenToTile(
      clientX,
      clientY,
      this.boardCamera.camera,
      this.canvas,
    );
    if (!coord) {
      this.clearSelection();
      return;
    }

    const existing = this.sim.towers.getAt(coord.c, coord.r);

    // Guardrail 1: active merge partner selection
    if (this.mergeSourceId !== null) {
      if (existing && this.sim.towers.canMerge(this.mergeSourceId, existing.id)) {
        const keepId = this.mergeSourceId;
        this.sim.mergeTowers(keepId, existing.id);
        this.clearMergePick();
        this.selectedTowerId = keepId;
        this.refreshPreview();
        return;
      }
      this.clearMergePick();
    }

    if (existing) {
      this.closeTutorial();
      this.selectedBuildTile = null;
      this.selectedTowerId = existing.id;
      this.refreshPreview();
      return;
    }

    if (!this.sim.board.isBuildable(coord.c, coord.r)) {
      this.clearSelection();
      return;
    }

    if (!this.save.seenNudge) {
      this.save = markNudgeSeen();
    }

    if (
      this.selectedBuildTile &&
      this.selectedBuildTile.c === coord.c &&
      this.selectedBuildTile.r === coord.r
    ) {
      this.tryBuildSelected();
      return;
    }

    this.selectedTowerId = null;
    this.selectedBuildTile = coord;
    this.refreshPreview();
    this.openTutorialIfNeeded(this.pickedTower);
  }

  private toggleMergePicking(): void {
    if (this.mergeSourceId !== null) {
      this.clearMergePick();
      return;
    }
    if (this.selectedTowerId === null) return;
    const partners = this.sim.towers.findMergePartners(this.selectedTowerId);
    if (partners.length === 0) return;
    this.mergeSourceId = this.selectedTowerId;
    this.previewView.showMergeHighlights(partners.map((p) => ({ x: p.x, z: p.z })));
  }

  private clearMergePick(): void {
    this.mergeSourceId = null;
    this.previewView.clearMergeHighlights();
  }

  private handlePickTower(towerId: TowerId): void {
    this.pickedTower = towerId;
    this.refreshPreview();
    if (this.selectedBuildTile) {
      this.openTutorialIfNeeded(towerId);
    }
  }

  private openIntroTutorialIfNeeded(): void {
    if (!this.save.seenIntroTutorial) {
      this.activeTutorial = 'intro';
      this.tutorialPaused = true;
    }
  }

  private openTutorialIfNeeded(towerId: TowerId): void {
    if (!this.save.seenTutorials[towerId]) {
      this.activeTutorial = towerId;
      this.tutorialPaused = true;
      this.save = markTutorialSeen(towerId);
    } else {
      this.closeTutorial();
    }
  }

  private closeTutorial(): void {
    if (this.activeTutorial === 'intro' && !this.save.seenIntroTutorial) {
      this.save = markIntroTutorialSeen();
    }
    this.activeTutorial = null;
    this.tutorialPaused = false;
  }

  private tryBuildSelected(): void {
    if (!this.selectedBuildTile) return;
    const { c, r } = this.selectedBuildTile;
    const placed = this.sim.placeTower(this.pickedTower, c, r);
    if (!placed) return;
    this.clearSelection();
  }

  private clearSelection(): void {
    this.selectedBuildTile = null;
    this.selectedTowerId = null;
    this.clearMergePick();
    this.closeTutorial();
    this.previewView.hide();
  }

  private toggleMute(): void {
    const nextMuted = !this.audio.isMuted();
    this.audio.setMuted(nextMuted);
    this.save = setMutedSetting(nextMuted);
  }

  private nextSeed(): number {
    return this.urlSeedPinned ? nextRunSeed(this.sim.run.runSeed) : randomSeed32();
  }

  private worldToScreen(x: number, y: number, z: number): { x: number; y: number } {
    const rect = this.canvas.getBoundingClientRect();
    this.tmpProjVec.set(x, y, z).project(this.boardCamera.camera);
    return {
      x: rect.left + ((this.tmpProjVec.x + 1) * 0.5) * rect.width,
      y: rect.top + ((1 - this.tmpProjVec.y) * 0.5) * rect.height,
    };
  }

  private refreshPreview(): void {
    if (this.selectedBuildTile) {
      const center = this.sim.board.tileCenter(
        this.selectedBuildTile.c,
        this.selectedBuildTile.r,
      );
      const stats = this.sim.run.modifiers.resolveTowerStats(this.pickedTower, 1);
      this.previewView.showBuild(center.x, center.z, this.pickedTower, stats.range);
      return;
    }
    if (this.selectedTowerId !== null) {
      const rec = this.sim.towers.getById(this.selectedTowerId);
      if (rec) {
        const stats = this.sim.run.modifiers.resolveTowerStats(
          rec.towerId,
          rec.level,
          rec.branch,
          rec.mergeRank,
        );
        this.previewView.showInspect(rec.x, rec.z, stats.range);
        return;
      }
      this.selectedTowerId = null;
      this.clearMergePick();
    }
    this.previewView.hide();
  }

  private restartWithSeed(seed: number, withDropIn = false): void {
    this.clearSelection();
    this.paused = false;
    this.lastRunNewBest = false;
    this.boardCamera.clearShake();
    this.sim.startRun(seed, { difficulty: this.save.settings.difficulty });
    this.boardView.rebuild(this.sim.board);
    this.towerView.reset();
    this.enemyView.reset();
    this.vfxView.reset();
    this.hud.resetEffects();
    if (withDropIn) {
      this.beginDropInOrIntro();
    } else {
      this.boardView.skipDropIn();
      this.pendingIntroAfterDropIn = false;
    }
    this.syncViews(0);
    this.syncHud();
    this.publishDiagnostics();
  }

  private syncViews(dt: number): void {
    this.boardView.syncCake(this.sim.lives, this.sim.maxLives, this.visualElapsed, this.reducedMotion);
    this.enemyView.sync(this.sim.enemies, dt, this.visualElapsed, this.reducedMotion, this.mobileLite);
    this.healthBarView.sync(this.sim.enemies, this.boardCamera.camera);
    this.towerView.sync(this.sim.towers, dt, this.visualElapsed, this.reducedMotion, this.mobileLite);
    this.projectileView.sync(this.sim.projectiles);
    this.hazardView.sync(this.sim.hazards, this.visualElapsed, this.reducedMotion);
    this.lightningView.sync(this.sim.towers.arcs, this.visualElapsed, this.reducedMotion);
    this.previewView.updateMergeHighlights(this.visualElapsed, this.reducedMotion);
  }

  private applyDebugBalanceModifiers(): void {
    const m = this.sim.run.modifiers;
    const setOrClear = (id: string, scope: 'enemy' | 'tower' | 'economy', stat: string, value: number) => {
      if (Math.abs(value - 1) < 1e-4) m.remove(id);
      else m.add({ id, scope, stat, op: 'mul', value });
    };
    setOrClear('debug:enemyHp', 'enemy', 'hp', this.tuning.enemyHpMult);
    setOrClear('debug:enemySpeed', 'enemy', 'speed', this.tuning.enemySpeedMult);
    setOrClear('debug:towerDmg', 'tower', 'damage', this.tuning.towerDamageMult);
    setOrClear('debug:bounty', 'economy', 'bountyMult', this.tuning.bountyMult);
  }

  private runStressScenario(enemyCount = 100): void {
    this.restartWithSeed(this.sim.run.runSeed, false);
    this.screen = 'playing';
    this.paused = false;
    this.closeTutorial();
    this.sim.coins = 20000;

    // Place 12 upgraded towers (prioritizing Storm Teslas across bends for visible 3D bolts)
    const tiles = this.sim.board.rankedBuildableTiles(2.5);
    const roster: Array<{ type: TowerId; branch: BranchKey }> = [
      { type: 'tesla', branch: 'A' },
      { type: 'frost', branch: 'B' },
      { type: 'tesla', branch: 'A' },
      { type: 'mortar', branch: 'B' },
      { type: 'tesla', branch: 'B' },
      { type: 'dart', branch: 'A' },
      { type: 'tesla', branch: 'A' },
      { type: 'mortar', branch: 'A' },
      { type: 'frost', branch: 'A' },
      { type: 'dart', branch: 'B' },
      { type: 'tesla', branch: 'A' },
      { type: 'dart', branch: 'A' },
    ];
    for (let i = 0; i < roster.length && i < tiles.length; i += 1) {
      const t = this.sim.placeTower(roster[i].type, tiles[i].c, tiles[i].r);
      if (t) {
        this.sim.upgradeTower(t.id);
        this.sim.chooseBranch(t.id, roster[i].branch);
      }
    }

    // Spawn 100 enemies staggered evenly along the path + air lane + a Wave 5 Boss
    this.sim.jumpToWave(8);
    this.sim.waves.phase = 'clearing';
    this.sim.state = 'wave';

    const pathLen = Math.max(4, this.sim.board.totalPathLength - 1.5);
    const airLen = Math.max(3, this.sim.board.airLength - 1.0);
    const groundCount = Math.max(1, enemyCount - 16);
    const groundOrder: Array<'marble' | 'mouse' | 'robot'> = ['marble', 'mouse', 'marble', 'robot'];
    for (let i = 0; i < groundCount; i += 1) {
      const kind = groundOrder[i % groundOrder.length];
      const stats = {
        ...this.sim.run.modifiers.resolveEnemyStats(kind, 8),
        hp: kind === 'robot' ? 450 : 120,
      };
      this.sim.enemies.spawnAt(stats, 0.5 + (i / groundCount) * (pathLen * 0.72));
    }
    const planeStats = this.sim.run.modifiers.resolveEnemyStats('plane', 8);
    for (let i = 0; i < 15; i += 1) {
      this.sim.enemies.spawnAt(planeStats, 0.5 + (i / 15) * (airLen * 0.68));
    }
    const bossStats = this.sim.run.modifiers.resolveEnemyStats('boss', 5);
    this.sim.enemies.spawnAt(bossStats, pathLen * 0.35);

    this.syncViews(0);
    this.syncHud();
    this.publishDiagnostics();
  }

  private syncHud(): void {
    const snap = this.sim.snapshot();
    const econ = this.sim.run.modifiers.resolveEconomy();

    let inspect: InspectHudData | null = null;
    if (this.selectedTowerId !== null) {
      const rec = this.sim.towers.getById(this.selectedTowerId);
      if (rec) {
        const stats = this.sim.run.modifiers.resolveTowerStats(
          rec.towerId,
          rec.level,
          rec.branch,
          rec.mergeRank,
        );
        const mergeCount = this.sim.towers.findMergePartners(rec.id).length;
        inspect = {
          record: rec,
          stats,
          upgradeCost: this.sim.upgradeCost(rec.id),
          branchACost: this.sim.branchCost(rec.id, 'A'),
          branchBCost: this.sim.branchCost(rec.id, 'B'),
          branchAName: TOWERS[rec.towerId].upgrades.branches.A.name,
          branchAHint: TOWERS[rec.towerId].upgrades.branches.A.summary,
          branchBName: TOWERS[rec.towerId].upgrades.branches.B.name,
          branchBHint: TOWERS[rec.towerId].upgrades.branches.B.summary,
          canMerge: mergeCount > 0,
          mergeCount,
          sellRefund: this.sim.sellRefund(rec.id),
        };
      }
    }

    const towerCosts: Record<TowerId, number> = {
      dart: this.sim.towerCost('dart'),
      mortar: this.sim.towerCost('mortar'),
      frost: this.sim.towerCost('frost'),
      tesla: this.sim.towerCost('tesla'),
    };

    const bestStars = this.save.bestStarsByStyle.kitchen ?? 0;

    this.hud.update({
      screen: this.screen,
      paused: this.paused,
      gameSpeed: this.gameSpeed,
      muted: this.audio.isMuted(),
      state: snap.state,
      lives: snap.lives,
      maxLives: snap.maxLives,
      coins: snap.coins,
      wave: snap.wave,
      totalWaves: snap.totalWaves,
      wavePhase: snap.wavePhase,
      countdownLeft: snap.countdownLeft,
      earlyCallRate: econ.earlyCallCoinsPerSec,
      bossActive: snap.bossActive,
      bossName: snap.bossName,
      bossTrait: snap.bossTrait,
      bossHpFrac: snap.bossHpFrac,
      buildOpen: this.selectedBuildTile !== null,
      pickedTower: this.pickedTower,
      towerCosts,
      inspect,
      mergePicking: this.mergeSourceId !== null,
      difficulty: snap.difficulty,
      endlessMode: snap.endlessMode,
      endlessBestWave: this.save.endlessBestWave,
      stars: snap.state === 'won' ? computeStars(snap.lives) : 0,
      bestStars,
      isNewBest: this.lastRunNewBest,
      runSeed: snap.runSeed,
      showSeed: import.meta.env.DEV,
      showNudge: !this.save.seenNudge,
      activeTutorial: this.activeTutorial,
      reducedMotion: this.reducedMotion,
    });
  }

  private fitViewport(forceCameraFit: boolean): void {
    const resized = resizeRenderer(this.renderer, this.tuning.maxDpr, (w, h) => {
      const pad = this.hud.getSafePadding();
      this.lastSafePad = pad;
      this.boardCamera.fit(w, h, pad.top, pad.bottom);
    });
    if (!resized && forceCameraFit) {
      const w = Math.max(1, Math.floor(this.canvas.clientWidth));
      const h = Math.max(1, Math.floor(this.canvas.clientHeight));
      const pad = this.hud.getSafePadding();
      this.lastSafePad = pad;
      this.boardCamera.fit(w, h, pad.top, pad.bottom);
    }
  }

  private publishDiagnostics(): void {
    const info = this.renderer.info;
    const snap = this.sim.snapshot();
    window.__THREE_GAME_DIAGNOSTICS__ = {
      frame: this.frame,
      elapsed: this.sim.elapsed,
      screen: this.screen,
      paused: this.paused,
      tutorialPaused: this.tutorialPaused,
      activeTutorial: this.activeTutorial,
      tutorialAnimating: this.hud.tutorialAnimating,
      showNudge: !this.save.seenNudge,
      gameSpeed: this.gameSpeed,
      muted: this.audio.isMuted(),
      bestStars: this.save.bestStarsByStyle.kitchen ?? 0,
      difficulty: snap.difficulty,
      endlessMode: snap.endlessMode,
      endlessBestWave: this.save.endlessBestWave,
      mergePicking: this.mergeSourceId !== null,
      dropInActive: this.boardView.isDroppingIn,
      dropInProgress: this.boardView.dropInProgress,
      cakeSlicesVisible: this.boardView.cakeSlicesVisible,
      audioUnlocked: this.audio.isUnlocked(),
      activeVfxParticles: this.vfxView.activeCount,
      activeFlyingCoins: this.hud.activeFlyingCoins,
      cameraShake: this.boardCamera.shakeAmount,
      mobileLite: this.mobileLite,
      perf: this.loop.getPerfMetrics(),
      orientation: this.boardCamera.isPortrait ? 'portrait' : 'landscape',
      runSeed: snap.runSeed,
      mapSignature: snap.mapSignature,
      mapFallback: snap.mapFallback,
      state: snap.state,
      wave: snap.wave,
      totalWaves: snap.totalWaves,
      wavePhase: snap.wavePhase,
      countdownLeft: snap.countdownLeft,
      coins: snap.coins,
      lives: snap.lives,
      cakeHp: snap.lives,
      cakeMax: snap.maxLives,
      bossActive: snap.bossActive,
      bossId: snap.bossId,
      bossName: snap.bossName,
      bossHpFrac: snap.bossHpFrac,
      visibleHealthBars: this.healthBarView.visibleCount,
      enemiesAlive: snap.enemiesAlive,
      towers: snap.towers,
      pathCells: snap.pathCells,
      safePad: this.lastSafePad,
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
        dpr: Math.min(window.devicePixelRatio || 1, this.tuning.maxDpr),
      },
    };
  }

  private installTestHooks(): void {
    const hooks: NonNullable<Window['__THREE_GAME_TEST_HOOKS__']> = {
      seed: (value: number) => {
        this.restartWithSeed(value, false);
      },
      setState: (name: string) => {
        if (name === 'title') {
          this.clearSelection();
          this.paused = false;
          this.boardView.skipDropIn();
          this.pendingIntroAfterDropIn = false;
          this.screen = 'title';
          this.syncHud();
          this.publishDiagnostics();
          return { state: 'title' };
        }
        if (name === 'build' || name === 'playing') {
          this.restartWithSeed(this.sim.run.runSeed, false);
          this.screen = 'playing';
          this.syncHud();
          this.publishDiagnostics();
          return { state: this.sim.state };
        }
        if (name === 'wave') {
          this.restartWithSeed(this.sim.run.runSeed, false);
          this.screen = 'playing';
          this.sim.callWave();
          this.syncViews(0);
          this.syncHud();
          this.publishDiagnostics();
          return { state: this.sim.state };
        }
        if (name === 'paused') {
          this.screen = 'playing';
          this.paused = true;
          this.boardView.skipDropIn();
          this.pendingIntroAfterDropIn = false;
          this.closeTutorial();
          this.clearMergePick();
          this.syncHud();
          this.publishDiagnostics();
          return { state: 'paused' };
        }
        if (name === 'won') {
          this.screen = 'playing';
          this.paused = false;
          this.boardView.skipDropIn();
          this.sim.state = 'won';
          this.clearSelection();
          this.syncHud();
          this.publishDiagnostics();
          return { state: this.sim.state };
        }
        if (name === 'lost') {
          this.screen = 'playing';
          this.paused = false;
          this.boardView.skipDropIn();
          this.sim.lives = 0;
          this.sim.state = 'lost';
          this.clearSelection();
          this.syncHud();
          this.publishDiagnostics();
          return { state: this.sim.state };
        }
        throw new Error(`Unknown state: ${name}`);
      },
      setPausedForScreenshot: (paused: boolean) => {
        this.pausedForScreenshot = paused;
      },
      setReducedMotion: (enabled: boolean) => {
        this.reducedMotion = enabled;
        this.syncHud();
      },
      hideDebugUi: (hidden: boolean) => {
        this.debugTools.setHidden(hidden);
      },
    };

    if (import.meta.env.DEV) {
      hooks.startRun = (seed: number) => {
        this.restartWithSeed(seed, false);
        this.screen = 'playing';
        this.syncHud();
        this.publishDiagnostics();
      };
      hooks.setDifficulty = (difficulty: number) => {
        const clamped = clampDifficulty(difficulty);
        this.save = setDifficultySetting(clamped);
        this.restartWithSeed(this.sim.run.runSeed, false);
      };
      hooks.grantCoins = (amount: number) => {
        this.sim.coins = Math.max(0, Math.round(amount));
        this.syncHud();
        this.publishDiagnostics();
      };
      hooks.placeTower = (towerId: TowerId, c: number, r: number) => {
        const rec = this.sim.placeTower(towerId, c, r);
        this.syncViews(0);
        this.syncHud();
        this.publishDiagnostics();
        return rec ? rec.id : null;
      };
      hooks.upgradeTower = (id: number) => {
        const ok = this.sim.upgradeTower(id);
        this.syncViews(0);
        this.syncHud();
        this.publishDiagnostics();
        return ok;
      };
      hooks.chooseBranch = (id: number, branch: BranchKey) => {
        const ok = this.sim.chooseBranch(id, branch);
        this.syncViews(0);
        this.syncHud();
        this.publishDiagnostics();
        return ok;
      };
      hooks.mergeTowers = (targetId: number, partnerId: number) => {
        const ok = this.sim.mergeTowers(targetId, partnerId);
        this.syncViews(0);
        this.syncHud();
        this.publishDiagnostics();
        return ok;
      };
      hooks.sellTower = (id: number) => {
        const refund = this.sim.sellTower(id);
        if (this.selectedTowerId === id) this.clearSelection();
        this.syncViews(0);
        this.syncHud();
        this.publishDiagnostics();
        return refund;
      };
      hooks.continueEndless = () => {
        const ok = this.sim.continueEndless();
        this.syncViews(0);
        this.syncHud();
        this.publishDiagnostics();
        return ok;
      };
      hooks.skipDropIn = () => {
        this.boardView.skipDropIn();
        this.onDropInCompleted();
        this.syncHud();
        this.publishDiagnostics();
      };
      hooks.getBuildableTiles = (range = 2.5) => {
        return this.sim.board.rankedBuildableTiles(range);
      };
      hooks.simulate = (seconds: number) => {
        const dt = 1 / 30;
        const steps = Math.max(1, Math.round(seconds / dt));
        for (let i = 0; i < steps; i += 1) {
          this.sim.step(dt);
          this.visualElapsed += dt;
          this.vfxView.update(dt, this.reducedMotion);
          this.hud.updateEffects(dt, this.reducedMotion);
          this.boardCamera.updateShake(dt, this.reducedMotion, this.pausedForScreenshot);
        }
        this.syncViews(dt);
        this.syncHud();
        this.publishDiagnostics();
      };
      hooks.jumpToWave = (wave: number) => {
        this.sim.jumpToWave(wave);
        this.syncViews(0);
        this.syncHud();
        this.publishDiagnostics();
      };
      hooks.spawnStressTest = (enemyCount = 100) => {
        this.runStressScenario(enemyCount);
      };
      hooks.winRun = (livesLeft = 19) => {
        this.screen = 'playing';
        this.paused = false;
        this.sim.enemies.reset();
        this.sim.projectiles.reset();
        this.sim.hazards.reset();
        this.sim.lives = Math.max(1, Math.min(this.sim.maxLives, livesLeft));
        this.sim.state = 'won';
        const stars = computeStars(this.sim.lives);
        this.sim.events.emit('win', { livesLeft: this.sim.lives, stars });
        this.syncViews(0);
        this.syncHud();
        this.publishDiagnostics();
      };
      hooks.setTimeScale = (scale: number) => {
        this.tuning.timeScale = Math.max(0.1, Math.min(20, scale));
      };
      hooks.tileScreenPosition = (c: number, r: number) => {
        return this.boardView.tileToScreen(c, r, this.boardCamera.camera, this.canvas);
      };
    }

    window.__THREE_GAME_TEST_HOOKS__ = hooks;
  }
}
