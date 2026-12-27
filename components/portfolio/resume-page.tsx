"use client";
import Link from "next/link";
import Image from "next/image";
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
        <div className="resume-hero">
          <div>
            <p className="eyebrow">{t("RESUME", "CV")}</p>
            <h1>Mohammad</h1>
            <p className="case-lead">Full-Stack Developer · AI Engineer</p>
            <p>{t("Jakarta, Indonesia · Final-year Computer Science student", "Jakarta, Indonesia · Mahasiswa tingkat akhir Ilmu Komputer")}</p>
            <div className="resume-contact">
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
              <a href={settings.githubUrl}>GitHub</a>
              <a href={settings.linkedinUrl}>LinkedIn</a>
            </div>
          </div>
          <Image
            src="/portfolio-artifacts/profile.webp"
            alt={t("Mohammad's professional portrait", "Foto profesional Mohammad")}
            width={1122}
            height={1402}
            unoptimized
            className="resume-portrait"
          />
        </div>
        <div className="resume-downloads">
          {cvUrl ? (
            <a className="primary-action" href={cvUrl} download>
              {t("Portfolio CV · PDF", "CV portofolio · PDF")} ↓
            </a>
          ) : null}
          <a className="resume-download-link" href="/resume-full-stack.pdf" download>
            Full-Stack Developer · ATS PDF ↓
          </a>
          <a className="resume-download-link" href="/resume-ai-engineer.pdf" download>
            AI Engineer · ATS PDF ↓
          </a>
        </div>
        <p className="resume-download-note">
          {t("The role-specific ATS resumes are single-column, text-based PDFs without a photo. The portfolio CV includes a portrait.", "CV ATS per posisi menggunakan PDF satu kolom berbasis teks tanpa foto. CV portofolio menggunakan foto profil.")}
        </p>
        <section>
          <h2>{t("Profile", "Profil")}</h2>
          <p>{settings[locale].profile}</p>
          <p>{t(
            "Final-year Computer Science student at BINUS University, specializing in Artificial Intelligence. I build business applications, responsive websites, REST APIs, and document-grounded AI systems.",
            "Mahasiswa tingkat akhir Ilmu Komputer BINUS University dengan spesialisasi Artificial Intelligence. Saya membangun aplikasi bisnis, website responsif, REST API, dan sistem AI berbasis dokumen."
          )}</p>
        </section>
        <section>
          <h2>{t("Experience", "Pengalaman")}</h2>
          <h3>WESSKY.co — Co-Founder & CTO</h3>
          <p className="resume-date">Mar 2026 — {t("Present", "Sekarang")}</p>
          <p>{t(
            "Develop the live brand platform and authenticated editorial CMS with Next.js, TypeScript, Prisma, and PostgreSQL. Co-lead product planning and digital experience.",
            "Mengembangkan platform brand dan CMS editorial dengan autentikasi menggunakan Next.js, TypeScript, Prisma, dan PostgreSQL. Turut memimpin perencanaan produk dan pengalaman digital."
          )}</p>
          <h3>Kopi Rute — Founder & CTO</h3>
          <p className="resume-date">Jun 2023 — Feb 2026</p>
          <p>{t(
            "Historical coffee-business project: developed a Python/MySQL cashier, inventory, and reporting workflow. Not an ongoing business.",
            "Proyek bisnis kopi terdahulu: mengembangkan alur kasir, inventaris, dan pelaporan dengan Python/MySQL. Bukan bisnis yang masih berjalan."
          )}</p>
        </section>
        <section>
          <h2>{t("Technical skills", "Kemampuan teknis")}</h2>
          <p><strong>Web:</strong> Next.js, React, TypeScript, JavaScript, Tailwind CSS</p>
          <p><strong>Backend:</strong> Python, FastAPI, REST APIs, PostgreSQL, MySQL, SQLite, Prisma</p>
          <p><strong>AI:</strong> RAG, BGE-M3, FAISS, Qwen, PyTorch, computer vision, model evaluation</p>
        </section>
        <section>
          <h2>{t("Education", "Pendidikan")}</h2>
          <h3>BINUS University</h3>
          <p className="resume-date">Sep 2022 — {t("Expected 2027", "Perkiraan lulus 2027")}</p>
          <p>{t(
            "Bachelor of Computer Science · Artificial Intelligence specialization. Undergraduate research comparing retrieval strategies for RAG on educational PDF and PowerPoint documents.",
            "Sarjana Ilmu Komputer · Spesialisasi Artificial Intelligence. Penelitian skripsi membandingkan strategi retrieval untuk RAG pada dokumen pembelajaran PDF dan PowerPoint."
          )}</p>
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
