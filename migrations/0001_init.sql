-- World leaderboard: one row per finished run. season changes when level layouts change, so old times never mix with new ones.
-- board: 0, 1, 2 = levels 1 to 3, 3 = the whole run. ms = time in milliseconds.
CREATE TABLE scores (
  id INTEGER PRIMARY KEY,
  season INTEGER NOT NULL,
  board INTEGER NOT NULL,
  tag TEXT NOT NULL,
  ms INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX scores_board ON scores (season, board, tag, ms);

-- Notes for Zayn, shown on the Chip in panel. hidden = 1 takes one down.
CREATE TABLE messages (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  hidden INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX messages_recent ON messages (hidden, created_at);

-- Rate limits. k is a one-way hash of the visitor's address, the kind of request and the hour; raw addresses are never stored.
CREATE TABLE hits (
  k TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  until INTEGER NOT NULL
);
