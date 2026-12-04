import Link from "next/link";
import { SmartStudyAssistantLive } from "@/components/projects/smart-study-assistant-live";
import { PortfolioShell } from "@/components/portfolio/shell";
export const metadata = { title: "Study assistant demo — Mohammad" };
export default function Page() {
  return (
    <PortfolioShell>
      <section className="demo-page content-width">
        <Link className="text-action" href="/work/smart-study">
          ← Project case study
        </Link>
        <p className="demo-notice">
          Separate public demonstration hosted on Hugging Face. Free hosting may
          sleep or be unavailable. Upload only non-sensitive sample documents:
          files are sent to the public demo service. The full local application
          additionally includes accounts and persistent learning history.
        </p>
        <SmartStudyAssistantLive />
      </section>
    </PortfolioShell>
  );
}
