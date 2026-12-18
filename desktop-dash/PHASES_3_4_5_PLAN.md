# Desktop Dash — Phases 3, 4 & 5 Master Technical Plan (Approved)

> **Scope & Execution Rules:** Covers **Phase 3 (Content)**, **Phase 4 (Phone Shell)**, and **Phase 5 (Art & Juice)** sequentially with per-phase verification gates. Phase 6 (tuning panel, daily goals, final balance pass) remains deferred.
> - **Canonical `shared/shell/` layout:** `@shell/headless` (`SeededRng`, `SafeStorage`, `GameFlow`, `FixedLoop`, `InputLayer`, `ObjectPool`), `@shell/three` (`createRenderer`, `resizeRenderer`, `disposeObject3D`, `BlobShadow`, `InstancedBatchManager`), `@shell/audio` (`AudioManager`), `@shell/platform` (`LifecyclePause`, `OrientationGate`, `GestureGuards`, `AdaptiveDpr`, `Haptics`). Zero hardcoded `desktop-dash:*` keys in `shared/shell/`.
> - **Storage keys (`:v1:`):** `desktop-dash:v1:pb`, `desktop-dash:v1:daily-pb`, `desktop-dash:v1:checkmarks`, `desktop-dash:v1:ghost`, `desktop-dash:v1:skins`, `desktop-dash:v1:selectedSkin`, `desktop-dash:v1:muted`, `desktop-dash:v1:haptics`.
> - **Hard Guardrails:** Zero edits outside `desktop-dash/` and `shared/shell/`; no Git writes; all numbers in `src/data/*`; flat `renderer.info.memory.geometries`; draw calls `< 35`; initial download `< 3 MB` (`< 500 kB` gzip target); routine screenshots in `test-results/` only (`artifacts/` gated behind `UPDATE_ARTIFACTS=1`).

---

## Phase 3 — Content
- `SafeStorage` (`@shell/headless`), `BlobShadow` & `InstancedBatchManager` (`@shell/three`).
- `src/data/content.ts`, `src/sim/DailySeed.ts`, `src/sim/GhostRecorder.ts` (15 Hz `(x, y)` keyframes paired with `seed`), 6 new Phase 3 chunks (`seesaw-catapult`, `desk-roller-lane`, `popup-hop`, `cursor-pendulum`, `spinner-corridor`, `desktop-gauntlet`) + guiding checkmark arcs.
- Seesaws (swept tilted landings, entry lip forgiveness at 14 u/s, torque sign & tip launch), rolling props (clamped patrol, preserves `airJumpsLeft = 1`, Overdrive smash), 3 hazards (`0.8×` hitboxes, `swingingCursor` 1.14 u anti-jump sweep, per-hazard `nearMissAwarded`), Overdrive (`100%` auto-trigger, `4.5 s` + `0.45 s` post-grace blink, swept checks up to `24 u/s`), unscaled slow-mo, `collectedMarks` pruning, separate `?daily=1` PB, hidden PB flag when `bestDistance <= 0`.
- Gate: `tsc`, `build`, `npm test` (including multi-seed bot soak: new-player `>= 300 u`, skilled `>= 1000 u`).

## Phase 4 — Phone Shell & PWA
- `@shell/audio` (`AudioManager` resuming `'suspended'` and `'interrupted'` on `pointerup`/`touchend`/`click`), `@shell/platform` (`LifecyclePause`, `OrientationGate`, `GestureGuards` without `stopPropagation()`, `AdaptiveDpr` with hysteresis/cooldown & pause suspension, `Haptics`).
- Unified Pause Coordinator (`Set<'user' | 'hidden' | 'blur' | 'portrait' | 'contextlost'>`), `webglcontextlost`/`webglcontextrestored`, `[data-ui-control]` & paused/loading/portrait `InputLayer` gating, `>= 44×44 px` HUD buttons, `KeyP`/`Escape`/`KeyM` shortcuts, `vite-plugin-pwa@2.0.0`, `pngjs@7.0.0`, `scripts/generate-icons.mjs`, `scripts/check-pwa.mjs` on port `4189`.
- Gate: `tsc`, `build`, `npm test` (including `mobile-portrait` `390×844`), `npm run check:pwa`.

## Phase 5 — Art & Juice
- `@fontsource/fredoka@5.3.1` (`latin-500.css` + `latin-700.css`), `src/data/skins.ts` (cumulative lifetime-checkmark milestones, explicit `eyeColor`).
- `PlayerView` rounded toy blob + feet-anchored squash/stretch, `WorldView` multi-part desktop toy blocks via `InstancedBatchManager` (`< 35` draw calls), `ParticlePool`, `SoundFx` (clamped `<= +12` semitone combo, `>= 40 ms` cooldown), death-only `cameraShakeOffset` (`prefers-reduced-motion` aware).
- Gate: `tsc`, `build`, `npm test`, `npm run check:pwa`, 60 s mobile-landscape soak (`FPS`, draw calls `< 35`, DPR `<= 2`, flat geometries, `< 500 kB` gzip target / `< 3 MB` ceiling).
