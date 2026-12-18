import type { SafeStorage } from '../storage/SafeStorage';

export interface HapticsOptions {
  storage?: SafeStorage;
  storageKey?: string;
}

/**
 * Safe Vibration API wrapper with persisted enable/disable toggle.
 */
export class Haptics {
  private enabled = true;
  private readonly storage?: SafeStorage;
  private readonly storageKey?: string;
  private readonly supported: boolean;

  constructor(options: HapticsOptions = {}) {
    this.storage = options.storage;
    this.storageKey = options.storageKey;
    this.supported =
      typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';

    if (this.storage && this.storageKey) {
      this.enabled = this.storage.getJson<boolean>(
        this.storageKey,
        true,
        (v): v is boolean => typeof v === 'boolean',
      );
    }
  }

  isSupported(): boolean {
    return this.supported;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (this.storage && this.storageKey) {
      this.storage.setJson(this.storageKey, enabled);
    }
  }

  toggle(): boolean {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  vibrate(pattern: number | number[]): void {
    if (!this.enabled || !this.supported) return;
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore browser blocks.
    }
  }
}
