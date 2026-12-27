"use client";
import Link from "next/link";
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
        <div className="hero-topline">
          <p className="eyebrow">
            MOHAMMAD / FULL-STACK DEVELOPER · AI ENGINEERING
          </p>
          <a href="#contact" className="availability">
            <span />
            {t("Projects & partnerships", "Proyek & kemitraan")}
          </a>
        </div>
        <h1 className="hero-entrance">{settings[locale].headline}</h1>
        <div className="hero-bottom">
          <div>
            <p className="hero-role">
              {t(
                "I’m Mohammad. I build the interface",
                "Saya Mohammad. Saya membangun antarmuka",
              )}
              <br />
              {t("and the systems behind it.", "dan sistem di baliknya.")}
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#contact">
                {t("Discuss your project", "Diskusikan proyek Anda")} ↗
              </a>
              <a className="text-action" href="#selected-work">
                {t("View my work", "Lihat proyek saya")} ↓
              </a>
            </div>
          </div>
          <p className="hero-description">{settings[locale].description}</p>
        </div>
        <div className="hero-strip">
          <span>{t("CUSTOM WEBSITES", "WEBSITE CUSTOM")}</span>
          <span>{t("BUSINESS APPLICATIONS", "APLIKASI BISNIS")}</span>
          <span>{t("AI INTEGRATION", "INTEGRASI AI")}</span>
          <span>{t("REMOTE COLLABORATION", "KOLABORASI REMOTE")}</span>
        </div>
      </section>
      <section className="work-section content-width" id="selected-work">
        <div className="section-intro">
          <p className="eyebrow">01 / {t("SELECTED WORK", "PROYEK PILIHAN")}</p>
          <div>
            <h2>
              {t("See what", "Lihat yang")}
              <br />
              <em>{t("I’ve built.", "sudah saya bangun.")}</em>
            </h2>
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
            <p className="eyebrow">02 / {t("HOW I CAN HELP", "LAYANAN")}</p>
            <h2>
              {t("What does your", "Apa yang dibutuhkan")}
              <br />
              {t("business need?", "bisnis Anda?")}
            </h2>
          </div>
          <div className="service-grid">
            {settings.services.map((s, i) => (
              <article key={i}>
                <span className="service-number">0{i + 1}</span>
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
            03 / {t("ABOUT MOHAMMAD", "TENTANG MOHAMMAD")}
          </p>
          <div>
            <h2>
              {t("From the interface", "Dari antarmuka")}
              <br />
              <em>{t("to the database.", "hingga database.")}</em>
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
