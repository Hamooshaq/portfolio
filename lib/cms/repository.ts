import { missingTranslations } from "./model";
import { randomUUID } from "node:crypto";
import type { Database } from "./database";
import { CmsError, projectSchema, type ManagedProject } from "./model";
export class ProjectRepository {
  constructor(private db: Database) {}
  async list(publicOnly = false): Promise<ManagedProject[]> {
    const r = await this.db.query(
      "SELECT id,version,position,content FROM portfolio.projects " +
        (publicOnly ? "WHERE visibility='published' " : "") +
        "ORDER BY position, id",
    );
    return r.rows as unknown as ManagedProject[];
  }
  async save(input: unknown, id?: string, version?: number) {
    const content = projectSchema.parse(input);
    if (
      content.visibility === "published" &&
      missingTranslations(content).length
    )
      throw new CmsError(
        400,
        "Complete Indonesian content before publishing: " +
          missingTranslations(content).join(", "),
      );
    if (
      content.visibility === "published" &&
      (!content.image || !content.imageAlt || !content.role)
    )
      throw new CmsError(
        400,
        "Publishing needs a cover, alt text and your role.",
      );
    try {
      const r = id
        ? await this.db.query(
            "UPDATE portfolio.projects SET content=$1,slug=$2,visibility=$3,version=version+1,updated_at=now() WHERE id=$4 AND version=$5 RETURNING id,version,position,content",
            [content, content.slug, content.visibility, id, version],
          )
        : await this.db.query(
            "INSERT INTO portfolio.projects (id,slug,visibility,content,position) VALUES ($1,$2,$3,$4,(SELECT COALESCE(max(position),0)+1 FROM portfolio.projects)) RETURNING id,version,position,content",
            [randomUUID(), content.slug, content.visibility, content],
          );
      if (!r.rows[0])
        throw new CmsError(
          409,
          "This project changed in another tab. Reload before saving.",
        );
      return r.rows[0] as unknown as ManagedProject;
    } catch (e) {
      if ((e as { code?: string }).code === "23505")
        throw new CmsError(
          409,
          "This slug already exists. Choose a different slug.",
        );
      throw e;
    }
  }
  async remove(id: string, version: number) {
    const r = await this.db.query(
      "WITH removed AS (DELETE FROM portfolio.projects WHERE id=$1 AND version=$2 RETURNING id,content) INSERT INTO portfolio.project_backups(id,project_id,content) SELECT $3,id,content FROM removed RETURNING project_id AS id",
      [id, version, randomUUID()],
    );
    if (!r.rows.length)
      throw new CmsError(409, "Project changed. Reload before deleting.");
  }
  async reorder(ids: string[]) {
    if (new Set(ids).size !== ids.length)
      throw new CmsError(400, "Duplicate project IDs.");
    const r = await this.db.query(
      `WITH desired AS (SELECT id, ord FROM unnest($1::uuid[]) WITH ORDINALITY t(id,ord)), valid AS (SELECT count(*)=(SELECT count(*) FROM portfolio.projects) AND count(*)=$2 AS ok FROM portfolio.projects p JOIN desired d ON p.id=d.id) UPDATE portfolio.projects p SET position=d.ord, version=version+1 FROM desired d,valid v WHERE p.id=d.id AND v.ok RETURNING p.id`,
      [ids, ids.length],
    );
    if (r.rows.length !== ids.length)
      throw new CmsError(409, "Project list changed. Reload and try again.");
  }
}
