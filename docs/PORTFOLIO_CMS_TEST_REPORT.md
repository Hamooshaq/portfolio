# Portfolio verification — 4 December 2026

## Verified this session

- `npm run typecheck`: PASS.
- `npm run lint`: PASS, zero warnings.
- `npm test`: PASS, 9 tests (5 CMS integration/security tests and 4 existing POS tests).
- `npm run build`: PASS with Next.js 16.4.6.
- `npm audit --omit=dev`: 0 reported vulnerabilities at verification time.
- `git diff --check`: PASS.
- Local production server: all 19 checked public/admin shell/metadata routes returned 200 without an application-error page. This is route availability, not proof of hosted AI inference. Details: `PORTFOLIO_ROUTE_QA.json`.
- Production browser: exactly 10 public project cards; zero failed loaded images; no horizontal overflow at 390 px; zero console errors or warnings on the inspected homepage.
- Browser category controls: AI projects remain present; full-stack projects include the newly integrated business applications. Mobile navigation opened correctly.
- WESSKY case study: correct page title, mobile layout without overflow and no broken loaded images.
- Local dashboard browser: admin login; add project; fill structured fields; upload an actual screenshot; choose a cover; save draft; publish confirmation and success state; inspect desktop/mobile layout. Temporary project was removed from the isolated QA database after testing.
- Local API workflow: 18 checks passed covering anonymous admin rejection, cross-origin rejection, login, draft creation/isolation, private preview, real image upload, private media isolation, malformed image rejection, publication, public media, stale update rejection, unpublication, media revocation, persistence across requests, and logout. Details: `CMS_API_QA.json`.
- PGlite test database persisted through development server restarts; the saved browser project remained present. Hosted persistence across deployments is **not yet verified**.
- Unit/integration coverage includes transactional media-budget enforcement and database-failure propagation. No application mutation can report success after its persistence operation fails.

## Evidence and boundaries

Screenshots are actual captures, not generated mockups. `public/portfolio-artifacts/commercial/` contains eight optimized desktop/mobile captures from the four live public websites (about 468 KB total). `docs/screenshots/` contains portfolio and local CMS captures. CMS images show a clearly named temporary QA project, not a fabricated client project.

FORMA, RESERVA, WORKBASE and WESSKY repositories were read-only inputs. Their public entry pages were inspected. No role entry, administrative mutation, customer form submission, booking, invoice or business record was created on those applications. RESERVA and WORKBASE made initial unauthenticated API requests that returned 401 before showing their demo landing pages. This does not establish whether their authenticated workflows currently pass. RESERVA/WORKBASE captures currently show their actual role-entry interfaces; deeper calendar/Kanban screenshots remain a presentation improvement requiring a permitted synthetic demo session.

Owner-reported WESSKY 23-test / zero-vulnerability result was not rerun and is identified as owner-reported in its case study. RLS and database role configuration were not independently audited in the live database during this portfolio-only scope. The existing AI demos remain linked; live model inference was not rerun.

Managed CMS tests used isolated local PostgreSQL-compatible PGlite. Dedicated hosted PostgreSQL, runtime-role permissions, hosted uploads, deployment persistence, domain configuration and production cutover are pending resource/hosting approval. No cloud integration is claimed complete. Browser checks were at 1440×1000 and 390×844; they are not a comprehensive WCAG audit or a Core Web Vitals benchmark.

Host Node 23.7.0 emits a tooling engine warning; all listed checks passed. Use supported Node LTS (24) for deployment.
