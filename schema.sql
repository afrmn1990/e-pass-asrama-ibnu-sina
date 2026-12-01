PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS users (
 id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE,
 display_name TEXT NOT NULL, password_hash TEXT NOT NULL,
 role TEXT NOT NULL CHECK(role IN ('student','warden','admin')),
 active INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS outing_requests (
 id TEXT PRIMARY KEY, student_id TEXT NOT NULL REFERENCES users(id),
 destination TEXT NOT NULL, purpose TEXT NOT NULL, leave_at TEXT NOT NULL,
 return_by TEXT NOT NULL, guardian_contact TEXT,
 status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','completed')),
 warden_id TEXT REFERENCES users(id), warden_note TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, reviewed_at TEXT
);
CREATE TABLE IF NOT EXISTS movement_logs (
 id TEXT PRIMARY KEY, request_id TEXT NOT NULL REFERENCES outing_requests(id),
 action TEXT NOT NULL CHECK(action IN ('check_out','check_in')),
 recorded_by TEXT NOT NULL REFERENCES users(id), recorded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, note TEXT
);
CREATE TABLE IF NOT EXISTS audit_logs (
 id TEXT PRIMARY KEY, actor_id TEXT REFERENCES users(id), action TEXT NOT NULL,
 entity_type TEXT NOT NULL, entity_id TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_requests_student ON outing_requests(student_id);
CREATE INDEX IF NOT EXISTS idx_requests_status ON outing_requests(status);
CREATE INDEX IF NOT EXISTS idx_movement_request ON movement_logs(request_id, recorded_at);
