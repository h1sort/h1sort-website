// Shared client code for "Premios Grupo Directivo 2026" (/premios-2026/
// voter view and /premios-2026/admin/ host + projector view).
//
// Same polls API and tables as /navidad/: the room is a poll group, each
// award category is a single-choice question whose options are the
// attendees (pasted once by the host; names live in D1, never in this public
// repo). The room's code is in AWARDS_GROUP_CODES, so the worker allows up to
// MAX_AWARDS_OPTIONS options, never sends counts to phones and offers
//   POST /api/polls/public/:pollCode/match {text} -> { optionIds: string[] }
// (Haiku maps a nickname to at most 3 attendees; the voter confirms one).
//
// The QR already shared for the event encodes /navidad/?g=<code>; /navidad/
// forwards awards rooms here.

import type { Poll, PollOption } from './navidad';
import { AWARDS_GROUP_CODES, isAwardsGroup } from './poll-limits';

export { isAwardsGroup };

export const PREMIOS = {
  brand: 'Santander',
  name: 'Premios Grupo Directivo 2026',
  short: 'Premios 2026',
  dateLabel: '10 · dic · 2026',
  path: '/premios-2026/',
  /** The room on the projector QR (created in /navidad/admin/). */
  groupCode: AWARDS_GROUP_CODES[0],
} as const;

/** The QR printed for the event points at /navidad/; it forwards here. */
export const premiosVoterUrl = (origin: string, code: string) => `${origin}/navidad/?g=${code}`;

// Simple line icons (24×24, stroke = currentColor).
const ICONS = {
  laugh: '<circle cx="12" cy="12" r="9"/><path d="M7.5 13.5h9a4.5 4.5 0 0 1-9 0z"/><path d="M8.5 9.2c.5-.7 1.5-.7 2 0M13.5 9.2c.5-.7 1.5-.7 2 0"/>',
  passport: '<rect x="5" y="2.8" width="14" height="18.4" rx="2"/><circle cx="12" cy="10.5" r="3.6"/><path d="M8.4 10.5h7.2M12 6.9c1.2 1 1.2 6.2 0 7.2M12 6.9c-1.2 1-1.2 6.2 0 7.2M9 17.5h6"/>',
  mic: '<circle cx="15.5" cy="8.5" r="4.5"/><path d="M12.3 11.7 4.5 19.5a1.4 1.4 0 0 0 2 2l7.8-7.8"/><path d="m13 7 3.9 3.9"/>',
  shirt: '<path d="M8.5 3 4 5.5 2.5 10l3.3 1.2L6.5 21h11l.7-9.8 3.3-1.2L20 5.5 15.5 3c-.6 1.7-1.9 2.6-3.5 2.6S9.1 4.7 8.5 3z"/>',
  trophy: '<path d="M7 3.5h10v5a5 5 0 0 1-10 0z"/><path d="M7 5.5H4c0 3 1.5 4.6 3.4 4.9M17 5.5h3c0 3-1.5 4.6-3.4 4.9M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z"/>',
  megaphone: '<path d="M3.5 10v4h3l9 5V5l-9 5z"/><path d="M6.5 14l1.3 5.5h2.5L9.4 15M18.5 9.5a3.5 3.5 0 0 1 0 5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="12.5" rx="2"/><path d="M9 7V5.2c0-.7.5-1.2 1.2-1.2h3.6c.7 0 1.2.5 1.2 1.2V7M3 12.5h18M10.5 12.5v1.8h3v-1.8"/>',
  calm: '<path d="M12 20.5S4 15.8 4 9.8A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 8 2.2c0 6-8 10.7-8 10.7z"/><path d="M8.5 13.5c2.5-.2 4.6-1.8 6-4.2M11 12.6l-.4-2.4M13 11.3l1.8.4"/>',
  star: '<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/>',
} as const;

export type IconName = keyof typeof ICONS;

export const iconSvg = (name: IconName, className = 'pm-icon') =>
  `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

export interface Category {
  title: string;
  description: string;
  icon: IconName;
}

/** The eight awards, in the order of the event slide. */
export const CATEGORIES: Category[] = [
  { title: 'Chiste oportuno', description: 'A quien siempre tiene un buen chiste.', icon: 'laugh' },
  { title: 'Pasaporte curioso', description: 'A quien comparte viajes y escapadas.', icon: 'passport' },
  { title: 'Micrófono de oro', description: 'A quien contagia su entusiasmo al cantar.', icon: 'mic' },
  { title: 'Estilo impecable', description: 'A quien siempre luce elegante y con estilo.', icon: 'shirt' },
  { title: 'La revelación del año', description: 'A quien más nos sorprendió este año.', icon: 'trophy' },
  { title: 'Voz incansable', description: 'A quien nunca se queda sin palabras.', icon: 'megaphone' },
  { title: 'Quien más menciona a su exempleador', description: 'A quien dice «en mi empresa anterior...».', icon: 'briefcase' },
  { title: 'Calma total', description: 'A quien mantiene la calma ante cualquier situación.', icon: 'calm' },
];

/** Stored question text: "Title: description". */
export const categoryQuestion = (category: Category) => `${category.title}: ${category.description}`;

/** Lowercase, no accents, single spaces: "José  Pérez" -> "jose perez". */
export const fold = (value: string) =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ' ]+/g, ' ').replace(/\s+/g, ' ').trim();

/** The category a question belongs to (by its title), else a generic one. */
export function categoryOf(question: string): Category {
  const folded = fold(question);
  const found = CATEGORIES.find((category) => folded.startsWith(fold(category.title)));
  if (found) return found;
  const [title, ...rest] = question.split(':');
  return { title: title.trim(), description: rest.join(':').trim(), icon: 'star' };
}

/** Attendee search: every typed word must start a word of the name (accents
 * and case ignored), so "ale zar" finds Alejandro Zárate. Best first. */
export function searchPeople(options: PollOption[], query: string, limit = 6): PollOption[] {
  const terms = fold(query).split(' ').filter(Boolean);
  if (!terms.length) return [];
  const scored: { option: PollOption; score: number }[] = [];
  for (const option of options) {
    const words = fold(option.label).split(' ');
    let score = 0;
    let ok = true;
    for (const term of terms) {
      const at = words.findIndex((word) => word.startsWith(term));
      if (at < 0) {
        // Allow a typo-free substring inside a word as a weaker hit ("zarat").
        if (term.length >= 4 && words.some((word) => word.includes(term))) { score += 1; continue; }
        ok = false;
        break;
      }
      score += words[at] === term ? 4 : 3;
      if (at === 0) score += 1;
    }
    if (ok) scored.push({ option, score });
  }
  return scored
    .sort((left, right) => right.score - left.score || left.option.label.localeCompare(right.option.label, 'es'))
    .slice(0, limit)
    .map((entry) => entry.option);
}

export interface PodiumTier {
  place: number;
  count: number;
  people: PollOption[];
}

/** Top 3 tiers by votes (ties share a tier). People with 0 votes never place. */
export function podium(poll: Poll, places = 3): PodiumTier[] {
  const byCount = new Map<number, PollOption[]>();
  for (const option of poll.options) {
    const count = option.count ?? 0;
    if (count <= 0) continue;
    byCount.set(count, [...(byCount.get(count) ?? []), option]);
  }
  return [...byCount.entries()]
    .sort((left, right) => right[0] - left[0])
    .slice(0, places)
    .map(([count, people], index) => ({
      place: index + 1,
      count,
      people: people.sort((left, right) => left.label.localeCompare(right.label, 'es')),
    }));
}

export const votos = (count: number) => `${count} ${count === 1 ? 'voto' : 'votos'}`;
