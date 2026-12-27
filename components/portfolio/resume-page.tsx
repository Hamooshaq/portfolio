"use client";
import Link from "next/link";
import { PortfolioShell } from "./shell";
import { useSiteSettings } from "./settings-context";
import { useLocale } from "@/lib/i18n/context";
import { localizeProject } from "@/lib/i18n/project";
import type { PortfolioProject } from "@/config/portfolio";
export function ResumePage({ projects, cvUrl }: { projects: PortfolioProject[]; cvUrl: string | null; }) {
  const { locale, t, href } = useLocale();
  const settings = useSiteSettings();
  return (
    <PortfolioShell>
      <article className="resume-page content-width">
        <p className="eyebrow">{t("PROJECT PROFILE", "PROFIL PROYEK")}</p>
        <h1>Mohammad</h1>
        <p className="case-lead">Full-Stack Developer · AI Engineering</p>
        <div className="resume-contact">
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
          <a href={settings.githubUrl}>GitHub</a>
          <a href={settings.linkedinUrl}>LinkedIn</a>
        </div>
	{cvUrl ? (
       	 <a className="primary-action" href={cvUrl} download>
        	  {t("Download CV", "Unduh CV")} ↓
       	 </a>
	) : null }
        <section>
          <h2>{t("Profile", "Profil")}</h2>
          <p>{settings[locale].profile}</p>
        </section>
        <section>
          <h2>{t("Selected projects", "Proyek pilihan")}</h2>
          {projects
            .filter((p) =>
              [
                "wessky",
                "reserva",
                "workbase",
                "forma",
                "smart-study",
              ].includes(p.slug),
            )
            .map((p) => {
              const copy = localizeProject(p, locale);
              return (
                <div key={p.slug}>
                  <h3>
                    <Link href={href(`/work/${p.slug}`)}>{p.title} ↗</Link>
                  </h3>
                  <p>{copy.summary}</p>
                  <p>{copy.role}</p>
                </div>
              );
            })}
        </section>
      </article>
    </PortfolioShell>
  );
}
