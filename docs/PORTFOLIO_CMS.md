# Portfolio content management

## Architecture
Existing Next.js 16 / React / TypeScript editorial pages remain in place. `config/portfolio.ts` is an initial published snapshot. `lib/cms/public.ts` selects an explicit content mode. In managed mode, server-rendered home, category, case-study and sitemap routes query only published PostgreSQL records. No deployment is required when an administrator publishes. An outage renders a clear retry/contact state; it never falls back to potentially unpublished static content.

`/dashboard` authenticates on the server and renders only a login screen to anonymous visitors. Every administrative API operation independently validates a database-backed session. Preview pages require the same identity. Passwords are verified with scrypt; only a salted hash is configured. Session tokens are random, stored hashed in PostgreSQL, and sent in HttpOnly/SameSite=Strict cookies (Secure in production). Password-hash changes invalidate existing sessions. Sessions expire after eight hours and logout deletes the server session.

The dedicated `portfolio` schema contains projects (JSONB structured content, unique slug, state, order, optimistic version), sessions, rate limits, media, and an atomic media-budget counter. Parameterized SQL and schema validation protect writes. Global single-admin login throttling is shared across hosting instances; it can temporarily lock out the owner during deliberate abuse. Provider-level request protection remains useful.

For this small, single-admin screenshot library, bounded WebP images are stored in PostgreSQL bytea. This deliberately avoids a second storage provider, public draft buckets and serverless local-disk persistence. Input JPEG/PNG/WebP is limited to 4 MB and 20 megapixels, decoded and re-encoded with Sharp, stripped of metadata, resized to at most 1920 px, and capped at 2 MB per output. An atomic database trigger enforces a 50 MB total. Images are served only if referenced by a published project or requested by an authenticated admin. Responses are no-store so unpublishing revokes subsequent anonymous reads. Anyone who previously downloaded public media can retain their copy. Media unlinked from a project remains stored to avoid destructive deletion of shared images; operator maintenance is required when the cap is reached. This design trades CDN efficiency for simple private-media access and low operating complexity; move to private object storage with authorized reads if the portfolio grows.

## Local development

- Install with `npm ci` using an active Node LTS version supported by Next.js (Node 24 recommended).
- Default static mode: `npm run dev` works without CMS credentials.
- Isolated CMS QA: `node scripts/cms-local-qa.mjs` starts port 3100 with `.cms-test/` PGlite data and a generated local-only password saved with mode 0600 in `.checkpoints/qa-password`. Keep both directories ignored. This mode is rejected in production and is never a hosting persistence strategy.
- `node scripts/cms-api-qa.mjs` tests the local server and writes non-sensitive results to `docs/CMS_API_QA.json`. It only targets localhost and cleans up its project fixture.
- `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.

## Provisioning and production — approval required

No resource has been created and no production configuration has been changed for this task. Do not use any showcased application's connection string. Inspect the owner's actual Neon Free account capacity before creating a **dedicated portfolio project**. The current published Free plan includes 100 projects, 1 GB PostgreSQL storage per project (20 GB/account), 100 CU-hours/project and 5 GB public egress/project. Free quotas can suspend service; they are not an uptime guarantee. Recheck https://neon.com/docs/introduction/plans at activation. The application's media cap is below the database allowance, but account-wide utilization and traffic still matter.

The existing portfolio is on Vercel. Vercel Hobby is limited to personal/non-commercial use: https://vercel.com/docs/plans/hobby . Because this portfolio explicitly promotes freelance services, do not assume Hobby eligibility. Resolve hosting terms before production deployment; no paid upgrade or billing change is authorized. A permitted free host with Next.js server support is required if the existing plan does not permit this usage. Preview and production must not share write-capable CMS credentials by default.

1. After owner approval, create the dedicated free database and verify the plan has no paid activation.
2. Copy `.env.example` to a private local configuration. Set the migration-owner URL temporarily only for initialization with `sslmode=verify-full`.
3. Run `node --env-file=.env.local --import tsx scripts/cms-init.ts`. It creates only the `portfolio` schema and seeds missing slugs transactionally; it does not overwrite managed edits.
4. Create a separate `portfolio_app` login through the provider's secure UI and apply `db/runtime-grants.sql` as the migration owner. Use only the limited runtime credential in hosting. Do not put the owner credential in the application environment.
5. Generate a strong password through a password manager. Pipe it privately to `node scripts/cms-password.mjs`; set only its resulting hash as `PORTFOLIO_ADMIN_HASH`. Never put passwords in shell arguments, chat, logs or Git.
6. Set `PORTFOLIO_DATABASE_URL`, `PORTFOLIO_ADMIN_HASH`, `PORTFOLIO_ORIGIN` (exact HTTPS origin, no trailing slash), and `PORTFOLIO_CONTENT_MODE=managed` in approved hosting. No `NEXT_PUBLIC_` secrets. TLS verification is mandatory in production.
7. Use a separate test database for a write-enabled preview; otherwise keep preview in static mode with no admin credentials. Never point test scripts at production.
8. Verify login, create a clearly labeled temporary draft, upload, preview, publish, anonymous access, unpublish, logout and persistence across a deployment. Remove only that approved test project. Obtain production deployment approval before cutover.

## Owner workflow

Login → Add project → enter title/slug/headline/summary → select project type and categories → add role/problem/solution/features/architecture → upload actual screenshots with alt text → use one as cover → save → preview saved version → publish. Save updates to an already published project go live immediately. To prepare changes privately, unpublish first; there is no separate unpublished revision of an already-published project. Archive hides a project; restore returns it as a draft. Duplicate produces a draft with a unique slug. Reordering and deletion are disabled or confirmed where appropriate. A stale version from another tab is rejected instead of overwriting a newer edit.

## Backup, rollback and maintenance

Before migrations or production changes, take an approved provider snapshot or private pg_dump of the dedicated database. Dumps contain session hashes and private drafts: never commit them. Keep a working deployment pinned. Roll back code without resetting the database. Do not switch an existing managed deployment back to static mode automatically: doing so can republish seed projects the owner has unpublished. Restore the matching database snapshot only with explicit approval and after checking newer content.

Use the runtime role; keep migration credentials out of hosting. Review free quotas and stale media periodically. Changing the admin hash revokes existing sessions; coordinate this only with the owner. Rate-limit counters use fixed keys and do not retain IP addresses. Expired sessions are removed at successful login. Screenshot bodies are intentionally immutable; replacing an image creates a new asset. Dependencies should be audited before releases.
