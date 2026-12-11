
CREATE TABLE IF NOT EXISTS speaking_sessions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    user_id BIGINT NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,

    topic_title VARCHAR(255) NOT NULL,
    category VARCHAR(100),

    transcript TEXT NOT NULL,

    word_count INTEGER NOT NULL DEFAULT 0,
    sentence_count INTEGER NOT NULL DEFAULT 0,
    duration_seconds INTEGER NOT NULL DEFAULT 0,

    audio_path TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT speaking_sessions_word_count_check
        CHECK (word_count >= 0),

    CONSTRAINT speaking_sessions_sentence_count_check
        CHECK (sentence_count >= 0),

    CONSTRAINT speaking_sessions_duration_check
        CHECK (duration_seconds >= 0)
);

CREATE INDEX IF NOT EXISTS idx_speaking_sessions_user_created
ON speaking_sessions (user_id, created_at DESC);
