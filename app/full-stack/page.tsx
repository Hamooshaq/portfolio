import { publishedProjects } from "@/lib/cms/public";
export const dynamic = "force-dynamic";
import { PortfolioShell, ContactSection } from "@/components/portfolio/shell";
import { ProjectGrid } from "@/components/portfolio/project-grid";
export const metadata = {
  title: "Web & full-stack development — Mohammad",
  description:
    "Interfaces, backend services, and database-driven applications.",
};
export default async function Page() {
  return (
    <PortfolioShell>
      <section className="category-page content-width">
        <p className="eyebrow">SELECTED CAPABILITIES</p>
        <h1>Web & full-stack development</h1>
        <p className="case-lead">
          Interfaces, backend services, and database-driven applications.
        </p>
        <ProjectGrid
          projects={await publishedProjects()}
          initial="full-stack"
        />
      </section>
      <ContactSection />
    </PortfolioShell>
  );
}
