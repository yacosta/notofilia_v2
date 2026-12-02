CREATE TABLE IF NOT EXISTS consent_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  visitor_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  necessary INTEGER NOT NULL DEFAULT 1 CHECK (necessary = 1),
  analytics INTEGER NOT NULL CHECK (analytics IN (0, 1)),
  advertising INTEGER NOT NULL CHECK (advertising IN (0, 1)),
  config_version INTEGER NOT NULL,
  language TEXT NOT NULL CHECK (language IN ('es', 'en')),
  source TEXT NOT NULL CHECK (source IN ('banner', 'gpc'))
);

CREATE INDEX IF NOT EXISTS idx_consent_events_created
  ON consent_events (created_at DESC);
