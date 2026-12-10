// Shared by the polls API (worker/index.ts) and the poll pages, so the
// option cap is one number. The database has no upper bound on positions
// since migrations/0010_poll_options_no_position_cap.sql: change it here.
export const MAX_POLL_OPTIONS = 30;

// Ranked ballots stay capped by the database: polls.rank_size and
// poll_vote_ranks.rank are CHECK (BETWEEN 1 AND 8).
export const MAX_RANK_SIZE = 8;

// Awards rooms (/premios-2026/): every question is "pick one person" out of
// the attendee list, so options go well past MAX_POLL_OPTIONS. The worker
// allows up to MAX_AWARDS_OPTIONS options in these rooms only, never sends
// vote counts to phones (the host reveals the winners on the projector), and
// offers the nickname matcher (POST /api/polls/public/:pollCode/match).
export const AWARDS_GROUP_CODES: readonly string[] = ['U3BBX7U885'];
export const MAX_AWARDS_OPTIONS = 200;

export const isAwardsGroup = (code: string | null | undefined) =>
  Boolean(code && AWARDS_GROUP_CODES.includes(code));

export const optionCapFor = (groupCode: string | null | undefined) =>
  isAwardsGroup(groupCode) ? MAX_AWARDS_OPTIONS : MAX_POLL_OPTIONS;

/** The Monos room is the poll group with this title. Hosts in the worker's
 * POLLS_MONOS_ADMINS secret can only reach that group. */
export const MONOS_ROOM_TITLE = 'Monos 🦧 · Mono del año 2026';
