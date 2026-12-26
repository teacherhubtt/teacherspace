-- Standard 1 learner progress, separate from teacher professional-learning courses.
CREATE TABLE IF NOT EXISTS standard1_progress (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_id TEXT NOT NULL CHECK(subject_id IN ('ela','math','science','social','spanish','agri','pe','vapa','vcce')),
  lesson_id TEXT NOT NULL,
  completed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, subject_id, lesson_id)
);
CREATE INDEX IF NOT EXISTS idx_standard1_progress_user ON standard1_progress(user_id, updated_at);
