# AGENTS.md

Context and conventions for AI coding assistants working in this repo. Read this before making changes.

## What this is

The personal website for **Carlos Alberto Haro** at **h1sort.com** — an Astro 5 static site with an editorial "Acid" aesthetic, deployed to a git-connected Cloudflare Worker. Interactivity is vanilla TypeScript in Astro `<script>` blocks (no React/Vue/etc.).

## Commands

```bash
npm run dev      # dev server (http://localhost:4321)
npm run build    # prebuild: src/data/cv.md -> public/cv.pdf, then static build -> dist/  (MUST pass; 16 pages + sitemap)
npm run preview  # preview the production build
```

Always run `npm run build` after changes to verify the site still generates.

## Golden rules

- **Themes.** The main site uses the light "swarm" tokens in `src/styles/global.css` (`:root`) plus a night variant (`:root[data-theme="dark"]`), chosen before first paint in `Base.astro`: the visitor's saved choice (`localStorage['h1sort-theme']`, set by the round toggle) or night from 19:00 to 07:00 local time. Talk pages (`/snowflake/`, `/slides/fantastic-agents/`) and every private tool (`noindex`) render with `theme="classic"`, the original editorial acid tokens, so they stay as they were on the day. Use `--on-acid` for text on the yellow, `--night` for surfaces that stay dark, `--marker` for the highlighter. The name on the landing keeps Fraunces (`--font-display`).
- **Particle field.** `src/components/SwarmField.astro` + `src/lib/swarm.ts`, added by `Base.astro` on every public page (`swarm` prop: a shape or `'hero'`; `swarm={false}` to drop it). The landing loops 9 scenes; `data-swarm-hover` on a link morphs the field while hovered, `data-swarm` on a section switches it while in view, `?swarm=<shape>` pins a shape. It repaints from the theme tokens on `themechange` and shows one still frame under reduced motion. `public/og.png` and the X headers are rendered from `scripts/brand/brand.html` (headless Chrome, `?kind=og|x&theme=&shape=`).
- **Stay on-theme.** Use the design tokens and utilities in `src/styles/global.css`. Do not introduce new colors, fonts, or a CSS framework. Re-skinning happens through `:root` variables only. The one sanctioned exception is **AI Tank** (`/ai-tank/`), which has its own 8-bit deep-sea theme in `src/styles/tank.css` (tokens scoped to `.tank`, Press Start 2P + VT323 self-hosted) and must not leak into the rest of the site. The second is the **Santander end-of-year voting room** (`/navidad/`): Santander red + Christmas theme in `src/styles/navidad.css` (tokens scoped to `.navidad`, reusing the site's self-hosted fonts, no new font files), same no-leak rule. The third is **Monos** (`/monos/`), a jungle re-skin of the Navidad room in `src/styles/monos.css` (Navidad's tokens overridden under `.navidad.monos`, emoji art, no images or fonts added), same no-leak rule.
- **Fonts are self-hosted** (`public/fonts/` + `src/styles/fonts.css`, imported by `global.css`) — no Google Fonts links in layouts. To change families/weights, edit the URL inside `scripts/mirror-fonts.mjs` and re-run it.
- **No client frameworks.** Keep interactivity in vanilla TS `<script>` blocks inside `.astro` files.
- **Respect motion prefs.** Any animation must degrade under `prefers-reduced-motion` (global CSS already dampens transitions/animations; canvas/JS effects must check `matchMedia('(prefers-reduced-motion: reduce)')`).
- **Content lives in frontmatter data arrays**, not inline in markup. Edit the data.
- **No em dashes in copy**, anywhere: pages, `cv.md`, meta descriptions, the assistant's system prompt. Use commas, colons, periods, or the site's `·` separator; en dashes only for numeric ranges.
- **Never reintroduce the phone number.** It was intentionally removed for privacy. Contact = email + LinkedIn (`linkedin.com/in/h1sort`) + GitHub (`github.com/h1sort`) + X (`x.com/h1sort`) + CV PDF + location only.
- **The CV PDF is generated, never hand-edited.** `src/data/cv.md` is the single source; `scripts/cv-pdf.mjs` renders it to `public/cv.pdf` via the `prebuild` npm hook — needs Chrome locally, or set `CHROME_PATH`. It is styled in the site's light swarm theme (tokens mirrored from `global.css` `:root`, the name in Fraunces like the landing, the sphere mark from `public/favicon.svg`) and loads the self-hosted fonts from `src/styles/fonts.css` as `file://` URLs, so it never needs Google Fonts. Body text uses the site's grotesk stack (Helvetica Neue, else Inter), so the PDF follows whichever of those the machine has. The PDF is **committed** because CI (Workers Builds) has no Chrome and reuses it (prebuild skips with a warning there). After editing `src/data/cv.md`, always run a local build and commit the regenerated `public/cv.pdf` alongside it, plus the `src/data/cv.pdf.hash` sidecar: the script fingerprints its inputs (cv.md + itself) and skips regeneration when they are unchanged, so unrelated builds don't rewrite the PDF's bytes (Chrome stamps a timestamp/ID into every render) and bloat git history.
- **`WEBSITE_BRIEF.md` and `h1sort.png` are gitignored / local-only.** They are the source brief & a CV screenshot — never publish or commit them.
- **Don't commit secrets.** No API tokens, no account/zone IDs in code or docs.

