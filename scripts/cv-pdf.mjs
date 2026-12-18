// Renders src/data/cv.md -> public/cv.pdf using headless Chrome.
// Runs automatically via the `prebuild` npm hook; edit the markdown, never the PDF.
import { readFile, writeFile, mkdtemp, rm, stat } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { marked } from 'marked';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(root, 'src/data/cv.md');
const OUT = join(root, 'public/cv.pdf');
// Committed fingerprint of the inputs (cv.md + this script). Chrome stamps a
// timestamp + random ID into every PDF, so without this check each build
// rewrites cv.pdf with new bytes and bloats git history for no reason.
const HASH_FILE = join(root, 'src/data/cv.pdf.hash');

const self = fileURLToPath(import.meta.url);
const inputHash = createHash('sha256')
  .update(await readFile(SRC))
  .update(await readFile(self))
  .digest('hex');

if (existsSync(OUT) && existsSync(HASH_FILE)) {
  const prev = (await readFile(HASH_FILE, 'utf8')).trim();
  if (prev === inputHash) {
    console.log('cv-pdf: inputs unchanged — keeping existing public/cv.pdf.');
    process.exit(0);
  }
}

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  // CI (Cloudflare Pages) has no Chrome — fall back to the committed PDF.
  if (existsSync(OUT)) {
    console.warn('cv-pdf: no Chrome/Chromium found — keeping existing public/cv.pdf. Regenerate locally after editing src/data/cv.md.');
    process.exit(0);
  }
  console.error('cv-pdf: no Chrome/Chromium found and public/cv.pdf is missing. Set CHROME_PATH and retry.');
  process.exit(1);
}

const md = await readFile(SRC, 'utf8');
const mark = await readFile(join(root, 'public/favicon.svg'), 'utf8');
const body = marked.parse(md, { gfm: true })
  // Landing treatment: the surname in italic (last two words of the h1)
  .replace(/<h1>(.+?)\s+(\S+\s+\S+)<\/h1>/, '<h1>$1 <span class="last">$2</span></h1>');

// The site's self-hosted fonts (src/styles/fonts.css), pointed at public/fonts on disk, so the
// PDF never depends on reaching Google Fonts (CI and sandboxes often can't). The page is
// opened as file://, which may load file:// fonts.
const fontFaces = (await readFile(join(root, 'src/styles/fonts.css'), 'utf8'))
  .replaceAll('url(/fonts/', `url(file://${join(root, 'public/fonts')}/`)
  .replaceAll('font-display: swap', 'font-display: block');

// Editorial Acid tokens, mirrored from src/styles/global.css for print.
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
${fontFaces}
  /* The site's light "swarm" theme, mirrored from src/styles/global.css (:root) for print. */
  :root {
    --bg: #fafaf8; --ink: #0c0c0c; --ink-soft: #262626; --muted: #5e5e5a; --muted-soft: #93938d;
    --acid: #f5c542; --acid-deep: #b38600; --rule: rgba(12, 12, 12, 0.14);
    --grotesk: 'Helvetica Neue', Helvetica, Inter, Arial, sans-serif;
    --mono: 'IBM Plex Mono', ui-monospace, Menlo, monospace;
    --display: 'Fraunces', 'Times New Roman', serif;
  }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  @page { size: Letter; margin: 0; }
  html, body { margin: 0; padding: 0; }
  body {
    background: var(--bg); color: var(--ink-soft);
    font-family: var(--grotesk);
    font-size: 9.2pt; font-weight: 400; line-height: 1.45;
    padding: 0.55in 0.65in;
    position: relative;
  }
  a { color: inherit; text-decoration: none; }
  /* The sphere mark, top right, as on the site header */
  .mark { position: absolute; top: 0.55in; right: 0.65in; width: 30pt; height: 30pt; }
  /* The name, set like the landing: Fraunces black, surname in italic */
  h1 {
    font-family: var(--display); font-weight: 900; color: var(--ink);
    font-size: 30pt; line-height: 0.9; letter-spacing: -0.035em;
    margin: 0 0 7pt; font-variation-settings: 'opsz' 144;
  }
  h1 .last { font-style: italic; font-weight: 400; }
  h2 {
    font-family: var(--mono); font-weight: 500; color: var(--ink);
    font-size: 7.4pt; letter-spacing: 0.22em; text-transform: uppercase;
    margin: 15pt 0 6pt; padding-top: 6pt; border-top: 1px solid var(--rule);
    break-after: avoid;
  }
  h2::before {
    content: ''; display: inline-block; width: 5pt; height: 5pt; border-radius: 50%;
    background: var(--acid); margin-right: 6pt; vertical-align: 0.5pt;
  }
  /* The h2 directly under the name is the role line, not a section label */
  h1 + h2 {
    font-family: var(--grotesk); font-weight: 500; font-size: 12.5pt;
    letter-spacing: -0.01em; text-transform: none;
    border-top: none; margin: 0 0 5pt; padding-top: 0; color: var(--ink);
  }
  h1 + h2::before { display: none; }
  /* Contact line right after the role */
  h1 + h2 + p { font-family: var(--mono); font-size: 7.4pt; letter-spacing: 0.02em; color: var(--muted); margin: 0 0 9pt; }
  /* Summary */
  h1 + h2 + p + p { font-size: 10pt; line-height: 1.5; color: var(--ink); }
  h3 {
    font-family: var(--grotesk); font-weight: 700; color: var(--ink);
    font-size: 11.5pt; letter-spacing: -0.015em; margin: 10pt 0 4pt;
    break-after: avoid;
  }
  h3 .when {
    font-family: var(--mono); font-weight: 400; font-size: 7.2pt;
    letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted);
    float: right; margin-top: 3pt;
  }
  p { margin: 3pt 0; }
  /* Project title lines: bold lead + italic role */
  h3 ~ p > strong:first-child { font-size: 9.8pt; color: var(--ink); }
  ul { margin: 2pt 0 6pt; padding-left: 11pt; }
  li { margin: 1.5pt 0; }
  li::marker { color: var(--acid-deep); font-size: 0.9em; }
  .page-break { break-after: page; }
  .page-break + * { margin-top: 40pt; }
  strong { font-weight: 600; color: var(--ink); }
  em { font-style: normal; font-family: var(--mono); font-size: 0.82em; letter-spacing: 0.04em; color: var(--muted); }
  p > a, li > a { border-bottom: 1px solid var(--acid); }
  /* Highlighter on the summary's bold phrase, as .marker on the site */
  h1 + h2 + p + p strong {
    background: linear-gradient(180deg, transparent 58%, var(--acid) 58%, var(--acid) 92%, transparent 92%);
  }
</style>
</head>
<body><div class="mark">${mark}</div>${body}</body>
</html>`;

const tmp = await mkdtemp(join(tmpdir(), 'cv-pdf-'));
const page = join(tmp, 'cv.html');
await writeFile(page, html);

try {
  await promisify(execFile)(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=15000',
    `--print-to-pdf=${OUT}`,
    `file://${page}`,
  ]);
  const { size } = await stat(OUT);
  if (size < 10_000) throw new Error(`output suspiciously small (${size} bytes)`);
  await writeFile(HASH_FILE, inputHash + '\n');
  console.log(`cv-pdf: wrote public/cv.pdf (${(size / 1024).toFixed(0)} KB)`);
} finally {
  await rm(tmp, { recursive: true, force: true });
}
