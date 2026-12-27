import {LocaleProvider} from "@/lib/i18n/context";
import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import { database } from "@/lib/cms/database";
import { cookieName, requireAdmin } from "@/lib/cms/security";
import { ProjectRepository } from "@/lib/cms/repository";
import { CaseContent } from "@/components/portfolio/case-content";
import { PortfolioShell } from "@/components/portfolio/shell";
export const dynamic = "force-dynamic";
export const metadata = {
  robots: { index: false, follow: false },
  title: "Private project preview",
};
export default async function Preview({
  params,searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams:Promise<{lang?:string}>;
}) {
  const db = database();
  try {
    await requireAdmin(db, (await cookies()).get(cookieName)?.value);
  } catch {
    redirect("/dashboard");
  }
  const { id } = await params;
  const p = (await new ProjectRepository(db).list()).find((p) => p.id === id);
  if (!p) notFound();
  const locale=(await searchParams).lang==="id"?"id":"en";
  return (
    <LocaleProvider locale={locale}><div lang={locale}><PortfolioShell>
      <p className="content-width" role="status">
        Private preview · {p.content.visibility} ·{" "}
        <a href="/dashboard">Return to dashboard</a>
      </p>
      <CaseContent project={p.content} />
    </PortfolioShell></div></LocaleProvider>
  );
}
