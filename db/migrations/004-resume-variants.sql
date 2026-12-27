ALTER TABLE portfolio.documents ADD COLUMN IF NOT EXISTS variant text NOT NULL DEFAULT 'portfolio' CHECK (variant IN ('portfolio','full-stack','ai-engineer'));
DROP INDEX IF EXISTS portfolio.one_active_cv;
CREATE UNIQUE INDEX IF NOT EXISTS one_active_cv_per_variant ON portfolio.documents(variant) WHERE active;
