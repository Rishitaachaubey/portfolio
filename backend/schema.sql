-- ─────────────────────────────────────────────────────────────────────────────
-- Rishita Chaubey Portfolio — PostgreSQL Schema
-- Run this once on your PostgreSQL instance to set up the database.
-- ─────────────────────────────────────────────────────────────────────────────

-- Create the database (run as superuser if needed)
-- CREATE DATABASE portfolio_db;

-- Connect to the database then run the rest:
-- \c portfolio_db

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(255)              NOT NULL,
  email      VARCHAR(255)              NOT NULL,
  subject    VARCHAR(500)              DEFAULT '',
  message    TEXT                      NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE  DEFAULT NOW()
);

-- Index for fast email lookups
CREATE INDEX IF NOT EXISTS idx_contact_email ON contact_messages(email);
CREATE INDEX IF NOT EXISTS idx_contact_created ON contact_messages(created_at DESC);

-- ─────────────────────────────────────────────────────────────────────────────
-- Sample query — view all messages ordered by newest first
-- SELECT * FROM contact_messages ORDER BY created_at DESC;
-- ─────────────────────────────────────────────────────────────────────────────
