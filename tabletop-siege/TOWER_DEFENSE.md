# Tabletop Siege: build spec

A singleplayer 3D tower defense game in Three.js. The battlefield is a toy diorama on a wooden table: tiles drop from above and click into place, then wind-up toys march on your cake.

## How to work (read first)

- Project root: `./tabletop-siege/` (self-contained subfolder with its own `package.json`, assets, and build config).
- Route every phase through `threejs-game-director` and its sibling skills (`threejs-gameplay-systems`, `threejs-aaa-graphics-builder`, `threejs-aaa-vfx-builder`, `threejs-game-ui-designer`, `threejs-debug-profiler`, `threejs-qa-release`).
- The planner plans and reviews. The executor implements one phase at a time.
- Finish a phase, run it in the browser, check every acceptance item, then stop and report. Do not start the next phase until told.
- Keep all balance numbers, maps, and waves in data files (`src/data/`), never hardcoded inside game logic.
- Follow workspace infrastructure rules in `.agents/AGENTS.md` (offline PWA, `localStorage` persistence, dual-viewport QA). Do not add unlisted gameplay features; record extra ideas in `IDEAS.md`.

## Stack

- Three.js, TypeScript, Vite, `vite-plugin-pwa`. Pin exact versions in `package.json`.
- GSAP for tweens, `lil-gui` for balance tuning (dev builds only), `@fontsource/fredoka` bundled locally for offline typography.
- Procedural Web Audio API synthesizer for all SFX (no external audio files or API keys; unlock cleanly on first tap/keypress).
- No physics engine. Grid/distance checks are enough.
- HTML and CSS overlay for all menus and HUD (`touch-action: none` on canvas, `env(safe-area-inset-*)` HUD padding).
- Models: procedural Three.js wooden-toy geometry kits built in code (primitives in phases 1–3, detailed stylized wooden-toy models in phase 4; no external `.glb` downloads or paid API keys).

## Look

- Camera: orthographic, angled top-down (about 50° pitch). No free rotation. The whole board is always visible.
- Framing: compute orthographic bounds dynamically on `resize` and `orientationchange` with reserved top/bottom safe padding so HUD bars and the tower picker never cover buildable tiles.
- On portrait screens, rotate the camera 90° so the 12 × 8 board fills the screen height cleanly.
- Lighting: one warm directional light with soft shadows, plus a hemisphere light.
- Palette: table `#8A5A3B`, grass `#8DBF67`, path `#E9D3A3`, ink `#2B2D42`, frosting `#FF6B8B`, coin `#FFC857`.
- Font: Fredoka (bundled via `@fontsource/fredoka`) for headings and numbers.

## Signature moment: the drop-in map

- Each tile starts 6 units up and falls with a small bounce.
- Stagger by distance from the spawn tile (`S`), about 1.2 s in total.
- Decorations pop in after their tile lands. Each landing makes a soft synthesized wooden click.
- Tap/click anywhere or press any key to skip immediately. With `prefers-reduced-motion: reduce`, show the board immediately.

## Procedural map per run

- Every playthrough generates a fresh 12 × 8 grid in `src/data/mapGenerator.ts` from the run's `runSeed` using an isolated `mapRng` stream.
- All `.` grass tiles remain freely buildable (no dedicated build pads).
- Generator constraints:
  - `S` on column `0` (rows `1–6`), `E` on column `11` (rows `1–6`).
  - Single non-branching orthogonal path of `28–36` tiles (including `S` and `E`) with at least `5` turns and zero self-touching `2×2` path blobs.
  - `4–6` scenery (`x`) tiles placed on non-path cells not orthogonally adjacent to `S` or `E`.
  - Validated through `parseMap()`; falls back to the Kitchen Table preset only if retries exceed the attempt cap.
- Once a run begins, the map is strictly locked and never mutates mid-run. Starting a new run or clicking Replay rolls a new `runSeed` and rebuilds the board cleanly in place.
- Support a deterministic `?seed=N` URL override and dev/test hook for repeatable test runs, and expose the active seed lightly in dev HUD / diagnostics.

### Fallback preset ("Kitchen Table")

12 × 8 grid. `S` spawn, `E` cake, `#` path, `.` buildable, `x` scenery.

    .###....x...
    S#.#..x.....
    ...#.###.##E
    .x.#.#.#.#..
    ...#.#.#.#..
    ...#.#.#.#x.
    ...###.###..
    ..x.......x.

