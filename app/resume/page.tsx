import { PortfolioShell } from "@/components/portfolio/shell";
import { siteConfig } from "@/config/site";
import { ResumePrint } from "@/components/portfolio/resume-print";
export const metadata = {
  title: "Resume — Mohammad, Full-Stack Developer & AI Engineer",
};
export default function Resume() {
  return (
    <PortfolioShell>
      <article className="resume-page content-width">
        <p className="eyebrow">RESUME / PROFESSIONAL PROFILE</p>
        <h1>Mohammad</h1>
        <p className="case-lead">{siteConfig.role}</p>
        <div className="resume-contact">
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.githubUrl}>GitHub</a>
          <a href={siteConfig.linkedinUrl}>LinkedIn</a>
        </div>
        <ResumePrint />
        <section>
          <h2>Profile</h2>
          <p>
            {siteConfig.intro} Open to freelance, remote contract, subcontract,
            and full-time software development opportunities.
          </p>
        </section>
        <section>
          <h2>Selected software projects</h2>
          <h3>Smart Study Assistant</h3>
          <p>
            Full-stack document learning application with FastAPI, SQLite, user
            sessions, PDF / PowerPoint ingestion, FAISS retrieval, and local
            model integration. Includes cited questions and answers, flashcards,
            quizzes, and learning history.
          </p>
          <h3>Kopi Rute — historical business project</h3>
          <p>
            Python / Tkinter cashier software with MySQL products and
            transactions, stock handling, receipt generation, reporting, and
            spreadsheet export. Separate website development experiments support
            the business presentation.
          </p>
          <h3>Archlink — demonstration project</h3>
          <p>
            React / TypeScript marketplace and project workspace with customer
            and architect views, proposals, milestones, messaging, and document
            workflows. D1 / R2 persistence routes; simulated finance interface.
          </p>
          <h3>Demand & Inventory Planner</h3>
          <p>
            Python forecasting and inventory planning prototype connecting
            demand, ingredient usage, stock coverage, and reorder calculations
            through a Streamlit dashboard and browser demonstration.
          </p>
        </section>
        <section>
          <h2>Business & technical experience</h2>
          <h3>WESSKY — co-founder / web and technical development</h3>
          <p>
            Brand web presence, editorial collection archive, and
            database-backed content management using Next.js, Prisma, and
            authenticated dashboard workflows.
          </p>
          <h3>Kopi Rute — founder / historical project</h3>
          <p>
            Coffee-business operations and technical development, including
            cashier and reporting workflows. The business is not represented as
            currently operating.
          </p>
        </section>
        <section>
          <h2>Technical skills</h2>
          <p>
            <strong>Web:</strong> React, Next.js, TypeScript, JavaScript, HTML,
            CSS, Tailwind CSS.
          </p>
          <p>
            <strong>Backend & data:</strong> Python, FastAPI, REST APIs, SQL,
            SQLite, MySQL, Prisma, Pandas, Git.
          </p>
          <p>
            <strong>AI:</strong> RAG, FAISS, BGE-M3, Ollama, PyTorch, computer
            vision, model evaluation.
          </p>
        </section>
        <section>
          <h2>Education</h2>
          <h3>BINUS University</h3>
          <p>
            Computer Science · Artificial Intelligence specialization ·
            Final-year student.
          </p>
        </section>
        <a className="text-action" href="/mohammad-resume.md" download>
          Download text resume ↓
        </a>
      </article>
    </PortfolioShell>
  );
}
