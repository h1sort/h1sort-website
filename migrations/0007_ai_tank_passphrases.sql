-- AI Tank: judges can also sign in by typing a short passphrase (three
-- Spanish words, e.g. coral-faro-nube) instead of scanning their personal
-- link. Stored normalized (lowercase, no accents, words joined by '-'),
-- unique across events because the login form does not ask for the event.
-- NULL for judges created before this migration until their link is rotated.
ALTER TABLE tank_judges ADD COLUMN passphrase TEXT;

CREATE UNIQUE INDEX idx_tank_judges_passphrase ON tank_judges (passphrase);
