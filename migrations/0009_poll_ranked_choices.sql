-- Ranked-choice questions ("rank your top 3"). Additive only, so it is safe
-- to apply while older code is live:
--   * polls.rank_size: how many places a voter ranks. 1 = a normal
--     single-choice question (every existing row).
--   * A ranked ballot is still ONE poll_votes row per voter (option_id = the
--     voter's 1st place), so UNIQUE (poll_id, voter_hash) keeps enforcing one
--     ballot per browser; poll_vote_ranks holds every place on that ballot.
--   * Scoring (in worker code): place r of N earns N + 1 - r points
--     (top 3: 3 / 2 / 1); ties break on 1st-place votes.

ALTER TABLE polls ADD COLUMN rank_size INTEGER NOT NULL DEFAULT 1 CHECK (rank_size BETWEEN 1 AND 8);

CREATE TABLE poll_vote_ranks (
  vote_id TEXT NOT NULL REFERENCES poll_votes(id) ON DELETE CASCADE,
  poll_id TEXT NOT NULL,
  option_id TEXT NOT NULL,
  rank INTEGER NOT NULL CHECK (rank BETWEEN 1 AND 8),
  PRIMARY KEY (vote_id, rank),
  UNIQUE (vote_id, option_id),
  FOREIGN KEY (poll_id, option_id) REFERENCES poll_options(poll_id, id) ON DELETE CASCADE
);

CREATE INDEX idx_poll_vote_ranks_poll_option
  ON poll_vote_ranks (poll_id, option_id, rank);
