# You can't even imagine

Source of [h1sort.com/imagine](https://h1sort.com/imagine/): one continuous scroll through what AI did in 2026, from a
white surface down to black. The cursor from the first screen never scrolls away.

- `page.html`: the page (WebGL, no libraries). Words, scenes and sources all live here.
- `score.js`: the music, made live with Web Audio (no recordings), pasted into the page by `build.mjs`.
- `card.html`: the share image for X and others; render it at 1200 x 630 to `public/imagine/card.jpg`.
- `engine/`: the swarm physics, in [Blood](https://blood-lang.org) 0.0.22, with its test.
- `engine.wasm`: the engine, compiled and committed, so the site build and CI never need Blood.
- `build.mjs`: puts the engine into the page and writes `public/imagine/index.html`. Run it after any edit.
- `check.mjs`: compares the engine with the same math in JavaScript, dot by dot.

How `page.html` is laid out:

- `flow()` and the `say(text, size, gap)` calls after it are the script, top to bottom. Gaps are in screen heights, and
  `mk` holds the depth of each scene.
- Scale is real: the line is 1 px per minute of AI work, so its last stretch is always 12,000 px. The well has one ring
  per year, 1859 to 2026, and its spacing adjusts so that the line ends right after the lungs.
- `it` holds the cursor's place, size and strength at each depth. It is fixed to the screen, never to the page.
- Everything is placed from `scrollY` on every frame. Only the notes in the white room and the final swarm run on physics.
- The music follows the depth, not a timeline. Its beat is the cursor's blink, 1,100 ms; `env(c, [depth, level], ...)`
  sets each layer. A greeting for music box that sags as you sink, an endless falling tone that climbs if you scroll up,
  one pluck per year in the well, a hum and then a cluster in the white room, and silence when the cursor stops blinking.
  It only starts from the button, and it pauses when the tab is hidden.
- X caches a page's card. After changing the share image, give the file a new name and update the meta tags.
- Under reduced motion nothing drifts or blinks. Without WebGL the words show as plain text.

Every number needs a line in the sources panel in the footer. To rebuild the engine:

```bash
cd scripts/imagine/engine
blood test .
blood build . --emit cdylib --target wasm32-unknown-unknown -o ../engine.wasm
```
