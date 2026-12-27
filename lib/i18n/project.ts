import type { PortfolioProject } from "@/config/portfolio";
import type { Locale } from "./shared";
export function localizeProject(
  project: PortfolioProject,
  locale: Locale,
): PortfolioProject {
  if (locale === "en" || !project.translations?.id) return project;
  const id = project.translations.id;
  const translated = Object.fromEntries(
    Object.entries(id).filter(([, v]) =>
      Array.isArray(v) ? v.length > 0 : typeof v === "string" && v.trim(),
    ),
  );
  return {
    ...project,
    ...translated,
    gallery: project.gallery?.map((g, i) => ({
      ...g,
      alt: id.galleryAlt?.[i] || g.alt,
    })),
  };
}