## Run state, modifiers & roguelike seams

- `RunState` holds `runSeed`, isolated seeded RNG streams (`mapRng`, `combatRng`, `draftRng`), and a `RunModifiers` stat-resolver stack.
- Effective tower stats, enemy stats, and economy values are computed dynamically through `RunModifiers` (`add` / `mul` / `set` modifiers) without mutating frozen `src/data/` exports.
- `WaveSystem` exposes an explicit `waveClear -> betweenWaveHook -> countdown` seam (pass-through in Phase 2) for future between-wave drafts.
- `GameEvents` emits typed events: `runStart`, `waveStart`, `waveClear`, `bossKill`, `towerBuild`, `towerUpgrade`, `towerSell`, `enemyHit`, `enemyKill`, `cakeDamaged`, `win`, `lose`.
- Simulation logic in `src/sim/` stays strictly headless (no Three.js, DOM, `window`, `document`, or `import.meta.env` imports); Three.js `src/view/` layers sync from simulation state each frame.

## Rules

- Start with 200 coins and 20 lives. 15 waves per standard run, followed by optional unlockable **Endless Mode (W16+)**.
- **Difficulty Slider (Title screen):** `0.75×` to `1.50×` (`0.05` steps: *Relaxed* / *Normal* / *Hard* / *Nightmare*), locked per run and persisted in `localStorage`. Scales enemy HP by `difficulty` and speed by `1 + (difficulty - 1) × 0.2` via `RunModifiers`.
- **Same-Type Star Tower Merging:** Tap an existing tower with matching partners (`same type, level, branch, mergeRank`) → click **Merge** → tap a glowing partner to fuse into the selected tile (freeing the partner tile; zero sell exploit via combined `spent`): Lv 1 + Lv 1 → Lv 2; Lv 2 + Lv 2 or Lv 3 + Lv 3 → `+1 ★` merge star (up to `★★`), granting `×1.45` damage, `×1.15` fire rate, and `+0.3` range per star (preserved when upgrading Lv 2 ★ → Lv 3 ★).
- Each enemy that reaches the cake costs 1 life (boss: 10 lives).
- Wave 1 waits for the player to press Start Wave 1 (or `Space`) with no countdown and 0 bonus. From Wave 2 onward, a 20 s build countdown starts after each wave clears; calling early pays `floor(2 × secondsLeft)` coins.
- Clearing each wave awards a **Wave-Clear Bonus** (`20 + 5 × wave`, resolved via `RunModifiers`).
- Sell a tower for 70% of total coins spent on it (base + upgrades + merged partners).
- Default targeting priority for all towers: **First** (highest normalized progress toward `E` from `0` to `1`, unifying path walkers and flying Paper Planes; Tesla uses chain-maximizing targeting).
- Stars: 3 for 18+ lives left, 2 for 10+, 1 for surviving. Persist best stars per tabletop style and `endlessBestWave` (updated on every Endless wave clear) in `localStorage` (`tabletop-siege:v1`).

## Towers (level 1)

| Tower | Cost | Damage | Shots/s | Range (tiles) | Hits Air | Special |
|---|---|---|---|---|---|---|
| Dart | 50 | 8 | 2.0 | 2.5 | Yes | Cheap, fast single target |
| Mortar | 100 | 30 | 0.5 | 3.0 | No | Splash radius 1.0, ground only |
| Frost | 80 | 2 | 1.0 | 2.0 | Yes | Slows 35% for 1.5 s |
| Tesla | 150 | 14 | 1.0 | 2.0 | Yes | Chains to 3 total targets (0.7× damage per jump) |

## Upgrades

- Level 2: costs 80% of base price. Damage ×1.6, range +0.25.
- Level 3: costs 150% of base price. Player picks one of two branches.

| Tower | Branch A | Branch B |
|---|---|---|
| Dart | **Gatling:** fire rate ×2 | **Sniper:** damage ×3, range +2, fire rate ×0.5 |
| Mortar | **Big Bertha:** splash radius 1.8 | **Napalm:** burning ground for 3 s (8 DPS, radius 1.0, ground only) |
| Frost | **Deep Freeze:** 20% chance to stop for 1 s (bosses slowed 50% instead) | **Brittle:** slowed enemies take +25% damage from all sources |
| Tesla | **Storm:** chains to 6 total targets | **Overload:** every 4th shot stuns chained targets for 0.6 s (0.3 s on bosses) |

