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
//     POST /api/polls/public/:pollCode/votes   {optionId}  -> 201 | 409 already voted / not open
//     POST /api/polls/public/:pollCode/answers {body}      -> 201 | 409
//   Host (polls admin session):
//     POST /api/polls/auth/login {username, password} · POST /api/polls/auth/logout · GET /api/polls/auth/session
//     GET  /api/polls/admin/groups                  -> { groups: PollGroup[] }  (newest first, live counts)
//     POST /api/polls/admin/groups {title}
//     POST /api/polls/admin/groups/:id/polls {question, kind, labels? | maxLength?}
//     PATCH /api/polls/admin/groups/:id {status: 'open' | 'closed'}
//     PATCH /api/polls/admin/polls/:id  {status?, question?, options?: {id, label}[]}  (renames keep votes)

export const EVENT = {
  brand: 'Santander',
  /** What the room votes on. Shown on every screen instead of the group title. */
  name: 'Vibe Coding Challenge',
  purpose: 'Vota por los finalistas',
  dateLabel: '7 · dic · 2026',
  path: '/navidad/',
} as const;

export type PollStatus = 'draft' | 'open' | 'closed';
export type PollKind = 'choice' | 'text';

export interface PollOption {
  id: string;
  label: string;
  position: number;
  count?: number;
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
  constructor(readonly status: number, message: string) {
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
    const failure = data as { error?: string };
    throw new ApiError(response.status, failure.error ?? 'request failed');
  }
  return data as T;
}

// The worker answers in English; the room is in Spanish.
const ERRORS_ES: Record<string, string> = {
  'poll is not open': 'Esta pregunta ya no está abierta.',
  'already voted': 'Ya habías votado en esta pregunta.',
  'already answered': 'Ya habías respondido esta pregunta.',
  'invalid option': 'Elige una opción.',
  'invalid answer': 'Escribe una respuesta.',
  'invalid title': 'Escribe un título.',
  'invalid question': 'Escribe la pregunta.',
  'invalid options': 'Revisa los nombres de las opciones.',
  'option labels must be unique': 'Cada opción necesita un nombre distinto.',
  'labels must contain 2 to 8 unique options': 'Escribe de 2 a 8 opciones distintas, una por línea.',
  'max length must be between 1 and 500': 'El largo máximo va de 1 a 500 caracteres.',
  'group not found': 'No encontramos esta votación.',
  'too many attempts': 'Demasiados intentos. Espera unos minutos.',
  'polls unavailable': 'La votación no está configurada todavía.',
  'invalid credentials': 'Usuario o contraseña incorrectos.',
};

export function errorEs(error: unknown, fallback: string): string {
  if (error instanceof ApiError) return ERRORS_ES[error.message] ?? fallback;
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

export function normalizeGroupCode(raw: string | null | undefined): string | null {
  const code = (raw ?? '').replace(/[\s-]/g, '').toUpperCase();
  return GROUP_CODE_RE.test(code) ? code : null;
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

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Small festive burst (paper bits in brand colors). No-op under reduced motion. */
export function celebrate(anchor: HTMLElement, pieces = 28): void {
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
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1400);
}
