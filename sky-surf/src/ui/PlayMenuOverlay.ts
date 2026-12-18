import type { SafeStorage } from '@shell/headless';
import type { CourseDef } from '../data/course';
import { COURSE_PALETTES, CURATED_COURSES } from '../data/courses';
import { isTrailUnlocked, TRAIL_THEMES, type TrailTheme } from '../data/trails';
import type { DailyGoalViewItem } from '../sim/DailyGoals';
import type { EndlessPb } from '../sim/EndlessController';
import type { MedalEvaluator, MedalTier } from '../sim/MedalEvaluator';

export interface CustomGeneratorConfig {
  seed: number;
  stages: 4 | 6 | 8 | 12;
  tier: 1 | 2 | 3;
  themeId: string;
}

export interface PlayMenuCallbacks {
  onSelectCurated: (course: CourseDef) => void;
  onSelectDaily: () => void;
  onSelectEndless: () => void;
  onPlayCustom: (config: CustomGeneratorConfig) => void;
  onSelectTrail: (theme: TrailTheme) => void;
  onClose: () => void;
}

function formatTime(seconds: number | null): string {
  if (seconds === null) return '--:--.--';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const cs = Math.floor((seconds * 100) % 100);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

function medalLabel(medal: MedalTier): string {
  if (medal === 'author') return '★ AUTHOR';
  if (medal === 'gold') return '🥇 GOLD';
  if (medal === 'silver') return '🥈 SILVER';
  if (medal === 'bronze') return '🥉 BRONZE';
  return 'NO MEDAL';
}

export class PlayMenuOverlay {
  private readonly root = document.getElementById('play-menu-overlay')!;
  private readonly closeBtn = document.getElementById('menu-close-btn') as HTMLButtonElement;
  private readonly endlessBtn = document.getElementById('menu-endless-btn') as HTMLButtonElement;
  private readonly endlessStatsEl = document.getElementById('menu-endless-stats')!;
  private readonly goalsListEl = document.getElementById('menu-goals-list')!;
  private readonly trailsListEl = document.getElementById('menu-trails-list')!;
  private readonly coursesListEl = document.getElementById('menu-courses-list')!;
  private readonly seedInput = document.getElementById('gen-seed-input') as HTMLInputElement;
  private readonly randomSeedBtn = document.getElementById('gen-random-btn') as HTMLButtonElement;
  private readonly copyLinkBtn = document.getElementById('gen-copy-btn') as HTMLButtonElement;
  private readonly playCustomBtn = document.getElementById('gen-play-btn') as HTMLButtonElement;
  private readonly stageCountBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-gen-stages]'),
  );
  private readonly tierBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-gen-tier]'),
  );
  private readonly themeSelect = document.getElementById('gen-theme-select') as HTMLSelectElement;

  private config: CustomGeneratorConfig = {
    seed: 428193,
    stages: 6,
    tier: 2,
    themeId: COURSE_PALETTES[0].id,
  };
  private visible = false;

  constructor(
    private readonly storage: SafeStorage,
    private readonly medalEvaluator: MedalEvaluator,
    private readonly callbacks: PlayMenuCallbacks,
  ) {
    this.closeBtn.addEventListener('click', this.onCloseClick);
    this.endlessBtn.addEventListener('click', this.onEndlessClick);
    this.randomSeedBtn.addEventListener('click', this.onRandomClick);
    this.copyLinkBtn.addEventListener('click', this.onCopyClick);
    this.playCustomBtn.addEventListener('click', this.onPlayCustomClick);
    this.seedInput.addEventListener('change', this.onSeedChange);
    this.themeSelect.addEventListener('change', this.onThemeChange);

    for (const b of this.stageCountBtns) {
      b.addEventListener('click', this.onStageCountClick);
    }
    for (const b of this.tierBtns) {
      b.addEventListener('click', this.onTierClick);
    }

    this.syncGeneratorControls();
  }

  isVisible(): boolean {
    return this.visible;
  }

  getConfig(): CustomGeneratorConfig {
    return { ...this.config };
  }

  setConfig(cfg: CustomGeneratorConfig): void {
    this.config = { ...cfg };
    this.syncGeneratorControls();
  }

  rollRandomSeed(): number {
    this.config.seed = Math.floor(100000 + Math.random() * 900000);
    this.syncGeneratorControls();
    return this.config.seed;
  }

  show(
    dailyCourse: CourseDef,
    endlessPb: EndlessPb,
    activeCourseId: string,
    activeTrailId: string,
    dailyGoals: DailyGoalViewItem[] = [],
  ): void {
    this.visible = true;
    this.root.classList.remove('hidden');

    this.endlessStatsEl.textContent = `Best: ${endlessPb.bestStages} stages · ${endlessPb.bestDistance} m · ${endlessPb.bestScore} pts`;

    this.goalsListEl.innerHTML = dailyGoals
      .map(
        (g) =>
          `<div class="goal-row ${g.done ? 'done' : ''}"><span>${g.done ? '✓' : '○'} ${g.label}</span><span>${g.value}/${g.target}</span></div>`,
      )
      .join('');

    const totalMedals = this.medalEvaluator.getTotalMedalCount();
    this.trailsListEl.innerHTML = TRAIL_THEMES.map((t) => {
      const unlocked = isTrailUnlocked(t, totalMedals, endlessPb.bestStages);
      const isSelected = t.id === activeTrailId;
      const swatch = `#${t.ribbonColor.toString(16).padStart(6, '0')}`;
      const label = unlocked ? t.name : `${t.name} (${t.reqMedals}🏅 / S${t.reqEndlessStage})`;
      return `
        <button
          class="trail-chip ${isSelected ? 'active' : ''} ${unlocked ? '' : 'locked'}"
          type="button"
          data-trail-id="${t.id}"
          data-unlocked="${unlocked ? '1' : '0'}"
          data-ui-control="true"
        >
          <span class="trail-swatch" style="background:${swatch}"></span>
          <span>${label}</span>
        </button>
      `;
    }).join('');

    for (const btn of this.trailsListEl.querySelectorAll<HTMLButtonElement>('[data-trail-id]')) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (btn.dataset.unlocked !== '1') return;
        const theme = TRAIL_THEMES.find((t) => t.id === btn.dataset.trailId);
        if (theme) {
          this.callbacks.onSelectTrail(theme);
          for (const sibling of this.trailsListEl.querySelectorAll<HTMLButtonElement>('[data-trail-id]')) {
            sibling.classList.toggle('active', sibling === btn);
          }
        }
      });
    }

    const allCourses = [...CURATED_COURSES, dailyCourse];
    this.coursesListEl.innerHTML = allCourses
      .map((c) => {
        const pb = this.storage.getJson<number | null>(
          `sky-surf:v1:pb:${c.id}`,
          null,
          (v): v is number | null => v === null || typeof v === 'number',
        );
        const medal = this.medalEvaluator.getCourseMedal(c.id);
        const isSelected = c.id === activeCourseId;
        const stageCount = c.stages?.length ?? c.pads.filter((p) => !p.isFinish).length;
        const badge = c.mode === 'daily' ? 'DAILY' : `TIER ${c.tier ?? 1}`;
        return `
          <button
            class="course-card ${isSelected ? 'active' : ''}"
            type="button"
            data-course-id="${c.id}"
            data-ui-control="true"
          >
            <div class="course-card-top">
              <span class="course-name">${c.name}</span>
              <span class="course-tier">${badge} · ${stageCount} STG</span>
            </div>
            <div class="course-card-bot">
              <span>Best: ${formatTime(pb)}</span>
              <span class="course-medal medal-${medal}">${medalLabel(medal)}</span>
            </div>
          </button>
        `;
      })
      .join('');

    for (const card of this.coursesListEl.querySelectorAll<HTMLButtonElement>('[data-course-id]')) {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = card.dataset.courseId;
        if (id === dailyCourse.id) {
          this.hide();
          this.callbacks.onSelectDaily();
          return;
        }
        const found = CURATED_COURSES.find((c) => c.id === id);
        if (found) {
          this.hide();
          this.callbacks.onSelectCurated(found);
        }
      });
    }
  }

  hide(): void {
    if (!this.visible) return;
    this.visible = false;
    this.root.classList.add('hidden');
  }

  dispose(): void {
    this.closeBtn.removeEventListener('click', this.onCloseClick);
    this.endlessBtn.removeEventListener('click', this.onEndlessClick);
    this.randomSeedBtn.removeEventListener('click', this.onRandomClick);
    this.copyLinkBtn.removeEventListener('click', this.onCopyClick);
    this.playCustomBtn.removeEventListener('click', this.onPlayCustomClick);
    this.seedInput.removeEventListener('change', this.onSeedChange);
    this.themeSelect.removeEventListener('change', this.onThemeChange);
    for (const b of this.stageCountBtns) b.removeEventListener('click', this.onStageCountClick);
    for (const b of this.tierBtns) b.removeEventListener('click', this.onTierClick);
  }

  private syncGeneratorControls(): void {
    this.seedInput.value = String(this.config.seed);
    this.themeSelect.value = this.config.themeId;
    for (const b of this.stageCountBtns) {
      b.classList.toggle('active', Number(b.dataset.genStages) === this.config.stages);
    }
    for (const b of this.tierBtns) {
      b.classList.toggle('active', Number(b.dataset.genTier) === this.config.tier);
    }
  }

  private readonly onCloseClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.hide();
    this.callbacks.onClose();
  };

  private readonly onEndlessClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.hide();
    this.callbacks.onSelectEndless();
  };

  private readonly onRandomClick = (e: MouseEvent) => {
    e.stopPropagation();
    this.rollRandomSeed();
  };

  private readonly onCopyClick = (e: MouseEvent) => {
    e.stopPropagation();
    const url = new URL(window.location.href);
    url.searchParams.set('mode', 'custom');
    url.searchParams.set('seed', String(this.config.seed));
    url.searchParams.set('stages', String(this.config.stages));
    url.searchParams.set('tier', String(this.config.tier));
    url.searchParams.set('theme', this.config.themeId);
    window.history.replaceState(null, '', url.toString());
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(url.toString()).catch(() => {});
    }
    this.copyLinkBtn.textContent = 'Copied!';
    window.setTimeout(() => {
      this.copyLinkBtn.textContent = 'Copy Link';
    }, 1200);
  };

  private readonly onPlayCustomClick = (e: MouseEvent) => {
    e.stopPropagation();
    const parsed = Number.parseInt(this.seedInput.value, 10);
    if (Number.isFinite(parsed) && parsed > 0) {
      this.config.seed = parsed;
    }
    this.hide();
    this.callbacks.onPlayCustom(this.getConfig());
  };

  private readonly onSeedChange = () => {
    const parsed = Number.parseInt(this.seedInput.value, 10);
    if (Number.isFinite(parsed) && parsed > 0) {
      this.config.seed = parsed;
    }
  };

  private readonly onThemeChange = () => {
    this.config.themeId = this.themeSelect.value;
  };

  private readonly onStageCountClick = (e: MouseEvent) => {
    e.stopPropagation();
    const val = Number((e.currentTarget as HTMLButtonElement).dataset.genStages);
    if (val === 4 || val === 6 || val === 8 || val === 12) {
      this.config.stages = val;
      this.syncGeneratorControls();
    }
  };

  private readonly onTierClick = (e: MouseEvent) => {
    e.stopPropagation();
    const val = Number((e.currentTarget as HTMLButtonElement).dataset.genTier);
    if (val === 1 || val === 2 || val === 3) {
      this.config.tier = val;
      this.syncGeneratorControls();
    }
  };
}
