import { publishedProjects } from "@/lib/cms/public";
export const dynamic = "force-dynamic";
import { PortfolioShell, ContactSection } from "@/components/portfolio/shell";
import { ProjectGrid } from "@/components/portfolio/project-grid";
export const metadata = {
  title: "AI engineering — Mohammad",
  description:
    "Applied AI inside usable applications, with clear runtime and evaluation limits.",
};
export default async function Page() {
  return (
    <PortfolioShell>
      <section className="category-page content-width">
        <p className="eyebrow">SELECTED CAPABILITIES</p>
        <h1>AI engineering</h1>
        <p className="case-lead">
          Applied AI inside usable applications, with clear runtime and
          evaluation limits.
        </p>
        <ProjectGrid projects={await publishedProjects()} initial="ai" />
        <section className="engagement">
          <h2>Computer vision & research</h2>
          <p className="case-lead">
            Additional work in model development and evaluation, kept separate
            from the application case studies.
          </p>
          <ul>
            <li>
              <a
                className="text-action"
                href="https://github.com/Hamooshaq/crowd-counting"
              >
                Crowd counting · CSRNet research pipeline ↗
              </a>
            </li>
            <li>
              <a
                className="text-action"
                href="https://github.com/Hamooshaq/deepfake-video-detection"
              >
                Deepfake video detection · PyTorch pipeline ↗
              </a>
            </li>
            <li>
              <a
                className="text-action"
                href="https://github.com/Hamooshaq/rag-retrieval-strategies-thesis"
              >
                Educational RAG · retrieval strategy research ↗
              </a>
            </li>
          </ul>
        </section>
      </section>
      <ContactSection />
    </PortfolioShell>
  );
}
