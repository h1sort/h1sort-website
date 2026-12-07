-- Audiobook: paste a text, listen to it read aloud. A book is split into
-- chunks of a few sentences; each chunk is synthesized on first play through
-- OpenRouter's text-to-speech endpoint and kept in the h1sort-audiobook R2
-- bucket at books/<book_id>/<idx>.mp3, so replays never pay again. The model
-- and voice are stored per book so later chunks keep the same voice even if
-- the Worker's defaults change.
PRAGMA foreign_keys = ON;

CREATE TABLE audiobooks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
  model TEXT NOT NULL,
  voice TEXT NOT NULL,
  char_count INTEGER NOT NULL,
  chunk_count INTEGER NOT NULL,
  created_by TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE audiobook_chunks (
  book_id TEXT NOT NULL REFERENCES audiobooks(id) ON DELETE CASCADE,
  idx INTEGER NOT NULL,
  text TEXT NOT NULL,
  -- Set once the chunk's audio is in R2.
  bytes INTEGER,
  -- Seconds, reported by the player after it first loads the audio.
  duration REAL,
  PRIMARY KEY (book_id, idx)
);

CREATE INDEX audiobooks_created_at ON audiobooks (created_at DESC);
