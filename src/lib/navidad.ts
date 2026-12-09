// Shared client code for the Santander Vibe Coding Challenge voting room
// (/navidad/ voter view and /navidad/admin/ host + projector view).
//
// /navidad/ is a themed front end over the existing polls API in
// worker/index.ts: same groups, questions, admin session and one-vote-per-
// browser cookie as /polls. Nothing here needs its own tables.
//
//   Voter (no login):
//     GET  /api/polls/public/groups/:code          -> { group: PollGroup }  (counts only on closed questions)
//     GET  /api/polls/public/groups/:code/state    -> { polls: {id, status}[] }  (cheap heartbeat)
//     POST /api/polls/public/:pollCode/votes   {optionId | optionIds (ranked, 1st first), name}  -> 201 | 400 name required | 409 already voted / not open
//     POST /api/polls/public/:pollCode/answers {body, name}  -> 201 | 400 name required | 409
//   Host (polls admin session):
//     POST /api/polls/auth/login {username, password} · POST /api/polls/auth/logout · GET /api/polls/auth/session
//     GET  /api/polls/admin/groups                  -> { groups: PollGroup[] }  (newest first, live counts)
//     POST /api/polls/admin/groups {title}
//     POST /api/polls/admin/groups/:id/polls {question, kind, anonymous?, labels? (2 to MAX_POLL_OPTIONS) + rankSize? (1 to MAX_RANK_SIZE) | maxLength?}
//     PATCH /api/polls/admin/groups/:id {status: 'open' | 'closed'}
//     PATCH /api/polls/admin/polls/:id  {status?, question?, anonymous?, options?: {id, label}[]}  (renames keep votes; anonymous: true erases stored names)
//     DELETE /api/polls/admin/polls/:id  (question + its votes)
//     POST /api/polls/admin/polls/:id/reset  (delete its votes and answers, back to draft)
//     POST /api/polls/admin/polls/:id/options {label} · DELETE /api/polls/admin/polls/:id/options/:optionId
//     GET  /api/polls/admin/polls/:id/votes  -> { votes: {name, createdAt, optionIds? | body?}[] }  (who voted what)
//   Over the option cap, every route answers 400 {error: 'too many options', max}.

import { MAX_POLL_OPTIONS } from './poll-limits';

export { MAX_POLL_OPTIONS, MAX_RANK_SIZE, isAwardsGroup } from './poll-limits';

/** Option mark: A to Z, then numbers (27, 28, ...). */
export function optionLetter(index: number): string {
  return index < 26 ? String.fromCharCode(65 + index) : String(index + 1);
}

export const EVENT = {
  brand: 'Santander',
  /** What the room votes on. Shown on every screen instead of the group title. */
  name: 'Vibe Coding Challenge',
  purpose: 'Vota por los ganadores',
  dateLabel: '10 · dic · 2026',
  path: '/navidad/',
} as const;

export type PollStatus = 'draft' | 'open' | 'closed';
export type PollKind = 'choice' | 'text';

export interface PollOption {
  id: string;
  label: string;
  position: number;
  /** Ballots with this option first (single choice: plain votes). */
  count?: number;
  /** Ranked questions: N + 1 - place points summed over ballots, plus bonus. */
  points?: number;
  /** Host-granted bonus points already included in points (e.g. a late option). */
  bonus?: number;
}

export interface Poll {
  id: string;
  groupId: string;
  groupTitle?: string;
  code: string;
  question: string;
  status: PollStatus;
  kind: PollKind;
  maxLength: number | null;
  /** 1 = pick one; N > 1 = ranked ballot of N places (top 3: 3/2/1 points). */
  rankSize?: number;
  /** No voter names: the phone skips the name step, admins see counts only. */
  anonymous?: boolean;
  openedAt: string | null;
  closedAt: string | null;
  createdAt?: string;
  options: PollOption[];
  total?: number;
  responseCount?: number;
  voted?: boolean;
}

export interface PollGroup {
  id: string;
  code: string;
  title: string;
  createdAt?: string;
  polls: Poll[];
}

export class ApiError extends Error {
  constructor(readonly status: number, message: string, readonly data: Record<string, unknown> = {}) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    credentials: 'same-origin',
    cache: 'no-store',
    ...init,
    headers: init?.body
      ? { 'content-type': 'application/json', ...init.headers }
      : init?.headers,
  });
  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new ApiError(response.status, 'unexpected response');
  }
  if (!response.ok) {
    const failure = (data ?? {}) as { error?: string };
    throw new ApiError(response.status, failure.error ?? 'request failed', failure as Record<string, unknown>);
  }
  return data as T;
}

// The worker answers in English; the room is in Spanish.
const ERRORS_ES: Record<string, string> = {
  'poll is not open': 'Esta pregunta ya no está abierta.',
  'already voted': 'Ya habías votado en esta pregunta.',
  'already answered': 'Ya habías respondido esta pregunta.',
  'invalid option': 'Elige una opción.',
  'invalid ranking': 'Elige tus lugares sin repetir proyecto.',
  'rank size must be between 1 and the number of options': 'Los lugares no pueden ser más que las opciones.',
  'invalid answer': 'Escribe una respuesta.',
  'name required': 'Escribe tu nombre para votar.',
  'invalid anonymous': 'Revisa la opción de votación anónima.',
  'invalid title': 'Escribe un título.',
  'invalid question': 'Escribe la pregunta.',
  'invalid options': 'Revisa los nombres de las opciones.',
  'option labels must be unique': 'Cada opción necesita un nombre distinto.',
  'too few options left': 'La pregunta necesita al menos 2 opciones (y no menos que los lugares del ranking).',
  'poll not found': 'Esa pregunta ya no existe. Recarga la página.',
  'max length must be between 1 and 500': 'El largo máximo va de 1 a 500 caracteres.',
  'group not found': 'No encontramos esta votación.',
  'too many attempts': 'Demasiados intentos. Espera unos minutos.',
  'polls unavailable': 'La votación no está configurada todavía.',
  'invalid credentials': 'Usuario o contraseña incorrectos.',
};