## Architecture

- `src/layouts/Base.astro` — the only HTML shell. Injects fonts, SEO/OG meta (props: `title`, `description`, `path`), the `.grain` overlay, and a global `IntersectionObserver` that adds `.is-visible` to any `.reveal` element. Every page wraps its content in `<Base>`.
- `src/pages/*.astro` — one file per route (see IA below).
- `src/components/CvDeck.astro` — the animated CV: a scroll-snap slide deck with nav dots, progress bar, and keyboard nav. It is a self-contained deck (its own `.deck` scroll container so snapping doesn't leak to other pages).
- `src/components/ComingSoon.astro` — reusable placeholder. Props: `section`, `title`, `blurb`, `tag?`, `back?`, `backLabel?`, `status?`.
- `src/styles/global.css` — design tokens (`:root`) + shared utilities.
- `src/components/AskWidget.astro` — "Ask Assistant" pill fixed top-center that opens a right lateral chat panel (rendered by Base unless `assistant={false}`). Talks to `/api/chat`, handled by `worker/index.ts` — a Cloudflare Worker route that streams Claude Haiku (`claude-haiku-4-5`) answers. Grounding context is generated into `worker/site-context.ts` (gitignored) from `src/data/cv.md` by `scripts/build-chat-context.mjs` (prebuild). The `ANTHROPIC_API_KEY` secret lives on the Worker / `.dev.vars` locally — NEVER in client code or the repo. Test with `npm run build && npx wrangler dev` (the Astro dev server does **not** serve `/api/chat`).
- `src/pages/polls.astro` — private poll control room and public voting surface. Admins create groups of multiple-choice questions; each group shares one short code and QR code at `/p/<group-code>`. Voters progress through open questions in order, then see results after the host closes the group. Admin auth, group and poll CRUD, status changes, one-vote-per-browser enforcement, and closed-only public results are handled by `/api/polls/*` in `worker/index.ts`; `/p/<code>` redirects to the voter view. Poll data shares the `h1sort-chat` D1 binding and is defined by `migrations/0002_poll_tables.sql`, `migrations/0003_poll_auth_rate_limits.sql`, and `migrations/0004_poll_group_codes.sql`. QR codes are generated locally in the browser. **Option cap:** a choice question has 2 to `MAX_POLL_OPTIONS` options (30), one constant in `src/lib/poll-limits.ts` shared by the worker and the pages; the database has no upper bound on `poll_options.position` since `migrations/0010_poll_options_no_position_cap.sql`, so changing N needs no migration (over the cap the API answers 400 `{error: 'too many options', max}`). Ranked places stay capped at `MAX_RANK_SIZE` = 8 by the schema. 0010 rebuilt `poll_options`; on D1 a `DROP TABLE` of a parent fires `ON DELETE CASCADE` even with deferred FKs, so any future rebuild of a referenced table must copy the child tables aside and restore them, as 0010 does. **Voter names:** every vote and text answer must carry a free-text `name` (1 to 60 chars, else 400 `name required`), copied onto the row (`voter_name` on `poll_votes` / `poll_text_answers`, `migrations/0011_poll_voter_names.sql`); rows from before 0011 have none. Admins read who voted what with `GET /api/polls/admin/polls/<id>/votes`. **Bonus points:** `poll_options.bonus_points` (0011, set by SQL, no UI) is added to an option's ranked points and returned separately as `bonus`, shown as "incl. +N bono".
- `src/pages/ai-tank/index.astro` + `src/pages/ai-tank/admin.astro` — **AI Tank**, a Shark Tank style judging room for AI project pitches at Santander (Spanish UI, noindex, excluded from the sitemap). Executives judge through a personal link `/tank/<token>` (QR; the Worker sets an HttpOnly judge cookie and redirects to `/ai-tank/`) or by typing their three-word passphrase on `/ai-tank/` (`POST /api/tank/judge/login`, rate limited per IP), pick a project and score each question with a snapping slider whose stops carry points (half points allowed, e.g. 0 / 2.5 / 5). `/ai-tank/admin/` is the organizer dashboard (same credentials as `/polls`): events, weighted categories, questions and their point stops, projects, judges (bulk "Jurado k" creation, links, passphrases, QR, printable cards) and the leaderboard. The seeded rubric is AI TANK 2026 (5 criteria, 14 elements, 100 points, Cero / Mitad / Completo), with category weight = category points. Ranking: per judge, each category's earned/max points %, weighted by category weight; project score = average over submitted scorecards only (no-shows never count; equals ranking by the rubric's sum when every voting judge scores every project), ties broken by category in rubric order. API in `worker/tank.ts` (`/api/tank/*`), shared client contract + types in `src/lib/tank.ts`, background canvas in `src/components/TankOcean.astro`, schema in `migrations/0006_ai_tank.sql` + `0007_ai_tank_passphrases.sql`. Scores store the chosen stop index, so editing a question's points re-scores everything.
- `src/pages/navidad/index.astro` + `src/pages/navidad/admin.astro` — **Navidad**, the Santander voting room for the **Vibe Coding Challenge** at the bank's end-of-year committee (Spanish UI, noindex, excluded from the sitemap). Every screen says "Vibe Coding Challenge · Vota por los ganadores" (the final, 10 dic 2026) (`EVENT` in `src/lib/navidad.ts`); the group title is only shown to hosts. Voters land on an animated welcome screen with a **Comenzar** button (like AI Tank's START) while the room loads in the background. A themed front end over the polls API, no tables of its own: a poll group is the room, its single QR encodes `/navidad/?g=<group-code>`, voters without the QR type the code on `/navidad/`. Voters move through open questions in order and see results only after the host closes each one; the page polls `GET /api/polls/public/groups/<code>/state` (ids + statuses only, cheap on D1 for ~200 phones) and refetches the full group only when that list changes. `/navidad/admin/` (any polls admin account, see below) picks or creates the group, adds choice / free-text / **ranked** questions ("Votos por persona": ranking top N; one ballot per browser is still one `poll_votes` row holding the 1st place, every place lives in `poll_vote_ranks`, place r of N scores N + 1 - r points, ranking by points then 1st places, top N shown as finalists; schema `migrations/0009_poll_ranked_choices.sql`; ranked questions are voted from `/navidad/` only, `/polls` shows them but sends single votes), renames a question or its options in place (**Editar**: `PATCH /api/polls/admin/polls/<id>` with `question` and/or `options: [{id, label}]`; option ids stay, so votes stay attached, and the edit bumps `polls.updated_at`, which the state heartbeat carries so open phones refetch), adds or removes options and deletes whole questions (`POST /api/polls/admin/polls/<id>/options`, `DELETE .../options/<optionId>`, `DELETE /api/polls/admin/polls/<id>`; max `MAX_POLL_OPTIONS` (30) options, never fewer than 2 or than the ranking size; removing a single-choice option deletes its votes so those browsers may vote again, removing a ranked option moves the other places on those ballots up so no ballot is lost), opens and closes them, shows who voted what per question (**Ver votos**, names from the voter page), downloads a print-size QR and has a full-screen projector stage (big QR, live vote counter, animated results reveal; keys ← → A C F Esc; above 10 options it switches to a dense 3-column grid and two-column compact results so 30 fit on 1920×1080). Voters type their name once (kept in `localStorage`) before the first vote, except on **anonymous** questions (`polls.anonymous`, `migrations/0012_poll_anonymous.sql`; the "Votación anónima" checkbox when creating or editing a question): those skip the name step, the worker accepts the vote without `name` and stores none, Ver votos answers `{votes: [], anonymous: true}`, and turning it on later erases the names already stored on that question. Awards rooms are always anonymous; options are lettered A to Z, then 27, 28, ... (`optionLetter`). Shared client contract in `src/lib/navidad.ts` (event name and date live in `EVENT`), snow canvas `src/components/NavidadSnow.astro`, lights `NavidadLights.astro`, brand lockup `NavidadBrand.astro`: it shows `public/navidad/santander-logo.svg` (the official registered Santander logo, white negative for the red background, converted from the brand master `FA_SANTANDER_PVR_POS_RGB_digital.ai` supplied by Carlos; brand files themselves are not committed) and falls back to a text wordmark if that file is missing.
- `src/pages/premios-2026/index.astro` + `src/pages/premios-2026/admin.astro` — **Premios Grupo Directivo 2026**, the Santander awards vote (Spanish UI, noindex, excluded from the sitemap). Same polls API and tables as Navidad, no migration: the room is the poll group whose code is in `AWARDS_GROUP_CODES` (`src/lib/poll-limits.ts`, today `U3BBX7U885`); each award category is a single-choice question whose options are the attendees. The event QR encodes `/navidad/?g=<code>`; `/navidad/` forwards awards codes to `/premios-2026/` (inline script before paint, and on the typed-code form). In awards rooms the worker allows up to `MAX_AWARDS_OPTIONS` (200) options, never returns counts to public endpoints (group and single poll), is anonymous (votes need no `name` and store none; the admin votes list answers `{votes: [], anonymous: true}`), and serves `POST /api/polls/public/:pollCode/match {text}`: Claude Haiku maps a nickname or partial name to at most 3 option ids of that open question (indexes validated server-side, per-IP limit 40/min since an office shares one NAT IP; `ANTHROPIC_BASE_URL` in `.dev.vars` points it at a stand-in for local tests). Phones search the attendee list locally first (accent-blind word prefixes, `searchPeople`) and only call the matcher when nothing matches; the voter always confirms one person, so the vote is an exact option id. `/premios-2026/admin/` (any polls admin account) creates the categories from a pasted attendee list (one POST per category, in slide order; names live only in D1, never commit the list), opens and closes them, restarts one or all (**Reiniciar**: `POST /api/polls/admin/polls/<id>/reset` deletes that question's votes, ranks and text answers and puts it back in draft, so test votes can be cleared and those phones vote again after reopening) and drives the projector: welcome, open (live count), closed, then **R / Space** reveals 3rd, 2nd, 1st (ties share a place), **H** hides again, and a "Los ganadores" recap after the last category. Reveal progress is per host browser (`localStorage`). Categories, icons and helpers in `src/lib/premios.ts`, styles in `src/styles/premios.css` on top of `navidad.css` + `navidad-vote.css` / `navidad-admin.css` (the Navidad pages' styles, shared).
- `src/pages/monos/index.astro` + `src/pages/monos/admin.astro` — **Mono del año 2026**, the vote of Carlos's friend group "Monos 🦧" (Spanish UI, noindex, excluded from the sitemap). Same polls API and tables as Navidad, no migration, and a **normal** room (not in `AWARDS_GROUP_CODES`): `/monos/admin/` (any polls admin account) finds the newest poll group titled `MONOS.roomTitle` or creates it (**Crear la sala**), creates each award in `CATEGORIES` (`src/lib/monos.ts`, today only "Mono del año 2026") as an anonymous single-choice question from a pasted member list (names live only in D1, never commit them), copies a ready WhatsApp message with the link `/monos/?g=<code>`, opens / closes / restarts and has the Premios projector stage (R / Space reveals 3rd, 2nd, 1st). Phones show every member as a tile (a filter box above 12), vote anonymously, wait, and once the host closes the question get the counts (normal rooms send them on closed questions) and reveal the podium themselves, 3rd, 2nd, then the Mono del año, with a banana burst; per-phone reveal progress and the room code are kept in `localStorage`, so the bare `/monos/` reopens the last room. Helpers in `src/lib/monos.ts` (ranked "top N" questions, created from `/navidad/admin/`, are voted by tapping members in order and shown in points; re-exports `fold`, `votos` from `premios.ts`), the song (`MONOS.song`, streamed by `worker/monos.ts` at `/api/monos/song` from the R2 bucket `h1sort-audiobook`, key `monos/dopamina.mp3`; never commit the file, the Astro dev server does not serve it) plays on entering the voter page through `src/components/MonosMusic.astro`, or on the first tap where the browser blocks autoplay, with a pause button in the header; falling-leaves canvas `src/components/MonosJungle.astro`, vines + swinging orangutan `MonosVines.astro`, wordmark `MonosBrand.astro`; styles `src/styles/monos.css` on top of `navidad.css` + `navidad-vote.css` (voter) or `navidad-admin.css` + `premios.css` (host).
- `src/pages/audiobook/index.astro` — **Audiobook**, a private text-to-speech reader (English UI, noindex, excluded from the sitemap, any polls admin account). Paste a text and it is split into parts of whole sentences (short first part so playback starts fast, then up to 1,400 characters; `splitIntoChunks` in `worker/audiobook.ts`). Each part is synthesized on first play through OpenRouter's OpenAI-compatible `POST /api/v1/audio/speech` and stored in the R2 bucket `h1sort-audiobook` (binding `AUDIOBOOK`) at `books/<id>/<idx>.mp3`, so replays and downloads never pay again. The player plays the parts as one track with pause, ±5 s, speed 0.75–2×, a progress bar (generated parts shaded; lengths are estimates at 15 characters/second until each part's real duration is reported back), resume position per book (localStorage), lock-screen controls (Media Session) and a whole-book mp3 download (parts concatenated). Model and voice come from the `AUDIOBOOK_MODEL` / `AUDIOBOOK_VOICE` vars in `wrangler.jsonc` and are stored per book. API `/api/audiobook/*` in `worker/audiobook.ts`, schema `migrations/0008_audiobooks.sql`. Needs the `OPENROUTER_API_KEY` Worker secret. Local tests: set `OPENROUTER_BASE_URL` in `.dev.vars` to a stand-in server.
- `src/pages/tokenizer.astro` — **Tokenizer playground** (public, English UI, linked from `/teaching`). Three linked editable panels, text / UTF-8 bytes (hex) / token IDs: editing any one rebuilds the other two (`fromText`, `fromBytes`, `fromIds`). Each panel is a transparent `<textarea>` over a `.backdrop` that renders the same string as token spans, so both must keep identical metrics (font, padding, wrapping); the spans are injected at runtime, so their styles are `:global` inside `.backdrop`. Hover (via `document.elementsFromPoint`), the caret, or a Shift+click / Pin traces one token and one character across all panels, with an inspector (bytes, code point, UTF-8 bit prefixes, split-character warning). Typed IDs that differ from the canonical encoding get a "Re-encode" note; invalid UTF-8 shows as U+FFFD. A merge stepper replays BPE for one pre-split chunk. Pure client side, no worker route: the encoder is `src/lib/tokenizer.ts` (o200k pre-split regex + rank-based merges, verified identical to tiktoken via the `gpt-tokenizer` devDependency), and the vocabulary is `public/tokenizer/o200k_base.bin.gz` (~1.1 MB, id to bytes), generated by `node scripts/build-tokenizer-vocab.mjs` and committed. The loader accepts the file already inflated, since some servers send `.gz` with `Content-Encoding: gzip`.
- **Conversations are logged to D1** (database `h1sort-chat`, binding `DB` in `wrangler.jsonc`). The widget sends a per-tab `conversationId` (sessionStorage UUID); the worker tees the SSE stream and persists each user/assistant turn via `ctx.waitUntil`, fail-open (a D1 error never breaks the chat; no `conversationId` = no logging). Schema lives in `migrations/` — apply with `npx wrangler d1 migrations apply h1sort-chat --local` (dev) and `--remote` (prod).

