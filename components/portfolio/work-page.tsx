"use client";
import { PortfolioShell } from "./shell";
import { ProjectGrid } from "./project-grid";
import { useLocale } from "@/lib/i18n/context";
import type { PortfolioProject } from "@/config/portfolio";
export function WorkPage({ projects }: { projects: PortfolioProject[] }) {
  const { t } = useLocale();
  return (
    <PortfolioShell>
      <section className="content-width work-section">
        <p className="eyebrow">{t("PROJECT INDEX", "INDEKS PROYEK")}</p>
        <h1>{t("The work, in detail.", "Proyek dan ceritanya.")}</h1>
        <ProjectGrid projects={projects} />
      </section>
    </PortfolioShell>
  );
}
