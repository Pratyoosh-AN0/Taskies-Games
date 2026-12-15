const POOL_SIZE = 10;
const FLIGHT_DURATION_S = 0.48;
const MIN_SPAWN_GAP_MS = 120;

interface FlyingCoin {
  el: HTMLDivElement;
  active: boolean;
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  endX: number;
  endY: number;
  age: number;
}

export class CoinFlyOverlay {
  private readonly coins: FlyingCoin[] = [];
  private readonly container: HTMLDivElement;
  private popTimer: number | null = null;
  private lastSpawnAt = 0;

  constructor(private readonly coinsPill: HTMLElement) {
    this.container = document.createElement('div');
    this.container.id = 'coin-fly-layer';
    document.getElementById('app')?.appendChild(this.container);

    for (let i = 0; i < POOL_SIZE; i += 1) {
      const el = document.createElement('div');
      el.className = 'flying-coin hidden';
      el.setAttribute('aria-hidden', 'true');
      this.container.appendChild(el);
      this.coins.push({
        el,
        active: false,
        startX: 0,
        startY: 0,
        ctrlX: 0,
        ctrlY: 0,
        endX: 0,
        endY: 0,
        age: 0,
      });
    }
  }

  get activeCount(): number {
    let n = 0;
    for (let i = 0; i < this.coins.length; i += 1) {
      if (this.coins[i].active) n += 1;
    }
    return n;
  }

  spawn(screenX: number, screenY: number, count: number, reducedMotion: boolean): void {
    if (reducedMotion || count <= 0) return;
    const now = performance.now();
    if (count < 4 && now - this.lastSpawnAt < MIN_SPAWN_GAP_MS) return;
    this.lastSpawnAt = now;

    const target = this.coinsPill.getBoundingClientRect();
    const endX = target.left + target.width * 0.5;
    const endY = target.top + target.height * 0.5;
    if (endX <= 0 && endY <= 0) return;

    let spawned = 0;
    for (let i = 0; i < this.coins.length && spawned < count; i += 1) {
      const c = this.coins[i];
      if (c.active) continue;
      const spreadX = (spawned - (count - 1) * 0.5) * 18;
      c.active = true;
      c.startX = screenX + spreadX * 0.35;
      c.startY = screenY;
      c.ctrlX = (c.startX + endX) * 0.5 + spreadX;
      c.ctrlY = Math.min(c.startY, endY) - 46 - spawned * 6;
      c.endX = endX;
      c.endY = endY;
      c.age = -spawned * 0.04;
      c.el.classList.remove('hidden');
      c.el.style.transform = `translate3d(${c.startX - 9}px, ${c.startY - 9}px, 0) scale(0.85)`;
      spawned += 1;
    }
  }

  update(dt: number, reducedMotion: boolean, onArrive?: () => void): void {
    if (reducedMotion) {
      this.reset();
      return;
    }

    for (let i = 0; i < this.coins.length; i += 1) {
      const c = this.coins[i];
      if (!c.active) continue;
      c.age += dt;
      if (c.age < 0) continue;

      const t = Math.min(1, c.age / FLIGHT_DURATION_S);
      const inv = 1 - t;
      const x = inv * inv * c.startX + 2 * inv * t * c.ctrlX + t * t * c.endX;
      const y = inv * inv * c.startY + 2 * inv * t * c.ctrlY + t * t * c.endY;
      const scale = 1.05 - t * 0.35;
      c.el.style.transform = `translate3d(${x - 9}px, ${y - 9}px, 0) scale(${scale.toFixed(2)})`;

      if (t >= 1) {
        c.active = false;
        c.el.classList.add('hidden');
        this.pulseCoinsPill();
        onArrive?.();
      }
    }
  }

  reset(): void {
    for (let i = 0; i < this.coins.length; i += 1) {
      this.coins[i].active = false;
      this.coins[i].el.classList.add('hidden');
    }
  }

  dispose(): void {
    if (this.popTimer !== null) {
      window.clearTimeout(this.popTimer);
      this.popTimer = null;
    }
    this.container.remove();
  }

  private pulseCoinsPill(): void {
    this.coinsPill.classList.add('coin-pop');
    if (this.popTimer !== null) {
      window.clearTimeout(this.popTimer);
    }
    this.popTimer = window.setTimeout(() => {
      this.coinsPill.classList.remove('coin-pop');
      this.popTimer = null;
    }, 140);
  }
}
