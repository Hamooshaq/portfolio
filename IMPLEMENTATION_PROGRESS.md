# Commercial portfolio implementation — current handover

Updated: 2026-12-04, Asia/Jakarta. The current portfolio CMS milestone below supersedes the historical handover sections.

## Current phase
Portfolio integration and local CMS implementation are verified. Await approval for a dedicated portfolio database and hosting setup; production has not been changed. FORMA, RESERVA, WORKBASE and WESSKY are read-only references. Historical notes below are retained for continuity, not a current to-do list.

## Verified local state
- Portfolio: `/Users/project/portofolio`, branch `codex/portfolio-commercial-overhaul`, HEAD `948f041`. Existing extensive uncommitted overhaul changes preserved; not a clean baseline.
- FORMA: `/Users/project/forma-studio`, clean working tree, HEAD `d3089ff` matching owner handover. GitHub https://github.com/Hamooshaq/forma-studio. Correct production **https://forma-studio-demo-theta.vercel.app/**. The URL without `-theta` belongs to another website and must never be reused.
- RESERVA: `/Users/project/reserva-booking`, clean working tree, HEAD `95027b2` matching owner handover. GitHub https://github.com/Hamooshaq/reserva-booking. Production **https://reserva-booking-omega.vercel.app/**. Preserve V4 frontend and private sandbox architecture.
- WORKBASE: `/Users/project/workbase-agency` not yet created at reconciliation.
- Storage baseline: approximately 50 GiB available; no Next dev/start processes found.

## Owner-verified results (not yet re-run this session)
FORMA: responsive site, content/filter/detail pages, inquiry workflow, SEO, licensed imagery, successful GitHub-triggered Vercel deployment at d3089ff.
RESERVA: typecheck, lint, four integration tests, build, local production smoke test, GitHub deployment, live booking and regular/incognito workspace isolation all passed at 95027b2. Availability intersects studio hours, stylist hours/days, duration, reservations and future times intentionally.

## Database and credential boundaries
RESERVA uses dedicated Neon Free PostgreSQL (`reserva-booking`, database `neondb`, schema `reserva`, pooled connection, Ohio region). Local and Vercel DATABASE_URL are configured. Do not expose, rotate, reuse or reset these credentials/data. Owner confirmed on 2026-12-02 that the previously exposed credential has NOT been rotated. Rotation remains an owner action; update Vercel and local DATABASE_URL together and verify RESERVA afterward. Never request the credential in chat. WORKBASE work is independent of this action.
WORKBASE must use a separate Neon project if verified free capacity permits. Do not use RESERVA or any Supabase database. Budget Rp0. Supabase free capacity was exhausted; new Hugging Face compute was blocked by the PRO requirement.

## Remaining tasks
1. Verify Neon free capacity and WORKBASE deployment access.
2. Build independent WORKBASE with server authorization, isolated workspaces, clients/projects/tasks/team/invoices/reports, integer money and transactional writes.
3. Test business logic, authorization, cross-workspace access, persistence, database errors, browser/mobile UX; capture real screenshots.
4. Publish sanitized WORKBASE GitHub repo and Vercel deployment; connect and verify auto deploy.
5. FORMA/RESERVA final mobile QA, actual screenshots and accurate READMEs (no redesign).
6. Preserve and review WESSKY/Kopi Rute presentation; retain AI projects.
7. Integrate metadata and case studies into existing editorial portfolio, test, prepare/publish authorized deployment.
8. Stop only servers started by this session; report storage impact and limitations.

## Resume guidance
Read this file and current Git state before acting. Do not repeat completed projects or trust old deployment URLs. Record verified URLs, commits, tests and blockers below at each milestone. No secrets belong in this document.

## Latest scope change
2026-12-02: Owner requested a dedicated WESSKY platform audit and repair. Portfolio/WORKBASE work is paused for this new assignment. WORKBASE current clean HEAD is `57b784a` (verified); do not overwrite later owner changes. No Next server processes were running at the switch. RESERVA credential remains unrotated per owner.

