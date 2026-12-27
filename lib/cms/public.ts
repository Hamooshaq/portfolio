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

export const bundledResumeUrls = {
  portfolio: "/resume-mohammad.pdf",
  "full-stack": "/resume-full-stack.pdf",
  "ai-engineer": "/resume-ai-engineer.pdf",
};
export async function approvedResumeUrls() {
  const urls = { ...bundledResumeUrls };
  if (process.env.PORTFOLIO_CONTENT_MODE !== "managed" ||
      (isPreviewDeployment() && !process.env.PORTFOLIO_PREVIEW_DATABASE_URL)) return urls;
  const result = await database().query("SELECT variant FROM portfolio.documents WHERE active=true");
  for (const {variant} of result.rows) {
    if (typeof variant === "string" && Object.hasOwn(urls, variant)) {
      urls[variant as keyof typeof urls] = variant === "portfolio" ? "/api/cms/cv" : `/api/cms/cv/${variant}`;
    }
  }
  return urls;
}
export async function approvedResumeUrl() {
  return (await approvedResumeUrls()).portfolio;
}
