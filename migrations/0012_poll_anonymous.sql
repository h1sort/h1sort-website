-- Anonymous questions: votes and text answers need no voter name and store
-- none (voter_name stays NULL); admins see counts only, never who voted
-- what. Additive, so it is safe to apply while older code is live.
-- Awards rooms (AWARDS_GROUP_CODES) are always anonymous, whatever this says.
ALTER TABLE polls ADD COLUMN anonymous INTEGER NOT NULL DEFAULT 0 CHECK (anonymous IN (0, 1));