## Assistant conversation analytics

When asked for analytics on assistant conversations, query the **remote** D1 database (`--remote`; local is just dev-test noise). Schema (`migrations/0001_chat_tables.sql`):

- `conversations(id TEXT PK, created_at, updated_at, country, path)` — one row per widget tab session; `country` is the CF-IPCountry code, `path` the page the question was asked from, timestamps are UTC.
- `messages(id INTEGER PK autoincrement, conversation_id, role 'user'|'assistant', content, created_at)` — `id` order = chronological order.

```bash
# Overview: conversations with turn counts, newest first
npx wrangler d1 execute h1sort-chat --remote --json --command \
  "SELECT c.id, c.created_at, c.country, c.path, count(m.id) AS turns \
   FROM conversations c LEFT JOIN messages m ON m.conversation_id = c.id \
   GROUP BY c.id ORDER BY c.created_at DESC"

# Read one conversation in full
npx wrangler d1 execute h1sort-chat --remote --json --command \
  "SELECT role, content, created_at FROM messages WHERE conversation_id = '<id>' ORDER BY id"

# All user questions (what visitors actually ask)
npx wrangler d1 execute h1sort-chat --remote --json --command \
  "SELECT content, created_at FROM messages WHERE role = 'user' ORDER BY id DESC"
```

