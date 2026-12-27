"use client";
import Image from "next/image";
import { useLocale } from "@/lib/i18n/context";
import { localizeProject } from "@/lib/i18n/project";
import Link from "next/link";
import { useState } from "react";
import { type PortfolioProject, type Category } from "@/config/portfolio";
const filters: { label: string; value: Category | "all" }[] = [
  { label: "All work", value: "all" },
  { label: "Web & full-stack", value: "full-stack" },
  { label: "Business applications", value: "business" },
  { label: "AI engineering", value: "ai" },
];
export function ProjectGrid({
  initial = "all",
  projects: allProjects,
  featuredOnly = false,
}: {
  initial?: Category | "all";
  featuredOnly?: boolean;
  projects: PortfolioProject[];
}) {
  const { locale, t, href } = useLocale();
  const labels = [
    t("All work", "Semua proyek"),
    t("Web & full-stack", "Web & full-stack"),
    t("Business applications", "Aplikasi bisnis"),
    t("AI engineering", "AI engineering"),
  ];
  const [active, setActive] = useState(initial);
  const projects = allProjects
    .map((p) => localizeProject(p, locale))
    .filter((p) => active === "all" || p.category.includes(active));
  const visible = featuredOnly
    ? projects.filter((p) => p.featured).slice(0, 4)
    : projects;
  return (
    <>
      {!featuredOnly && (
        <div
          className="work-filters"
          aria-label={t("Filter projects", "Filter proyek")}
        >
          {filters.map((f, i) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={active === f.value}
              onClick={() => setActive(f.value)}
            >
              {labels[i]}
            </button>
          ))}
        </div>
      )}
      <p className="sr-only" aria-live="polite">
        {visible.length} {t("projects shown", "proyek ditampilkan")}
      </p>
      <div className="project-grid">
        {visible.map((p, i) => (
          <article key={p.slug} className="project-card">
            <Link
              href={href(`/work/${p.slug}`)}
              className={`project-visual project-visual-${p.slug}`}
              aria-label={t(
                `Read ${p.title} case study`,
                `Baca studi kasus ${p.title}`,
              )}
            >
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.imageAlt ?? p.title}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                  className="project-image"
                  unoptimized={p.image.startsWith("/api/")}
                />
              ) : (
                <span className="wordmark">
                  {p.title}
                  <small>{p.label}</small>
                </span>
              )}
              <span className="project-index">
                {String(i + 1).padStart(2, "0")} /{" "}
                {t("CASE STUDY", "STUDI KASUS")}
              </span>
              <span className="project-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <div className="project-copy">
              <p className="eyebrow">{p.label}</p>
              <h3>
                <Link href={href(`/work/${p.slug}`)}>{p.title}</Link>
              </h3>
              <p>{p.summary}</p>
              <div className="tech-tags">
                {p.stack.slice(0, 4).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <p className="project-status">{p.status}</p>
              <div className="project-links">
                <Link href={href(`/work/${p.slug}`)}>
                  {t("Case study", "Studi kasus")} ↗
                </Link>
                {p.demo && (
                  <a href={p.demo.startsWith("/") ? href(p.demo) : p.demo}>
                    {p.projectType === "business"
                      ? t("Live website", "Buka website")
                      : t("Live demo", "Buka demo")}{" "}
                    ↗
                  </a>
                )}
                {p.source && <a href={p.source}>GitHub ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
