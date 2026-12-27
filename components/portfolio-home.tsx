"use client";
import Link from "next/link";
import Image from "next/image";
import { PortfolioShell, ContactSection } from "@/components/portfolio/shell";
import { ProjectGrid } from "@/components/portfolio/project-grid";
import type { PortfolioProject } from "@/config/portfolio";
import { useSiteSettings } from "./portfolio/settings-context";
import { useLocale } from "@/lib/i18n/context";
export function PortfolioHome({ projects }: { projects: PortfolioProject[] }) {
  const { locale, t, href } = useLocale();
  const settings = useSiteSettings();
  return (
    <PortfolioShell>
      <section className="portfolio-hero content-width" id="hero">
        <div className="personal-hero">
          <div className="personal-hero-copy">
            <p className="personal-name">Mohammad <span> / Jakarta, Indonesia</span></p>
            <h1 className="hero-entrance">{settings[locale].headline}</h1>
            <p className="personal-role">Full-stack developer &amp; AI engineer</p>
            <p className="hero-description">{settings[locale].description}</p>
            <div className="hero-actions">
              <a className="primary-action" href="#selected-work">{t("Explore my work", "Lihat proyek saya")} ↓</a>
              <Link className="text-action" href={href("/resume")}>{t("Resume & background", "CV & pengalaman")} ↗</Link>
            </div>
          </div>
          <figure className="personal-portrait">
            <Image src={settings.portraitUrl} alt={t("Mohammad's professional portrait", "Foto profesional Mohammad")} width={1122} height={1402} priority unoptimized />
            <figcaption><span>Mohammad</span><a href="#contact">{t("Get in touch", "Hubungi saya")} ↗</a></figcaption>
          </figure>
        </div>
      </section>
      <section className="work-section content-width" id="selected-work">
        <div className="section-intro">
          <p className="eyebrow">{t("Selected work", "Proyek pilihan")}</p>
          <div>
            <h2>{t("Software I’ve built.", "Software yang saya bangun.")}</h2>
            <p>
              {t(
                "A live brand platform, business application demos and applied AI. Each project explains what works, how it was built and where its limits are.",
                "Platform brand yang sudah digunakan, demo aplikasi bisnis, dan penerapan AI. Setiap proyek menjelaskan fungsinya, cara pembuatannya, serta batasannya.",
              )}
            </p>
          </div>
        </div>
        <ProjectGrid projects={projects} featuredOnly />
        <Link className="primary-action all-work-link" href={href("/work")}>
          {t("Explore all projects", "Lihat semua proyek")} ↗
        </Link>
      </section>
      <section className="services-section" id="services">
        <div className="content-width">
          <div className="section-intro">
            <p className="eyebrow">{t("Services", "Layanan")}</p>
            <h2>
              {t("What does your", "Apa yang dibutuhkan")}
              <br />
              {t("business need?", "bisnis Anda?")}
            </h2>
          </div>
          <div className="service-grid">
            {settings.services.map((s, i) => (
              <article key={i}>

                <h3>{s[locale][0]}</h3>
                <p>{s[locale][1]}</p>
              </article>
            ))}
          </div>
          <Link className="text-action" href={href("/services")}>
            {t("How we can work together", "Cara kita bekerja sama")} ↗
          </Link>
        </div>
      </section>
      <section className="about-section content-width" id="about">
        <div className="section-intro">
          <p className="eyebrow">
            {t("About me", "Tentang saya")}
          </p>
          <div>
            <h2>
              {t("From the interface", "Dari antarmuka")}
              <br />
              {t("to the database.", "hingga database.")}
            </h2>
            <p>{settings[locale].profile}</p>
            <p>
              {t(
                "My work on WESSKY and the historical Kopi Rute business keeps the technical decisions grounded: who uses the system, what they need to do, and what happens when something fails.",
                "Pengalaman di WESSKY dan usaha Kopi Rute terdahulu membantu saya menilai keputusan teknis dari kebutuhan pengguna: siapa yang memakai sistem, pekerjaan apa yang harus selesai, dan bagaimana menangani kegagalan.",
              )}
            </p>
            <Link className="text-action" href={href("/resume")}>
              {t("View background & resume", "Lihat pengalaman & CV")} ↗
            </Link>
          </div>
        </div>
        <div className="background-grid">
          <article>
            <p className="eyebrow">{t("INTERFACES", "ANTARMUKA")}</p>
            <h3>React · Next.js</h3>
            <p>
              TypeScript · Tailwind CSS
              <br />
              {t(
                "Responsive layouts and accessible interactions",
                "Layout responsif dan interaksi yang aksesibel",
              )}
            </p>
          </article>
          <article>
            <p className="eyebrow">{t("BACKEND & DATA", "BACKEND & DATA")}</p>
            <h3>Python · PostgreSQL</h3>
            <p>
              FastAPI · Prisma · SQL · REST API
              <br />
              {t(
                "Authentication, workflows and reporting",
                "Autentikasi, alur kerja, dan pelaporan",
              )}
            </p>
          </article>
          <article>
            <p className="eyebrow">{t("APPLIED AI", "PENERAPAN AI")}</p>
            <h3>RAG · PyTorch</h3>
            <p>
              FAISS · Ollama · Pandas
              <br />
              {t(
                "Document retrieval and model integration",
                "Pencarian dokumen dan integrasi model",
              )}
            </p>
          </article>
        </div>
      </section>
      <ContactSection />
    </PortfolioShell>
  );
}
