import Link from "next/link";
import { CrowdDetectionCaseStudy } from "@/components/projects/crowd-detection-case-study";
import { PortfolioShell } from "@/components/portfolio/shell";
export const metadata = { title: "Crowd — interactive AI demo" };
export default function Page() {
  return (
    <PortfolioShell>
      <section className="demo-page content-width">
        <Link className="text-action" href="/work/crowd">
          ← Project case study
        </Link>
        <p className="demo-notice">
          Research demonstration. Upload only non-sensitive media you are
          allowed to share. Real CPU inference runs on Hugging Face; results are
          estimates, not proof or identification. The free service can have a
          cold start.
        </p>
        <CrowdDetectionCaseStudy />
      </section>
    </PortfolioShell>
  );
}
