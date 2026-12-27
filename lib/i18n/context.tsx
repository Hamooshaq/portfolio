"use client";
import { createContext, useContext } from "react";
import { localePath, type Locale } from "./shared";
const Context = createContext<Locale>("en");
export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return <Context.Provider value={locale}>{children}</Context.Provider>;
}
export function useLocale() {
  const locale = useContext(Context);
  return {
    locale,
    t: (en: string, id: string) => (locale === "id" ? id : en),
    href: (path: string) => localePath(path, locale),
  };
}
