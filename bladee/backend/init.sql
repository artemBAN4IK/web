CREATE DATABASE notes;

CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    title VARCHAR(50) NOT NULL,
    description JSONB,
    date DATE NOT NULL,
    created_at DATE DEFAULT now()
);

ALTER TABLE notes ADD COLUMN IF NOT EXISTS created_time TIME;
