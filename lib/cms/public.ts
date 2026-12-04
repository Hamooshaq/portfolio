import { portfolioProjects, type PortfolioProject } from "@/config/portfolio";
import { database } from "./database";
import { ProjectRepository } from "./repository";
export async function publishedProjects(): Promise<PortfolioProject[]> {
  // Static mode is explicit. Once managed mode is enabled, outages never resurrect unpublished seed content.
  if (process.env.PORTFOLIO_CONTENT_MODE !== "managed")
    return portfolioProjects;
  const projects = await new ProjectRepository(database()).list(true);
  return projects
    .map((p) => p.content)
    .sort((a, b) => Number(b.featured) - Number(a.featured));
}
