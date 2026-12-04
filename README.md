# Mohammad — Full-Stack Software Developer & AI Engineer

A professional portfolio organized around websites, business applications, backend services, and AI integration. Case studies distinguish historical business work, demonstrations, local applications, and research.

## Architecture

Next.js App Router renders the landing page and case studies statically. Typed project data lives in `config/portfolio.ts`. Client code is limited to navigation, filters, print controls, and dedicated interactive demo routes. The landing page does not wait for GitHub or model APIs.

- `/full-stack`, `/business`, `/ai`: relevant work for different audiences.
- `/services`: freelance and agency engagement capabilities.
- `/work/[slug]`: project scope, role, architecture, decisions, evidence, and limits.
- `/resume`: accessible HTML resume with browser PDF printing.
- `/demos/archlink`: standalone in-memory workspace demonstration; no authentication or payments.
- `/demos/inventory`: local scenario calculations over bundled example forecasts.
- `/demos/study`: optional public Hugging Face integration; upload only non-sensitive sample documents.

## Local development

Use Node 22 LTS and the committed lockfile.

```sh
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
npm start
```

The main portfolio needs no environment variables or database. The study demo can use the optional `NEXT_PUBLIC_SMART_STUDY_SPACE_ID` override. Keep any real credentials out of `NEXT_PUBLIC_*`, Git, screenshots, and deployment artifacts.

## Structure

```text
app/                    Static routes, metadata, demo pages
components/portfolio/   Project filters, site shell, contact, print controls
components/demos/       Isolated Archlink browser demo
components/projects/    Existing inventory and AI interfaces
config/portfolio.ts     Reviewed case-study content
public/                 Public images and text resume
scripts/                Maintenance utilities
docs/                   Audit, QA evidence, and deployment handoff
```

## Content policy

No fake clients, impact metrics, skill percentages, or testimonials. Archlink is a demonstration. Kopi Rute is historical. The study assistant public demo is not the thesis runtime. Screenshot provenance and limitations are recorded in `docs/IMPLEMENTATION-REPORT.md`.

## Deployment

Review hosting commercial-use eligibility before deploying this freelance-oriented portfolio. Do not promote to production or change hosting without approval. The target budget remains Rp0; no new service has been provisioned. The public production URL remains `https://portfolio-umber-chi-69.vercel.app` until a reviewed preview is promoted.

## Provenance

The Archlink demo adapts the existing local Archlink project at `/Users/project/Figma`. Its stylesheet is scoped to `.archlink-demo`; its sample data is not connected to the standalone application's database routes. The inventory and study interfaces were retained from the existing portfolio and moved off the landing page.


## Managed portfolio CMS (December 2026)

The portfolio now includes FORMA, RESERVA, WORKBASE and the live Netlify WESSKY platform, alongside the existing full-stack and AI projects. `/dashboard` provides a private single-admin editor. Static content remains the default until dedicated persistence is provisioned and approved. See [setup, security, infrastructure, owner workflow and rollback](docs/PORTFOLIO_CMS.md), [verification](docs/PORTFOLIO_CMS_TEST_REPORT.md), and [progress](IMPLEMENTATION_PROGRESS.md).
