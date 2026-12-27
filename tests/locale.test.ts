import test from "node:test";
import assert from "node:assert/strict";
import { localePath } from "../lib/i18n/shared";
import { localizeProject } from "../lib/i18n/project";
import { portfolioProjects } from "../config/portfolio";
import { projectSchema, missingTranslations } from "../lib/cms/model";
import { ProjectRepository } from "../lib/cms/repository";
import { approvedResumeUrl } from "../lib/cms/public";
test("locale paths preserve root, nested URLs, anchors and external links", () => {
  assert.equal(localePath("/", "id"), "/id");
  assert.equal(localePath("/id/work/forma", "en"), "/work/forma");
  assert.equal(localePath("/#contact", "id"), "/id/#contact");
  assert.equal(localePath("https://example.com", "id"), "https://example.com");
  assert.equal(localePath("/api/cms/projects", "id"), "/api/cms/projects");
});
test("all published seed projects have complete Indonesian content", () => {
  for (const p of portfolioProjects) {
    const content = projectSchema.parse(p);
    assert.deepEqual(missingTranslations(content), [], p.slug);
    const id = localizeProject(p, "id");
    assert.notEqual(id.summary, p.summary, p.slug);
    assert.equal(id.slug, p.slug);
    assert.equal(id.demo, p.demo);
  }
});
test("publishing incomplete translation is rejected before a database mutation", async () => {
  let queries = 0;
  const repo = new ProjectRepository({
    query: async () => {
      queries++;
      return { rows: [] };
    },
  });
  await assert.rejects(
    () =>
      repo.save({
        ...portfolioProjects[0],
        translations: undefined,
        visibility: "published",
      }),
    /Indonesian/,
  );
  assert.equal(queries, 0);
});
test("partial draft translations have a visible-content fallback", () => {
  const p = {
    ...portfolioProjects[0],
    translations: { id: { summary: "Ringkasan dalam bahasa Indonesia" } },
  };
  assert.equal(
    localizeProject(p, "id").summary,
    "Ringkasan dalam bahasa Indonesia",
  );
  assert.equal(localizeProject(p, "id").problem, p.problem);
});
test("Kopi Rute is retained as source history but absent from public seeds", () => {
  assert.equal(
    portfolioProjects.some((p) => p.slug === "kopi-rute"),
    false,
  );
  assert.equal(portfolioProjects.filter((p) => p.featured).length, 4);
});


test("managed preview without a preview database uses the bundled CV", async () => {
  const keys = ["VERCEL_ENV", "PORTFOLIO_CONTENT_MODE", "PORTFOLIO_PREVIEW_DATABASE_URL"] as const;
  const previous = keys.map((key) => process.env[key]);
  try {
    process.env.VERCEL_ENV = "preview";
    process.env.PORTFOLIO_CONTENT_MODE = "managed";
    delete process.env.PORTFOLIO_PREVIEW_DATABASE_URL;
    assert.equal(await approvedResumeUrl(), "/resume-mohammad.pdf");
  } finally {
    keys.forEach((key, i) => {
      if (previous[i] === undefined) delete process.env[key];
      else process.env[key] = previous[i];
    });
  }
});
