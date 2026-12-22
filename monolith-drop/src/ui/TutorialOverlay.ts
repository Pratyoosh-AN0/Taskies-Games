export type TutorialBeat = 'HIDDEN' | 'ROLL' | 'GOAL';

export class TutorialOverlay {
  private readonly rootEl = document.getElementById('tutorial-overlay')!;
  private readonly textEl = document.getElementById('tutorial-text')!;
  private readonly skipBtn = document.getElementById('btn-tutorial-skip') as HTMLButtonElement;

  private beat: TutorialBeat = 'HIDDEN';
  private seenFragileToast = false;
  private seenSwitchToast = false;

  constructor(private readonly onSkip: () => void) {
    const stopPointer = (e: Event) => e.stopPropagation();
    for (const evName of ['pointerdown', 'pointermove', 'pointerup'] as const) {
      this.skipBtn.addEventListener(evName, stopPointer);
    }
    this.skipBtn.addEventListener('click', () => {
      this.hide();
      this.onSkip();
    });
  }

  isActive(): boolean {
    return this.beat !== 'HIDDEN';
  }

  getBeat(): TutorialBeat {
    return this.beat;
  }

  startBeat1(): void {
    this.beat = 'ROLL';
    this.textEl.textContent = 'Swipe or WASD / Arrows to roll';
    this.rootEl.classList.remove('hidden');
  }

  advanceToBeat2(): void {
    if (this.beat !== 'ROLL') return;
    this.beat = 'GOAL';
    this.textEl.textContent = 'Stand UPRIGHT on the glowing hole to plunge';
    this.rootEl.classList.remove('hidden');
  }

  hide(): void {
    this.beat = 'HIDDEN';
    this.rootEl.classList.add('hidden');
  }

  resetContextualFlags(): void {
    this.seenFragileToast = false;
    this.seenSwitchToast = false;
  }

  consumeFragileToast(): boolean {
    if (this.seenFragileToast) return false;
    this.seenFragileToast = true;
    return true;
  }

  consumeSwitchToast(): boolean {
    if (this.seenSwitchToast) return false;
    this.seenSwitchToast = true;
    return true;
  }
}
