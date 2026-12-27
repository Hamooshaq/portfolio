"use client";
import Link from "next/link";
import Image from "next/image";
import { PortfolioShell } from "./shell";
import { useSiteSettings } from "./settings-context";
import { useLocale } from "@/lib/i18n/context";
import { localizeProject } from "@/lib/i18n/project";
import type { PortfolioProject } from "@/config/portfolio";
export function ResumePage({ projects, cvUrls }: { projects: PortfolioProject[]; cvUrls: Record<"portfolio" | "full-stack" | "ai-engineer", string>; }) {
  const { locale, t, href } = useLocale();
  const settings = useSiteSettings();
  const resume = settings.resume[locale];
  return (
    <PortfolioShell>
      <article className="resume-page content-width">
        <div className="resume-hero">
          <div>
            <p className="eyebrow">{t("RESUME", "CV")}</p>
            <h1>Mohammad</h1>
            <p className="case-lead">{resume.role}</p>
            <p>{resume.location}</p>
            <div className="resume-contact">
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
              <a href={settings.githubUrl}>GitHub</a>
              <a href={settings.linkedinUrl}>LinkedIn</a>
            </div>
          </div>
          <Image
            src={settings.portraitUrl}
            alt={t("Mohammad's professional portrait", "Foto profesional Mohammad")}
            width={1122}
            height={1402}
            unoptimized
            className="resume-portrait"
          />
        </div>
        <div className="resume-downloads">
          {cvUrls.portfolio ? (
            <a className="primary-action" href={cvUrls.portfolio} download>
              {t("Portfolio CV · PDF", "CV portofolio · PDF")} ↓
            </a>
          ) : null}
          <a className="resume-download-link" href={cvUrls["full-stack"]} download>
            Full-Stack Developer · ATS PDF ↓
          </a>
          <a className="resume-download-link" href={cvUrls["ai-engineer"]} download>
            AI Engineer · ATS PDF ↓
          </a>
        </div>
        <p className="resume-download-note">
          {t("The role-specific ATS resumes are single-column, text-based PDFs without a photo. The portfolio CV includes a portrait.", "CV ATS per posisi menggunakan PDF satu kolom berbasis teks tanpa foto. CV portofolio menggunakan foto profil.")}
        </p>
        <section>
          <h2>{t("Profile", "Profil")}</h2>
          <p>{settings[locale].profile}</p>
          <p>{resume.summary}</p>
        </section>
        <section>
          <h2>{t("Experience", "Pengalaman")}</h2>
          {resume.experience.map((item,index)=><div className="resume-entry" key={index}><p className="resume-date">{item.period}</p><div><h3>{item.title}</h3><p>{item.description}</p></div></div>)}
        </section>
        <section>
          <h2>{t("Technical skills", "Kemampuan teknis")}</h2>
          {resume.skills.map((item,index)=><p key={index}><strong>{item.title}:</strong> {item.description}</p>)}
        </section>
        <section>
          <h2>{t("Education", "Pendidikan")}</h2>
          {resume.education.map((item,index)=><div className="resume-entry" key={index}><p className="resume-date">{item.period}</p><div><h3>{item.title}</h3><p>{item.description}</p></div></div>)}
        </section>
        {resume.credentials && <section><h2>{t("Certifications & courses","Sertifikasi & kursus")}</h2><p>{resume.credentials}</p></section>}
        {resume.languages && <section><h2>{t("Languages","Bahasa")}</h2><p>{resume.languages}</p></section>}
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
                "deepfake",
                "crowd",
                "inventory-planner",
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
