// Shared client code for "Mono del año 2026" (/monos/ voter view and
// /monos/admin/ host + projector view), the vote of Carlos's friend group
// "Monos 🦧".
//
// Same polls API and tables as /navidad/ and /premios-2026/, no migration:
// the room is the poll group titled MONOS.roomTitle (created from
// /monos/admin/), each award is a single-choice, anonymous question whose
// options are the members of the group (pasted once by the host; names live
// in D1, never in this public repo). It is a normal room, not an awards room:
// phones get the counts once the host closes a question, so everyone can
// reveal the podium on their own phone (3rd, 2nd, 1st), and the projector
// stage works too when the Monos are together.

import type { Poll, PollOption } from './navidad';

export { fold, podium, searchPeople, votos, type PodiumTier } from './premios';

export const MONOS = {
  group: 'Monos',
  emoji: '🦧',
  name: 'Mono del año 2026',
  dateLabel: 'dic · 2026',
  path: '/monos/',
  song: { src: '/api/monos/song', title: 'dopamina · Peso Pluma & Tito Double P' },
  /** The host page finds (or creates) the room by this title. */
  roomTitle: 'Monos 🦧 · Mono del año 2026',
} as const;

export const monosVoterUrl = (origin: string, code: string) => `${origin}${MONOS.path}?g=${code}`;

/** Text to paste in the WhatsApp group. */
export const shareText = (url: string) => `${MONOS.emoji} Ya está abierta la votación del ${MONOS.name}. Vota aquí: ${url}`;

export interface Category {
  title: string;
  description: string;
  emoji: string;
}

/** The awards, in voting order. Add more here; the host page creates the
 * missing ones with the same member list. */
export const CATEGORIES: Category[] = [
  { title: 'Mono del año 2026', description: '¿Quién fue el más mono de los Monos este año?', emoji: '🦧' },
];

/** Stored question text: "Title: description". */
export const categoryQuestion = (category: Category) => `${category.title}: ${category.description}`;

/** The category a question belongs to (by its title), else a generic one. */
export function categoryOf(question: string): Category {
  const lower = question.toLowerCase();
  const found = CATEGORIES.find((category) => lower.startsWith(category.title.toLowerCase()));
  if (found) return found;
  const [title, ...rest] = question.split(':');
  return { title: title.trim(), description: rest.join(':').trim(), emoji: '🐒' };
}

/** Two letters for a member's avatar. */
export function initials(label: string): string {
  const words = label.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '?';
  if (words.length === 1) return [...words[0]].slice(0, 2).join('').toUpperCase();
  return `${[...words[0]][0]}${[...words[1]][0]}`.toUpperCase();
}

// Avatar tones: banana, leaf, coconut, mango, sky, berry.
const TONES = ['tone-a', 'tone-b', 'tone-c', 'tone-d', 'tone-e', 'tone-f'];
export const toneOf = (option: PollOption) => TONES[option.position % TONES.length];

export const pollTotal = (poll: Poll) => poll.options.reduce((sum, option) => sum + (option.count ?? 0), 0);

/** Banana burst: emoji bits that fly out of an element. No-op under reduced motion. */
export function bananaBurst(anchor: HTMLElement, pieces = 18, container: HTMLElement = document.body): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = anchor.getBoundingClientRect();
  const layer = document.createElement('div');
  layer.className = 'mn-burst';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.left = `${rect.left + rect.width / 2}px`;
  layer.style.top = `${rect.top + Math.min(rect.height / 2, 120)}px`;
  const bits = ['🍌', '🍃', '🍌', '🐒', '🍌', '🌴'];
  for (let index = 0; index < pieces; index += 1) {
    const bit = document.createElement('span');
    const angle = (Math.PI * 2 * index) / pieces + Math.random() * 0.4;
    const distance = 80 + Math.random() * 140;
    bit.textContent = bits[index % bits.length];
    bit.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
    bit.style.setProperty('--dy', `${Math.sin(angle) * distance - 50}px`);
    bit.style.setProperty('--rot', `${Math.round(Math.random() * 540 - 270)}deg`);
    bit.style.animationDelay = `${Math.random() * 90}ms`;
    layer.appendChild(bit);
  }
  container.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1600);
}
