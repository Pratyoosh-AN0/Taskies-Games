import { difficultyLabel } from '../data/rules';
import { FIRST_RUN_NUDGE, TUTORIALS, type TutorialId } from '../data/tutorials';
import { TOWER_ORDER, TOWERS, type TowerId } from '../data/towers';
import { wavePreview, WAVES } from '../data/waves';
import type { ResolvedTowerStats } from '../sim/RunModifiers';
import type { SimStateName } from '../sim/Simulation';
import type { TowerRecord } from '../sim/TowerSim';
import type { WavePhase } from '../sim/WaveSim';
import { CoinFlyOverlay } from './CoinFlyOverlay';
import { TutorialPreview } from './TutorialPreview';

const ENEMY_SHORT: Record<string, string> = {
  mouse: 'Mouse',
  marble: 'Marble',
  robot: 'Robot',
  plane: 'Plane',
  boss: 'Jack',
  boss_blimp: 'Zeppelin',
  boss_golem: 'Titan',
};

export interface InspectHudData {
  record: TowerRecord;
  stats: ResolvedTowerStats;
  upgradeCost: number | null;
  branchACost: number | null;
  branchBCost: number | null;
  branchAName: string;
  branchAHint: string;
  branchBName: string;
  branchBHint: string;
  canMerge: boolean;
  mergeCount: number;
  sellRefund: number;
}

export interface HudSnapshot {
  screen: 'title' | 'playing';
  paused: boolean;
  gameSpeed: 1 | 2;
  muted: boolean;
  state: SimStateName;
  lives: number;
  maxLives: number;
  coins: number;
  wave: number;
  totalWaves: number;
  wavePhase: WavePhase;
  countdownLeft: number;
  earlyCallRate: number;
  bossActive: boolean;
  bossName: string;
  bossTrait: string;
  bossHpFrac: number;
  buildOpen: boolean;
  pickedTower: TowerId;
  towerCosts: Record<TowerId, number>;
  inspect: InspectHudData | null;
  mergePicking: boolean;
  difficulty: number;
  endlessMode: boolean;
  endlessBestWave: number;
  stars: number;
  bestStars: number;
  isNewBest: boolean;
  runSeed: number;
  showSeed: boolean;
  showNudge: boolean;
  activeTutorial: TutorialId | null;
  reducedMotion: boolean;
}

export class Hud {
  readonly hudBar = this.getElement('#hud');
  readonly callWaveBtn = this.getElement<HTMLButtonElement>('#call-wave-btn');
  readonly speedBtn = this.getElement<HTMLButtonElement>('#speed-btn');
  readonly pauseBtn = this.getElement<HTMLButtonElement>('#pause-btn');
  readonly muteBtn = this.getElement<HTMLButtonElement>('#mute-btn');
  readonly buildPanel = this.getElement('#build-panel');
  readonly buildBtn = this.getElement<HTMLButtonElement>('#build-btn');
  readonly cancelBuildBtn = this.getElement<HTMLButtonElement>('#cancel-build-btn');
  readonly inspectPanel = this.getElement('#inspect-panel');
  readonly upgradeBtn = this.getElement<HTMLButtonElement>('#upgrade-btn');
  readonly mergeBtn = this.getElement<HTMLButtonElement>('#merge-btn');
  readonly branchABtn = this.getElement<HTMLButtonElement>('#branch-a-btn');
  readonly branchBBtn = this.getElement<HTMLButtonElement>('#branch-b-btn');
  readonly sellBtn = this.getElement<HTMLButtonElement>('#sell-btn');
  readonly closeInspectBtn = this.getElement<HTMLButtonElement>('#close-inspect-btn');
  readonly tutorialCard = this.getElement('#tutorial-card');
  readonly tutorialGotItBtn = this.getElement<HTMLButtonElement>('#tutorial-got-it-btn');
  readonly titleOverlay = this.getElement('#title-overlay');
  readonly difficultySlider = this.getElement<HTMLInputElement>('#difficulty-slider');
  readonly playBtn = this.getElement<HTMLButtonElement>('#play-btn');
  readonly titleMuteBtn = this.getElement<HTMLButtonElement>('#title-mute-btn');
  readonly pauseOverlay = this.getElement('#pause-overlay');
  readonly resumeBtn = this.getElement<HTMLButtonElement>('#resume-btn');
  readonly pauseRestartBtn = this.getElement<HTMLButtonElement>('#pause-restart-btn');
  readonly pauseMuteBtn = this.getElement<HTMLButtonElement>('#pause-mute-btn');
  readonly resetTipsBtn = this.getElement<HTMLButtonElement>('#reset-tips-btn');
  readonly pauseMenuBtn = this.getElement<HTMLButtonElement>('#pause-menu-btn');
  readonly endOverlay = this.getElement('#end-overlay');
  readonly endlessBtn = this.getElement<HTMLButtonElement>('#endless-btn');
  readonly replayBtn = this.getElement<HTMLButtonElement>('#replay-btn');
  readonly endMenuBtn = this.getElement<HTMLButtonElement>('#end-menu-btn');
  readonly pickButtons: Record<TowerId, HTMLButtonElement>;

