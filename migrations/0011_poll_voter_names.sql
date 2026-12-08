-- Voters register a free-text name before voting, and the host can see
-- which name cast each vote, ranked ballot or text answer. Additive only
-- (safe to apply while older code is live): the name is copied onto each
-- row when it is written, so a later rename never rewrites past votes.
-- Rows from before this migration keep voter_name NULL ("Sin nombre").

ALTER TABLE poll_votes ADD COLUMN voter_name TEXT
  CHECK (voter_name IS NULL OR length(voter_name) BETWEEN 1 AND 60);
ALTER TABLE poll_text_answers ADD COLUMN voter_name TEXT
  CHECK (voter_name IS NULL OR length(voter_name) BETWEEN 1 AND 60);

-- Host-granted bonus points on an option (e.g. compensation for an option
-- added after voting started). Ranked questions add it to the option's
-- points; it is shown as a separate number to admins and on the reveal.
ALTER TABLE poll_options ADD COLUMN bonus_points INTEGER NOT NULL DEFAULT 0
  CHECK (bonus_points BETWEEN 0 AND 1000);
