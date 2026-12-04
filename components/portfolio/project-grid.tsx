"use client";
import Image from "next/image";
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
}: {
  initial?: Category | "all";
  projects: PortfolioProject[];
}) {
  const [active, setActive] = useState(initial);
  const projects = allProjects.filter(
    (p) => active === "all" || p.category.includes(active),
  );
  return (
    <>
      <div className="work-filters" aria-label="Filter projects">
        {filters.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={active === f.value}
            onClick={() => setActive(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {projects.length} projects shown
      </p>
      <div className="project-grid">
        {projects.map((p, i) => (
          <article key={p.slug} className="project-card">
            <Link
              href={`/work/${p.slug}`}
              className={`project-visual project-visual-${p.slug}`}
              aria-label={`Read ${p.title} case study`}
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
                  <small>EVERY DROP TELLS A DIFFERENT STORY</small>
                </span>
              )}
              <span className="project-index">
                {String(i + 1).padStart(2, "0")} / CASE STUDY
              </span>
              <span className="project-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <div className="project-copy">
              <p className="eyebrow">{p.label}</p>
              <h3>
                <Link href={`/work/${p.slug}`}>{p.title}</Link>
              </h3>
              <p>{p.summary}</p>
              <div className="tech-tags">
                {p.stack.slice(0, 4).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <p className="project-status">{p.status}</p>
              <div className="project-links">
                <Link href={`/work/${p.slug}`}>Case study ↗</Link>
                {p.demo && (
                  <a href={p.demo}>
                    {p.projectType === "business"
                      ? "Live website"
                      : "Live demo"}{" "}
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
