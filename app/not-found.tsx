import Link from "next/link";
import { PortfolioShell } from "@/components/portfolio/shell";
export default function NotFound() {
  return (
    <PortfolioShell>
      <section className="category-page content-width">
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>
          Let’s get you
          <br />
          back to the work.
        </h1>
        <Link className="primary-action" href="/">
          View portfolio ↗
        </Link>
      </section>
    </PortfolioShell>
  );
}
