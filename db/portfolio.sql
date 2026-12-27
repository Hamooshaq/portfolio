CREATE SCHEMA IF NOT EXISTS portfolio;
CREATE TABLE IF NOT EXISTS portfolio.projects (
 id uuid PRIMARY KEY, slug text UNIQUE NOT NULL, visibility text NOT NULL CHECK (visibility IN ('draft','published','archived')),
 position integer NOT NULL DEFAULT 0, version integer NOT NULL DEFAULT 1, content jsonb NOT NULL,
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS portfolio.sessions (token_hash text PRIMARY KEY, expires_at timestamptz NOT NULL, credential_version text NOT NULL);
CREATE TABLE IF NOT EXISTS portfolio.rate_limits (key text PRIMARY KEY, count integer NOT NULL, expires_at timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS portfolio.media (id uuid PRIMARY KEY, body bytea NOT NULL, alt text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), CHECK (octet_length(body)<=2000000));
CREATE INDEX IF NOT EXISTS projects_visibility_position ON portfolio.projects (visibility,position);
-- Serialize media budget updates so concurrent uploads cannot exceed the cap.
CREATE TABLE IF NOT EXISTS portfolio.media_budget (singleton boolean PRIMARY KEY DEFAULT true CHECK(singleton), bytes bigint NOT NULL DEFAULT 0 CHECK(bytes BETWEEN 0 AND 50000000));
INSERT INTO portfolio.media_budget(singleton,bytes) SELECT true,COALESCE(sum(octet_length(body)),0) FROM portfolio.media ON CONFLICT(singleton) DO NOTHING;
CREATE OR REPLACE FUNCTION portfolio.enforce_media_budget() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
 IF TG_OP='INSERT' THEN
  UPDATE portfolio.media_budget SET bytes=bytes+octet_length(NEW.body) WHERE singleton AND bytes+octet_length(NEW.body)<=50000000;
  IF NOT FOUND THEN RAISE EXCEPTION 'Portfolio media budget exceeded' USING ERRCODE='P0001'; END IF;
  RETURN NEW;
 ELSIF TG_OP='DELETE' THEN
  UPDATE portfolio.media_budget SET bytes=bytes-octet_length(OLD.body) WHERE singleton;
  RETURN OLD;
 END IF;
 RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS media_budget_guard ON portfolio.media;
CREATE TRIGGER media_budget_guard BEFORE INSERT OR DELETE ON portfolio.media FOR EACH ROW EXECUTE FUNCTION portfolio.enforce_media_budget();

CREATE TABLE IF NOT EXISTS portfolio.settings (singleton boolean PRIMARY KEY DEFAULT true CHECK(singleton), content jsonb NOT NULL, version integer NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS portfolio.project_backups (id uuid PRIMARY KEY, project_id uuid NOT NULL, content jsonb NOT NULL, saved_at timestamptz NOT NULL DEFAULT now());
-- Explicit owner-approved CV uploads share the 50 MB transactional media budget.
CREATE TABLE IF NOT EXISTS portfolio.documents (id uuid PRIMARY KEY, body bytea NOT NULL CHECK(octet_length(body)<=2000000), active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE portfolio.documents ADD COLUMN IF NOT EXISTS variant text NOT NULL DEFAULT 'portfolio' CHECK (variant IN ('portfolio','full-stack','ai-engineer'));
DROP INDEX IF EXISTS portfolio.one_active_cv;
CREATE UNIQUE INDEX IF NOT EXISTS one_active_cv_per_variant ON portfolio.documents(variant) WHERE active;
DROP TRIGGER IF EXISTS document_budget_guard ON portfolio.documents;
CREATE TRIGGER document_budget_guard BEFORE INSERT OR DELETE ON portfolio.documents FOR EACH ROW EXECUTE FUNCTION portfolio.enforce_media_budget();
