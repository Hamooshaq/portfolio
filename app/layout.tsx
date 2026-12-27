import {publishedSettings} from "@/lib/cms/public";
import {SettingsProvider} from "@/components/portfolio/settings-context";
import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { requestLocale } from "@/lib/i18n/server";
import { LocaleProvider } from "@/lib/i18n/context";
import { primaryOrigin } from "@/lib/i18n/shared";

export const metadata: Metadata = {
  title: "Mohammad — Full-Stack Software Developer & AI Engineer",
  description:
    "Websites, business applications, backend services, and practical AI integration. Explore Mohammad’s software projects and get in touch for freelance, contract, and engineering opportunities.",
  metadataBase: new URL(primaryOrigin),
  openGraph: {
    title: "Mohammad — Full-Stack Software Developer & AI Engineer",
    description:
      "Full-stack software projects, business applications, and AI engineering by Mohammad.",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f5f4ef",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale=await requestLocale();
  const settings=await publishedSettings();
  return (
    <html lang={locale}>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":[{"@type":"Person","@id":primaryOrigin+"/#person",name:"Mohammad",url:primaryOrigin,jobTitle:"Full-Stack Developer",sameAs:["https://github.com/Hamooshaq","https://www.linkedin.com/in/mohammad-mohammad-96b035201/"]},{"@type":"WebSite","@id":primaryOrigin+"/#website",url:primaryOrigin,name:"Mohammad — Developer portfolio",inLanguage:["en","id"]}]}).replace(/</g,"\u003c")}}/><LocaleProvider locale={locale}><SettingsProvider settings={settings}>{children}</SettingsProvider></LocaleProvider></body>
    </html>
  );
}
