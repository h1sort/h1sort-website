# You can't even imagine

Source of [h1sort.com/imagine](https://h1sort.com/imagine/): one continuous scroll through what AI did in 2026, from a
white surface down to black. The cursor from the first screen never scrolls away.

- `page.html`: the page (WebGL, no libraries). Words, sources, shaders and the calls to the graphics chip.
- `world/`: every scene and every frame, in Blood: placing the dots (`scenes.blood`), what to draw at each depth, the sky, the cursor and the line's light (`frame.blood`), and where the swarm is heading (`swarm_homes.blood`), with tests.
- `world.wasm`: the same, compiled and committed.
- `check-world.mjs`: builds and runs the story without a browser at five screen sizes: the line's length, the limits, no broken dots.
- `score/`: the music, in [Blood](https://blood-lang.org) 0.0.22: the instrument (`sound.blood`), the whisper (`whisper.blood`), what plays and when (`score.blood`), and tests. Every sample is computed; the browser only plays them.
- `score.wasm`: the same, compiled and committed. It imports nothing.
- `score.js`: the plug: runs `score.wasm` on the audio thread (or from the page, where that is blocked), sends it the depth and the clock, and handles the button and phones that lose the sound.
- `check-score.mjs`: plays the score at every depth without a browser: no clipping, a silent ending, fast enough.
- `thumb.html`: the share image for X and others; render it at 1200 x 630 to `public/imagine/share.jpg` (`?w=1200&h=630`). `card.html` made the earlier one, `card.jpg`.
- `post.html`: a vertical picture to attach to posts; render it at 1200 x 1500. Not used by the site.
- `engine/`: the swarm physics, in [Blood](https://blood-lang.org) 0.0.22, with its test.
- `engine.wasm`: the engine, compiled and committed, so the site build and CI never need Blood.
- `build.mjs`: puts the engine into the page and writes `public/imagine/index.html`. Run it after any edit.
- `check.mjs`: compares the engine with the same math in JavaScript, dot by dot.

How `page.html` is laid out:

- `flow()` and the `say(text, size, gap)` calls after it are the script, top to bottom. Gaps are in screen heights, and
  `mk` holds the depth of each scene. `build()` hands those depths to Blood (`Map` in `world/base.blood`, same order).
- Scale is real: the line is 1 px per minute of AI work, measured along its bend, so its last stretch is always 12,000 px.
  It starts in the middle and moves to the right edge. Blood places the light at its end; `tag()` writes the live count beside it.
  The well has one ring per year, 1859 to 2026; its spacing, and then the gaps around it, adjust so that the line ends
  at its own sentence. After adding text there, check that they still meet on small and large screens.
- `cursor()` in `scenes.blood` holds the cursor's place, size and strength at each depth. It is fixed to the screen, never to the page.
- Everything is placed from `scrollY` on every frame. Only the notes in the white room and the final swarm run on physics.
- The last line is the first line, word for word and at the same size, in front of the giant caret. Nothing else may be lit there.
- The music follows the depth, not a timeline. Its beat is the cursor's blink, 1,100 ms. In `think()`,
  `env(c, [depth, level, ...])` sets each layer. The memory sizes in `score.js`, `page.html` and the two checks must fit the structs in Blood.
  A music box that sags as you sink, one pluck per year in the well, whispers in the white room, and silence when the
  cursor stops blinking. Then three notes, and the greeting whispered with no echo.
  It starts from the button and pauses when the tab is hidden. Phones may not give the sound back, so after a return the
  page watches the audio clock and rebuilds everything on the next tap if it is stuck. The choice lasts for the session.
- X caches a page's card. `og.jpg` and `card.jpg` are kept for links shared before it was renamed: don't delete it. After changing the share image, give the file a new name and update the meta tags.
- Under reduced motion nothing drifts or blinks. Without WebGL the words show as plain text.

Every number needs a line in the sources panel in the footer. To rebuild the engine:

```bash
cd scripts/imagine/engine
blood test .
blood build . --emit cdylib --target wasm32-unknown-unknown -o ../engine.wasm
cd ../world
blood test .
blood build . --emit cdylib --opt z --target wasm32-unknown-unknown -o ../world.wasm
cd ../score
blood test .
blood build . --emit cdylib --opt z --target wasm32-unknown-unknown -o ../score.wasm
```
- Sound: nothing holds a pitch between the surface and the last climb (`mk.e0`). Low swells, knocks, whispers and scrapes come and go, closer together and louder with depth (`x` in `think`). A constant tone makes people scroll faster to escape it.
- The 722 papers are 722 threads (`papers`): they leave the last ring of the well, fold like cloth and become the trunk of the lungs. Light runs down them in the shader (`hd` at -2).