export function errorEs(error: unknown, fallback: string): string {
  if (error instanceof ApiError) {
    const max = Number(error.data.max) || MAX_POLL_OPTIONS;
    if (error.message === 'too many options') return `Una pregunta puede tener máximo ${max} opciones.`;
    if (error.message === 'labels must contain 2 or more unique options') {
      return `Escribe de 2 a ${max} opciones distintas, una por línea.`;
    }
    return ERRORS_ES[error.message] ?? fallback;
  }
  return navigator.onLine === false ? 'Sin conexión. Revisa tu red e intenta de nuevo.' : fallback;
}

export const escapeHtml = (value: string) => value.replace(/[&<>'"]/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  "'": '&#39;',
  '"': '&quot;',
})[character] ?? character);

export const GROUP_CODE_RE = /^[0-9A-Z]{10}$/;

/** Retired room codes that should open another room instead (old QR codes
 * already shared or printed). Voter side only: the old room stays in D1. */
export const GROUP_ALIASES: Record<string, string> = {
  // 7 dic 2026: "Vibe Coding Challenge Votación" -> "Vibe Coding Challenge Finalistas"
  NQGCS5XA69: 'GXMPAZ452Y',
};

export function normalizeGroupCode(raw: string | null | undefined): string | null {
  const code = (raw ?? '').replace(/[\s-]/g, '').toUpperCase();
  return GROUP_CODE_RE.test(code) ? code : null;
}

/** Voter-side code: normalized, then followed through GROUP_ALIASES. */
export function resolveGroupCode(raw: string | null | undefined): string | null {
  const code = normalizeGroupCode(raw);
  return code ? GROUP_ALIASES[code] ?? code : null;
}

/** The URL encoded in the room QR. */
export function voterUrl(origin: string, code: string): string {
  return `${origin}${EVENT.path}?g=${code}`;
}

/** Code shown to people who type instead of scan: ABCDE-FGHIJ. */
export function prettyCode(code: string): string {
  return code.length === 10 ? `${code.slice(0, 5)}-${code.slice(5)}` : code;
}

export function pollTotal(poll: Poll): number {
  if (poll.kind === 'text') return poll.responseCount ?? 0;
  return poll.total ?? poll.options.reduce((sum, option) => sum + (option.count ?? 0), 0);
}

export const isRanked = (poll: Poll) => poll.kind === 'choice' && (poll.rankSize ?? 1) > 1;

export interface RankedRow extends PollOption {
  place: number;
  points: number;
  first: number;
  percent: number;
  finalist: boolean;
}

/** Ranked results: by points, then 1st places, then option order. The top
 * rankSize rows are the finalists; bars are relative to the leader. */
export function rankedRows(poll: Poll): RankedRow[] {
  const rows = poll.options
    .map((option) => ({ ...option, points: option.points ?? 0, first: option.count ?? 0 }))
    .sort((left, right) => right.points - left.points || right.first - left.first || left.position - right.position);
  const top = Math.max(0, ...rows.map((row) => row.points));
  const size = poll.rankSize ?? 1;
  return rows.map((row, index) => ({
    ...row,
    place: index + 1,
    percent: top ? Math.round(row.points / top * 100) : 0,
    finalist: top > 0 && row.points > 0 && index < size,
  }));
}

export const placeLabel = (place: number) => `${place}º`;
export const pts = (points: number) => `${points} ${points === 1 ? 'pt' : 'pts'}`;
/** " (incl. +5 bono)" when an option carries host bonus points. */
export const bonusNote = (option: { bonus?: number }) => option.bonus ? ` (incl. +${option.bonus} bono)` : '';

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Small festive burst (paper bits in brand colors). No-op under reduced motion. */
export function celebrate(anchor: HTMLElement, pieces = 28, container: HTMLElement = document.body): void {
  if (prefersReducedMotion()) return;
  const rect = anchor.getBoundingClientRect();
  const layer = document.createElement('div');
  layer.className = 'nv-burst';
  layer.style.left = `${rect.left + rect.width / 2}px`;
  layer.style.top = `${rect.top + Math.min(rect.height / 2, 120)}px`;
  const colors = ['var(--nv-red)', 'var(--nv-gold)', 'var(--nv-pine)', '#fff'];
  for (let index = 0; index < pieces; index += 1) {
    const bit = document.createElement('span');
    const angle = (Math.PI * 2 * index) / pieces + Math.random() * 0.4;
    const distance = 70 + Math.random() * 110;
    bit.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    bit.style.setProperty('--dy', `${Math.sin(angle) * distance - 40}px`);
    bit.style.setProperty('--rot', `${Math.round(Math.random() * 540 - 270)}deg`);
    bit.style.background = colors[index % colors.length];
    bit.style.animationDelay = `${Math.random() * 80}ms`;
    layer.appendChild(bit);
  }
  // Inside a fullscreen element (the projector), append there to be seen.
  container.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1400);
}
