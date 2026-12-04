import Link from "next/link";
import { ForecastingCaseStudy } from "@/components/projects/forecasting-case-study";
import { PortfolioShell } from "@/components/portfolio/shell";
export const metadata = { title: "Inventory planning demo — Mohammad" };
export default function Page() {
  return (
    <PortfolioShell>
      <section className="demo-page content-width">
        <Link className="text-action" href="/work/inventory-planner">
          ← Project case study
        </Link>
        <p className="demo-notice">
          Interactive demonstration using bundled example forecasts. Scenario
          calculations run in your browser. This is not live inventory, a new
          model prediction, or a purchasing system. Uploaded CSV files stay in
          your browser.
        </p>
        <ForecastingCaseStudy />
      </section>
    </PortfolioShell>
  );
}