Every level and branch (16 tower states total) must visibly change the procedural 3D model, not only the numbers.

## Combat clarifications

- **Mortar & Napalm:** ground-only — cannot target or splash flying Paper Planes; Napalm splashes ground enemies with a continuous burn status (`burnTimer` / `burnDps`, `3 s`, `8 DPS`) AND leaves pooled burning ground patches (`radius 1.0`, `3 s`) that apply/refresh burn without double-dipping DPS, so hit targets keep burning smoothly even after leaving the patch (visualized via `InstancedMesh` status tint priority `burn > chilled/brittle > white`).
- **Frost timers & priority:** `slowTimer`, `slowStrength`, `brittleTimer`, and `stunTimer` are tracked independently. Applying a slow replaces an active slow only if stronger, refreshes duration if equal strength, and ignores weaker slows so regular 35% Frost never downgrades Deep Freeze's 50% boss slow or clears an active Brittle debuff.
- **Brittle:** only enemies currently affected by a Brittle Frost hit (`brittleTimer > 0`) take `+25%` damage from all sources (including Napalm burn).
- **Tesla:** chains to 3 total targets including primary (**Storm:** 6 total targets), picking the nearest unhit enemy within `jumpRadius` (`1.6` tiles) and multiplying damage by `0.7×` per jump. Uses a zero-allocation chain planner that evaluates valid in-range primary targets to maximize total effective chain damage (respecting Brittle), breaking ties by targets hit and then First (`progress`). **Overload** triggers on every 4th shot and stuns all chained targets (`0.6 s` normal, `0.3 s` bosses).

## Enemies & 3-Act Waves

| Enemy | Base HP | Speed (tiles/s) | Bounty | Movement |
|---|---|---|---|---|
| Wind-up mouse | 30 | 1.6 | 5 | Path |
| Marble swarm | 15 | 1.3 | 3 | Path |
| Tin robot | 150 | 0.7 | 18 | Path |
| Paper plane | 60 | 1.2 | 12 | Flies straight from `S` to `E` at air height |
| Jack-in-the-box (Wave 5 Boss) | 1500 *(W5 base)* | 0.5 | 150 | Path · **Spring Hop** (`1.5×` speed burst every `4.5 s`) |
| Clockwork Zeppelin (Wave 10 Boss) | 750 *(W5 base)* | 0.26 | 100 | Air (`flyHeight 1.05`) · **Air Boss** (`2` Paper Planes at 66% & 33% HP) |
| Clockwork Tin Titan (Wave 15 Boss) | 2050 *(W5 base)* | 0.55 | 260 | Path · **Toy Factory** (`4` Mice + `6` Marbles at 70% & 35% HP) |

- Standard enemies scale HP by `×1.12` each wave from Wave 1 (`baseHP * 1.12^(wave - 1) * actHpMult`).
- Boss HP uses 1,500 as the Wave 5 baseline (`1500 * 1.12^(wave - 5) * actHpMult`).
- Enemy bounties scale by each Act's `bountyMult` (`1.0×` / `1.25×` / `1.5×`).
- **3-Act Difficulty Spikes & Endless (`src/data/waves.ts`):**
  - **Act 1 (Waves 1–7):** `1.0×` HP, `1.0×` speed, `1.0×` spawn interval, `1.0×` bounty. Introduces one new enemy type per wave (`mouse` W1, `marble` W2, `robot` W3, `plane` W4, `Jack-in-the-box` W5) followed by mixed warmups (W6–7).
  - **Act 2 (Waves 8–11):** `1.25×` Act HP multiplier, `0.85×` spawn intervals, `1.25×` bounty, **Wave 8 Surge** spike (`0.72×` interval), mixed armor+air (W9), **Wave 10 Clockwork Zeppelin (Air Boss)**, and W11 armor+swarm.
  - **Act 3 (Waves 12–15):** `1.5×` Act HP multiplier, `1.06×` speed, `0.8×` spawn intervals, `1.5×` bounty, heavy air+armor (W12), **Wave 13 Rush** spike (`1.2×` extra speed), heavy mixed (W14), **Wave 15 Clockwork Tin Titan Boss**.
  - **Endless Mode (Waves 16+):** Unlocked on Wave 15 Victory (**Continue Endless** button), escalating HP/speed/spawn pressure across rotating themes and rotating bosses every 5 waves (`20, 25, 30…`), persisting `endlessBestWave` on every cleared wave.
