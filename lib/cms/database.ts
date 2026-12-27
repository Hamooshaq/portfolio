import { Pool } from "pg";
import { CmsError } from "./model";
import { deploymentTarget } from "./deployment";
export interface Database {
  query<T extends Record<string, unknown> = Record<string, unknown>>(
    sql: string,
    params?: unknown[],
  ): Promise<{ rows: T[]; rowCount?: number | null }>;
}
let pool: Pool | undefined;
let local: Promise<Database> | undefined;
export function database(): Database {
  if (
    process.env.PORTFOLIO_LOCAL_TEST === "1" &&
    process.env.NODE_ENV !== "production"
  ) {
    local ??= import("./local-test-database").then((m) =>
      m.localTestDatabase(),
    );
    return { query: async (sql, params) => (await local!).query(sql, params) };
  }
  const preview = deploymentTarget() !== "production";
  const url = preview
    ? process.env.PORTFOLIO_PREVIEW_DATABASE_URL
    : process.env.PORTFOLIO_DATABASE_URL;
  if (preview && url && process.env.PORTFOLIO_DATABASE_URL) {
    const target = new URL(url),
      production = new URL(process.env.PORTFOLIO_DATABASE_URL);
    if (
      target.hostname.replace("-pooler", "") ===
        production.hostname.replace("-pooler", "") &&
      target.pathname === production.pathname
    )
      throw new CmsError(503, "Preview must use a separate database.");
  }
  if (!url) throw new CmsError(503, "Portfolio management is not configured.");
  if (
    process.env.NODE_ENV === "production" &&
    !/[?&]sslmode=verify-full(?:&|$)/.test(url)
  )
    throw new CmsError(503, "A verified database connection is required.");
  pool ??= new Pool({
    connectionString: url,
    max: 3,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 10000,
    query_timeout: 10000,
  });
  return pool as Database;
}
