import { headers } from "next/headers";
import type { Metadata } from "next";
import { primaryOrigin, localePath, type Locale } from "./shared";
export async function requestLocale(): Promise<Locale> {
  return (await headers()).get("x-portfolio-locale") === "id" ? "id" : "en";
}
export async function pageMetadata(
  path: string,
  en: { title: string; description: string },
  id: { title: string; description: string },
): Promise<Metadata> {
  const locale = await requestLocale(),
    copy = locale === "id" ? id : en;
  return {
    ...copy,
    alternates: {
      canonical: primaryOrigin + localePath(path, locale),
      languages: {
        en: primaryOrigin + path,
        id: primaryOrigin + localePath(path, "id"),
        "x-default": primaryOrigin + path,
      },
    },
    openGraph: {
      ...copy,
      url: primaryOrigin + localePath(path, locale),
      locale: locale === "id" ? "id_ID" : "en_US",
      alternateLocale: locale === "id" ? "en_US" : "id_ID",
      type: "website",
      images: [
        {
          url: "/portfolio-artifacts/commercial/wessky-desktop.webp",
          alt: "WESSKY website developed by Mohammad",
        },
      ],
    },
  };
}