  private readonly cakePill = this.getElement('#cake-pill');
  private readonly cakeValue = this.getElement('#cake-value');
  private readonly cakeBarFill = this.getElement('#cake-bar-fill');
  private readonly coinsPill = this.getElement('#coins-pill');
  private readonly coinsValue = this.getElement('#coins-value');
  private readonly waveValue = this.getElement('#wave-value');
  private readonly waveTotal = this.getElement('#wave-total');
  private readonly previewTitle = this.getElement('#preview-title');
  private readonly previewRoster = this.getElement('#preview-roster');
  private readonly badgeAir = this.getElement('#badge-air');
  private readonly badgeBoss = this.getElement('#badge-boss');
  private readonly badgeSpike = this.getElement('#badge-spike');
  private readonly bossBar = this.getElement('#boss-bar');
  private readonly bossLabel = this.getElement('#boss-label');
  private readonly bossBarFill = this.getElement('#boss-bar-fill');
  private readonly seedLabel = this.getElement('#seed-label');
  private readonly nudgePill = this.getElement('#nudge-pill');
  private readonly muteIcoOn = this.getElement('#mute-ico-on');
  private readonly muteIcoOff = this.getElement('#mute-ico-off');
  private readonly inspectStats = this.getElement('#inspect-stats');
  private readonly mergePrompt = this.getElement('#merge-prompt');
  private readonly branchATitle = this.branchABtn.querySelector<HTMLElement>('.branch-title')!;
  private readonly branchAHint = this.branchABtn.querySelector<HTMLElement>('.branch-hint')!;
  private readonly branchBTitle = this.branchBBtn.querySelector<HTMLElement>('.branch-title')!;
  private readonly branchBHint = this.branchBBtn.querySelector<HTMLElement>('.branch-hint')!;
  private readonly tutorialTitle = this.getElement('#tutorial-title');
  private readonly tutorialTag = this.getElement('#tutorial-tag');
  private readonly tutorialCopy = this.getElement('#tutorial-copy');
  private readonly tutorialPreview: TutorialPreview;
  private readonly coinOverlay: CoinFlyOverlay;
  private readonly titleBestStars = this.getElement('#title-best-stars');
  private readonly titleEndlessBest = this.getElement('#title-endless-best');
  private readonly difficultyValue = this.getElement('#difficulty-value');
  private readonly pauseDifficulty = this.getElement('#pause-difficulty');
  private readonly endTitle = this.getElement('#end-title');
  private readonly endStars = this.getElement('#end-stars');
  private readonly endNewBest = this.getElement('#end-new-best');
  private readonly endSummary = this.getElement('#end-summary');
  private readonly endBestLine = this.getElement('#end-best-line');

  private flashTimer: number | null = null;
  private lastCakeText = '';
  private lastCakeWidth = '';
  private lastCoins = '';
  private lastWave = '';
  private lastTotal = '';
  private lastPreviewKey = '';
  private lastSeed = '';
  private lastSpeedKey = '';
  private lastMuteKey = '';
  private lastBossActive: boolean | null = null;
  private lastBossLabel = '';
  private lastBossWidth = '';
  private lastCallText = '';
  private lastCallDisabled: boolean | null = null;
  private lastBuildKey = '';
  private lastInspectKey = '';
  private lastNudge: boolean | null = null;
  private lastTutorialKey = '';
  private lastScreenKey = '';
  private lastEndKey = '';

