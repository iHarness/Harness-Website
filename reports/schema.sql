CREATE TABLE IF NOT EXISTS reports (
 id TEXT PRIMARY KEY,
 created INTEGER NOT NULL,
 platform TEXT NOT NULL,
 version TEXT NOT NULL,
 title TEXT NOT NULL,
 details TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS reports_created ON reports(created DESC);
