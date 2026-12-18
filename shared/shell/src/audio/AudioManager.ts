import type { SafeStorage } from '../storage/SafeStorage';

export interface AudioManagerOptions {
  storage?: SafeStorage;
  muteStorageKey?: string;
}

/**
 * Web Audio lifecycle manager: creates/resumes AudioContext strictly after a
 * user gesture (handling both 'suspended' and iOS 'interrupted' states) and
 * persists mute state via an optional injected SafeStorage + key.
 */
export class AudioManager {
  private ctx: AudioContext | null = null;
  private unlocked = false;
  private muted = false;
  private disposed = false;
  private readonly storage?: SafeStorage;
  private readonly muteStorageKey?: string;

  constructor(options: AudioManagerOptions = {}) {
    this.storage = options.storage;
    this.muteStorageKey = options.muteStorageKey;
    if (this.storage && this.muteStorageKey) {
      this.muted = this.storage.getJson<boolean>(
        this.muteStorageKey,
        false,
        (v): v is boolean => typeof v === 'boolean',
      );
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('pointerup', this.onGesture, { passive: true });
      window.addEventListener('touchend', this.onGesture, { passive: true });
      window.addEventListener('click', this.onGesture, { passive: true });
      window.addEventListener('keydown', this.onGesture, { passive: true });
    }
  }

  isUnlocked(): boolean {
    return this.unlocked;
  }

  isMuted(): boolean {
    return this.muted;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.storage && this.muteStorageKey) {
      this.storage.setJson(this.muteStorageKey, muted);
    }
  }

  toggleMuted(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  getContext(): AudioContext | null {
    return this.ctx;
  }

  unlock(): void {
    if (this.disposed) return;
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return;
      }
    }

    const state = this.ctx.state as string;
    if (state === 'suspended' || state === 'interrupted') {
      void this.ctx.resume().then(
        () => {
          this.unlocked = true;
        },
        () => {
          // Ignore resume errors before user gesture completes.
        },
      );
    } else if (state === 'running') {
      this.unlocked = true;
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointerup', this.onGesture);
      window.removeEventListener('touchend', this.onGesture);
      window.removeEventListener('click', this.onGesture);
      window.removeEventListener('keydown', this.onGesture);
    }
    if (this.ctx && this.ctx.state !== 'closed') {
      void this.ctx.close().catch(() => {});
    }
    this.ctx = null;
  }

  private readonly onGesture = () => {
    this.unlock();
  };
}
