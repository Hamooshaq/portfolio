"use client";
import { useLocale } from "@/lib/i18n/context";
import { localizeProject } from "@/lib/i18n/project";
import Image from "next/image";
import { ProjectGallery } from "./project-gallery";
import Link from "next/link";
import type { PortfolioProject } from "@/config/portfolio";
export function CaseContent({
  project: original,
}: {
  project: PortfolioProject;
}) {
  const { locale, t, href } = useLocale();
  const p = localizeProject(original, locale);
  return (
    <article className="case-study content-width">
      <Link className="text-action" href={href("/#selected-work")}>
        ← {t("All projects", "Semua proyek")}
      </Link>
      <p className="eyebrow">{p.label}</p>
      <h1>{p.title}</h1>
      <p className="case-lead">{p.summary}</p>
      <p className="case-status">{p.status}</p>
      <div className="case-links">
        {p.demo && (
          <a
            className="primary-action"
            href={p.demo.startsWith("/") ? href(p.demo) : p.demo}
          >
            {p.projectType === "business"
              ? t("Visit website", "Buka website")
              : t("Explore demonstration", "Jelajahi demo")}{" "}
            ↗
          </a>
        )}
        {p.source && (
          <a className="text-action" href={p.source}>
            {t("View source", "Lihat source code")} ↗
          </a>
        )}
      </div>
      {p.image && (
        <div className="case-image">
          <Image
            src={p.image}
            alt={p.imageAlt ?? p.title}
            fill
            sizes="(max-width:1100px) 100vw,1100px"
            priority
            unoptimized={p.image.startsWith("/api/")}
          />
        </div>
      )}
      <div className="case-meta">
        <div>
          <p className="eyebrow">
            {t("ROLE / PROJECT TYPE", "PERAN / JENIS PROYEK")}
          </p>
          <p>{p.role}</p>
          <p>
            {p.projectType
              ? locale === "id"
                ? {
                    business: "Bisnis nyata",
                    demonstration: "Demo mandiri",
                    academic: "Proyek akademik",
                    personal: "Proyek pribadi",
                  }[p.projectType]
                : p.projectType
              : ""}{" "}
            {p.period && `· ${p.period}`}
          </p>
        </div>
        <div>
          <p className="eyebrow">{t("STACK", "TEKNOLOGI")}</p>
          <p>{p.stack.join(" · ")}</p>
        </div>
      </div>
      <div className="case-body">
        {p.description && (
          <section>
            <h2>{t("Overview", "Ringkasan")}</h2>
            <p>{p.description}</p>
          </section>
        )}
        <section>
          <h2>{t("The problem", "Masalah")}</h2>
          <p>{p.problem}</p>
        </section>
        <section>
          <h2>{t("The solution", "Solusi")}</h2>
          <p>{p.solution}</p>
        </section>
        <section>
          <h2>{t("What it does", "Fitur utama")}</h2>
          <ul>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{t("How it works", "Implementasi teknis")}</h2>
          <ol className="architecture-flow">
            {p.architecture.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
        </section>
        <section>
          <h2>
            {t(
              "Engineering decisions & challenges",
              "Keputusan teknis & tantangan",
            )}
          </h2>
          {p.decisions.map((d) => (
            <p key={d}>{d}</p>
          ))}
        </section>
        <section className="evidence-note">
          <h2>{t("Evidence & current limits", "Verifikasi & batasan")}</h2>
          <p>{p.evidence}</p>
        </section>
        {p.gallery?.length ? <ProjectGallery images={p.gallery} /> : null}
      </div>
    </article>
  );
}
