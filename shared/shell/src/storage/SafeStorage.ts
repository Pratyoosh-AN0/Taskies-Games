export type JsonValidator<T> = (value: unknown) => value is T;

/**
 * Safe wrapper around `localStorage` with an automatic in-memory fallback.
 * Never throws in private browsing, restricted iframes, or Node unit tests.
 */
export class SafeStorage {
  private readonly memory = new Map<string, string>();
  private readonly backing: Storage | null;

  constructor(storage?: Storage | null) {
    if (storage !== undefined) {
      this.backing = storage;
      return;
    }
    let resolved: Storage | null = null;
    try {
      if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis && globalThis.localStorage) {
        const probeKey = '__shell_probe__';
        globalThis.localStorage.setItem(probeKey, '1');
        globalThis.localStorage.removeItem(probeKey);
        resolved = globalThis.localStorage;
      }
    } catch {
      resolved = null;
    }
    this.backing = resolved;
  }

  getString(key: string): string | null {
    if (this.backing) {
      try {
        return this.backing.getItem(key);
      } catch {
        // Fall through to in-memory fallback.
      }
    }
    return this.memory.get(key) ?? null;
  }

  setString(key: string, value: string): void {
    this.memory.set(key, value);
    if (this.backing) {
      try {
        this.backing.setItem(key, value);
      } catch {
        // Quota exceeded or restricted storage; keep in-memory copy.
      }
    }
  }

  remove(key: string): void {
    this.memory.delete(key);
    if (this.backing) {
      try {
        this.backing.removeItem(key);
      } catch {
        // Ignore.
      }
    }
  }

  getJson<T>(key: string, fallback: T, validator?: JsonValidator<T>): T {
    const raw = this.getString(key);
    if (raw === null) return fallback;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (validator && !validator(parsed)) return fallback;
      return parsed as T;
    } catch {
      return fallback;
    }
  }

  setJson(key: string, value: unknown): void {
    try {
      this.setString(key, JSON.stringify(value));
    } catch {
      // Ignore unserializable values.
    }
  }
}
