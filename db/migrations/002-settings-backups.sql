-- Additive migration. Apply to the isolated preview database first.
CREATE TABLE IF NOT EXISTS portfolio.settings (singleton boolean PRIMARY KEY DEFAULT true CHECK(singleton), content jsonb NOT NULL, version integer NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS portfolio.project_backups (id uuid PRIMARY KEY, project_id uuid NOT NULL, content jsonb NOT NULL, saved_at timestamptz NOT NULL DEFAULT now());
