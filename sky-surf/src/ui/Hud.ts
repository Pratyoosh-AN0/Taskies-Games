import type { SurfSnapshot } from '../sim/SurfSim';
import type { StageSplitResult } from '../sim/SplitTracker';
import type { CameraMode } from '../view/CameraRig';

export interface HudCallbacks {
  onRestart: () => void;
  onToggleCamera: () => void;
  onToggleMute: () => void;
  onToggleGhost: () => void;
  onTogglePause: () => void;
  onJumpStage: (stage: number) => void;
  onOpenMenu: () => void;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const cs = Math.floor((seconds * 100) % 100);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

export class Hud {
  private readonly speedEl = document.getElementById('hud-speed')!;
  private readonly timerEl = document.getElementById('hud-timer')!;
  private readonly stageEl = document.getElementById('hud-stage')!;
  private readonly splitToastEl = document.getElementById('split-toast')!;
  private readonly goalToastEl = document.getElementById('goal-toast')!;
  private readonly onboardingEl = document.getElementById('onboarding-hint')!;
  private readonly speedometerEl = document.querySelector('.speedometer') as HTMLElement;
  private readonly camBtn = document.getElementById('cam-btn') as HTMLButtonElement;
  private readonly muteBtn = document.getElementById('mute-btn') as HTMLButtonElement;
  private readonly ghostBtn = document.getElementById('ghost-btn') as HTMLButtonElement;
  private readonly restartBtn = document.getElementById('restart-btn') as HTMLButtonElement;
  private readonly pauseBtn = document.getElementById('pause-btn') as HTMLButtonElement;
  private readonly menuBtn = document.getElementById('menu-btn') as HTMLButtonElement;
  private readonly stagePrevBtn = document.getElementById('stage-prev-btn') as HTMLButtonElement;
  private readonly stageNextBtn = document.getElementById('stage-next-btn') as HTMLButtonElement;
  private readonly stageSteppersEl = document.getElementById('stage-steppers')!;

  private lastSpeed = -1;
  private lastStage = -1;
  private lastTotalStages = -1;
  private lastDistance = -1;
  private lastEndless = false;
  private lastFinished = false;
  private lastPractice = false;
  private lastTimerCs = -1;
  private currentStage = 1;
  private currentTotal = 1;
  private splitToastTimeout: number | null = null;
  private goalToastTimeout: number | null = null;
  private milestoneTimeout: number | null = null;

  constructor(private readonly callbacks: HudCallbacks) {
    this.restartBtn.addEventListener('click', this.onRestartClick);
    this.pauseBtn.addEventListener('click', this.onPauseClick);
    this.camBtn.addEventListener('click', this.onCamClick);
    this.muteBtn.addEventListener('click', this.onMuteClick);
    this.ghostBtn.addEventListener('click', this.onGhostClick);
    this.menuBtn.addEventListener('click', this.onMenuClick);
    this.stagePrevBtn.addEventListener('click', this.onStagePrevClick);
    this.stageNextBtn.addEventListener('click', this.onStageNextClick);
  }

  setCameraMode(mode: CameraMode): void {
    this.camBtn.textContent = mode === 'first-person' ? '1P' : '3P';
  }

  setMuted(muted: boolean): void {
    this.muteBtn.textContent = muted ? '🔇' : '🔊';
    this.muteBtn.classList.toggle('hud-btn-off', muted);
  }

  setGhostVisible(visible: boolean): void {
    this.ghostBtn.classList.toggle('hud-btn-off', !visible);
  }

  showSplitDelta(split: StageSplitResult): void {
    if (this.splitToastTimeout !== null) {
      window.clearTimeout(this.splitToastTimeout);
    }
    if (split.delta === null) {
      this.splitToastEl.textContent = `S${split.stage} ${formatTime(split.time)}`;
      this.splitToastEl.className = 'split-toast';
    } else {
      const sign = split.delta <= 0 ? '-' : '+';
      this.splitToastEl.textContent = `S${split.stage} ${sign}${Math.abs(split.delta).toFixed(2)}s`;
      this.splitToastEl.className = `split-toast ${split.delta <= 0 ? 'ahead' : 'behind'}`;
    }
    this.splitToastEl.classList.remove('hidden');
    this.splitToastTimeout = window.setTimeout(() => {
      this.splitToastEl.classList.add('hidden');
    }, 2200);
  }

