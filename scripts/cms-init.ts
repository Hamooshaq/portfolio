import { readFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { Pool } from "pg";
import { portfolioProjects } from "../config/portfolio";
import { projectSchema } from "../lib/cms/model";
async function main() {
  if (!process.env.PORTFOLIO_DATABASE_URL)
    throw new Error("Set the dedicated PORTFOLIO_DATABASE_URL.");
  const pool = new Pool({
    connectionString: process.env.PORTFOLIO_DATABASE_URL,
  });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(await readFile("db/portfolio.sql", "utf8"));
    for (const [position, p] of portfolioProjects.entries()) {
      const content = projectSchema.parse({ ...p, visibility: "published" });
      await client.query(
        "INSERT INTO portfolio.projects(id,slug,visibility,position,content) VALUES($1,$2,$3,$4,$5) ON CONFLICT (slug) DO NOTHING",
        [randomUUID(), p.slug, "published", position, content],
      );
    }
    await client.query("COMMIT");
    console.log("Portfolio schema initialized; existing projects preserved.");
  } catch {
    await client.query("ROLLBACK");
    throw new Error("Initialization failed; transaction rolled back.");
  } finally {
    client.release();
    await pool.end();
  }
}
void main();