- Preview the next wave's enemy roster on screen—with an explicit **Air** badge before Paper Plane/Zeppelin waves and a **Boss** badge before waves 5, 10, 15, and endless multiples of 5.

### Enemy silhouettes (procedural `mergeGeometries` + vertex colors)

- **Wind-up mouse:** tapered body, nose cone, eyes/whisker bead, round ears, tail, and wind-up key.
- **Marble swarm:** glossy multi-ribbon spheres with rolling locomotion.
- **Tin robot:** torso, riveted shoulders, cyan visor head with antenna, arms, and stomping legs.
- **Paper plane:** folded origami wings, tail fin, and keel banking above ground.
- **Jack-in-the-box boss:** oversized diamond-trim box, spring neck, and jester head.
- **Clockwork Zeppelin boss:** striped dirigible envelope, tail stabilizers, gondola, and brass propeller flying at air height.
- **Clockwork Tin Titan boss:** riveted heavy tin torso, glowing orange furnace chest, brass pauldrons, and spiked crown.

## Health bars

- Pooled/instanced world-space overhead health bars on enemies (hidden at 100% HP, shown once damaged, shifting green `>60%` -> yellow `30%–60%` -> red `≤30%`) without breaking `InstancedMesh` batching.
- Dedicated Boss HP bar in the HUD whenever a Jack-in-the-box boss is active.
- Visible Cake Health bar (`20 / 20` HP) in the top HUD that drains and flashes on damage.

## Feel

- Towers squash and stretch when firing.
- Enemies flash white when hit (using per-instance color/attribute on `InstancedMesh`, never breaking batching) and burst into pooled toy parts when destroyed.
- Coins arc/fly visually to the HUD counter.
- Subtle camera shake only for mortar hits and boss deaths.
- Procedural Web Audio synth with slight random pitch variation on repeated sounds.
- The cake visibly loses a slice as lives drop.

## Controls and UI

- Tap/click an empty buildable tile: open radial/docked tower picker with costs. Show translucent range ring on the board before confirming placement.
- On a fresh save, clicking **Play** shows a centered **How to Play** intro tutorial card (`seenIntroTutorial`, persisted on dismiss), and the first time a player selects each base tower (`dart`, `mortar`, `frost`, `tesla`), shows a compact visual mini-tutorial card with a 3-second looping 2D canvas preview (static keyframe under `prefers-reduced-motion: reduce`), pausing wave/countdown timers until dismissed (`Got it`, `Space`, `Esc`, or **Build**), plus a **Reset Tips** option in the Pause menu and a first-run non-blocking grass-tile nudge.
- Tap/click an existing tower: show range ring, stats, upgrade/branch buttons (with concise Level 3 branch counter hints), and sell refund value.
- Top bar: Cake HP bar, coins, wave counter + next-wave preview pill. Controls: call wave early, pause, 1× / 2× speed, mute.
- Works seamlessly with mouse/keyboard (`Space` pause/call wave, `1/2` speed, `Esc` deselect, `R` instant restart on game over) and touch. All touch targets at least 44 × 44 px.
- Zero-latency instant replay button on win/loss screens.

## Performance & PWA

- **Tabletop & High-Contrast FX Palette (`ProceduralTextures.ts`, `BoardView.ts`, `PreviewView.ts`, `LightningView.ts`):** Deeper tactile tabletop tones (`#5F8D48` grass, `#4A7536` scenery, `#B89B6A` path, `#6E452B` walnut rim) paired with high-contrast bright cream/gold selection rings (`#FDF6E7` / `#FFC857`) and 3D rectangular prism `InstancedMesh` Tesla arcs (`0.072×0.072` cross-section, `#7DF9FF` / `#FFD166`, 1 draw call) so bolts stay thick and legible across both landscape and 90°-rotated portrait views.
- **Mobile-Lite Optimization Tier:** Devices with coarse pointer or viewport `min(width, height) <= 500px` automatically engage `mobileLite` mode: renderer DPR capped at `1.5` (vs `2.0` desktop), `512×512` shadow map (vs `1024×1024`), `0.75 s` drop-in map intro (tapered subtly), trimmed toy-part bursts, and muted high-frequency enemy wobble.
- **Zero-Allocation Hot Paths & Packed Instancing:** `InstancedMesh` pools pack active instances contiguously (`count = writeIdx`) with idle skip/clear guards; `RunModifiers.resolveTowerStatsReadonly()` and preallocated simulation scratch arrays eliminate per-frame GC spikes (`44` draw calls at 100 simultaneous enemies, `>= 101 FPS` across desktop/portrait/landscape). Pooled HUD flying coins capped at `10` DOM nodes with `120 ms` spawn throttle.
- **Dev-Only Tuning & PWA:** `DebugTools` loads `lil-gui` exclusively via dynamic import guarded by `import.meta.env.DEV` (verified completely stripped from `dist/assets/*.js`). PWA configured with `registerType: 'autoUpdate'` (`skipWaiting: true`, `clientsClaim: true`, `cleanupOutdatedCaches: true`) and precached offline assets.

