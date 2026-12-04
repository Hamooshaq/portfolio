import Link from "next/link";
import { PortfolioShell, ContactSection } from "@/components/portfolio/shell";
import { services } from "@/config/portfolio";
export const metadata = {
  title: "Freelance development services — Mohammad",
  description:
    "Web development, business applications, API and AI integration, and agency subcontract support.",
};
export default function Services() {
  return (
    <PortfolioShell>
      <section className="category-page content-width">
        <p className="eyebrow">FREELANCE / CONTRACT / AGENCY SUPPORT</p>
        <h1>
          A practical partner
          <br />
          for your next build.
        </h1>
        <p className="case-lead">
          A focused feature, a business website, or a software workflow. Start
          with a clear scope and a concrete deliverable.
        </p>
        <div className="service-grid">
          {services.map((s) => (
            <article key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.description}</p>
              <small>{s.tags}</small>
            </article>
          ))}
        </div>
        <div className="engagement">
          <h2>How we can work together</h2>
          <ol>
            <li>
              <strong>Define the scope.</strong> Share the users, the problem,
              existing systems, and the expected outcome.
            </li>
            <li>
              <strong>Agree on delivery.</strong> Establish features,
              milestones, acceptance criteria, and a realistic timeline.
            </li>
            <li>
              <strong>Build and review.</strong> Review working increments and
              test the core user journeys.
            </li>
            <li>
              <strong>Hand over clearly.</strong> Receive source code, setup
              guidance, and documented limitations within the agreed scope.
            </li>
          </ol>
          <Link className="text-action" href="/full-stack">
            See relevant work ↗
          </Link>
        </div>
      </section>
      <ContactSection />
    </PortfolioShell>
  );
}
