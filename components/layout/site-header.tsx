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
    <header className="site-header">
      <div className="site-header-inner">
        <Link
          href={href("/")}
          onClick={() => setIsMenuOpen(false)}
          className="site-brand"
        >
          {siteConfig.name}
        </Link>
        <nav
          aria-label={t("Main navigation","Navigasi utama")}
          className="site-nav"
        >
          {navigation.map((item,i) => (
            <Link
              key={item.href}
              href={href(item.href)}
              className="site-nav-link"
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
          className="site-menu"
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
          className="mobile-navigation"
        >
          {navigation.map((item,i) => (
            <Link
              key={item.href}
              href={href(item.href)}
              onClick={() => setIsMenuOpen(false)}
              className="site-nav-link"
            >
              {navLabels[i]}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
