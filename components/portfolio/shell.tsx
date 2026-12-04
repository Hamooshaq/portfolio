import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
export function PortfolioShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <footer className="portfolio-footer">
        <Link href="/">
          Mohammad<span>Software, built with purpose.</span>
        </Link>
        <div>
          <a href={siteConfig.githubUrl}>GitHub ↗</a>
          <a href={siteConfig.linkedinUrl}>LinkedIn ↗</a>
          <a href={`mailto:${siteConfig.email}`}>Email ↗</a>
        </div>
        <p>Full-stack development & AI engineering</p>
      </footer>
    </>
  );
}
export function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="content-width">
        <p className="eyebrow">LET’S BUILD SOMETHING USEFUL</p>
        <h2>
          Have a project in mind?
          <br />
          <em>Let’s talk.</em>
        </h2>
        <div className="contact-bottom">
          <p>
            Open to freelance projects, remote contracts,
            <br />
            agency partnerships, and software engineering roles.
          </p>
          <a
            className="contact-email"
            href={`mailto:${siteConfig.email}?subject=Let%E2%80%99s%20discuss%20a%20project`}
          >
            {siteConfig.email} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="contact-note">
          Tell me what you’re building, the scope, and your timeline.
        </p>
      </div>
    </section>
  );
}
