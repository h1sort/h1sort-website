// Shared by the polls API (worker/index.ts) and the poll pages, so the
// option cap is one number. The database has no upper bound on positions
// since migrations/0010_poll_options_no_position_cap.sql: change it here.
export const MAX_POLL_OPTIONS = 30;

// Ranked ballots stay capped by the database: polls.rank_size and
// poll_vote_ranks.rank are CHECK (BETWEEN 1 AND 8).
export const MAX_RANK_SIZE = 8;
