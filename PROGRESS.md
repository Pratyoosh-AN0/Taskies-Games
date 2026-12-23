# Progress — Taskies 3D Games

Resume protocol: start at the first unchecked `[ ]` below. Work one phase at a
time; do not start the next phase until told. Numbers live in data files; ideas
that are not in a spec go in that game's `IDEAS.md`.

Status updated: 2026-12-23. Taken from the code and commits on `main`; tests were
not re-run for this update.

**City Collapse and Block Buster are the same game.** Folder, code and branches are
`city-collapse`; players see "Block Buster".

## Roster

| Game | Folder | Status |
|---|---|---|
| (first game, already published) | n/a | Live |
| Tabletop Siege | `tabletop-siege` | V1 built (`fb0b68c`); V2 tagged `tabletop-siege-v2` |
| Jelly Drop | `jelly-drop` | All 5 phases done |
| Desk Golf | `desk-golf` | Phases 1-5 done, plus golf-feel rework and Random 9 remix; deployed |
| City Collapse (Block Buster) | `city-collapse` | Golden-hour look, props, HUD done; opening scaffolded only; live at https://block-buster-beta.vercel.app/ |
| Sky Surf | `sky-surf` | Phases 1-6 done |
| Monolith Drop *(replaces Cursor Clash)* | `monolith-drop` | Built, including special tiles, audio and PWA |
| Overdue *(replaces Desktop Dash)* | `overdue` | Three climbers with checkpoints; deployed; feel tuning waits on notes |
| Tank Hills | `sandbox-tanks` | Built and merged; Pratyoosh deploys it |
| Desktop Dash | `desktop-dash` | Phases 1-6 done; replaced, folder kept |
| Cursor Clash | n/a | Dropped |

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

- [x] Phase 1 - Feel: drag-aim, shoot, rolling, wall bounces, cup, stroke count.
- [x] Phase 2 - Hole system.
- [x] Phase 3 - Content: nine holes, par solver, stars.
- [x] Phase 4 - Phone shell.
- [x] Phase 5 - Modes and polish.
- [x] Golf-feel rework: chip shots, grass physics, Random 9 remix, phone camera.

## City Collapse / Block Buster (`city-collapse/`)

- [x] Phases 1-6 (collapse, seeded city, run loop, tools, fire and ragdolls, polish).
- [x] Golden-hour look, sky cost fix, prop geometry, HUD layout, one-file phone build.
- [x] Opening scaffold (`src/sim/OpeningDirector.ts`).
- [ ] Opening logic (Pratyoosh).
- [ ] Topple payoff (Pratyoosh).
- [ ] `phase3` desktop test fails on CPU drawing; check frame rate on a real phone.

