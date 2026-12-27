"use client";
import { useLocale } from "@/lib/i18n/context";
export function ResumePrint() {
  const { t } = useLocale();
  return (
    <button
      type="button"
      className="primary-action print-button"
      onClick={() => window.print()}
    >
      {t("Print / save as PDF", "Cetak / simpan PDF")} ↓
    </button>
  );
}
