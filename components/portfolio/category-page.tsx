"use client";
import { PortfolioShell, ContactSection } from "./shell";
import { ProjectGrid } from "./project-grid";
import type { Category, PortfolioProject } from "@/config/portfolio";
import { useLocale } from "@/lib/i18n/context";
export const categoryCopy = {
  "full-stack": {
    en: [
      "Web & full-stack development",
      "Company websites, backend services and database-backed applications. Explore the interface and the engineering behind each project.",
    ],
    id: [
      "Pengembangan web & full-stack",
      "Website bisnis, layanan backend, dan aplikasi dengan database. Lihat antarmuka serta implementasi di balik setiap proyek.",
    ],
  },
  business: {
    en: [
      "Business applications",
      "Booking, agency operations, content management and reporting. Software built around a clear workflow.",
    ],
    id: [
      "Aplikasi bisnis",
      "Booking, operasional agensi, pengelolaan konten, dan pelaporan. Aplikasi dengan alur kerja yang jelas.",
    ],
  },
  ai: {
    en: [
      "AI engineering & integration",
      "Document-based assistants, forecasting and computer vision. Working demonstrations with their research limits explained.",
    ],
    id: [
      "AI engineering & integrasi",
      "Asisten berbasis dokumen, forecasting, dan computer vision. Demo fungsional dengan batasan riset yang dijelaskan.",
    ],
  },
};
export function CategoryPage({
  category,
  projects,
}: {
  category: Category;
  projects: PortfolioProject[];
}) {
  const { locale, t } = useLocale(),
    copy = categoryCopy[category][locale];
  return (
    <PortfolioShell>
      <section className="category-page content-width">
        <p className="eyebrow">
          {t("SELECTED CAPABILITIES", "BIDANG PENGEMBANGAN")}
        </p>
        <h1>{copy[0]}</h1>
        <p className="case-lead">{copy[1]}</p>
        <ProjectGrid initial={category} projects={projects} />
      </section>
      <ContactSection />
    </PortfolioShell>
  );
}
