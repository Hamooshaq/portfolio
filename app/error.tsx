"use client";
import Link from "next/link";
import {useLocale} from "@/lib/i18n/context";
export default function ErrorPage({ reset }: { reset: () => void }) {
  const {t,href}=useLocale();
  return (
    <main className="content-width case-study">
      <p className="eyebrow">{t("TEMPORARILY UNAVAILABLE","SEMENTARA TIDAK TERSEDIA")}</p>
      <h1>{t("Projects are temporarily unavailable.","Daftar proyek sementara tidak tersedia.")}</h1>
      <p className="case-lead">
        {t("Please try again shortly or contact me directly about your project.","Silakan coba lagi sebentar atau hubungi saya untuk mendiskusikan proyek Anda.")}
      </p>
      <div className="case-links">
        <button className="primary-action" onClick={reset}>
          {t("Try again","Coba lagi")}
        </button>
        <a className="text-action" href="mailto:mohishaaqq@gmail.com">
          {t("Contact Mohammad","Hubungi Mohammad")} ↗
        </a>
        <Link href={href("/resume")}>{t("View resume","Lihat CV")}</Link>
      </div>
    </main>
  );
}
