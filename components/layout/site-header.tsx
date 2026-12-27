"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {useLocale} from "@/lib/i18n/context";
import {localePath,type Locale} from "@/lib/i18n/shared";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, siteConfig } from "@/config/site";

export function SiteHeader() {
  const {locale,t,href}=useLocale();
  const pathname=usePathname();
  const navLabels=[t("Work","Proyek"),t("Services","Layanan"),t("About","Tentang"),t("Resume","CV"),t("Get in touch ↗","Hubungi saya ↗")];
  const switcher=<div className="language-switch" aria-label={t("Language","Bahasa")}>{(["en","id"] as Locale[]).map(lang=><a key={lang} href={localePath(pathname,lang)} lang={lang} hrefLang={lang} aria-current={locale===lang?"true":undefined} onClick={()=>{document.cookie=`portfolio_language=${lang}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol==="https:"?"; Secure":""}`;}}>{lang.toUpperCase()}</a>)}</div>;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-[#f7f6f2]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href={href("/")}
          onClick={() => setIsMenuOpen(false)}
          className="font-semibold tracking-[-0.02em] text-slate-950"
        >
          {siteConfig.name}
        </Link>
        <nav
          aria-label={t("Main navigation","Navigasi utama")}
          className="hidden items-center gap-1 md:flex"
        >
          {navigation.map((item,i) => (
            <Link
              key={item.href}
              href={href(item.href)}
              className="rounded-full px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
            >
              {navLabels[i]}
            </Link>
          ))}
        </nav>
        {switcher}
        <button
          type="button"
          aria-label={
            isMenuOpen ? t("Close navigation menu","Tutup navigasi") : t("Open navigation menu","Buka navigasi")
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-950 shadow-sm md:hidden"
        >
          {isMenuOpen ? (
            <X aria-hidden className="h-5 w-5" />
          ) : (
            <Menu aria-hidden className="h-5 w-5" />
          )}
        </button>
      </div>
      {isMenuOpen ? (
        <nav
          id="mobile-navigation"
          aria-label={t("Mobile navigation","Navigasi seluler")}
          className="mx-auto grid max-h-[calc(100svh-4rem)] max-w-7xl gap-1 overflow-y-auto border-t border-slate-200 px-3 py-3 md:hidden"
        >
          {navigation.map((item,i) => (
            <Link
              key={item.href}
              href={href(item.href)}
              onClick={() => setIsMenuOpen(false)}
              className="flex min-h-11 items-center rounded-2xl px-4 text-sm font-medium text-slate-700 active:bg-slate-100"
            >
              {navLabels[i]}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
