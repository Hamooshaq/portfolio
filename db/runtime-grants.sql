-- Run as the migration owner ONLY in the dedicated portfolio database.
-- First create a login role named portfolio_app using the provider's secure console.
-- Configure PORTFOLIO_DATABASE_URL with that role, never the migration owner's credential.
GRANT USAGE ON SCHEMA portfolio TO portfolio_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON portfolio.projects, portfolio.sessions, portfolio.rate_limits TO portfolio_app;
GRANT SELECT, INSERT, DELETE ON portfolio.media TO portfolio_app;
GRANT SELECT, UPDATE ON portfolio.media_budget TO portfolio_app;
GRANT EXECUTE ON FUNCTION portfolio.enforce_media_budget() TO portfolio_app;
-- No CREATE, ALTER, DROP, ownership, superuser or access to other application databases.

GRANT SELECT, INSERT, UPDATE ON portfolio.settings TO portfolio_app;
GRANT SELECT, INSERT ON portfolio.project_backups TO portfolio_app;
GRANT SELECT, INSERT, UPDATE ON portfolio.documents TO portfolio_app;
