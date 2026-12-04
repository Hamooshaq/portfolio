import Link from "next/link";
import { PortfolioShell, ContactSection } from "@/components/portfolio/shell";
import { ProjectGrid } from "@/components/portfolio/project-grid";
import { type PortfolioProject, services } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
export function PortfolioHome({ projects }: { projects: PortfolioProject[] }) {
  return (
    <PortfolioShell>
      <section className="portfolio-hero content-width" id="hero">
        <div className="hero-topline">
          <p className="eyebrow">MOHAMMAD / SOFTWARE DEVELOPER</p>
          <a href="#contact" className="availability">
            <span />
            Open to opportunities
          </a>
        </div>
        <h1>
          Useful software.
          <br />
          <span>Thoughtfully built.</span>
        </h1>
        <div className="hero-bottom">
          <div>
            <p className="hero-role">
              Full-Stack Software Developer
              <br />& AI Engineer
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#selected-work">
                Explore my work <span aria-hidden="true">↘</span>
              </a>
              <Link className="text-action" href="/resume">
                View resume ↗
              </Link>
            </div>
          </div>
          <p className="hero-description">
            {siteConfig.positioning}
            <span>From the first interface to the backend behind it.</span>
          </p>
        </div>
        <div className="hero-strip">
          <span>WEB DEVELOPMENT</span>
          <span>BUSINESS APPLICATIONS</span>
          <span>AI INTEGRATION</span>
          <span>AVAILABLE REMOTELY ↗</span>
        </div>
      </section>
      <section className="work-section content-width" id="selected-work">
        <div className="section-intro">
          <p className="eyebrow">01 / SELECTED WORK</p>
          <div>
            <h2>
              Built around
              <br />
              <em>real problems.</em>
            </h2>
            <p>
              Business projects, software demonstrations, and applied AI.
              <br />
              The context, implementation, and limitations behind each one.
            </p>
          </div>
        </div>
        <ProjectGrid projects={projects} />
      </section>
      <section className="services-section" id="services">
        <div className="content-width">
          <div className="section-intro">
            <p className="eyebrow">02 / HOW I CAN HELP</p>
            <div>
              <h2>
                From a clear idea
                <br />
                to a working product.
              </h2>
            </div>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <article key={s.title}>
                <span className="service-number">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <small>{s.tags}</small>
              </article>
            ))}
          </div>
          <Link className="text-action" href="/services">
            Discuss a scoped engagement ↗
          </Link>
        </div>
      </section>
      <section className="about-section content-width" id="about">
        <div className="section-intro">
          <p className="eyebrow">03 / THE PERSON BEHIND THE CODE</p>
          <div>
            <h2>
              A software mindset.
              <br />
              <em>An AI advantage.</em>
            </h2>
            <p>{siteConfig.intro}</p>
            <p>
              Building for business contexts has taught me to connect technical
              decisions with the people who use the software. I care about clear
              interfaces, dependable workflows, and an honest explanation of
              what a system can do.
            </p>
            <Link className="text-action" href="/resume">
              Experience & resume ↗
            </Link>
          </div>
        </div>
        <div className="background-grid">
          <article>
            <p className="eyebrow">EDUCATION</p>
            <h3>BINUS University</h3>
            <p>
              Computer Science · Artificial Intelligence
              <br />
              Final-year student
            </p>
          </article>
          <article>
            <p className="eyebrow">BUSINESS EXPERIENCE</p>
            <h3>WESSKY & Kopi Rute</h3>
            <p>
              Web and product development for WESSKY.
              <br />
              Historical coffee-business operations and software at Kopi Rute.
            </p>
          </article>
          <article>
            <p className="eyebrow">ENGINEERING TOOLKIT</p>
            <h3>Interface to infrastructure</h3>
            <p>
              React · Next.js · TypeScript · Python
              <br />
              FastAPI · SQL · Git · PyTorch · RAG
            </p>
          </article>
        </div>
      </section>
      <ContactSection />
    </PortfolioShell>
  );
}
