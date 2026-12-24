// Writes public/break-the-gate/index.html from page.html and the committed engine.wasm.
// Run: node scripts/break-the-gate/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const at = (f) => new URL(f, import.meta.url);
const wasm = readFileSync(at('engine.wasm')).toString('base64');
const page = readFileSync(at('page.html'), 'utf8').replace('__WASM__', () => wasm);
writeFileSync(at('../../public/break-the-gate/index.html'), page);
console.log(`break-the-gate: ${(page.length / 1024).toFixed(0)} KB`);