## Phases

1. **Core loop (primitives only):** scaffold `./tabletop-siege/` with Vite + TypeScript + Three.js + PWA baseline; 12 × 8 grid, path, Wind-up mouse, Dart tower, coins, lives, win/lose, instant restart.
   *Accept:* a full 3-wave game is playable and restarts instantly with zero console errors.
2. **Content:** procedural seeded map per run (`src/data/mapGenerator.ts`), `RunState` / `RunModifiers` / `betweenWaveHook` / `GameEvents`, headless `src/sim/`, all 4 towers, Level 2 upgrades, all 8 Level 3 branches, 5 procedural `mergeGeometries` enemy silhouettes, pooled enemy/boss/cake health bars, and 15 waves across 3 Acts, all driven by `src/data/`.
   *Accept:* (a) different seeds yield distinct locked valid maps, (b) `RunModifiers` modifies stats without mutating frozen `src/data/`, (c) enemy/boss/cake health bars update accurately, (d) all 8 branches work as specified, (e) Paper Planes bypass Mortar-only defense, (f) Wave 5 boss is beatable, and (g) no single tower type clears all 15 waves alone.
3. **Interface:** full HTML/CSS HUD, menus, next-wave preview (with Air/Boss badges), live range preview before build, pause, 1×/2× speed, saved best stars (`localStorage` `tabletop-siege:v1`), portrait 90° camera rotation with HUD-safe framing.
   *Accept:* playable cleanly on both desktop (1280×720) and portrait phone (390×844) without instructions or overlapping UI.
4. **Art and juice:** stylized procedural wooden-toy 3D models (all 16 tower states + merge star crowns, 7 animated enemies including 3 bosses, 10-slice birthday cake, oak tabletop tray & perimeter props, `RoomEnvironment` IBL), drop-in map intro with wooden clicks and skip/reduced-motion support, squash-and-stretch, hit flashes, pooled toy-part bursts, jagged lightning, flying HUD coins, subtle screen shake, procedural Web Audio SFX, Difficulty Slider (`0.75×–1.50×`), Same-Type Star Tower Merging, and Endless Mode (`W16+`).
   *Accept:* drop-in runs smoothly and skips cleanly; every upgrade/branch is visually distinct; audio unlocks on first interaction.
5. **Balance and optimise:** **[COMPLETE]** darker tabletop tiles + bright cream/gold range rings, 3D rectangular prism `InstancedMesh` Tesla arcs, `mobileLite` quality tier (DPR `1.5`, `512` shadows, `0.75 s` drop-in, lighter mobile animations), packed instance buffers, zero-alloc `resolveTowerStatsReadonly()` + scratch arrays, dynamic dev-only `lil-gui`, PWA `autoUpdate`, 100-enemy stress verification (`44` draw calls, `101–129 FPS` across viewports), and 5-seed `novice` (`0/5` wins, `avgWave 11.2`) vs `experienced` (`3/5` wins, `avgWave 13.4`) balance audit.
   *Accept:* 60 fps under load; a first-time player loses or barely survives, and a second attempt goes clearly better.
6. **Replayability & release QA:** unlockable **Endless Mode** after Wave 15 (saved best wave) + 3 selectable procedural tabletop styles (**Kitchen**, **Playroom**, **Picnic**) with distinct palettes/scenery/generator biases, Kitchen Table kept as fallback preset, and per-style star tracking; full `threejs-qa-release` verification across desktop (1280×720), mobile portrait (390×844), mobile landscape (844×390), and offline PWA registration.
   *Accept:* production build passes with zero errors, offline precache registers cleanly, and all 3 tabletop styles + Endless Mode save progress locally.
