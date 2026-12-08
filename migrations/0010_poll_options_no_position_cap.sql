-- Lift the 8-option cap on choice questions. The upper bound now lives in
-- code (MAX_POLL_OPTIONS in src/lib/poll-limits.ts), so changing it never
-- needs another migration. SQLite cannot alter a CHECK in place, so
-- poll_options is rebuilt with CHECK (position >= 0).
--
-- Data loss guard: poll_votes and poll_vote_ranks reference poll_options
-- with ON DELETE CASCADE. On D1, PRAGMA foreign_keys = OFF is ignored and
-- defer_foreign_keys only defers the *checks*: DROP TABLE poll_options still
-- runs an implicit DELETE whose CASCADE wipes every vote and ranked place.
-- So the children are copied aside first and restored after the rename.
-- (Plain tables, not TEMPORARY: D1 rejects temp tables in migrations.)

PRAGMA defer_foreign_keys = on;

CREATE TABLE poll_votes_bak AS SELECT * FROM poll_votes;
CREATE TABLE poll_vote_ranks_bak AS SELECT * FROM poll_vote_ranks;

CREATE TABLE poll_options_new (
  id TEXT PRIMARY KEY,
  poll_id TEXT NOT NULL REFERENCES polls(id) ON DELETE CASCADE,
  label TEXT NOT NULL CHECK (length(label) BETWEEN 1 AND 120),
  position INTEGER NOT NULL CHECK (position >= 0),
  UNIQUE (poll_id, id),
  UNIQUE (poll_id, position),
  UNIQUE (poll_id, label COLLATE NOCASE)
);

INSERT INTO poll_options_new (id, poll_id, label, position)
  SELECT id, poll_id, label, position FROM poll_options;

DROP TABLE poll_options;
ALTER TABLE poll_options_new RENAME TO poll_options;

CREATE INDEX idx_poll_options_poll_position
  ON poll_options (poll_id, position);

-- Parents first: poll_vote_ranks.vote_id references poll_votes(id).
INSERT OR IGNORE INTO poll_votes (id, poll_id, option_id, voter_hash, created_at)
  SELECT id, poll_id, option_id, voter_hash, created_at FROM poll_votes_bak;
INSERT OR IGNORE INTO poll_vote_ranks (vote_id, poll_id, option_id, rank)
  SELECT vote_id, poll_id, option_id, rank FROM poll_vote_ranks_bak;

DROP TABLE poll_votes_bak;
DROP TABLE poll_vote_ranks_bak;

PRAGMA defer_foreign_keys = off;
