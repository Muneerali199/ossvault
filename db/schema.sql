-- ZeroBill.dev — Neon Postgres schema (idempotent)
-- Users, sessions and the community projects showcase.

CREATE TABLE IF NOT EXISTS zb_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(name) BETWEEN 2 AND 60),
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS zb_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES zb_users(id) ON DELETE CASCADE,
  token_hash TEXT NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_zb_sessions_user_id ON zb_sessions (user_id);
CREATE INDEX IF NOT EXISTS idx_zb_sessions_expires_at ON zb_sessions (expires_at);

CREATE TABLE IF NOT EXISTS zb_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 3 AND 60),
  tagline TEXT NOT NULL CHECK (char_length(tagline) BETWEEN 10 AND 160),
  repo_url TEXT,
  live_url TEXT,
  stack TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  author_name TEXT NOT NULL,
  owner_id UUID REFERENCES zb_users(id) ON DELETE CASCADE,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_zb_projects_created_at ON zb_projects (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_zb_projects_owner_id ON zb_projects (owner_id);
CREATE INDEX IF NOT EXISTS idx_zb_projects_stack_gin ON zb_projects USING GIN (stack);

INSERT INTO zb_projects (id, title, tagline, stack, author_name, owner_id, featured, created_at)
VALUES (
  '00000000-0000-4000-8000-000000000001',
  'ZeroBill.dev',
  'Finds free open-source swaps for paid developer tools, then exports your whole stack as one docker-compose file.',
  ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Neon Postgres'],
  'Muneer Ali',
  NULL,
  TRUE,
  '2026-12-21T10:00:00Z'
)
ON CONFLICT (id) DO NOTHING;
