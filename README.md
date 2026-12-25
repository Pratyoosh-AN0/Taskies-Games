# Chalk GP

Draw a track in chalk, then race it with up to 10 people. One device hosts, everyone else opens a web page. Works between Windows, Mac, Android and iPhone.

Open the page and play: draw a circuit, quick race, tour, time trial. Those run entirely in the browser, need no server, and pause properly. In a friends room the leader can pause the race for everyone. **Play friends** is the only part that needs a host.

## Host a game

| Host on | Do this |
|---|---|
| Windows | Run `ChalkGP.exe`. Allow it through the firewall when Windows asks. |
| Android | Install `ChalkGP-host.apk` and open it. Keep the app on screen while people play. |
| Mac, Linux, or Windows with Node 20+ | `node server.js`, or double-click `start.bat` / `start-mac.command`. |

The host picks Play friends, then Host a game. Friends join the same Wi-Fi or hotspot and scan the QR code. They install nothing. iPhones can join but cannot host.

No internet is needed. On college or office Wi-Fi that blocks devices from seeing each other, put everyone on a phone hotspot, or use website mode.

## Website mode

People who open the site from the same network see each other and can send a challenge. Traffic goes through the server, so Wi-Fi that blocks device-to-device traffic does not matter.

```
PUBLIC=1 PROXY_HOPS=1 PORT=8080 node server.js
```

- Needs one always-on process that accepts WebSockets. Rooms live in memory, so run exactly one instance. A `Dockerfile` is included.
- "Same network" means the same public IP address (IPv6: same /64).
- `PROXY_HOPS` is how many proxies sit in front of the server. If your platform sets a single-value client address header, use `CLIENT_IP_HEADER` instead. Get this wrong and everybody looks like one network, or nobody does.
- To serve the page from somewhere else, set `<meta name="chalk-server">` in `src/client/index.html` to `wss://your-host` and rebuild.
- Large campuses can use several public addresses, and mobile carriers share one between strangers. Room codes work across networks, and players can hide themselves in My settings.

### On Vercel (playtest)

```
npx vercel --prod
```

Needs no build step: `npm run build` already wrote `public/` and `api/ws.js`. Open the short project address, not the long per-deployment one, which asks for a Vercel login.

Vercel closes each connection after 5 minutes on the free plan. The page moves to a new one just before that, without interrupting a race. Rooms live in one function instance, so if Vercel starts a second one, people on it get their own list. For real launch traffic use an always-on server.

## Code

```
src/shared/  clock (pause), const, track (drawing to circuit), sim (physics, bots), room, hub (discovery, challenges)
src/client/  page, solo.js (runs a room in the page), 3D world, cars, input, sound; host.js runs the hub inside the Android app
src/server/  web server and sockets for Node and the exe
android/     app shell and its small socket server (Relay.java)
test/        solo.py (menu, modes, pause), lan.mjs (10-player race, start the server with MAIN_ROOM=1), hub.mjs (discovery), resume.mjs (reconnects), crash.mjs, shove.mjs and stuck.mjs (collisions and barriers), pause.mjs (pausing a room, start the server with PUBLIC=1 PROXY_HOPS=1 PORT=4490), drive.mjs (handling), sim.mjs (tracks), draw.mjs (drawn loops), hairpin.mjs (sharp corners and hairpins), circuits.mjs (40 real circuits), *.py (browser checks)
```

Your own car is simulated on your device, so steering never waits for the network. Other cars are moved forward to "now" from their last report. The host runs bots, laps and results.

```
npm install
npm run build        # public/ and server.js
npm run build:exe    # dist/ChalkGP.exe
npm run build:apk    # dist/ChalkGP-host.apk, see android/build.sh for what it needs
```

`android/key.jks` signs the app and is deliberately not in git. Keep it: without the same key, phones refuse to update an installed copy.

## What is in it

