-- Explicit owner-approved CV uploads share the 50 MB transactional media budget.
CREATE TABLE IF NOT EXISTS portfolio.documents (id uuid PRIMARY KEY, body bytea NOT NULL CHECK(octet_length(body)<=2000000), active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now());
CREATE UNIQUE INDEX IF NOT EXISTS one_active_cv ON portfolio.documents(active) WHERE active;
DROP TRIGGER IF EXISTS document_budget_guard ON portfolio.documents;
CREATE TRIGGER document_budget_guard BEFORE INSERT OR DELETE ON portfolio.documents FOR EACH ROW EXECUTE FUNCTION portfolio.enforce_media_budget();
