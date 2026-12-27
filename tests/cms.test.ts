import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { scryptSync } from "node:crypto";
import { PGlite } from "@electric-sql/pglite";
import { ProjectRepository } from "../lib/cms/repository";
import { projectSchema } from "../lib/cms/model";
import {
  checkOrigin,
  login,
  requireAdmin,
  throttle,
  verifyPassword,
  boundedBody,
} from "../lib/cms/security";
import { portfolioProjects } from "../config/portfolio";
import type { Database } from "../lib/cms/database";
async function setup() {
  const db = new PGlite();
  await db.exec(await readFile("db/portfolio.sql", "utf8"));
  return db;
}
const sample = () =>
  projectSchema.parse({ ...portfolioProjects[0], visibility: "draft" });
test("draft isolation, publish, unpublish, archive, optimistic concurrency and delete", async () => {
  const db = await setup();
  try {
    const repo = new ProjectRepository(db as unknown as Database);
    let p = await repo.save(sample());
    assert.equal((await repo.list(true)).length, 0);
    p = await repo.save(
      { ...p.content, visibility: "published" },
      p.id,
      p.version,
    );
    assert.equal((await repo.list(true)).length, 1);
    await assert.rejects(
      () => repo.save({ ...p.content, title: "stale" }, p.id, 1),
      /another tab/,
    );
    p = await repo.save({ ...p.content, visibility: "draft" }, p.id, p.version);
    assert.equal((await repo.list(true)).length, 0);
    p = await repo.save(
      { ...p.content, visibility: "archived" },
      p.id,
      p.version,
    );
    assert.equal((await repo.list(true)).length, 0);
    await repo.remove(p.id, p.version);
    assert.equal((await repo.list()).length, 0);
  } finally {
    await db.close();
  }
});
test("slug uniqueness, validation, publishing requirements, ordering", async () => {
  const db = await setup();
  try {
    const repo = new ProjectRepository(db as unknown as Database);
    const p = await repo.save(sample());
    await assert.rejects(() => repo.save(sample()), /slug already/);
    await assert.rejects(
      () =>
        repo.save({
          ...sample(),
          slug: "other",
          visibility: "published",
          image: "",
        }),
      /Publishing needs/,
    );
    assert.throws(() =>
      projectSchema.parse({ ...sample(), demo: "javascript:alert(1)" }),
    );
    assert.throws(() =>
      projectSchema.parse({
        ...sample(),
        image: "https://attacker.example/tracker.png",
      }),
    );
    const q = await repo.save({ ...sample(), slug: "second" });
    await repo.reorder([q.id, p.id]);
    assert.equal((await repo.list())[0].id, q.id);
    await assert.rejects(() => repo.reorder([p.id, p.id]), /Duplicate/);
    await assert.rejects(() => repo.reorder([p.id]), /list changed/);
  } finally {
    await db.close();
  }
});
test("authentication, session revocation, expired session and persistent rate limiting", async () => {
  const db = await setup();
  const previous = process.env.PORTFOLIO_ADMIN_HASH;
  try {
    const salt = "1234567890abcdef1234567890abcdef";
    process.env.PORTFOLIO_ADMIN_HASH = `${salt}:${scryptSync("test-only-password", salt, 64).toString("hex")}`;
    assert.equal(
      verifyPassword("wrong", process.env.PORTFOLIO_ADMIN_HASH),
      false,
    );
    await assert.rejects(
      () => requireAdmin(db as unknown as Database),
      /sign in/,
    );
    await assert.rejects(
      () => login(db as unknown as Database, "wrong"),
      /Invalid credentials/,
    );
    const token = await login(db as unknown as Database, "test-only-password");
    await requireAdmin(db as unknown as Database, token);
    process.env.PORTFOLIO_ADMIN_HASH += "changed";
    await assert.rejects(
      () => requireAdmin(db as unknown as Database, token),
      /expired/,
    );
    process.env.PORTFOLIO_ADMIN_HASH = previous;
    await throttle(db as unknown as Database, "test", 1);
    await assert.rejects(
      () => throttle(db as unknown as Database, "test", 1),
      /Too many/,
    );
  } finally {
    if (previous) process.env.PORTFOLIO_ADMIN_HASH = previous;
    else delete process.env.PORTFOLIO_ADMIN_HASH;
    await db.close();
  }
});
test("cross-origin and oversized request rejection; database failure never succeeds", async () => {
  process.env.PORTFOLIO_ORIGIN = "http://localhost:3000";
  assert.throws(
    () =>
      checkOrigin(
        new Request("http://localhost:3000", {
          headers: { origin: "https://evil.example" },
        }),
      ),
    /origin/,
  );
  checkOrigin(
    new Request("http://localhost:3000", {
      headers: { origin: "http://localhost:3000" },
    }),
  );
  await assert.rejects(
    () =>
      boundedBody(
        new Request("http://localhost:3000", {
          method: "POST",
          body: "123456",
        }),
        3,
      ),
    /too large/,
  );
  const repo = new ProjectRepository({
    query: async () => {
      throw new Error("unavailable");
    },
  });
  await assert.rejects(() => repo.list(true), /unavailable/);
  await assert.rejects(() => repo.save(sample()), /unavailable/);
});