  showGoalToast(label: string): void {
    if (this.goalToastTimeout !== null) {
      window.clearTimeout(this.goalToastTimeout);
    }
    this.goalToastEl.textContent = `✓ Goal: ${label}`;
    this.goalToastEl.classList.remove('hidden');
    this.goalToastTimeout = window.setTimeout(() => {
      this.goalToastEl.classList.add('hidden');
    }, 2600);
  }

  pulseSpeedometer(): void {
    if (this.milestoneTimeout !== null) {
      window.clearTimeout(this.milestoneTimeout);
    }
    this.speedometerEl.classList.add('milestone-pulse');
    this.milestoneTimeout = window.setTimeout(() => {
      this.speedometerEl.classList.remove('milestone-pulse');
    }, 260);
  }

  setOnboardingText(text: string | null): void {
    if (!text) {
      this.onboardingEl.classList.add('hidden');
    } else {
      this.onboardingEl.textContent = text;
      this.onboardingEl.classList.remove('hidden');
    }
  }

  isOnboardingVisible(): boolean {
    return !this.onboardingEl.classList.contains('hidden');
  }

  update(snap: SurfSnapshot): void {
    this.currentStage = snap.stage;
    this.currentTotal = snap.totalStages;

    if (snap.speedUnits !== this.lastSpeed) {
      this.lastSpeed = snap.speedUnits;
      this.speedEl.textContent = String(snap.speedUnits);
      this.speedEl.classList.toggle('fast', snap.speedUnits >= 500 && snap.speedUnits < 900);
      this.speedEl.classList.toggle('hyper', snap.speedUnits >= 900);
    }

    const cs = Math.floor(snap.timerSeconds * 100);
    if (cs !== this.lastTimerCs) {
      this.lastTimerCs = cs;
      this.timerEl.textContent = formatTime(snap.timerSeconds);
    }

    if (
      snap.stage !== this.lastStage ||
      snap.totalStages !== this.lastTotalStages ||
      snap.distanceMeters !== this.lastDistance ||
      snap.endlessMode !== this.lastEndless ||
      snap.finished !== this.lastFinished ||
      snap.practiceMode !== this.lastPractice
    ) {
      this.lastStage = snap.stage;
      this.lastTotalStages = snap.totalStages;
      this.lastDistance = snap.distanceMeters;
      this.lastEndless = snap.endlessMode;
      this.lastFinished = snap.finished;
      this.lastPractice = snap.practiceMode;

      this.stageSteppersEl.classList.toggle('hidden', snap.endlessMode);

      if (snap.endlessMode) {
        this.stageEl.textContent = `STAGE ${snap.stage} • ${snap.distanceMeters} m`;
      } else if (snap.finished) {
        this.stageEl.textContent = 'FINISH!';
      } else if (snap.practiceMode) {
        this.stageEl.textContent = `PRAC ${snap.stage}/${snap.totalStages}`;
      } else {
        this.stageEl.textContent = `STAGE ${snap.stage}/${snap.totalStages}`;
      }
    }
  }

  dispose(): void {
    this.restartBtn.removeEventListener('click', this.onRestartClick);
    this.pauseBtn.removeEventListener('click', this.onPauseClick);
    this.camBtn.removeEventListener('click', this.onCamClick);
    this.muteBtn.removeEventListener('click', this.onMuteClick);
    this.ghostBtn.removeEventListener('click', this.onGhostClick);
    this.menuBtn.removeEventListener('click', this.onMenuClick);
    this.stagePrevBtn.removeEventListener('click', this.onStagePrevClick);
    this.stageNextBtn.removeEventListener('click', this.onStageNextClick);
    if (this.splitToastTimeout !== null) {
      window.clearTimeout(this.splitToastTimeout);
    }
    if (this.goalToastTimeout !== null) {
      window.clearTimeout(this.goalToastTimeout);
    }
    if (this.milestoneTimeout !== null) {
      window.clearTimeout(this.milestoneTimeout);
    }
  }

  private readonly onRestartClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onRestart();
  };

  private readonly onPauseClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onTogglePause();
  };

  private readonly onCamClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onToggleCamera();
  };

  private readonly onMuteClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onToggleMute();
  };

  private readonly onGhostClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onToggleGhost();
  };

  private readonly onMenuClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onOpenMenu();
  };

  private readonly onStagePrevClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onJumpStage(Math.max(1, this.currentStage - 1));
  };

  private readonly onStageNextClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.callbacks.onJumpStage(Math.min(this.currentTotal, this.currentStage + 1));
  };
}
