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

export class FinishOverlay {
  private readonly root = document.getElementById('finish-overlay')!;
  private readonly badgeEl = document.getElementById('finish-badge')!;
  private readonly timeEl = document.getElementById('finish-time')!;
  private readonly pbEl = document.getElementById('finish-pb')!;
  private readonly speedEl = document.getElementById('finish-speed')!;
  private readonly splitsEl = document.getElementById('finish-splits')!;
  private readonly retryBtn = document.getElementById('finish-retry-btn') as HTMLButtonElement;

  private visible = false;

  constructor(private readonly onRestart: () => void) {
    this.retryBtn.addEventListener('click', this.handleRetry);
    window.addEventListener('keydown', this.handleKeyDown);
  }

  isVisible(): boolean {
    return this.visible;
  }

  show(summary: FinishSummary): void {
    this.visible = true;
    this.root.classList.remove('hidden');

    if (summary.practiceMode) {
      this.badgeEl.textContent = 'PRACTICE FINISH';
      this.badgeEl.className = 'finish-badge practice';
    } else if (summary.isNewPb) {
      this.badgeEl.textContent = 'NEW PB!';
      this.badgeEl.className = 'finish-badge new-pb';
    } else {
      this.badgeEl.textContent = 'COURSE COMPLETE';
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
      .map((s) => {
        const deltaHtml =
          s.delta === null
            ? ''
            : `<span class="split-chip-delta ${s.delta <= 0 ? 'ahead' : 'behind'}">${formatDelta(s.delta)}</span>`;
        return `<div class="split-row"><span>Stage ${s.stage}</span><span>${formatTime(s.time)} ${deltaHtml}</span></div>`;
      })
      .join('');
  }

  hide(): void {
    if (!this.visible) return;
    this.visible = false;
    this.root.classList.add('hidden');
  }

  dispose(): void {
    this.retryBtn.removeEventListener('click', this.handleRetry);
    window.removeEventListener('keydown', this.handleKeyDown);
  }

  private readonly handleRetry = (e: MouseEvent) => {
    e.stopPropagation();
    this.hide();
    this.onRestart();
  };

  private readonly handleKeyDown = (e: KeyboardEvent) => {
    if (!this.visible || e.repeat) return;
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      this.hide();
      this.onRestart();
    }
  };
}