- **Driving** (`stepCar` in `sim.js`): nothing drives for you. Each axle has one grip limit shared between turning, braking and power. Weight moves as you brake and accelerate, so braking while turning washes the nose wide and too much power out of a slow corner steps the tail out. Steer into the slide to catch it. Grass is slippery and gravel stops you.
- **Collisions** (`collide`, `shove`, `wall`): cars are solid rectangles with weight and spin. A tap on the rear corner turns a car round, brushing a wall scrapes, nose first stops you. Online, whoever sees the contact first tells the other car, so both feel it once.
- **Boost:** Shift, RB or the Boost button. Braking recharges the battery.
- **Stewards:** 3 deleted laps give a warning, each one after costs 5 s. Hitting a car from behind costs 5 or 10 s if it hurts them. Penalties are served at your next stop or added at the end. Off in time trial and practice.
- **Bots** (`botInput` in `sim.js`): one decision per corner (follow the line, dive inside, go round, defend, or make a mistake), weighted by each driver's character. They use the same physics as you.
- **Sound** (`src/client/audio.js`, made by `tools/sound/render.py`): a V10 in stereo built from nine loops blended by revs and throttle and pushed through overdrive, with shift cracks, overrun bangs, crashes, scraping metal, kerbs, dirt, wind, rain and crowd, with Doppler and a different mix for each camera. There is no music.
- **Night rain** (`wet.js`, `post.js`): a mirrored view smeared across the road, spray from every car, rain, glow and motion blur. Grip drops 10%. Heavy effects switch off by themselves if the frame rate falls. `C` cycles chase, close, driver and TV cameras.
- **World** (`world.js`, `tex.js`, `sky.js`, `flora.js`): asphalt, grass, gravel, concrete, leaves and crowds are all painted in code when the page starts, so nothing extra downloads. High adds surface bumps, reflections, soft shadows and shading in corners (`post.js`).
- **Cars** (`src/client/model.js`): one detailed shape shared by all cars, about 20,000 triangles on High and 8,000 on Medium, with a painted skin per car. Distant cars swap to the lighter shape, and Low keeps the simple car. All sponsors are invented.
- **Commentary:** `src/client/lines.js` is the script. Stock lines are recorded by `tools/voice`. Lines with a player's name are spoken in the browser by Kitten TTS nano (`tts.js`, 38 MB with its runtime, loaded once). Licences: Kitten TTS and Kokoro are Apache 2.0; the `phonemizer` package contains eSpeak NG, which is GPL 3.
- **Networks that block WebSockets** (some colleges and offices): the page switches to plain web requests by itself (`Pipe` in `net.js`).
- **Draw:** undo, clear, carry on an unfinished line, drag the start line, Add hairpin tool (`H`, `Space`, arrows, `Enter`), five settings, corner numbers, sector and speed-trap marks. The line is read about 12 times a second while you draw: corners get numbers, crossings get a ring (solid: bridge, dashed: will be untangled).
- **Road width** (`w` per point in `track.js`): 13 m, opening to about 18 m through hairpins and their braking zones, less where walls are close. Red arrows mark each braking zone and can be switched off in Settings.
- **Driving help** (`AID` in `sim.js`): always on, for every car. It steadies slides, limits wheelspin and softens lock-ups. 0 is none, 1 is full.
- **Drawing to circuit** (`src/shared/track.js`): scale to a sensible lap (`1.5 m` per unit on new drawings, up to `7.3 km`), rebuild narrow hairpins, widen corners tighter than `11 m`, decide each crossing, push close strands apart, then set bridge heights. A crossing becomes a bridge if the lines meet at 25 degrees or more, the loop is at least 135 m, and there are at most four. Any other crossing is untangled: a small curl is cut off, otherwise the stretch between the two passes is reversed. If something still does not fit, the line is eased and tried again. `npm run test:draw`, `node test/hairpin.mjs`, and `node test/circuits.mjs` check drawings, hairpins, and all 40 circuits.
- **Race:** sector times (purple is fastest of anyone, green is your best), track limits, slipstream, ten bot personalities, a lap record and ghost for every circuit, optional manual gears.
- **After:** classification, lap times, position chart, share image, and a challenge link that carries the circuit and the time to beat.

The look is a circuit plan: white chalk on blueprint. Colours are the variables at the top of `src/client/style.css`; light and scenery are the tables at the top of `src/client/world.js`.


## Circuits

Along with the 6 original circuits, Chalk GP includes 40 real-layout circuits (`src/shared/circuits.js`) with filters for Street, Race tracks, Originals, and Mine, plus search by name or country.

To regenerate `src/shared/circuits.js` from the GeoJSON outlines:

```
git clone --depth 1 https://github.com/bacinger/f1-circuits.git ../f1-circuits-data
node tools/circuits/convert.mjs ../f1-circuits-data/circuits
```

Tests for circuits and hairpins:

```
node test/hairpin.mjs
node test/circuits.mjs
```

### Circuit outlines licence

The circuit outlines in `src/shared/circuits.js` are from [bacinger/f1-circuits](https://github.com/bacinger/f1-circuits) (also served at `CIRCUITS-LICENSE.txt`):

```text
The MIT License (MIT)

Copyright (c) 2019-2025 Tomislav Bacinger

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Versions

`main` always runs. Each release is a tag, starting at `v1.0.0`. For a change: branch, commit, merge, then `npm version patch|minor` to bump and tag. Raise `versionCode` in `android/AndroidManifest.xml` for every APK you hand out.
