# Taskies 3D Games: project briefing

For any model or agent picking this project up. Read the whole file before acting. Parts A, B and C at the end are the full build specs for the three games still to build.

## 1. The task

The developer is an intern at BHAI AI. The assignment: produce **singleplayer, addictive browser games in Three.js** for the games section of **taskies.tech/games**. Every game must be playable on phones.

## 2. Hard requirements

- Three.js for rendering, in every game.
- Singleplayer only. Short runs (30 to 90 seconds), instant restart, "one more try" feel.
- Works on phones: touch controls, full screen, small download.
- Target: **5 games**. One is already published and the tower defense game is already built. The other three are specced below. The developer stated the deadline as 16 December 2026.
- **Zero spend.** No paid plans or tools.

## 3. The host site

- Taskies is a product of tiny AI companions, **Josh and Hope**, that live on a PC taskbar. Brand colour `#2fae7a`.
- The games page describes browser games shown one at a time, full screen.
- Not known: how the games page loads a game (iframe or route), and what Josh and Hope look like. The platformer uses a placeholder blob character until their model exists.

## 4. Game roster and status

| # | Game | Spec | Folder (inside "3 JS Games") | Status |
|---|---|---|---|---|
| 1 | Already published | none here | n/a | Live |
| 2 | Tabletop Siege (tower defense) | none, already built | `tabletop-siege` | Built |
| 3 | Desktop Dash (platformer) | Part A | `desktop-dash` | Spec done. Build status unknown: ask the developer |
| 4 | Desk Golf (mini golf) | Part B | `desk-golf` | Spec done. Not started |
| 5 | Cursor Clash (six-way rock paper scissors chase) | Part C | `cursor-clash` | Spec done. Not started |

## 5. What makes a game addictive here

- Understood in 3 seconds. One input where possible.
- Runs of 30 to 90 seconds. Restart in under a second, with no menu.
- Deaths feel like the player's own mistake.
- A visible personal best, and a "this close to your best" marker.
- Optional daily seed so everyone gets the same run, plus small daily goals.
- Juice: squash and stretch, particles, screen shake only for big moments, sounds that rise in pitch with combos.
- Cheap unlockables such as colours or trails.

## 6. Shared game shell (build once, reuse in every game)

- Menu, play, game over state machine.
- Fixed-timestep updates with frame-rate-independent movement, and interpolated rendering.
- Touch and keyboard input.
- Saved best score (browser storage, wrapped in try/catch).
- Audio that starts after the first tap, with a mute button.
- Object pooling and InstancedMesh for repeated objects.
- Pause when the tab is hidden or the phone rotates.

The phone rules in Part A, "Platform rules", apply to every game on the site.

## 7. Tools and constraints (as of 16 December 2026)