Useful angles: volume over time (`strftime('%Y-%m-%d', created_at)` group-bys), breakdown by `country` / `path`, conversation depth (turns per conversation), and reading the `role='user'` messages to summarize recurring question themes. For anything heavier, `npx wrangler d1 export h1sort-chat --remote --output /tmp/chat.sql` gives a full dump to load into local SQLite (do not commit dumps; conversation content stays out of the repo). Read-only analysis: never UPDATE/DELETE production rows unless explicitly asked.

## Information architecture

```
/  ├── /talking            2026 talks, workshops & panels + archive
   ├── /writing            hub → /blog + /research
   │     ├── /blog         placeholder (markdown blog planned)
   │     └── /research     placeholder (matmul + systems)
   ├── /teaching           Código Facilito program + free course, workshops, tools, Real-Time Data Processing
   ├── /cv                 (renders <CvDeck/>)
   ├── /contact
   ├── /polls              private control room + public voter view
   ├── /ai-tank            AI Tank judge view (+ /ai-tank/admin dashboard, /tank/<token> judge links)
   ├── /navidad            Santander Vibe Coding Challenge voting room (+ /navidad/admin host + projector)
   ├── /premios-2026       Santander Premios Grupo Directivo 2026 awards vote (+ /premios-2026/admin host + projector)
   ├── /monos              Mono del año 2026, friends' vote (+ /monos/admin host + projector)
   ├── /audiobook          private text-to-speech reader + library
   └── /tokenizer          public tokenizer playground (linked from /teaching)
```

