"use client";
import Link from "next/link";
import { PortfolioShell, ContactSection } from "./shell";
import { useSiteSettings } from "./settings-context";
import { useLocale } from "@/lib/i18n/context";
export function ServicesPage() {
  const { locale, t, href } = useLocale();
  const settings = useSiteSettings();
  return (
    <PortfolioShell>
      <section className="category-page content-width">
        <p className="eyebrow">
          {t(
            "FREELANCE / CONTRACT / DEVELOPMENT PARTNERSHIPS",
            "FREELANCE / KONTRAK / MITRA PENGEMBANGAN",
          )}
        </p>
        <h1>
          {t("A developer for your", "Developer untuk")}
          <br />
          {t("next project.", "proyek Anda.")}
        </h1>
        <p className="case-lead">
          {t(
            "A company website, a booking workflow, or a feature your team needs delivered. We start with the users and the problem, then agree on a scope you can review.",
            "Website perusahaan, alur booking, atau fitur yang perlu diselesaikan tim Anda. Kita mulai dari pengguna dan masalahnya, lalu menyepakati lingkup pekerjaan yang jelas.",
          )}
        </p>
        <div className="service-grid">
          {settings.services.map((s, i) => (
            <article key={i}>
              <h2>{s[locale][0]}</h2>
              <p>{s[locale][1]}</p>
            </article>
          ))}
        </div>
        <div className="engagement">
          <h2>{t("How we work together", "Cara kita bekerja sama")}</h2>
          <ol>
            {(locale === "id"
              ? [
                  "Ceritakan pengguna, masalah, dan sistem yang sudah ada.",
                  "Sepakati fitur, tahapan, kriteria penerimaan, dan jadwal.",
                  "Tinjau hasil yang bisa dicoba, lalu uji alur utama.",
                  "Terima source code, panduan setup, dan batasan yang terdokumentasi sesuai lingkup pekerjaan.",
                ]
              : [
                  "Share the users, the problem and any existing system.",
                  "Agree on features, milestones, acceptance criteria and timeline.",
                  "Review working increments and test the important workflows.",
                  "Receive source code, setup guidance and documented limitations within the agreed scope.",
                ]
            ).map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <Link className="text-action" href={href("/full-stack")}>
            {t("See relevant projects", "Lihat proyek terkait")} ↗
          </Link>
        </div>
      </section>
      <ContactSection />
    </PortfolioShell>
  );
}