  constructor() {
    this.pickButtons = {
      dart: this.getElement<HTMLButtonElement>('#pick-dart'),
      mortar: this.getElement<HTMLButtonElement>('#pick-mortar'),
      frost: this.getElement<HTMLButtonElement>('#pick-frost'),
      tesla: this.getElement<HTMLButtonElement>('#pick-tesla'),
    };
    this.nudgePill.textContent = FIRST_RUN_NUDGE;
    const tutCanvas = this.getElement<HTMLCanvasElement>('#tutorial-canvas');
    this.tutorialPreview = new TutorialPreview(tutCanvas);
    this.coinOverlay = new CoinFlyOverlay(this.coinsPill);
  }

  get tutorialAnimating(): boolean {
    return this.tutorialPreview.isRunning();
  }

  get activeFlyingCoins(): number {
    return this.coinOverlay.activeCount;
  }

  spawnFlyingCoins(screenX: number, screenY: number, count: number, reducedMotion: boolean): void {
    this.coinOverlay.spawn(screenX, screenY, count, reducedMotion);
  }

  updateEffects(dt: number, reducedMotion: boolean, onCoinArrive?: () => void): void {
    this.coinOverlay.update(dt, reducedMotion, onCoinArrive);
  }

  resetEffects(): void {
    this.coinOverlay.reset();
  }

  flashCakeDamage(): void {
    this.cakePill.classList.add('flash');
    if (this.flashTimer !== null) {
      window.clearTimeout(this.flashTimer);
    }
    this.flashTimer = window.setTimeout(() => {
      this.cakePill.classList.remove('flash');
      this.flashTimer = null;
    }, 300);
  }

