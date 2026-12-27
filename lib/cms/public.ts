import { portfolioProjects, type PortfolioProject } from "@/config/portfolio";
import { database } from "./database";
import { ProjectRepository } from "./repository";
import { isPreviewDeployment } from "./deployment";
export async function publishedProjects(): Promise<PortfolioProject[]> {
  // Static mode is explicit. Once managed mode is enabled, outages never resurrect unpublished seed content.
  if (
    isPreviewDeployment() &&
    !process.env.PORTFOLIO_PREVIEW_DATABASE_URL
  )
    return portfolioProjects;
  if (process.env.PORTFOLIO_CONTENT_MODE !== "managed")
    return portfolioProjects;
  const projects = await new ProjectRepository(database()).list(true);
  return projects
    .map((p) => p.content)
    .filter((p) => p.slug !== "kopi-rute")
    .sort((a, b) => Number(b.featured) - Number(a.featured));
}

export async function publishedSettings() {
  const { defaultSettings, readSettings } = await import("./settings");
  if (
    process.env.PORTFOLIO_CONTENT_MODE !== "managed" ||
    (isPreviewDeployment() &&
      !process.env.PORTFOLIO_PREVIEW_DATABASE_URL)
  )
    return defaultSettings;
  return (await readSettings(database())).content;
}

export async function approvedResumeUrl() {
  if (
    process.env.PORTFOLIO_CONTENT_MODE !== "managed" ||
    (isPreviewDeployment() &&
      !process.env.PORTFOLIO_PREVIEW_DATABASE_URL)
  ) return "/resume-mohammad.pdf";
  const result = await database().query("SELECT id FROM portfolio.documents WHERE active=true");
  return result.rows.length ? "/api/cms/cv" : "/resume-mohammad.pdf";
}
