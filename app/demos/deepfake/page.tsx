import Link from "next/link";
import { AIExperiments } from "@/components/projects/ai-experiments";
import { PortfolioShell } from "@/components/portfolio/shell";
export const metadata = { title: "Deepfake — interactive AI demo" };
export default function Page() {
  return (
    <PortfolioShell>
      <section className="demo-page content-width">
        <Link className="text-action" href="/work/deepfake">
          ← Project case study
        </Link>
        <p className="demo-notice">
          Research demonstration. Upload only non-sensitive media you are
          allowed to share. Real CPU inference runs on Hugging Face; results are
          estimates, not proof or identification. The free service can have a
          cold start.
        </p>
        <AIExperiments />
      </section>
    </PortfolioShell>
  );
}
