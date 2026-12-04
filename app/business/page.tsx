import { publishedProjects } from "@/lib/cms/public";
export const dynamic = "force-dynamic";
import { PortfolioShell, ContactSection } from "@/components/portfolio/shell";
import { ProjectGrid } from "@/components/portfolio/project-grid";
export const metadata = {
  title: "Business applications — Mohammad",
  description:
    "Software for operations, reporting, project collaboration, and customer-facing experiences.",
};
export default async function Page() {
  return (
    <PortfolioShell>
      <section className="category-page content-width">
        <p className="eyebrow">SELECTED CAPABILITIES</p>
        <h1>Business applications</h1>
        <p className="case-lead">
          Software for operations, reporting, project collaboration, and
          customer-facing experiences.
        </p>
        <ProjectGrid projects={await publishedProjects()} initial="business" />
      </section>
      <ContactSection />
    </PortfolioShell>
  );
}
