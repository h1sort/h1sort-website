// Writes public/imagine/index.html from page.html, score.js and the committed engine.wasm.
// Run: node scripts/imagine/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const at = (f) => new URL(f, import.meta.url);
const wasm = readFileSync(at('engine.wasm')).toString('base64');
const page = readFileSync(at('page.html'), 'utf8').replace('__WASM__', () => wasm).replace('__SCORE__', () => readFileSync(at('score.js'), 'utf8').trim());
writeFileSync(at('../../public/imagine/index.html'), page);
console.log(`imagine: ${(page.length / 1024).toFixed(0)} KB`);