Landing nav = **Talking · Writing · Teaching · CV · Contact** (01–05; inner-page headers carry the number). Blog & Research sit under Writing and link back to `/writing`. The `real-time-data-processing-class` belongs to **Teaching**, not Research. The landing footer is a social strip (GitHub · LinkedIn · X + email), not a signature.

## Design system cheatsheet

Tokens (in `global.css`): `--bg`, `--bg-warm`, `--ink`, `--ink-soft`, `--muted`, `--acid`, `--acid-deep`, `--rule`, `--card`, `--font-serif|mono|body`, sizing clamps, `--ease`.

Utilities: `.grain`, `.acid-label`, `.mono-label`, `.marker` (paints when its `.reveal` ancestor gains `.is-visible`), `.reveal` + `.d1`–`.d8` (staggered scroll-in), `.rule-top` / `.rule-bottom`, `.btn` / `.btn-ghost`, `.link`.

Page-scoped styles go in the page's own `<style>` block. Reuse tokens; don't hardcode hex values.

## How to add a section/page

1. Create `src/pages/<name>.astro`, wrap content in `<Base title=... description=... path="/<name>">`.
2. Reuse the editorial framing: `.rule-top` with the brand mark linking `/`, an `.acid-label`, a serif title, `.reveal` on entrance elements.
3. Put repeated content in a frontmatter data array and `.map()` it.
4. Add it to the landing `nav` array (or the `/writing` hub) if it's a top-level destination.
5. `npm run build` and confirm the new route appears.

