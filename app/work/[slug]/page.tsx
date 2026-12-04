import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publishedProjects } from "@/lib/cms/public";
import { CaseContent } from "@/components/portfolio/case-content";
import { PortfolioShell, ContactSection } from "@/components/portfolio/shell";
export const dynamic = "force-dynamic";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = (await publishedProjects()).find((p) => p.slug === slug);
  return {
    title: p?.seoTitle || `${p?.title ?? "Project not found"} — Mohammad`,
    description: p?.seoDescription || p?.summary,
    openGraph: p
      ? {
          title: p.seoTitle || p.title,
          description: p.seoDescription || p.summary,
          images: p.image ? [{ url: p.image, alt: p.imageAlt || p.title }] : [],
        }
      : undefined,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = (await publishedProjects()).find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <PortfolioShell>
      <CaseContent project={p} />
      <ContactSection />
    </PortfolioShell>
  );
}
