CREATE TABLE IF NOT EXISTS questions (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  ts        TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  question  TEXT    NOT NULL,
  answer    TEXT,
  status    TEXT    NOT NULL,      -- answered | waking_timeout | error
  country   TEXT,
  ms        INTEGER                -- time from request to the end of the answer
);
CREATE INDEX IF NOT EXISTS questions_ts ON questions (ts DESC);
