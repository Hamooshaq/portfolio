import type { Metadata, Viewport } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Mohammad — Full-Stack Software Developer & AI Engineer",
  description:
    "Websites, business applications, backend services, and practical AI integration. Explore Mohammad’s software projects and get in touch for freelance, contract, and engineering opportunities.",
  metadataBase: new URL("https://portfolio-umber-chi-69.vercel.app"),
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
