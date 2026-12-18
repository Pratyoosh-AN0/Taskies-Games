# Taskies 3D Games: project briefing

For any model or agent picking this project up. Read the whole file before acting. Parts A, B and C at the end are the full build specs for the three games still to build.

## 1. The task

The developer is an intern at BHAI AI. The assignment: produce **singleplayer, addictive browser games in Three.js** for the games section of **taskies.tech/games**. Every game must be playable on phones and on Windows.

## 2. Hard requirements

- Three.js for rendering, in every game.
- Singleplayer only. Short runs, instant restart, "one more try" feel.
- Works on phones and on Windows: touch and mouse controls, full screen, small download.
- Target: **5 games**. One is already published and the tower defense game is already built. The other three are specced below. The developer stated the deadline as 16 December 2026.
- **Zero spend.** No paid plans or tools.

## 3. The host site

- Taskies is a product of tiny AI companions, **Josh and Hope**, that live on a PC taskbar. Brand colour `#2fae7a`.
- The games page describes browser games shown one at a time, full screen.
- Not known: how the games page loads a game (iframe or route), and what Josh and Hope look like.

## 4. Game roster and status

| # | Game | Spec | Folder (inside "3 JS Games") | Status |
|---|---|---|---|---|
| 1 | Already published | none here | n/a | Live |
| 2 | Tabletop Siege (tower defense) | none, already built | `tabletop-siege` | Built |
| 3 | Jelly Drop (physics merge game) | Part A | `jelly-drop` | Spec done. Not started. Replaces the platformer, which did not work out |
| 4 | Desk Golf (mini golf) | Part B | `desk-golf` | Spec done. Not started |
| 5 | Cursor Clash (six-way rock paper scissors chase) | Part C | `cursor-clash` | Spec done. Not started |

## 5. What makes a game addictive here

- Understood in 3 seconds. One input where possible.
- Short rounds, and restart in under a second with no menu.
- Failures feel like the player's own mistake.
- A visible personal best, and a "this close" marker.
- Optional daily seed so everyone gets the same game, plus small daily goals.
- Juice: squash and stretch, particles, screen shake only for big moments, sounds that rise in pitch with combos.
- Cheap unlockables such as colours or trails.

## 6. Shared game shell (build once, reuse in every game)

- Menu, play, game over state machine.
- Fixed-timestep updates with frame-rate-independent movement, and interpolated rendering.
- Touch, mouse and keyboard input.
- Saved best score (browser storage, wrapped in try/catch).
- Audio that starts after the first tap, with a mute button.
- Object pooling and InstancedMesh for repeated objects.
- Pause when the tab is hidden or the device rotates.

## 7. Platform rules (every game on the site)

- Three.js for rendering, with TypeScript and Vite. Pin exact versions.
- Runs full screen, one game at a time, with no scrolling or zooming.
- Layout uses `100dvh` and safe-area insets, with `viewport-fit=cover`.
- Block double-tap zoom, pinch, text selection and the long-press menu on the canvas.
- Each game declares its orientation. If it needs landscape, show a "rotate your phone" screen in portrait and pause the game.
- Works in Chrome and Edge on Windows, and in Chrome and Safari on phones.
- Pause when the tab is hidden. Audio starts only after the first tap, with a mute button.
- Initial download under 3 MB, with a loading bar. Many players are on slow mobile data.
- 60 fps on a mid-range Android phone. Cap pixel ratio at 2 and lower it if the frame rate drops.
- Build as a standalone page that also works inside an iframe. Open question: how does the games page load a game? Check before the phone and Windows shell phase.

## 8. Tools and constraints (as of 17 December 2026)

