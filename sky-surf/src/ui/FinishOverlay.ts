import type { DailyGoalViewItem } from '../sim/DailyGoals';
import type { EndlessPb } from '../sim/EndlessController';
import type { MedalTier } from '../sim/MedalEvaluator';
import type { FinishSummary } from '../sim/SplitTracker';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const cs = Math.floor((seconds * 100) % 100);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

function formatDelta(delta: number): string {
  const sign = delta <= 0 ? '-' : '+';
  return `${sign}${Math.abs(delta).toFixed(2)}s`;
}

export interface FinishOverlayCallbacks {
  onRestart: () => void;
  onNextRandom: () => void;
}

export class FinishOverlay {
  private readonly root = document.getElementById('finish-overlay')!;
  private readonly badgeEl = document.getElementById('finish-badge')!;
  private readonly timeEl = document.getElementById('finish-time')!;
  private readonly pbEl = document.getElementById('finish-pb')!;
  private readonly speedEl = document.getElementById('finish-speed')!;
  private readonly splitsEl = document.getElementById('finish-splits')!;
  private readonly goalsEl = document.getElementById('finish-goals')!;
  private readonly retryBtn = document.getElementById('finish-retry-btn') as HTMLButtonElement;
  private readonly nextRandomBtn = document.getElementById(
    'finish-next-random-btn',
  ) as HTMLButtonElement;

  private visible = false;

  constructor(private readonly callbacks: FinishOverlayCallbacks) {
    this.retryBtn.addEventListener('click', this.handleRetry);
    this.nextRandomBtn.addEventListener('click', this.handleNextRandom);
    window.addEventListener('keydown', this.handleKeyDown);
  }

  isVisible(): boolean {
    return this.visible;
  }

  show(
    summary: FinishSummary,
    medal: MedalTier = 'none',
    dailyGoals: DailyGoalViewItem[] = [],
  ): void {
    this.visible = true;
    this.root.classList.remove('hidden');
    this.nextRandomBtn.classList.remove('hidden');
    this.retryBtn.textContent = 'Run Again (R / Space)';

    if (summary.practiceMode) {
      this.badgeEl.textContent = 'PRACTICE FINISH';
      this.badgeEl.className = 'finish-badge practice';
    } else if (summary.isNewPb) {
      this.badgeEl.textContent = medal !== 'none' ? `NEW PB! · ${medal.toUpperCase()}` : 'NEW PB!';
      this.badgeEl.className = 'finish-badge new-pb';
    } else {
      this.badgeEl.textContent =
        medal !== 'none' ? `COURSE COMPLETE · ${medal.toUpperCase()}` : 'COURSE COMPLETE';
      this.badgeEl.className = 'finish-badge';
    }

    this.timeEl.textContent = formatTime(summary.finalTime);
    if (summary.practiceMode) {
      this.pbEl.textContent = summary.pbTime !== null ? `PB ${formatTime(summary.pbTime)}` : 'Practice';
    } else if (summary.delta !== null) {
      this.pbEl.textContent = `${formatDelta(summary.delta)} vs PB`;
    } else {
      this.pbEl.textContent = 'First Recorded PB!';
    }

    this.speedEl.textContent = `${summary.topSpeedUnits} u/s`;

    this.splitsEl.innerHTML = summary.splits
      .slice(-6)
      .map((s) => {
        const deltaHtml =
          s.delta === null
            ? ''
            : `<span class="split-chip-delta ${s.delta <= 0 ? 'ahead' : 'behind'}">${formatDelta(s.delta)}</span>`;
        return `<div class="split-row"><span>Stage ${s.stage}</span><span>${formatTime(s.time)} ${deltaHtml}</span></div>`;
      })
      .join('');

    this.renderGoals(dailyGoals);
  }

  showEndless(
    stagesCleared: number,
    distanceMeters: number,
    topSpeedUnits: number,
    score: number,
    isNewPb: boolean,
    pb: EndlessPb,
    dailyGoals: DailyGoalViewItem[] = [],
  ): void {
    this.visible = true;
    this.root.classList.remove('hidden');
    this.nextRandomBtn.classList.add('hidden');
    this.retryBtn.textContent = 'Surf Again (R / Space)';

    this.badgeEl.textContent = isNewPb ? 'NEW ENDLESS PB!' : 'ENDLESS RUN OVER';
    this.badgeEl.className = isNewPb ? 'finish-badge new-pb' : 'finish-badge';
    this.timeEl.textContent = `${score} pts`;
    this.pbEl.textContent = `Best: ${pb.bestStages} stages · ${pb.bestDistance} m`;
    this.speedEl.textContent = `${topSpeedUnits} u/s`;
    this.splitsEl.innerHTML = `
      <div class="split-row"><span>Stages Cleared</span><span>${stagesCleared}</span></div>
      <div class="split-row"><span>Distance</span><span>${distanceMeters} m</span></div>
    `;
    this.renderGoals(dailyGoals);
  }

  private renderGoals(dailyGoals: DailyGoalViewItem[]): void {
    this.goalsEl.innerHTML = dailyGoals
      .map(
        (g) =>
          `<div class="goal-row ${g.done ? 'done' : ''}"><span>${g.done ? '✓' : '○'} ${g.label}</span><span>${g.value}/${g.target}</span></div>`,
      )
      .join('');
  }

  hide(): void {
    if (!this.visible) return;
    this.visible = false;
    this.root.classList.add('hidden');
  }

  dispose(): void {
    this.retryBtn.removeEventListener('click', this.handleRetry);
    this.nextRandomBtn.removeEventListener('click', this.handleNextRandom);
    window.removeEventListener('keydown', this.handleKeyDown);
  }

  private readonly handleRetry = (e: MouseEvent) => {
    e.stopPropagation();
    this.hide();
    this.callbacks.onRestart();
  };

  private readonly handleNextRandom = (e: MouseEvent) => {
    e.stopPropagation();
    this.hide();
    this.callbacks.onNextRandom();
  };

  private readonly handleKeyDown = (e: KeyboardEvent) => {
    if (!this.visible || e.repeat) return;
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'SELECT')) return;
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      this.hide();
      this.callbacks.onRestart();
    }
  };
}
