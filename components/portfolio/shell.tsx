"use client";
import { useLocale } from "@/lib/i18n/context";
import Link from "next/link";
import { PortfolioMotion } from "./motion";
import { SiteHeader } from "@/components/layout/site-header";
import { useSiteSettings } from "./settings-context";
export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const { t, href } = useLocale();
  const siteConfig = useSiteSettings();
  return (
    <>
      <a className="skip-link" href="#main-content">
        {t("Skip to content", "Langsung ke konten")}
      </a>
      <SiteHeader />
      <PortfolioMotion />
      <main id="main-content">{children}</main>
      <footer className="portfolio-footer">
        <Link href={href("/")}>
          Mohammad
          <span>
            {t(
              "Websites, applications and applied AI.",
              "Website, aplikasi, dan penerapan AI.",
            )}
          </span>
        </Link>
        <div>
          <a href={siteConfig.githubUrl}>GitHub ↗</a>
          <a href={siteConfig.linkedinUrl}>LinkedIn ↗</a>
          <a href={`mailto:${siteConfig.email}`}>Email ↗</a>
        </div>
        <p>Full-stack development & AI engineering</p>
      </footer>
    </>
  );
}
export function ContactSection() {
  const { t } = useLocale();
  const siteConfig = useSiteSettings();
  return (
    <section id="contact" className="contact-section">
      <div className="content-width">
        <p className="eyebrow">
          {t("LET’S TALK ABOUT THE WORK", "MULAI DARI KEBUTUHAN ANDA")}
        </p>
        <h2>
          {t("What do you need", "Apa yang ingin")}
          <br />
          <em>{t("to build?", "Anda bangun?")}</em>
        </h2>
        <div className="contact-bottom">
          <p>
            {t(
              "A website, an internal tool, or an extra developer for your team. Tell me what you need and we can discuss the scope.",
              "Website, aplikasi operasional, atau tambahan developer untuk tim Anda. Ceritakan kebutuhannya, lalu kita bahas lingkup pekerjaannya.",
            )}
          </p>
          <a
            className="contact-email"
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(t("Project discussion", "Diskusi proyek"))}`}
          >
            {siteConfig.email} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="contact-note">
          {t(
            "Include the problem, any existing system, and your preferred timeline. Recruiters are welcome to get in touch too.",
            "Sertakan masalah yang ingin diselesaikan, sistem yang sudah ada, dan perkiraan jadwal. Saya juga terbuka untuk diskusi peluang kerja.",
          )}
        </p>
      </div>
    </section>
  );
}
