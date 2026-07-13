-- netlify/database/migrations/20260713000000_create_worldcup_leaderboard.sql
CREATE TABLE worldcup_leaderboard (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    score INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
