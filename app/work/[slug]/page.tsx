import {pageMetadata,requestLocale} from "@/lib/i18n/server";
import {localizeProject} from "@/lib/i18n/project";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publishedProjects } from "@/lib/cms/public";
import { CaseContent } from "@/components/portfolio/case-content";
import { PortfolioShell, ContactSection } from "@/components/portfolio/shell";
export const dynamic = "force-dynamic";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=(await publishedProjects()).find(p=>p.slug===slug);if(!p)return {title:"Project not found",robots:{index:false}};const id=localizeProject(p,'id');const meta=await pageMetadata(`/work/${slug}`,{title:p.seoTitle||`${p.title} — Mohammad`,description:p.seoDescription||p.summary},{title:id.seoTitle||`${p.title} — Studi kasus Mohammad`,description:id.seoDescription||id.summary});return {...meta,openGraph:{...meta.openGraph,images:p.image?[{url:p.image,alt:(await requestLocale())==='id'?id.imageAlt:p.imageAlt}]:[]}};}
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
