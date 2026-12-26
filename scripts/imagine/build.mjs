// Writes public/imagine/index.html from page.html, score.js and the three committed .wasm files.
// Run: node scripts/imagine/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const at = (f) => new URL(f, import.meta.url);
const wasm = (f) => readFileSync(at(f)).toString('base64').replace(/=+$/, '');
const score = readFileSync(at('score.js'), 'utf8').trim().replace('__SCORE_WASM__', () => wasm('score.wasm'));
const page = readFileSync(at('page.html'), 'utf8').replace('__WASM__', () => wasm('engine.wasm')).replace('__WORLD__', () => wasm('world.wasm')).replace('__SCORE__', () => score);
writeFileSync(at('../../public/imagine/index.html'), page);
console.log(`imagine: ${(page.length / 1024).toFixed(0)} KB`);