- **Antigravity** (Google's agentic IDE) is the main builder. In its Orchestrator mode, Gemini 4 Neon plans and reviews and Gemini 4 Hydrogen writes the code. Use one agent, not swarm mode, because swarm uses more quota.
- The developer's weekly Antigravity quota refreshes Thursday 17 December at 12:00.
- Helpful third-party skills (review before installing): `majidmanzarpour/threejs-game-skills` on GitHub, which supports Antigravity.
- Libraries and assets: three, vite, typescript, GSAP, Howler, lil-gui. Kenney's CC0 model and audio packs are free for commercial use.
- Dev machine: HP Victus laptop, Ryzen 7 8845HS, RTX 4060 8GB, 16GB RAM. Browser testing of 3D games and local models compete for VRAM.

## 8. Rules for any model working on this project

1. Read the relevant spec fully. Work **one phase at a time**, run it, check every acceptance item, report, and stop. Do not start the next phase until told.
2. Put numbers (physics, balance, levels, chunks) in data files, never inside game logic.
3. Add nothing the spec doesn't list. Put ideas in `IDEAS.md`.
4. Borrow mechanics, never names, art, levels or logos. No real operating-system logos or screenshots.
5. Test on a real phone or phone emulation before calling a phase done.
6. When writing a new game spec, copy the structure of the Parts below: how to work, look, rules, numbers, feel, performance, phases with acceptance checks.
7. Ask before widening scope.

## 9. Open questions for the developer

- Which game is already published, and how is it embedded on the games page? That answers the integration question for the rest.
- Current build status of the platformer.
- What do Josh and Hope look like, and can their models be used?

---

# Part A: Platformer spec (Desktop Dash)


A singleplayer 3D side-scrolling platformer in Three.js for the Taskies games page. A little companion runs across a messy computer desktop, hops over windows, dodges error pop-ups and collects checkmarks. One thumb, one button, phone first.

### How to work (read first)

- The planner plans and reviews. The executor implements one phase at a time.
- Finish a phase, run it on a phone (or phone emulation), check every acceptance item, then stop and report. Do not start the next phase until told.
- Keep physics numbers, chunks and difficulty curves in data files, never inside game logic.
- Do not add features that are not in this file. List ideas in `IDEAS.md`.

### Platform rules (every game on the site)

- Three.js only for rendering. TypeScript and Vite. Pin exact versions.
- Runs full screen, one game at a time, with no scrolling or zooming.
- Layout uses `100dvh` and safe-area insets, with `viewport-fit=cover`.
- Block double-tap zoom, pinch, text selection and the long-press menu on the canvas.
- Landscape is the main layout. In portrait, show a "rotate your phone" screen and pause the game.
- Pause automatically when the tab is hidden or the phone is rotated.
- Audio starts only after the first tap. Include a mute button.
- Initial download under 3 MB, with a loading bar. Many players are on slow mobile data.
- Build as a standalone page that also works inside an iframe. Open question: how does the games page load a game? Check before phase 4.

### Controls

- Tap anywhere: jump. Hold: jump higher. Tap in the air: one double jump.
- No other buttons in play. Pause is a small icon in the top corner.
- Keyboard (Space or Up arrow) and mouse click work too, for desktop.
- Forgiveness: coyote time 0.1 s, jump buffer 0.12 s, hazard hitboxes 20% smaller than their visuals.

### Look

- Camera: perspective (FOV about 45), side-on with a slight angle, leading the player so they see far ahead.
- World: a desktop seen as toy blocks. Windows are platforms, folders are stepping stones, taskbar segments are the floor, keyboard keys bounce.
- Hazards: error pop-ups with sharp corners, a spinning loading circle, a swinging mouse cursor, and the recycle bin pit.
- Collectible: a golden checkmark. Collect them for score and to unlock colours.
- Palette: brand green `#2fae7a`, mint sky `#CFF1E4`, window white `#FFFFFF`, ink `#17332B`, error red `#E5484D`, check gold `#FFC83D`.
- Font: a rounded sans such as Fredoka.
- Do not use real operating-system logos, icons or screenshots.
- Player: a rounded blob in brand green as a placeholder. Swap in Josh or Hope when their model exists. Keep the collider the same.

### Physics (fixed 60 Hz step, independent of frame rate)

| Setting | Value |
|---|---|
| Gravity | -38 units/s² |
| Jump velocity | 13 |
| Release early | cut upward speed to 40% |
| Double jump velocity | 11 |
| Run speed | 7, rising to 12 over 90 s |
| Player collider | box 0.8 × 0.8 |

Render with interpolation so motion stays smooth on 60 and 120 Hz screens.

### Level generation

- The level is endless, built from hand-made chunks (12 to 20 units wide) in a data file.
- Each chunk has a difficulty from 1 to 5. Difficulty is chosen by distance run, with a seeded random generator.
- Every chunk must be beatable at the current speed. The maximum gap is 75% of the distance the player travels while airborne. A validator checks all chunks at startup and in the dev build.
- Always place a safe, easy chunk after a hard one.
- Daily seed: everyone gets the same run order on the same day.
- Chunk names and checkmark layouts should draw simple shapes (arcs, zigzags) that guide the jump timing.

### Why people come back

- Restart takes under one second with no menu.
- Show the best distance as a line the player can see in the world.
- Ghost of the best run: a faint copy of the player replays the previous best. Record only jump timestamps.
- Three daily goals, such as "collect 40 checkmarks" or "double jump 10 times".
- Unlock colour skins with checkmarks. Skins change looks only.
- Each death shows what killed you and the gap to your best.

### Feel

- Squash on landing, stretch on jump, and a little dust puff.
- Checkmarks pop with a rising pitch for each one in a row.
- Brief slow-motion on a near miss.
- Haptics through the vibration API where the browser supports it. Provide an off switch.
- Screen shake only on death.

### Performance

- 60 fps on a mid-range Android phone. Target 30 fps minimum on low-end devices.
- Cap pixel ratio at 2, and lower it automatically if the frame rate drops.
- Use InstancedMesh for repeated blocks, simple materials, and no real-time shadows (use a blob shadow under the player).
- Pool and reuse chunks, particles and checkmarks. Create nothing new inside the game loop.
- Dispose of geometry and textures that leave the screen.

### Phases

1. **Feel** (cubes only): flat ground, jump, hold jump, double jump, a camera that follows.
   Accept: someone enjoys just jumping around for a minute.
2. **Chunks:** the chunk format, generator, validator, gaps and moving platforms, death and instant restart.
   Accept: ten minutes of runs with no unbeatable section.
3. **Content:** all hazards, checkmarks, difficulty curve, best-distance line, ghost, daily seed.
   Accept: a new player can reach 300 units, and a good player reaches 1000 or more.
4. **Phone shell:** full screen, portrait prompt, pause rules, touch and keyboard input, audio unlock, loading bar.
   Accept: works on a real Android phone and an iPhone, and survives rotating and switching apps.
5. **Art and juice:** colour palette, models, effects, sound, skins.
   Accept: stays smooth on the phone from phase 4.
6. **Balance and polish:** tuning panel, daily goals, a performance pass.
   Accept: first-time players die within a minute but say "one more try".

---

# Part B: Mini golf spec (Desk Golf)

A singleplayer 3D mini golf game on a tiny office desk. Drag back, release, sink the ball. Holes take 10 to 30 seconds, every hole is a puzzle with one clean solution, and a stroke budget keeps you saying "one more hole".

### How to work (read first)

- The planner plans and reviews. The executor implements one phase at a time.
- Finish a phase, run it on a phone (or phone emulation), check every acceptance item, then stop and report. Do not start the next phase until told.
- Keep physics numbers and every hole in data files, never inside game logic.
- Follow the **Platform rules** in Part A. All of them apply here.
- Do not add features that are not in this file. List ideas in `IDEAS.md`.

### Controls

- One finger: press anywhere, drag back from the ball, release to shoot. The ball goes opposite to the drag.
- Pull distance sets power (maximum pull 3 units). A small dead zone near the ball cancels the shot.
- Mouse works the same way. Space or R restarts the hole.
- Aim guide: a dotted line from the ball to its first wall bounce, plus a power ring that changes colour from green to red.
- Buttons: restart hole, pause, mute. Nothing else on screen during a shot.

### Look

- Course: a felt mat on a wooden desk. Walls are books and rulers. Obstacles are desk things: a mug as a round bumper, a stapler as a ramp, a pencil that spins like a windmill blade, a paperclip bridge.
- Sticky-note stacks slow the ball. Spilled ink is the water hazard. A rubber-band pad boosts the ball.
- Palette: felt `#2fae7a`, desk wood `#B9855B`, paper `#FFFFFF`, ink `#17332B`, flag `#E5484D`, gold `#FFC83D`.
- Camera: angled top-down, showing the whole hole. On long holes it follows the ball smoothly.
- Do not use real operating-system logos or screenshots.

### Physics (fixed 120 Hz step, independent of frame rate)

| Setting | Value |
|---|---|
| Ball radius | 0.2 units |
| Launch speed | up to 14 units/s at maximum pull |
| Rolling slowdown | 2.2 units/s² on felt |
| Stops when speed is below | 0.15 units/s |
| Wall bounce | keeps 75% of speed |
| Sticky notes | 4× the slowdown |
| Rubber-band pad | +6 units/s along its arrow |
| Ramp slope | at most 15° |
| Hole capture | ball centre within 0.35 of the cup centre and speed under 6 units/s |

- A faster ball passes over the cup or lips out.
- Use swept collision (circle against wall segments and against circles) so the ball never passes through a wall at top speed.
- Moving obstacles use their current position at each step.
- Ink or out of bounds: put the ball back at the last shot position and add one stroke.

### Holes

- Nine holes in a data file, rising in difficulty: straight, dogleg, mug bumper, sticky notes, stapler ramp, spinning pencil gate, ink moat with a bridge, rubber-band boost, and a final that mixes them.
- Each hole data entry lists tee position, cup position, wall lines, zones, obstacles and par (2 to 5).
- A dev-only solver tries many angles and powers on every hole and reports whether par is reachable. A hole with no solution at par fails the build.

### Why people come back

- Restart a hole in under a second.
- Stars per hole: 3 for under par, 2 for par, 1 for one over.
- Survival mode: start with 12 strokes in the bank. Every shot costs one. Finishing a hole refunds 3, and a hole in one refunds 6. The run ends at 0. Score is holes completed.
- Daily hole: one hole chosen by date, one attempt, the same for everyone.
- Ghost shot: show a faint replay of the player's best attempt on a hole.
- Hole in one: confetti and a brief slow-motion.

### Feel

- Squash on each bounce, with sound pitch following ball speed.
- A short ball trail when it moves fast.
- The ball rattles around the cup before dropping in.
- A small camera shake only on hard wall hits.
- Vibration on the cup drop, where the browser supports it, with an off switch.

### Performance

- 60 fps on a mid-range Android phone.
- Cap pixel ratio at 2 and lower it automatically if the frame rate drops.
- Simple materials and a blob shadow under the ball. No real-time shadows.

### Phases

1. **Feel** (a flat rectangle): drag-aim, shoot, rolling, wall bounces, cup, stroke count.
   Accept: a new player sinks a putt in under three tries, and the ball never passes through a wall at top speed.
2. **Hole system:** the hole data format, three holes, bumpers, sticky notes, ink reset, restart, scorecard.
   Accept: all three holes can be played end to end.
3. **Content:** all nine holes, moving obstacles, ramps, boost pad, par solver, stars.
   Accept: the solver confirms par is reachable on every hole.
4. **Phone shell:** full screen, touch input, pause, audio unlock, loading bar, per the Platform rules.
   Accept: works on a real Android phone and an iPhone, and survives rotating and switching apps.
5. **Modes and polish:** survival mode, daily hole, ghost shot, models, sound and effects.
   Accept: stays smooth on the phone from phase 4.

---

# Part C: Cursor interactive spec (Cursor Clash)

Rock, Paper, Scissors, with Gun, Glue and Foil joining in. Dozens of toy pieces roam a tabletop arena. Each one chases what it beats and runs from what beats it. Your cursor (or finger) is a magnet and shield for your team. Keep your team alive until the round ends.

### How to work (read first)

- The planner plans and reviews. The executor implements one phase at a time.
- Finish a phase, run it on a phone (or phone emulation), check every acceptance item, then stop and report. Do not start the next phase until told.
- Keep the relation table, speeds, radii and unlock schedule in data files, never inside game logic.
- Follow the **Platform rules** in Part A. All of them apply here.
- Do not add features that are not in this file. List ideas in `IDEAS.md`.

### Who beats whom

Every piece beats two others, loses to two others, and ties with one.

| Piece | Beats | Loses to | Ties with |
|---|---|---|---|
| Rock | Scissors (crushes), Foil (dents) | Paper (covers), Gun (shoots) | Glue |
| Paper | Rock (covers), Gun (jams it) | Scissors (cuts), Glue (sticks) | Foil |
| Scissors | Paper (cuts), Foil (snips) | Rock (crushes), Glue (gums the blades) | Gun |
| Gun | Rock (shoots), Glue (shoots the bottle) | Foil (reflects), Paper (jams) | Scissors |
| Glue | Scissors (gums), Paper (sticks) | Foil (won't stick), Gun (shot) | Rock |
| Foil | Gun (reflects), Glue (won't stick) | Rock (dents), Scissors (snips) | Paper |

### Simulation (fixed 60 Hz step)

- Arena: 16 × 9 units with bouncing walls. Up to 120 pieces on screen.
- Each piece moves at about 2.2 units/s (±10%) and turns smoothly.
- Each tick it looks for the nearest piece it beats within 3.5 units and moves toward it. Otherwise it wanders.
- If something that beats it is within 2.5 units, it flees. Fleeing wins over chasing.
- On contact (under 0.55 units apart) the loser becomes the winner's type, with a pop. Tied types bounce off each other.
- Use a uniform grid for neighbour lookups so each step stays cheap.
- Anti-stalemate: if no piece changes type for 8 seconds, boost wandering and chase speed slightly.
- Which types are in play depends on the round: rounds 1 and 2 use Rock, Paper, Scissors. Round 3 adds Gun, round 5 adds Glue, round 7 and later use all six.

### Player

- At the start of each round the game assigns the player a team, at random. Show it clearly for two seconds.
- Press and hold (or touch and hold) to use the **magnet**. It pulls own-team pieces within 2.5 units toward the pointer with a speed boost of 60%, and pushes pieces that beat them away within 1.8 units.
- Energy is 100. Holding drains 25 per second. It refills 12 per second after releasing for half a second. Show it as a ring around the pointer.
- Mouse works the same, with a visible pointer. Touch: the finger is the pointer.

### Rounds and scoring

- A round lasts 45 seconds, or ends early when only one type is left.
- Score is the team's share of all pieces at the end.
- Stars: 1 for surviving, 2 for 50% or more, 3 for being the last type standing.
- If the team is wiped out, the round ends at once and retry takes one tap.
- Streak: stars carry into the next round. Best round reached is saved.

### Look

- A toy table viewed from an angled top-down camera, with the whole arena always visible.
- Pieces are chunky toys: rock as a grey rounded stone, paper as a folded white sheet, scissors with red handles, gun as a bright cartoon water pistol with no realistic detail, glue as a blue bottle with a cone tip, foil as a shiny crumpled ball.
- Each type also has a coloured ring and a unique silhouette, so colour-blind players can tell them apart.
- The player's team has a pulsing outline.
- Conversion is a small poof and colour flash. No blood, no explosions. The gun shows only a small "pew" spark.
- Palette: board `#2fae7a`, table wood `#B9855B`, ink `#17332B`, plus a distinct colour per type.
- Do not use real operating-system logos or screenshots.

### Why people come back

- 45-second rounds and one-tap retry.
- A random team each round, so each round plays differently.
- New pieces unlock as rounds go up, making each round more chaotic.
- Close calls: brief slow-motion when your last piece is about to be converted and you save it.
- Daily seed: the same starting layout for everyone on the same day.

### Feel

- Pieces squash and stretch as they chase.
- Conversion pops rise in pitch during a streak of conversions for your team.
- A short screen shake only when your team is wiped out or wins.
- Vibration on a close save, where the browser supports it, with an off switch.

### Performance

- 60 fps on a mid-range Android phone with 120 pieces.
- One InstancedMesh per type, updated each frame, with no allocation inside the loop.
- Pool and reuse particles. Cap pixel ratio at 2 and lower it automatically if the frame rate drops.

### Phases

1. **Core simulation** (flat coloured circles, three types): movement, chase and flee, conversion, round end.
   Accept: 20 rounds watched with no stuck clusters and no endless stalemates, and results vary from round to round.
2. **Player power:** pointer magnet, energy, random team, scoring, instant retry.
   Accept: a person using the magnet clearly beats an idle player on average.
3. **All six types:** relation table in a data file, unlock schedule.
   Accept: in 1000 simulated rounds with no player and all six types, each type wins within 10 percentage points of an equal share.
4. **Phone shell:** full screen, touch input, pause, audio unlock, loading bar, per the Platform rules.
   Accept: works on a real Android phone and an iPhone, and survives rotating and switching apps.
5. **Models and polish:** toy models, effects, sound, daily seed, optional sandbox where the player places pieces freely.
   Accept: stays smooth on the phone from phase 4.