## Content locations

| Content | File · array |
|---|---|
| Landing nav | `src/pages/index.astro` · `nav` |
| Talks | `src/data/talks.mjs` · `recent` (2026 stage, newest first; English `title` plus the Spanish `original`, `lang` shown as "In Spanish"/"In English", `links` where a `Recording` of a Spanish talk is labelled "Recording in Spanish") and `archive` (earlier talks; `meta` ends in "recording in Spanish") |
| CV slides | `src/components/CvDeck.astro` · `disciplines`, `santanderCards`, `fredFacts`, `accenture`, `stack`, `contact` |
| Teaching | `src/pages/teaching.astro` · `program` (Código Facilito Experto en IA Agéntica para Datos, session decks under `/ai4data/NN/`), `intro` (free Curso IA para Datos), `workshops`, `tools`, `rtdp` (Real-Time Data Processing) |
| Contact | `src/pages/contact.astro` · `channels` |
| Polls | `src/pages/polls.astro` + `worker/index.ts` + `src/lib/poll-limits.ts` (`MAX_POLL_OPTIONS`) + `migrations/0002_poll_tables.sql` + `migrations/0003_poll_auth_rate_limits.sql` + `0010` / `0011` |
| AI Tank | `src/pages/ai-tank/*` + `src/lib/tank.ts` + `src/styles/tank.css` + `src/components/TankOcean.astro` + `worker/tank.ts` + `migrations/0006_ai_tank.sql` + `migrations/0007_ai_tank_passphrases.sql`. Events, rubric, projects and judges are data in D1, edited from `/ai-tank/admin/`; the seeded rubric (AI TANK 2026) is `DEFAULT_RUBRIC` and the passphrase word list is `PASSPHRASE_WORDS`, both in `worker/tank.ts` |
| Navidad voting room | `src/pages/navidad/*` + `src/lib/navidad.ts` (`EVENT`) + `src/styles/navidad.css` + `src/components/Navidad*.astro`. Questions are polls data in D1, edited from `/navidad/admin/` (or `/polls`); logo `public/navidad/santander-logo.svg` |
| Monos vote | `src/pages/monos/*` + `src/lib/monos.ts` (`MONOS`, `CATEGORIES`) + `src/styles/monos.css` + `src/components/Monos*.astro`. Members are polls data in D1, entered from `/monos/admin/` |
| Tokenizer | `src/pages/tokenizer.astro` (`presets`, `notes`) + `src/lib/tokenizer.ts` + `public/tokenizer/o200k_base.bin.gz` (from `scripts/build-tokenizer-vocab.mjs`) |
| CV PDF | `src/data/cv.md` — rendered to `public/cv.pdf` by `scripts/cv-pdf.mjs` (prebuild) |
| Agent-facing summary | `public/llms.txt` — hand-maintained markdown summary of the site for AI agents; update it when pages, roles, or contact info change. `public/robots.txt` carries the `Content-Signal` line (ai-train/search/ai-input all yes) |

