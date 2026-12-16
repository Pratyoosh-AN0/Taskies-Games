# Progress — Taskies 3D Games

Resume protocol: start at the first unchecked `[ ]` below. Work one phase at a
time; do not start the next phase until told. Numbers live in data files; ideas
that are not in a spec go in that game's `IDEAS.md`.

Status updated: 2026-12-16.

## Roster

| # | Game | Spec | Folder | Status |
|---|---|---|---|---|
| 1 | (already published) | — | n/a | Live |
| 2 | Tabletop Siege | — | `tabletop-siege` | Built |
| 3 | Desktop Dash | Part A | `desktop-dash` | Phase 1 done |
| 4 | Desk Golf | Part B | `desk-golf` | Phase 1 done |
| 5 | Cursor Clash | Part C | `cursor-clash` | Not started |

## Shared shell (`shared/shell/`)

- [x] Phase 1 modules: `FixedLoop`, `InputLayer`, `createRenderer`/`resizeRenderer`, `disposeObject3D`
- [ ] `GameFlow` (menu/play/pause/game over/restart) — first needed Phase 2/4
- [ ] `SafeStorage`, `SeededRng`, `ObjectPool`, `BlobShadow` — Phase 3
- [ ] `AudioManager`, `LifecyclePause`, `OrientationGate`, PWA config, `LoadingScreen`/`AssetLoader`, `ShellUI`, `AdaptiveDpr`, `Haptics`, `GestureGuards`/`Viewport` — Phase 4
- [ ] `InstancedBatchManager` — Phase 3 / Cursor Clash reuse
- [ ] `DebugGui` (lil-gui, dev-only) — Phase 6
- [ ] InputLayer pointer position/drag extension beyond Slam — Desk Golf / Cursor Clash

## Desktop Dash (`desktop-dash/`, Part A)

- [x] Phase 1 — Feel: flat ground, hold-jump, double jump, fast-fall Slam, `applyImpulse`/`boostVx` seams, zero-lag lead camera. Build + 14/14 tests + 60s playtest + report + screenshots.
- [ ] Phase 2 — Chunks: chunk format, generator, validator, gaps, moving platforms, death + instant restart.
- [ ] Phase 3 — Content: hazards, checkmarks, difficulty curve, best-distance line, ghost, daily seed.
- [ ] Phase 4 — Phone shell: full screen, portrait prompt, pause rules, touch+keyboard, audio unlock, loading bar.
- [ ] Phase 5 — Art & juice: palette, models, effects, sound, skins.
- [ ] Phase 6 — Balance & polish: tuning panel, daily goals, performance pass.

## Desk Golf (`desk-golf/`, Part B)

- [x] Phase 1 — Feel: flat rectangle drag-aim, shoot, rolling, wall bounces, cup, stroke count. Build + 12/12 tests + report + screenshots.
- [ ] Phase 2 — Hole system: hole data format, three holes, bumpers, sticky notes, ink reset, restart, scorecard.
- [ ] Phase 3 — Content: all nine holes, moving obstacles, ramps, boost pad, par solver, stars.
- [ ] Phase 4 — Phone shell: full screen, touch input, pause, audio unlock, loading bar.
- [ ] Phase 5 — Modes & polish: survival mode, daily hole, ghost shot, models, sound, effects.

## Cursor Clash (`cursor-clash/`, Part C)

- [ ] Phase 1 — Core simulation: three types (flat circles), chase/flee, conversion, round end.
- [ ] Phase 2 — Player power: pointer magnet, energy, random team, scoring, instant retry.
- [ ] Phase 3 — All six types: relation table in data file, unlock schedule.
- [ ] Phase 4 — Phone shell: full screen, touch input, pause, audio unlock, loading bar.
- [ ] Phase 5 — Models & polish: toy models, effects, sound, daily seed, sandbox.

## Open items

- [ ] `cursor-clash/` folder does not exist yet — not started.
- [ ] `dsh-orchestrator-preset/` (unrelated Antigravity preset) left untracked on purpose.
