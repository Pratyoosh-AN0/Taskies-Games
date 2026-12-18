import type { ArenaSim } from '../sim/ArenaSim.ts';

export interface HudOptions {
  onRestart: () => void;
}

export class Hud {
  private readonly aliveEl: HTMLElement;
  private readonly speedEl: HTMLElement;
  private readonly clashEl: HTMLElement;
  private readonly countdownEl: HTMLElement;
  private readonly dashCooldownEl: HTMLElement;
  private readonly dashBtn: HTMLButtonElement;
  private readonly parryBtn: HTMLButtonElement;
  private readonly restartBtn: HTMLButtonElement;
  private readonly endOverlay: HTMLElement;
  private readonly endTitleEl: HTMLElement;
  private readonly endStatsEl: HTMLElement;
  private readonly playAgainBtn: HTMLButtonElement;

  private lastAlive = -1;
  private lastSpeed = -1;
  private lastClash = -1;
  private lastPhase = '';

  constructor(options: HudOptions) {
    this.aliveEl = document.getElementById('hud-alive')!;
    this.speedEl = document.getElementById('hud-speed')!;
    this.clashEl = document.getElementById('hud-clash')!;
    this.countdownEl = document.getElementById('hud-countdown')!;
    this.dashCooldownEl = document.getElementById('dash-cd')!;
    this.dashBtn = document.getElementById('btn-dash') as HTMLButtonElement;
    this.parryBtn = document.getElementById('btn-parry') as HTMLButtonElement;
    this.restartBtn = document.getElementById('btn-restart') as HTMLButtonElement;
    this.endOverlay = document.getElementById('end-overlay')!;
    this.endTitleEl = document.getElementById('end-title')!;
    this.endStatsEl = document.getElementById('end-stats')!;
    this.playAgainBtn = document.getElementById('btn-play-again') as HTMLButtonElement;

    this.restartBtn.addEventListener('click', options.onRestart);
    this.playAgainBtn.addEventListener('click', options.onRestart);
  }

  public getParryButton(): HTMLElement {
    return this.parryBtn;
  }

  public getDashButton(): HTMLElement {
    return this.dashBtn;
  }

  public sync(sim: ArenaSim): void {
    if (sim.aliveCount !== this.lastAlive) {
      this.lastAlive = sim.aliveCount;
      this.aliveEl.textContent = `${sim.aliveCount} / ${sim.cursors.length}`;
    }

    const hudSpeed = sim.getHudOrbSpeed();
    if (hudSpeed !== this.lastSpeed) {
      this.lastSpeed = hudSpeed;
      this.speedEl.textContent = `${hudSpeed} u/s`;
      this.speedEl.classList.toggle('hot', hudSpeed >= 1100);
    }

    const clashVal = sim.clashActiveTimer > 0 && sim.clashCount >= 2 ? sim.clashCount : 0;
    if (clashVal !== this.lastClash) {
      this.lastClash = clashVal;
      if (clashVal >= 2) {
        this.clashEl.textContent = `CLASH ×${clashVal}!`;
        this.clashEl.classList.add('visible');
      } else {
        this.clashEl.classList.remove('visible');
      }
    }

    // Player cooldowns
    const player = sim.cursors[0];
    if (player) {
      if (player.dashCooldownTimer > 0.05) {
        this.dashCooldownEl.textContent = `${player.dashCooldownTimer.toFixed(1)}s`;
        this.dashBtn.classList.add('on-cd');
      } else {
        this.dashCooldownEl.textContent = 'READY';
        this.dashBtn.classList.remove('on-cd');
      }
      this.parryBtn.classList.toggle('locked', player.parryLockoutTimer > 0);
      this.parryBtn.classList.toggle('active', player.parryActiveTimer > 0);
    }

    // Countdown banner
    if (sim.phase === 'countdown') {
      const sec = Math.ceil(sim.countdownTimer);
      this.countdownEl.textContent = sec > 0 ? `${sec}` : 'DUEL!';
      this.countdownEl.classList.add('visible');
    } else {
      this.countdownEl.classList.remove('visible');
    }

    // Round End overlay
    if (sim.phase !== this.lastPhase) {
      this.lastPhase = sim.phase;
      if (sim.phase === 'ended') {
        const won = sim.winnerId === 0;
        this.endTitleEl.textContent = won ? 'VICTORY!' : 'ELIMINATED';
        this.endTitleEl.className = won ? 'end-title win' : 'end-title lose';
        const elims = player ? player.eliminations : 0;
        this.endStatsEl.innerHTML = `
          <div class="stat-row"><span>Eliminations</span><strong>${elims}</strong></div>
          <div class="stat-row"><span>Top Orb Speed</span><strong>${sim.getTopHudOrbSpeed()} u/s</strong></div>
          <div class="stat-row"><span>Best Clash Combo</span><strong>${sim.bestClashCombo >= 2 ? `×${sim.bestClashCombo}` : '—'}</strong></div>
        `;
        this.endOverlay.classList.add('visible');
      } else {
        this.endOverlay.classList.remove('visible');
      }
    }
  }
}
