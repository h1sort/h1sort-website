# Break the gate

Source of [h1sort.com/break-the-gate](https://h1sort.com/break-the-gate/): a 3D story about four ways an AI agent can
lose money without anyone breaking a rule. Everything in it is a synthetic model.

- `uni/`: the engine, in [Blood](https://blood-lang.org) 0.0.22. `world.blood` is the readable model, `fast.blood` the
  same machine packed into one u64 with the search, `motion.blood` the layout and physics, `uni_tests.blood` the tests.
- `engine.wasm`: the engine, compiled and committed, so the site build and CI never need Blood.
- `page.html`: the page (WebGL2, Web Audio, no libraries).
- `build.mjs`: puts the engine into the page and writes `public/break-the-gate/index.html`. Run it after any edit.
- `check.mjs`: compares the engine with a separate JavaScript checker on 683 set-ups.

To rebuild the engine, make a Blood workspace with `uni` and Blood's own `pkg/verify` from the tag `v0.0.22`, then:

```bash
blood test uni
blood build uni --cdylib --target wasm32-unknown-unknown --opt 3 -o engine.wasm
```
