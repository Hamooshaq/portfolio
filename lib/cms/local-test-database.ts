// Explicit development-only PostgreSQL-compatible fixture; never a serverless storage fallback.
import { PGlite } from "@electric-sql/pglite";
import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { portfolioProjects } from "@/config/portfolio";
import { projectSchema } from "./model";
import type { Database } from "./database";
export async function localTestDatabase(): Promise<Database> {
  if (process.env.NODE_ENV === "production")
    throw new Error("Local test storage is prohibited in production.");
  const db = new PGlite(process.env.PORTFOLIO_TEST_DATA_DIR || ".cms-test");
  await db.exec(await readFile("db/portfolio.sql", "utf8"));
  for (const [i, p] of portfolioProjects.entries())
    await db.query(
      "INSERT INTO portfolio.projects(id,slug,visibility,position,content) VALUES($1,$2,$3,$4,$5) ON CONFLICT(slug) DO NOTHING",
      [
        randomUUID(),
        p.slug,
        "published",
        i,
        projectSchema.parse({ ...p, visibility: "published" }),
      ],
    );
  return db as unknown as Database;
}