  update(snap: HudSnapshot): void {
    const cakeText = `${snap.lives} / ${snap.maxLives}`;
    if (cakeText !== this.lastCakeText) {
      this.cakeValue.textContent = cakeText;
      this.lastCakeText = cakeText;
    }
    const cakePct = `${Math.max(0, Math.min(100, (snap.lives / Math.max(1, snap.maxLives)) * 100)).toFixed(1)}%`;
    if (cakePct !== this.lastCakeWidth) {
      this.cakeBarFill.style.width = cakePct;
      this.lastCakeWidth = cakePct;
    }

    const coinsStr = String(snap.coins);
    if (coinsStr !== this.lastCoins) {
      this.coinsValue.textContent = coinsStr;
      this.lastCoins = coinsStr;
    }

    const waveStr = String(snap.wave);
    if (waveStr !== this.lastWave) {
      this.waveValue.textContent = waveStr;
      this.lastWave = waveStr;
    }
    const totalStr = snap.endlessMode ? '∞' : String(snap.totalWaves);
    if (totalStr !== this.lastTotal) {
      this.waveTotal.textContent = totalStr;
      this.lastTotal = totalStr;
    }

    const previewWaveNum =
      snap.wavePhase === 'awaitStart' || snap.wavePhase === 'countdown'
        ? snap.wave
        : snap.wave + 1;
    const previewKey = `${previewWaveNum}:${snap.wavePhase}:${snap.endlessMode}`;
    if (previewKey !== this.lastPreviewKey) {
      this.lastPreviewKey = previewKey;
      const pv =
        !snap.endlessMode && previewWaveNum > WAVES.length ? null : wavePreview(previewWaveNum);
      if (!pv) {
        this.previewTitle.textContent = 'Final Wave';
        this.previewRoster.textContent = 'Defeat the Finale!';
        this.badgeAir.classList.add('hidden');
        this.badgeBoss.classList.add('hidden');
        this.badgeSpike.classList.add('hidden');
      } else {
        const prefix =
          snap.wavePhase === 'awaitStart' || snap.wavePhase === 'countdown'
            ? `Wave ${pv.wave}`
            : `Next ${pv.wave}`;
        this.previewTitle.textContent = prefix;
        this.previewRoster.textContent = pv.counts
          .map((c) => `${c.count} ${ENEMY_SHORT[c.enemy] ?? c.enemy}`)
          .join(' · ');
        this.badgeAir.classList.toggle('hidden', !pv.hasAir);
        this.badgeBoss.classList.toggle('hidden', !pv.isBoss);
        this.badgeSpike.classList.toggle('hidden', !pv.spike);
        if (pv.spike) {
          this.badgeSpike.textContent = pv.spike.toUpperCase();
        }
      }
    }

    if (snap.showSeed) {
      const seedTxt = `seed:${snap.runSeed}`;
      if (seedTxt !== this.lastSeed) {
        this.seedLabel.textContent = seedTxt;
        this.seedLabel.classList.remove('hidden');
        this.lastSeed = seedTxt;
      }
    }

    const speedKey = `${snap.gameSpeed}`;
    if (speedKey !== this.lastSpeedKey) {
      this.lastSpeedKey = speedKey;
      this.speedBtn.textContent = `${snap.gameSpeed}×`;
      this.speedBtn.classList.toggle('fast', snap.gameSpeed === 2);
    }

    const muteKey = `${snap.muted}`;
    if (muteKey !== this.lastMuteKey) {
      this.lastMuteKey = muteKey;
      this.muteBtn.classList.toggle('muted', snap.muted);
      this.muteIcoOn.classList.toggle('hidden', snap.muted);
      this.muteIcoOff.classList.toggle('hidden', !snap.muted);
      const label = snap.muted ? 'Sound: Off' : 'Sound: On';
      this.titleMuteBtn.textContent = label;
      this.pauseMuteBtn.textContent = label;
    }

    const bossShow = snap.screen === 'playing' && snap.bossActive;
    if (bossShow !== this.lastBossActive) {
      this.bossBar.classList.toggle('panel-hidden', !bossShow);
      this.lastBossActive = bossShow;
    }
    if (bossShow) {
      const label = snap.bossTrait ? `${snap.bossName} · ${snap.bossTrait}` : snap.bossName;
      if (label !== this.lastBossLabel) {
        this.bossLabel.textContent = label;
        this.lastBossLabel = label;
      }
      const w = `${Math.max(0, Math.min(100, snap.bossHpFrac * 100)).toFixed(1)}%`;
      if (w !== this.lastBossWidth) {
        this.bossBarFill.style.width = w;
        this.lastBossWidth = w;
      }
    }

    const nudgeShow =
      snap.screen === 'playing' &&
      !snap.paused &&
      !snap.bossActive &&
      snap.activeTutorial === null &&
      snap.showNudge &&
      (snap.state === 'build' || snap.state === 'wave');
    if (nudgeShow !== this.lastNudge) {
      this.nudgePill.classList.toggle('hidden', !nudgeShow);
      this.lastNudge = nudgeShow;
    }

    let callText = '';
    let callDisabled = true;
    if (snap.state === 'won' || snap.state === 'lost') {
      callText = snap.state === 'won' ? 'Victory' : 'Defeat';
      callDisabled = true;
    } else if (snap.wavePhase === 'awaitStart') {
      callText = `Start Wave ${snap.wave}`;
      callDisabled = false;
    } else if (snap.wavePhase === 'countdown') {
      const bonus = Math.floor(snap.earlyCallRate * snap.countdownLeft);
      callText = `Call Wave ${snap.wave} (+${bonus})`;
      callDisabled = false;
    } else {
      callText = `Wave ${snap.wave} active`;
      callDisabled = true;
    }
    if (callText !== this.lastCallText) {
      this.callWaveBtn.textContent = callText;
      this.lastCallText = callText;
    }
    if (callDisabled !== this.lastCallDisabled) {
      this.callWaveBtn.disabled = callDisabled;
      this.lastCallDisabled = callDisabled;
    }

    const playable =
      snap.screen === 'playing' &&
      !snap.paused &&
      (snap.state === 'build' || snap.state === 'wave');

    const buildOpen = snap.buildOpen && playable;
    const pickedCost = snap.towerCosts[snap.pickedTower];
    const buildKey = `${buildOpen}:${snap.pickedTower}:${snap.coins}:${pickedCost}`;
    if (buildKey !== this.lastBuildKey) {
      this.lastBuildKey = buildKey;
      this.buildPanel.classList.toggle('panel-hidden', !buildOpen);
      if (buildOpen) {
        for (const id of TOWER_ORDER) {
          const btn = this.pickButtons[id];
          const cost = snap.towerCosts[id];
          const strong = btn.querySelector('strong');
          if (strong) strong.textContent = `${TOWERS[id].name} · ${cost}`;
          btn.classList.toggle('active', id === snap.pickedTower);
          btn.classList.toggle('unaffordable', snap.coins < cost);
        }
        this.buildBtn.textContent = `Build ${TOWERS[snap.pickedTower].name} · ${pickedCost}`;
        this.buildBtn.disabled = snap.coins < pickedCost;
      }
    }

    const inspectOpen = snap.inspect !== null && playable;
    const insp = snap.inspect;
    const inspectKey = insp
      ? `${inspectOpen}:${insp.record.id}:${insp.record.version}:${snap.coins}:${insp.sellRefund}:${insp.canMerge}:${insp.mergeCount}:${snap.mergePicking}`
      : `${inspectOpen}:none`;
    if (inspectKey !== this.lastInspectKey) {
      this.lastInspectKey = inspectKey;
      this.inspectPanel.classList.toggle('panel-hidden', !inspectOpen);
      if (inspectOpen && insp) {
        const { record, stats } = insp;
        const dmgStr = Number.isInteger(stats.damage)
          ? String(stats.damage)
          : stats.damage.toFixed(1);
        const rateStr = stats.rate.toFixed(2).replace(/\.?0+$/, '');
        const rangeStr = stats.range.toFixed(2).replace(/\.?0+$/, '');
        const airStr = stats.targets.air ? 'Air+Ground' : 'Ground';
        const mergeStars = record.mergeRank > 0 ? ` ${'★'.repeat(record.mergeRank)}` : '';
        this.inspectStats.textContent = `${stats.name} Lv ${record.level}${mergeStars} · DMG ${dmgStr} · ${rateStr}/s · RNG ${rangeStr} · ${airStr}`;

        this.mergePrompt.classList.toggle('hidden', !snap.mergePicking);
        this.mergeBtn.classList.toggle('hidden', !insp.canMerge);
        this.mergeBtn.classList.toggle('active', snap.mergePicking);
        if (insp.canMerge) {
          this.mergeBtn.textContent = snap.mergePicking
            ? 'Cancel Merge'
            : record.level === 1
              ? `Merge → Lv 2 (${insp.mergeCount})`
              : `Merge ★ (${insp.mergeCount})`;
        }

        if (record.level === 1 && insp.upgradeCost !== null) {
          this.upgradeBtn.classList.remove('hidden');
          this.upgradeBtn.textContent = `Upgrade · ${insp.upgradeCost}`;
          this.upgradeBtn.disabled = snap.coins < insp.upgradeCost;
          this.branchABtn.classList.add('hidden');
          this.branchBBtn.classList.add('hidden');
        } else if (record.level === 2 && insp.branchACost !== null && insp.branchBCost !== null) {
          this.upgradeBtn.classList.add('hidden');
          this.branchABtn.classList.remove('hidden');
          this.branchBBtn.classList.remove('hidden');
          this.branchATitle.textContent = `${insp.branchAName} · ${insp.branchACost}`;
          this.branchAHint.textContent = insp.branchAHint;
          this.branchBTitle.textContent = `${insp.branchBName} · ${insp.branchBCost}`;
          this.branchBHint.textContent = insp.branchBHint;
          this.branchABtn.disabled = snap.coins < insp.branchACost;
          this.branchBBtn.disabled = snap.coins < insp.branchBCost;
        } else {
          this.upgradeBtn.classList.add('hidden');
          this.branchABtn.classList.add('hidden');
          this.branchBBtn.classList.add('hidden');
        }

        this.sellBtn.textContent = `Sell +${insp.sellRefund}`;
      } else {
        this.mergePrompt.classList.add('hidden');
      }
    }

    const tutId = playable ? snap.activeTutorial : null;
    const tutKey = `${tutId ?? 'none'}:${snap.reducedMotion}`;
    if (tutKey !== this.lastTutorialKey) {
      this.lastTutorialKey = tutKey;
      this.tutorialCard.classList.toggle('panel-hidden', tutId === null);
      this.tutorialCard.classList.toggle('intro-mode', tutId === 'intro');
      if (tutId) {
        const spec = TUTORIALS[tutId];
        this.tutorialTitle.textContent = spec.title;
        this.tutorialTag.textContent = spec.roleTag;
        this.tutorialCopy.textContent = spec.copy;
        this.tutorialPreview.start(tutId, snap.reducedMotion);
      } else {
        this.tutorialPreview.stop();
      }
    }

    const screenKey = `${snap.screen}:${snap.paused}:${snap.bestStars}:${snap.difficulty}:${snap.endlessBestWave}`;
    if (screenKey !== this.lastScreenKey) {
      this.lastScreenKey = screenKey;
      this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
      if (snap.screen === 'title') {
        this.difficultySlider.value = snap.difficulty.toFixed(2);
        this.difficultyValue.textContent = `${snap.difficulty.toFixed(2)}× ${difficultyLabel(snap.difficulty)}`;
        if (snap.bestStars > 0) {
          const starsTxt = '★'.repeat(snap.bestStars) + '☆'.repeat(Math.max(0, 3 - snap.bestStars));
          this.titleBestStars.textContent = `Best: ${starsTxt}`;
          this.titleBestStars.classList.remove('hidden');
        } else {
          this.titleBestStars.classList.add('hidden');
        }
        if (snap.endlessBestWave > WAVES.length) {
          this.titleEndlessBest.textContent = `Endless Best: W${snap.endlessBestWave}`;
          this.titleEndlessBest.classList.remove('hidden');
        } else {
          this.titleEndlessBest.classList.add('hidden');
        }
      }
      this.pauseDifficulty.textContent = `Difficulty: ${snap.difficulty.toFixed(2)}× ${difficultyLabel(snap.difficulty)}`;
      this.pauseOverlay.classList.toggle(
        'hidden',
        !(snap.screen === 'playing' && snap.paused && snap.state !== 'won' && snap.state !== 'lost'),
      );
    }

    const endShow = snap.screen === 'playing' && (snap.state === 'won' || snap.state === 'lost');
    const endKey = endShow
      ? `${snap.state}:${snap.stars}:${snap.bestStars}:${snap.isNewBest}:${snap.lives}:${snap.wave}:${snap.endlessMode}:${snap.endlessBestWave}`
      : 'playing';
    if (endKey !== this.lastEndKey) {
      this.lastEndKey = endKey;
      if (endShow) {
        this.endOverlay.classList.remove('hidden');
        this.endTitle.textContent = snap.state === 'won' ? 'Victory!' : 'Defeat!';
        const filled = '★'.repeat(snap.stars);
        const empty = '☆'.repeat(Math.max(0, 3 - snap.stars));
        this.endStars.textContent = snap.endlessMode ? '∞' : `${filled}${empty}`;
        this.endNewBest.classList.toggle('hidden', !(snap.state === 'won' && snap.isNewBest));
        this.endlessBtn.classList.toggle('hidden', snap.state !== 'won');
        this.endSummary.textContent =
          snap.state === 'won'
            ? `Cake defended with ${snap.lives} lives left!`
            : snap.endlessMode
              ? `Endless run reached Wave ${snap.wave}!`
              : `Wind-up toys reached the cake on Wave ${snap.wave}.`;
        if (snap.endlessMode && snap.endlessBestWave > WAVES.length) {
          this.endBestLine.textContent = `Endless Best: Wave ${snap.endlessBestWave}`;
          this.endBestLine.classList.remove('hidden');
        } else if (snap.bestStars > 0) {
          const bestTxt = '★'.repeat(snap.bestStars) + '☆'.repeat(Math.max(0, 3 - snap.bestStars));
          this.endBestLine.textContent = `Saved Best: ${bestTxt}`;
          this.endBestLine.classList.remove('hidden');
        } else {
          this.endBestLine.classList.add('hidden');
        }
      } else {
        this.endOverlay.classList.add('hidden');
      }
    }
  }

  getSafePadding(): { top: number; bottom: number } {
    const hudRect = this.hudBar.getBoundingClientRect();
    const buildRect = this.buildPanel.getBoundingClientRect();
    const inspectRect = this.inspectPanel.getBoundingClientRect();
    const top = Math.max(58, Math.ceil(hudRect.bottom + 8));
    const bottom = Math.max(70, Math.ceil(Math.max(buildRect.height, inspectRect.height) + 8));
    document.documentElement.style.setProperty('--bottom-safe', `${bottom}px`);
    return { top, bottom };
  }

  dispose(): void {
    this.tutorialPreview.stop();
    this.coinOverlay.dispose();
  }

  private getElement<T extends HTMLElement = HTMLElement>(selector: string): T {
    const element = document.querySelector<T>(selector);
    if (!element) throw new Error(`Missing HUD element: ${selector}`);
    return element;
  }
}