## Deployment

Git-connected **Cloudflare Worker** `h1sort-website` (Workers Builds), production branch `main` — pushing to `main` triggers CI (`npm run build`, then `wrangler deploy` per `wrangler.jsonc`). Static assets are served from `dist/`; `/api/*`, `/p/*` and `/tank/*` invoke `worker/index.ts` (`run_worker_first`). Manual fallback:

```bash
npm run build
npx wrangler deploy
```

Gotchas:
- **`main` is protected** (GitHub ruleset: no direct pushes, no force-pushes, no deletion). Work on a branch and merge via PR.
- **CI has no Chrome** — `scripts/cv-pdf.mjs` skips PDF generation there and the committed `public/cv.pdf` ships. Any change to `src/data/cv.md` must be accompanied by a locally regenerated, committed `public/cv.pdf` (a local `npm run build` does it).
- The assistant secret lives on the Worker: `npx wrangler versions secret put ANTHROPIC_API_KEY --name h1sort-website`. Locally, `.dev.vars` (gitignored).
- Poll administration requires Worker secrets `POLLS_ADMIN_PASSWORD` and `POLLS_SESSION_SECRET` (at least 32 high-entropy bytes). Set both interactively with `npx wrangler versions secret put <NAME> --name h1sort-website`; never put their values in config or docs. More admins (same powers on `/polls`, `/ai-tank/admin/` and `/navidad/admin/`) go in the optional secret `POLLS_EXTRA_ADMINS`, a JSON object `{"username": "password", ...}`; usernames match case-insensitively, and removing someone ends their sessions. Hosts who may only run the Monos room go in the optional secret `POLLS_MONOS_ADMINS` (same format): `requireAdmin` refuses them (403) unless the handler passes the poll or group it acts on and that belongs to the group titled `MONOS_ROOM_TITLE`. The repo is public: never commit these values or their hashes. Apply D1 migrations remotely before deploying poll code. AI Tank reuses these same secrets and needs `migrations/0006_ai_tank.sql` and `0007_ai_tank_passphrases.sql` applied remotely (`npx wrangler d1 migrations apply h1sort-chat --remote`) before its code ships.
- Audiobook needs the `OPENROUTER_API_KEY` secret, the R2 bucket `h1sort-audiobook` (`npx wrangler r2 bucket create h1sort-audiobook`) and `migrations/0008_audiobooks.sql` applied remotely before its code ships.
- `h1sort.com` + `www.h1sort.com` are attached to the Worker (dashboard → h1sort-website → Settings → Domains & Routes); DNS + SSL auto-provision because the zone is in the same Cloudflare account.
- The account/zone IDs are in the Cloudflare dashboard — do not hardcode them in the repo.

## Definition of done

- `npm run build` passes with no errors (22 pages + sitemap).
- Layout fits the viewport where intended and reflows cleanly at mobile widths.
- Animations are subtle and reduced-motion-safe.
- No secrets, no phone number, no brief/screenshot committed.
