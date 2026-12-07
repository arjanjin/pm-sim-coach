// SQLite storage. Result tables are append-only: triggers abort any UPDATE or DELETE,
// so a recorded score cannot be changed through the app or by a bug in it.
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new Database(path.join(DATA_DIR, 'pmsim.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
CREATE TABLE IF NOT EXISTS students (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL DEFAULT '',
  section TEXT NOT NULL DEFAULT '',
  pin_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS micro_attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id TEXT NOT NULL REFERENCES students(id),
  unit_id TEXT NOT NULL,
  retrieval_score REAL NOT NULL,
  retrieval_max REAL NOT NULL,
  apply_pass INTEGER NOT NULL,
  answers_json TEXT NOT NULL,
  ip TEXT, user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS rp_sessions (
  id TEXT PRIMARY KEY,
  student_id TEXT NOT NULL REFERENCES students(id),
  scenario_id TEXT NOT NULL,
  started_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);

CREATE TABLE IF NOT EXISTS rp_steps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL REFERENCES rp_sessions(id),
  round_index INTEGER NOT NULL,
  option_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE(session_id, round_index)
);

CREATE TABLE IF NOT EXISTS rp_results (
  session_id TEXT PRIMARY KEY REFERENCES rp_sessions(id),
  student_id TEXT NOT NULL,
  scenario_id TEXT NOT NULL,
  c1 REAL, c2 REAL, c3 REAL, c4 REAL, c5 REAL,
  total REAL NOT NULL,
  penalties TEXT NOT NULL,
  ka_missed TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
`);

for (const t of ['micro_attempts', 'rp_sessions', 'rp_steps', 'rp_results']) {
  db.exec(`
    CREATE TRIGGER IF NOT EXISTS ${t}_no_update BEFORE UPDATE ON ${t}
      BEGIN SELECT RAISE(ABORT, '${t} is append-only'); END;
    CREATE TRIGGER IF NOT EXISTS ${t}_no_delete BEFORE DELETE ON ${t}
      BEGIN SELECT RAISE(ABORT, '${t} is append-only'); END;
  `);
}

module.exports = db;