- **Antigravity** (Google's agentic IDE) is the main builder. In its Orchestrator mode, Gemini 4 Neon plans and reviews and Gemini 4 Hydrogen writes the code. Use one agent, not swarm mode, because swarm uses more quota.
- Helpful third-party skills (review before installing): `majidmanzarpour/threejs-game-skills` on GitHub, which supports Antigravity.
- Libraries and assets: three, vite, typescript, GSAP, Howler, lil-gui, and planck.js for 2D physics. Kenney's CC0 model and audio packs are free for commercial use.
- Dev machine: HP Victus laptop, Ryzen 7 8845HS, RTX 4060 8GB, 16GB RAM. Browser testing of 3D games and local models compete for VRAM.

## 9. Rules for any model working on this project

1. Read the relevant spec fully. Work **one phase at a time**, run it, check every acceptance item, report, and stop. Do not start the next phase until told.
2. Put numbers (physics, balance, levels) in data files, never inside game logic.
3. Add nothing the spec doesn't list. Put ideas in `IDEAS.md`.
4. Borrow mechanics, never names, art, levels or logos. No real operating-system logos or screenshots.
5. Test on a real phone or phone emulation, and in a Windows browser, before calling a phase done.
6. If a phase isn't fun with plain shapes, stop and report before adding art or features.
7. When writing a new game spec, copy the structure of the Parts below: how to work, look, rules, numbers, feel, performance, phases with acceptance checks.
8. Ask before widening scope.

## 10. Open questions for the developer

- Which game is already published, and how is it embedded on the games page? That answers the integration question for the rest.
- Does "Windows" mean a browser on Windows, or inside the Taskies Windows app (a web view)? The specs assume both must work.
- What do Josh and Hope look like, and can their models be used?

---

# Part A: Physics merge game spec (Jelly Drop)


A singleplayer physics merge game in Three.js. Drop jelly blobs into a glass jar. Two blobs of the same size that touch merge into the next size up. Set off chain reactions, and don't let the jar overflow. It plays the same on phones and on Windows.

### How to work (read first)

- The planner plans and reviews. The executor implements one phase at a time.
- Finish a phase, run it, check every acceptance item, then stop and report. Do not start the next phase until told.
- This is a small game: the playable core (phase 1) should be quick to reach. If phase 1 is not fun with plain coloured circles, stop and report before adding anything.
- Keep every number (sizes, gravity, weights, scoring, timings) in data files, never inside game logic.
- Do not add features that are not in this file. List ideas in `IDEAS.md`.

### Phone and Windows rules

- Rendering in Three.js with TypeScript and Vite. Pin exact versions.
- Physics: a 2D rigid-body engine, with planck.js (a Box2D port) preferred for stable stacking of circles. Blobs live in the x–y plane; Three.js draws them in 3D.
- Keep the initial download under 3 MB, with a loading bar.
- Must run in Chrome and Edge on Windows, in Chrome and Safari on phones, and inside an embedded web view. Do not use any browser feature without a fallback.
- Layout: a portrait play area with a fixed aspect ratio. On a phone it fills the screen. On a wide window it sits centred, with a side panel showing score, best score and the next blob.
- Input: Pointer Events for mouse, touch and pen, plus keyboard (arrow keys or A and D to move, Space to drop).
- Full screen with no scrolling or zooming. Use `100dvh` and safe-area insets. Block the long-press menu and double-tap zoom on the canvas.
- Pause automatically when the tab is hidden. Audio starts after the first tap. Include a mute button.
- 60 fps on a mid-range Android phone and on a laptop with integrated graphics. Use a fixed timestep so 120 and 144 Hz screens behave the same.
- Cap pixel ratio at 2, and lower it automatically if the frame rate drops.

### Rules

- Jar: 6 units wide, 8 units tall. A danger line sits 7 units up.
- Ten sizes. Radius is `0.2 × 1.22^level` for level 0 to 9 (about 0.20 up to 1.20). Compute this in the data file.
- The player holds one blob at the top of the jar and sees the next one. Only the four smallest sizes are dropped, weighted 40%, 30%, 18% and 12%.
- Two blobs of the same level that stay in contact for 0.05 s merge into one blob of the next level at their midpoint. The new blob gets a small upward pop. Merges can chain.
- Two level-9 blobs that touch vanish in a "supernova": a big score bonus, and nearby blobs are pushed away.
- Score for a merge into level L is `10 × L²`. Merges within 1 second of each other form a chain: the multiplier goes 1, 1.5, 2, 2.5 and so on.
- Game over: a blob that is nearly still (under 0.5 units/s) with its top above the danger line for 2 seconds. A newly dropped blob gets 1 second of grace. The line pulses red as the timer fills.
- Once per run, a "Shake" button nudges the jar for 0.4 s to loosen a jam.

### Physics (fixed 60 Hz step)

| Setting | Value |
|---|---|
| Gravity | -20 units/s² |
| Density | 1 |
| Friction | 0.25 |
| Restitution (bounce) | 0.1 |
| Linear damping | 0.05 |
| Drop cooldown | 0.45 s |

Let resting bodies sleep, and make sure a contact wakes them so merges still happen. Render with interpolation.

### Controls

- Touch and mouse: press and drag moves the held blob sideways, release drops it. A mouse click also drops.
- Keyboard: left and right to move, Space to drop.
- The held blob cannot go through the jar walls.

### Look

- 3D look, 2D play: translucent glossy spheres in a glass jar, seen front-on with a slight perspective (field of view about 35°).
- Each level has its own colour: pink `#FF6B8B`, coral `#FF8A5B`, amber `#FFC83D`, lime `#A6E05A`, mint `#5FD4A6`, sky `#5DB7FF`, blue `#6E7CFF`, violet `#A66BFF`, magenta `#E05AD6`, gold `#FFF3B0`.
- Background: a soft gradient from `#17332B` to `#1F6F57`. The jar glass is white at 25% opacity.
- Every blob has two eyes and a small mouth. Eyes blink every few seconds. Optionally use Josh and Hope's faces for the faces later.
- Font: Fredoka for the score and menus.
- Do not use real operating-system logos or screenshots.

### Feel (this is the game)

- Squash and stretch: a blob's shape wobbles with the speed of each impact, and recovers in about 0.3 s.
- Merge: a scale pop to 1.3× settling back to 1, a burst of particles in the new colour, and a soft "bloop" whose pitch rises with the level.
- A chain raises the pitch one step per merge.
- Drop: a small dust puff and a thud that is lower for bigger blobs.
- Supernova: slow motion at 0.4× for 0.6 s, a camera punch and confetti.
- Screen shake only on supernova and game over.
- Vibration on big merges, where the browser supports it, with an off switch.

### Why people come back

- The next-blob preview lets players plan.
- Restart in one tap, with no menu.
- Best score and the highest level ever reached are always visible.
- Near miss: a quick slow-motion flash when a merge pulls a blob back under the danger line.
- Daily seed: the same blob sequence for everyone on the same day, with its own best score.
- Cosmetic colour sets unlocked by reaching high levels.

### Performance

- 60 fps with 100 blobs on screen.
- One InstancedMesh for bodies with per-instance colour and scale, and a second one for eyes.
- No transmission or refraction materials. Fake the glass with opacity and a rim highlight.
- Create nothing new inside the game loop. Pool particles and sounds.

### Phases

1. **Core** (plain coloured circles): the jar, drop, merge, score, game over.
   Accept: ten runs of two minutes or more feel good with ugly circles, a stack of 60 blobs settles with no jitter, and no blob tunnels through a wall.
2. **Rules and balance:** drop weights, chain scoring, supernova, danger line timing, Shake, all numbers in data files.
   Accept: a bot dropping at random positions lasts at least 30 drops on average, and a bot that always drops into the lowest spot lasts clearly longer.
3. **Jelly look and feel:** blob models, faces, squash and stretch, particles, sound.
   Accept: every merge has a pop, particles and a sound, and the frame rate stays at 60 on the target phone.
4. **Phone and Windows shell:** the responsive layout, all input methods, pause, audio unlock, loading bar.
   Accept: works on a real Android phone, an iPhone if available, and Chrome and Edge on Windows, including a 120 Hz or 144 Hz screen.
5. **Retention:** daily seed, colour sets, saved stats, final polish.
   Accept: stays smooth on the phone from phase 4.

---

# Part B: Mini golf spec (Desk Golf)

A singleplayer 3D mini golf game on a tiny office desk. Drag back, release, sink the ball. Holes take 10 to 30 seconds, every hole is a puzzle with one clean solution, and a stroke budget keeps you saying "one more hole".

### How to work (read first)

- The planner plans and reviews. The executor implements one phase at a time.
- Finish a phase, run it on a phone (or phone emulation), check every acceptance item, then stop and report. Do not start the next phase until told.
- Keep physics numbers and every hole in data files, never inside game logic.
- Follow the **Platform rules** in section 7. All of them apply here.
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
- Follow the **Platform rules** in section 7. All of them apply here.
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

- Arena: 16 × 9 units with bouncing walls. Up to 120 pieces on screen. This is a landscape game: in portrait, show the rotate prompt and pause.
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