## 2026-12-04 — Portfolio CMS mission (current)
The latest owner request supersedes the WESSKY assignment above. All showcased applications are reference-only. Implementation is restricted to this portfolio.
- Branch: `codex/portfolio-managed-content`, based on `948f041`; pre-existing editorial changes preserved. Ignored local source checkpoint under `.checkpoints/`.
- Verified source heads: FORMA `d3089ff`, RESERVA `95027b2`, WORKBASE `57b784a`, WESSKY `61b8352`.
- Verified public pages: FORMA https://forma-studio-demo-theta.vercel.app ; RESERVA https://reserva-booking-omega.vercel.app ; WORKBASE https://workbase-agency.vercel.app (Vercel production alias inspected); WESSKY https://wessky-co-archive.netlify.app . Browser captures taken without administrative mutations.
- Added typed case studies for all four, with WESSKY first as a real business. Existing six other projects retained.
- Implemented dedicated PostgreSQL schema, project repository, draft/public isolation, optimistic concurrency, admin sessions, database-backed login/write limits, bounded requests and validated WebP media uploads.
- Implemented `/dashboard`: login, project editing, draft/publish, archive/restore, duplicate, confirmation delete, order, preview, gallery, upload and unsaved-change protection.
- Public routes now consume a server content adapter. Static mode preserves the existing website until the dedicated CMS database is approved/configured. Managed outages never resurrect static/unpublished records.
- First typecheck passed; 8 automated tests passed (4 CMS suites + 4 existing POS tests). Further browser/build checks ongoing.
- Local QA uses explicitly development-only PGlite in ignored `.cms-test/`, never a hosted filesystem fallback or a showcased database.
- Infrastructure: no new resource, hosting change or production deployment performed. Dedicated portfolio database provisioning requires owner approval. No credentials copied from showcased applications.
- Next: complete browser workflows/mobile screenshots, harden media budget and least privilege setup, production build, documentation and request specific infrastructure/deployment approval.

## Verified milestone — portfolio and CMS ready for infrastructure review
- 10 public projects, including four new/revised commercial case studies; four legitimate AI projects remain available through filtering.
- Exact public WORKBASE URL: https://workbase-agency.vercel.app . WESSKY uses https://wessky-co-archive.netlify.app . FORMA uses the `-theta` URL.
- Typecheck, lint (zero warnings), 9 automated tests and production build passed. Production dependency audit reported zero vulnerabilities.
- 18 isolated local API workflow checks passed; browser exercised login → project creation → image upload → save → publish. Public project content appeared without a source edit. Private drafts/media were excluded from anonymous reads.
- Production-build smoke check: 19 routes passed; browser homepage had 10 cards, no broken loaded images, no horizontal overflow at 390 px, and zero console errors/warnings.
- Screenshot assets: `public/portfolio-artifacts/commercial/` (~468 KB), `docs/screenshots/`. Sources are actual public sites. RESERVA/WORKBASE inner authenticated workflows were deliberately not mutated; their screenshots currently show role-entry interfaces.
- Documentation: `docs/PORTFOLIO_CMS.md`, `docs/PORTFOLIO_CMS_TEST_REPORT.md`, `docs/CMS_API_QA.json`, `docs/PORTFOLIO_ROUTE_QA.json`.
- Current architecture: explicit static/managed content mode, dedicated PostgreSQL `portfolio` schema, single-admin hashed sessions, database-backed throttles, optimistic edit versions, bounded and re-encoded private media. Media total is capped transactionally at 50 MB. Local test storage cannot run in production.
- Remaining acceptance items: approve and provision a dedicated free portfolio database, apply separate runtime-role grants, set private admin configuration, verify hosted persistence/uploads, resolve hosting commercial-use eligibility, prepare reviewed preview, then obtain separate production cutover approval.
- No new cloud resource, billing change, showcased-app modification or production deployment occurred.
- Storage observations: PGlite dependency ~27 MB, isolated QA data ~39 MB, screenshots under 1 MB. Existing node_modules totals ~586 MB and .next ~361 MB after verification; their pre-task totals were not measured, so these are not claimed as incremental growth. No models, datasets or duplicate repositories downloaded.
- Resume: inspect current Git state; do not rebuild completed CMS. Read `docs/PORTFOLIO_CMS.md` and test reports. Secure local checkpoints and QA credentials are ignored, never deployment inputs. Ask only for the outstanding external resource/hosting approval.

- Git milestone: `edefc23` captures the previously uncommitted editorial foundation together with the CMS and commercial integration. Existing unrelated deployment/source changes remain untouched and uncommitted. No push was performed.
- Agent-started development/production servers and the isolated screenshot browser were stopped after verification.