test("media budget is enforced transactionally and decremented on removal", async () => {
  const db = await setup();
  try {
    await db.query("UPDATE portfolio.media_budget SET bytes=49999999");
    await assert.rejects(
      () =>
        db.query(
          "INSERT INTO portfolio.media(id,body,alt) VALUES ('11111111-1111-4111-8111-111111111111',$1,'test')",
          [new Uint8Array([1, 2])],
        ),
      /budget exceeded/,
    );
    assert.equal(
      (
        await db.query<{ bytes: number }>(
          "SELECT bytes FROM portfolio.media_budget",
        )
      ).rows[0].bytes,
      49999999,
    );
    await db.query("UPDATE portfolio.media_budget SET bytes=0");
    await db.query(
      "INSERT INTO portfolio.media(id,body,alt) VALUES ('11111111-1111-4111-8111-111111111111',$1,'test')",
      [new Uint8Array([1, 2])],
    );
    await db.query("DELETE FROM portfolio.media");
    assert.equal(
      (
        await db.query<{ bytes: number }>(
          "SELECT bytes FROM portfolio.media_budget",
        )
      ).rows[0].bytes,
      0,
    );
  } finally {
    await db.close();
  }
});

test("deletion preserves a recovery snapshot atomically", async () => {
  const db = await setup();
  try {
    const repo = new ProjectRepository(db as unknown as Database);
    const p = await repo.save(sample());
    await repo.remove(p.id, p.version);
    const backup = await db.query<{ content: unknown }>(
      "SELECT content FROM portfolio.project_backups WHERE project_id=$1",
      [p.id],
    );
    assert.deepEqual(backup.rows[0].content, p.content);
  } finally {
    await db.close();
  }
});

test("bilingual settings use optimistic concurrency and reject unsafe URLs", async () => {
  const { readSettings, saveSettings, defaultSettings } =
    await import("../lib/cms/settings");
  const db = await setup();
  try {
    const connection = db as unknown as Database;
    assert.equal((await readSettings(connection)).version, 0);
    const saved = await saveSettings(connection, defaultSettings, 0);
    assert.equal(saved.version, 1);
    await assert.rejects(
      () => saveSettings(connection, defaultSettings, 0),
      /another tab/,
    );
    await assert.rejects(() =>
      saveSettings(
        connection,
        { ...defaultSettings, githubUrl: "javascript:alert(1)" },
        1,
      ),
    );
    await saveSettings(
      connection,
      {
        ...defaultSettings,
        en: { ...defaultSettings.en, headline: "Updated public headline" },
      },
      1,
    );
    assert.equal(
      (await readSettings(connection)).content.en.headline,
      "Updated public headline",
    );
  } finally {
    await db.close();
  }
});

test("resume variants are independent and preserve previous versions within the shared storage budget", async () => {
  const db=await setup();
  try {
    const variants=["portfolio","full-stack","ai-engineer"];
    const ids=["00000000-0000-4000-8000-000000000001","00000000-0000-4000-8000-000000000002","00000000-0000-4000-8000-000000000003","00000000-0000-4000-8000-000000000004"];
    for (let i=0;i<3;i++) await db.query("INSERT INTO portfolio.documents(id,body,variant) VALUES($1,$2,$3)",[ids[i],new Uint8Array([1,2,3]),variants[i]]);
    await assert.rejects(()=>db.query("INSERT INTO portfolio.documents(id,body,variant) VALUES($1,$2,'portfolio')",[ids[3],new Uint8Array([1])]),/unique|duplicate/i);
    await db.query("WITH previous AS (UPDATE portfolio.documents SET active=false WHERE active=true AND variant=$3 RETURNING id) INSERT INTO portfolio.documents(id,body,active,variant) SELECT $1,$2,true,$3 FROM (SELECT count(*) FROM previous) old",[ids[3],new Uint8Array([1,2]),"portfolio"]);
    assert.equal((await db.query("SELECT variant FROM portfolio.documents WHERE active")).rows.length,3);
    assert.equal((await db.query("SELECT id FROM portfolio.documents WHERE NOT active")).rows.length,1);
    assert.equal(Number((await db.query<{bytes:number}>("SELECT bytes FROM portfolio.media_budget")).rows[0].bytes),11);
  }finally{await db.close();}
});

test("profile and bilingual resume defaults migrate legacy settings and reject nonexistent portraits", async()=>{
  const {defaultSettings,settingsSchema,saveSettings}=await import("../lib/cms/settings");
  const {portraitUrl: _portrait,resume: _resume,...legacy}=defaultSettings;
  assert.ok(_portrait && _resume);
  const parsed=settingsSchema.parse(legacy);
  assert.equal(parsed.portraitUrl,defaultSettings.portraitUrl);
  assert.equal(parsed.resume.en.experience.length,2);
  assert.throws(()=>settingsSchema.parse({...parsed,portraitUrl:"https://example.com/photo.jpg"}));
  const db=await setup();
  try{
    await assert.rejects(()=>saveSettings(db as unknown as Database,{...parsed,portraitUrl:"/api/cms/media/00000000-0000-4000-8000-000000000001"},0),/does not exist/);
    const saved=await saveSettings(db as unknown as Database,{...parsed,resume:{...parsed.resume,en:{...parsed.resume.en,role:"Full-Stack Engineer"}}},0);
    assert.equal(saved.content.resume.en.role,"Full-Stack Engineer");
  }finally{await db.close();}
});
