# Sky Surf — Phases 3, 4 & 5 Master Technical Plan (Audited & Revised)

> **Scope & Guardrails:** Sequential master plan for `./sky-surf/` covering **Phase 3 (Verified Stage Generator, Endless Mode, Curated Courses & Medals)**, **Phase 4 (Phone Shell, Settings & Installable PWA)**, and **Phase 5 (Visual Polish, Unlockable Trails & 60s Soak)** — with a **mandatory Vercel phone playtest gate after Phase 3** before starting Phases 4–5.
> - **Strict Isolation:** Edits confined strictly to `./sky-surf/` ONLY. Zero edits to `shared/shell/`, `desktop-dash/`, `tabletop-siege/`, `desk-golf/`, `jelly-drop/`, or `city-collapse/`.
> - **Git Cadence:** Work on `sky-surf/dev`. Zero Git writes during implementation; scoped commit + push (`-- sky-surf` ONLY) after Phase 3 verification passes so Vercel builds an HTTPS Preview for phone testing.
> - **Full Adaptive Orientation:** Smooth play in **mobile portrait (`390×844`)**, **mobile landscape (`844×390`)**, and **desktop (`1280×720`)** with PWA `orientation: 'any'` and **ZERO `OrientationGate`**.
> - **Storage Keys (`sky-surf:v1:*`):** `pb:<courseId>`, `splits:<courseId>`, `ghost:<courseId>` (LRU capped: 3 curated + Daily + latest 5 custom seeds; disabled in Endless), `daily-pb:<YYYY-MM-DD>`, `endless-pb`, `medals`, `selectedCourse`, `selectedTrail`, `muted`, `haptics`, `ghostVisible`, `cameraMode`, `touchSensitivity`, `mouseSensitivity`.
> - **Hard Budgets:** Zero `three`/DOM imports in `src/sim/*` & `src/data/*`; draw calls `<= 32` (including 12-stage generated courses and Stage 50+ Endless Mode); flat `renderer.info.memory.geometries` across resets, swaps, and Endless chunk recycling; DPR `<= 2`; initial bundle `< 500 kB` gzip target (`< 3 MB` ceiling); routine Playwright PNGs in `sky-surf/test-results/` only.

---

## Execution Cadence & Dependencies

- **Phase 3 FIRST, THEN STOP:** Implement and verify Phase 3 (Stage Generator + Endless Mode + Curated/Daily Courses + Medals), push scoped `sky-surf/` changes to `sky-surf/dev`, and pause for real-device Vercel HTTPS playtesting before starting Phase 4.
- **Phase 4 Dependencies (`sky-surf/package.json`):** Add `vite-plugin-pwa` (verify exact published version compatible with `vite@8.0.13` before installing) and `pngjs@7.0.0` for standalone PWA precaching and icon generation (`192`, `512`, `maskable-512`).

---

## Phase 3 — Verified Stage Generator, Endless Mode, Curated Courses & Medals

### Goal
Build a rock-solid, simulation-verified **Stage/Level Generator** powering custom seeded courses (`4 / 6 / 8 / 12` stages), an infinite **Endless Mode** with zero-leak sliding-window streaming, 3 curated themed courses, a date-seeded **Daily Surf**, Speed Pads, and auto-calibrated Medals.

### Proposed Changes

#### 1. Simulation-Verified Stage Generator (`src/sim/StageGenerator.ts`, `src/sim/MapValidator.ts`) — Zero `three`/DOM
- **[NEW] `src/sim/StageGenerator.ts`**:
  - Deterministic generator backed by `@shell/headless` `SeededRng`.
  - Exposes both `generateCourse(...)` (for curated, Daily, and custom seeded runs) AND stateful `generateNextStage(...)` (for Endless Mode streaming).
  - Chains 6 modular surf archetypes (`straight-drop`, `s-curve-switch`, `split-air-transfer`, `spiral-bank`, `double-boost-canyon`, `apex-kicker-climb`) with monotonic `-Z` flow, bounded yaw turns (`±15°–28°`), Speed Pads, Boost Rings, and Stage Gate Portals.
- **[NEW] `src/sim/MapValidator.ts`**:
  - Geometry check (zero non-pad AABB overlaps, `48°–55°` slopes, monotonic `-Z` sightlines, valid `killY`).
  - Real headless `SurfSim` `120 Hz` autopilot clearability check with deterministic fallback retry.
  - Auto-calibrates `MedalTargets` (`bronze`, `silver`, `gold`, `author`).

#### 2. Endless Mode Engine (`src/sim/EndlessController.ts`, `src/sim/SurfSim.ts`)
- **5-Stage Sliding Window** (`[active - 1, active, active + 1, active + 2, active + 3]`).
- **Dynamic Per-Stage `killY`** (`stageMinY - 18 m`) + **Atomic Origin Rebasing** whenever `|z| > 2000` or `|y| < -1000`.
- **Stage Spatial Broadphase**: `SurfSim` checks collisions only against `activeStage ± 1` (`O(1)`).
- Persists `sky-surf:v1:endless-pb` (`bestStages`, `bestDistance`, `bestScore`); disables Ghost recording in Endless.

#### 3. Curated Library, Daily Surf, Medals & Ghost LRU
- **[NEW] `src/data/courses.ts`**: **Sky Utopia** (Tier 1, 6 stages), **Kitsune Neon** (Tier 2, 7 stages), **Stratosphere Apex** (Tier 3, 8 stages).
- **[NEW] `src/sim/DailySeed.ts`**: `YYYY-MM-DD` Daily Surf (`sky-surf:v1:daily-pb:<YYYY-MM-DD>`).
- **[NEW] `src/sim/MedalEvaluator.ts`**: Evaluates and persists `sky-surf:v1:medals`.
- **[MODIFY] `src/sim/GhostRecorder.ts`**: LRU cap (3 curated + Daily + latest 5 custom seeds; disabled in Endless) with `try/catch` quota safety.

#### 4. Per-Stage Batched Rendering & Map/Mode UI
- **[MODIFY] `src/view/WorldView.ts`**: Per-stage batched geometry (`<= 32` draw calls), clean `disposeObject3D` on course swaps & Endless chunk eviction, flat `renderer.info.memory.geometries`.
- **[NEW] `src/ui/PlayMenuOverlay.ts`, [MODIFY] `src/ui/Hud.ts`, `src/ui/FinishOverlay.ts`**: Scrollable Play Menu (Endless Mode, 🎲 Random Seed + Copy Link `?mode=custom&seed=...`, Curated + Daily cards), dynamic HUD (`Stage X / N` or `STAGE X • <dist> m`), and **🎲 Next Random Map** on Finish.

---

## Phase 4 — Phone Shell, Pause/Settings & Installable PWA
- Unified `PauseReasons = Set<'user' | 'hidden' | 'blur' | 'contextlost' | 'menu'>`, `AdaptiveDpr` (`<= 2`), `webglcontextlost`/`webglcontextrestored`, `#loading-overlay`, Pause/Settings modal (`Touch Sensitivity` `0.5×–2.0×`, `Mouse Sensitivity`), `vite-plugin-pwa` (`orientation: 'any'`, offline shared URL matching), `scripts/generate-icons.mjs`, `scripts/check-pwa.mjs` on `:4191`.

---

## Phase 5 — Visual Polish, Unlockable Trails & 60s Release Soak
- 5 medal/Endless-unlocked glider + `TrailRibbon` themes (origin-rebase safe), distant instanced sky monoliths (`<= 32` draw calls), `scripts/playtest-60s.mjs` & `tests/ui/phase5.spec.ts` 60s multi-viewport soak.
