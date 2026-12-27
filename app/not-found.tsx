"use client";
import {useLocale} from "@/lib/i18n/context";
import Link from "next/link";
import { PortfolioShell } from "@/components/portfolio/shell";
export default function NotFound() {
 const {t,href}=useLocale();
  return (
    <PortfolioShell>
      <section className="category-page content-width">
        <p className="eyebrow">404 / {t("PAGE NOT FOUND","HALAMAN TIDAK DITEMUKAN")}</p>
        <h1>
          {t("Let’s get you","Kembali ke")}
          <br />
          {t("back to the work.","proyek saya.")}
        </h1>
        <Link className="primary-action" href={href("/")}>
          {t("View portfolio","Lihat portfolio")} ↗
        </Link>
      </section>
    </PortfolioShell>
  );
}
