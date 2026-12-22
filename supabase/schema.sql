-- =============================================================================
-- ZeroBill.dev (OpenJugaad.dev) — PostgreSQL Schema for Supabase Free Tier
-- Author: Muneer Ali (@muneer.exec | github.com/Muneerali199)
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Core Tools Table (both paid SaaS anchors & verified FOSS replacements)
CREATE TABLE IF NOT EXISTS tools (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL CHECK (
    category IN (
      'AI', 'Agents & Code', 'DevTools', 'Database', 'Cloud', 'Monitoring',
      'CI/CD & Git', 'Security & VPN', 'Automation', 'Testing', 'Analytics',
      'Productivity', 'CMS & Docs', 'Email & Comms', 'Video & Audio',
      'Design & 3D', 'Commerce & Billing', 'Backup & Sync'
    )
  ),
  is_paid_saas BOOLEAN NOT NULL DEFAULT FALSE,
  monthly_cost_inr INTEGER NOT NULL DEFAULT 0,
  replaces_tool_id UUID REFERENCES tools(id) ON DELETE SET NULL,

  -- Honesty & Ecosystem Metadata
  github_url TEXT,
  website_url TEXT,
  github_stars INTEGER NOT NULL DEFAULT 0,
  open_issues INTEGER NOT NULL DEFAULT 0,
  last_commit_at TIMESTAMPTZ,
  license_type TEXT NOT NULL DEFAULT 'MIT', -- 'MIT', 'Apache-2.0', 'BSD-3-Clause', 'AGPL-3.0', 'GPL-3.0', 'MPL-2.0', 'Sustainable Use', 'Source-Available'
  license_tier TEXT NOT NULL DEFAULT 'true-oss' CHECK (
    license_tier IN ('true-oss', 'copyleft', 'source-available')
  ),
  license_note TEXT,
  is_china_oss BOOLEAN NOT NULL DEFAULT FALSE,
  origin_region TEXT NOT NULL DEFAULT 'Global OSS',
  china_vault_note TEXT,

  -- Hardware Match ("Can My Laptop Run It?")
  min_ram_gb INTEGER NOT NULL DEFAULT 4, -- 4, 8, 16, 32
  storage_gb NUMERIC(5,1) NOT NULL DEFAULT 1.0,
  gpu_required BOOLEAN NOT NULL DEFAULT FALSE,
  mac_silicon_native BOOLEAN NOT NULL DEFAULT TRUE,
  tested_hardware TEXT[] NOT NULL DEFAULT ARRAY['Windows i5 / 8GB', 'MacBook Air M1 / 8GB'],
  self_host_cost_note TEXT NOT NULL DEFAULT '₹0 on localhost',

  -- Quick Setup & 1-Click Stack Export
  install_command TEXT NOT NULL DEFAULT '',
  english_setup_steps TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  docker_service_name TEXT,
  docker_service_snippet TEXT,
  docker_env_example TEXT,
  docker_port INTEGER,

  -- Metadata
  featured_in_hero BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tools_category ON tools (category);
CREATE INDEX IF NOT EXISTS idx_tools_is_paid ON tools (is_paid_saas);
CREATE INDEX IF NOT EXISTS idx_tools_china_oss ON tools (is_china_oss);
CREATE INDEX IF NOT EXISTS idx_tools_min_ram ON tools (min_ram_gb);
CREATE INDEX IF NOT EXISTS idx_tools_license_tier ON tools (license_tier);
CREATE INDEX IF NOT EXISTS idx_tools_replaces ON tools (replaces_tool_id);

-- 2. Bounty / Clone Finder Table (Community SaaS Swap Requests)
CREATE TABLE IF NOT EXISTS clone_bounties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  paid_tool_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'DevTools',
  monthly_cost_inr INTEGER NOT NULL DEFAULT 0,
  reason TEXT NOT NULL,
  requested_by TEXT NOT NULL DEFAULT 'anon',
  max_ram_preference INTEGER NOT NULL DEFAULT 8,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'researching', 'shipped')),
  votes INTEGER NOT NULL DEFAULT 1,
  matched_tool_slug TEXT REFERENCES tools(slug) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bounties_votes ON clone_bounties (votes DESC);
CREATE INDEX IF NOT EXISTS idx_bounties_status ON clone_bounties (status);

-- 3. Auto-update updated_at trigger
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_tools_updated_at ON tools;
CREATE TRIGGER trg_tools_updated_at
  BEFORE UPDATE ON tools
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- 4. Row Level Security (Free-Tier Safe Public Read)
ALTER TABLE tools ENABLE ROW LEVEL SECURITY;
ALTER TABLE clone_bounties ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read tools" ON tools;
CREATE POLICY "Public read tools"
  ON tools FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public read bounties" ON clone_bounties;
CREATE POLICY "Public read bounties"
  ON clone_bounties FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Public submit bounty" ON clone_bounties;
CREATE POLICY "Public submit bounty"
  ON clone_bounties FOR INSERT
  WITH CHECK (char_length(paid_tool_name) BETWEEN 2 AND 80 AND monthly_cost_inr >= 0 AND monthly_cost_inr <= 200000);

-- 5. RPC for safe atomic upvote
CREATE OR REPLACE FUNCTION upvote_bounty(bounty_id UUID)
RETURNS INTEGER AS $$
DECLARE
  new_votes INTEGER;
BEGIN
  UPDATE clone_bounties
  SET votes = votes + 1
  WHERE id = bounty_id
  RETURNING votes INTO new_votes;
  RETURN new_votes;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 6. Useful View: Live Savings Summary
CREATE OR REPLACE VIEW v_saas_savings_pairs AS
SELECT
  oss.id AS oss_id,
  oss.slug AS oss_slug,
  oss.name AS oss_name,
  oss.license_type,
  oss.license_tier,
  oss.is_china_oss,
  oss.min_ram_gb,
  oss.gpu_required,
  oss.github_stars,
  oss.last_commit_at,
  paid.name AS replaces_name,
  paid.monthly_cost_inr,
  paid.monthly_cost_inr * 12 AS annual_savings_inr
FROM tools oss
JOIN tools paid ON oss.replaces_tool_id = paid.id
WHERE oss.is_paid_saas = FALSE AND paid.is_paid_saas = TRUE
ORDER BY paid.monthly_cost_inr DESC;

-- 7. Community Projects Showcase (login required to add)
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 3 AND 60),
  tagline TEXT NOT NULL CHECK (char_length(tagline) BETWEEN 10 AND 160),
  repo_url TEXT,
  live_url TEXT,
  stack TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  author_name TEXT NOT NULL,
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects (created_at DESC);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read projects" ON projects;
CREATE POLICY "Public read projects"
  ON projects FOR SELECT
  USING (true);

DROP POLICY IF EXISTS "Users insert own projects" ON projects;
CREATE POLICY "Users insert own projects"
  ON projects FOR INSERT
  WITH CHECK (auth.uid() = owner_id);

DROP POLICY IF EXISTS "Users delete own projects" ON projects;
CREATE POLICY "Users delete own projects"
  ON projects FOR DELETE
  USING (auth.uid() = owner_id);

-- 8. Indexes for high-traffic project feed + tag filtering
CREATE INDEX IF NOT EXISTS idx_projects_owner_id ON projects (owner_id);
CREATE INDEX IF NOT EXISTS idx_projects_stack_gin ON projects USING GIN (stack);
