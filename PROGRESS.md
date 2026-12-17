# Progress — Taskies 3D Games

Resume protocol: start at the first unchecked `[ ]` below. Work one phase at a
time; do not start the next phase until told. Numbers live in data files; ideas
that are not in a spec go in that game's `IDEAS.md`.

Status updated: 2026-12-17.

## Roster

| # | Game | Spec | Folder | Status |
|---|---|---|---|---|
| 1 | (already published) | — | n/a | Live |
| 2 | Tabletop Siege | — | `tabletop-siege` | Built & Pushed (V1 on `main` `fb0b68c`, V2 tagged `tabletop-siege-v2`) |
| 3 | Jelly Drop *(replaces Desktop Dash)* | Part A | `jelly-drop` | All 5 phases done (`22/22` checks + PWA pass) |
| 4 | Desk Golf | Part B | `desk-golf` | Phase 1 done (`59402c6`) |
| 5 | Cursor Clash | Part C | `cursor-clash` | Not started |

## Shared shell (`shared/shell/`)

- [x] `@shell/headless`: `FixedLoop`, `InputLayer`, `GameFlow`, `SeededRng`, `ObjectPool`, `SafeStorage`
- [x] `@shell/three`: `createRenderer`/`resizeRenderer`, `disposeObject3D`, `BlobShadow`, `InstancedBatchManager`
- [x] `@shell/audio`: `AudioManager`
- [x] `@shell/platform`: `LifecyclePause`, `OrientationGate`, `GestureGuards`, `AdaptiveDpr`, `Haptics`
- [x] `@shell/debug`: `DebugGui` (dev-only `lil-gui`)
- [ ] InputLayer pointer position/drag extension beyond Slam — Desk Golf / Cursor Clash

## Jelly Drop (`jelly-drop/`, Part A)

- [x] Phase 1 — Core (plain coloured circles): `6 × 8` jar, `planck.js` 60 Hz sim, drop, instant post-step merge, score, Level-9 Supernova, `2 s` danger-line game over, instant restart, cursor-following dropper + touch drag.
- [x] Phase 2 — Rules & balance: chain scoring (`1×/1.5×/2×`), Supernova + Near-Miss slow-mo (`4.5 s` cooldown), post-Shake danger grace, once-per-run Shake, Suika Evolution Ring & floating popups, Suika-proportioned radii (`0.312 * 1.198^L`), 5–6 bubble chain momentum transfer, `random` (`126.5` drops) vs `lowest` (`199.5` drops) bot balance.
- [x] Phase 3 — Jelly look & feel: cel-shaded `MeshToonMaterial` + 1-draw-call ink outlines, front-hemisphere Kawaii faces (blinking, sparkles, rosy blushes, sweat drop), Cloud Dropper + 3D Next orb + comic plumb line, illustrated glass jar, squash/stretch wobble, `ParticlePool` + shockwaves, procedural Web Audio `SoundFx`, 100-blob stress (`<= 35` draw calls).
- [x] Phase 4 — Phone & Windows shell: Fredoka font, responsive portrait/landscape/desktop layouts, `SafeStorage`, `AudioManager`, `LifecyclePause`, `GestureGuards`, `AdaptiveDpr`, `Haptics`, loading bar, pause overlay, offline PWA (`check:pwa` pass).
- [x] Phase 5 — Retention: `?daily=1` UTC Daily Seed + separate Daily PB, 4 milestone-unlocked cosmetic colour sets (`Pastel Classic`, `Berry Sorbet`, `Neon Arcade`, `Sunset Citrus`), Lifetime Stats modal, `22/22` Playwright checks.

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
