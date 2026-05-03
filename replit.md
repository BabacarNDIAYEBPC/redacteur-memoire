# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.

## SEO Implementation

All 25 public pages have complete SEO coverage:

- **Meta tags**: Title, description, canonical URL, Open Graph (title, description, image, url, locale fr_FR + alternates fr_BE, fr_CH, fr_CA), Twitter Cards (summary_large_image)
- **Hreflang tags**: 16 locales injected dynamically on every page: fr, fr-FR, fr-BE, fr-CH, fr-LU, fr-CA, fr-MC, fr-GP, fr-MQ, fr-GF, fr-CI, fr-ML, fr-GN, fr-AD, en-US, x-default
- **Geo-targeting**: France, Belgique, Suisse, Luxembourg, Canada, USA, Monaco, Andorre, Guadeloupe, Martinique, Guyane française, Côte d'Ivoire, Mali, Guinée
- **Structured data (JSON-LD)**: ProfessionalService schema in index.html (organization info, services, ratings, areaServed: 14 countries/territories), FAQPage schema on all memoire/service pages via MemoireTemplate, WebSite schema on home page
- **robots.txt**: Allows all crawlers + explicitly allows AI bots (GPTBot, PerplexityBot, ClaudeBot, ChatGPT-User, Google-Extended, Amazonbot, CCBot, Bytespider)
- **sitemap.xml**: 41 URLs with lastmod dates, proper priorities
- **llms.txt**: Full site description for AI engine consumption (services, tarifs, contact, all page URLs, zones géographiques desservies)
- **.well-known/ai-plugin.json**: AI plugin manifest for OpenAI/Perplexity discoverability
- **SEO function**: `applySEO(title, description, path)` in `src/lib/seo.ts` handles all meta tags + hreflang dynamically; `applyStructuredData(data)` injects JSON-LD

### Blog articles (4 indexable)
- `/blog/comment-structurer-memoire-master` — Structure mémoire Master, plan type, méthodologie
- `/blog/normes-apa-guide-complet` — Normes APA 7e édition, citations, bibliographie
- `/blog/comment-reussir-soutenance-these` — Soutenance thèse/mémoire, PowerPoint, jury, stress
- `/blog/eviter-plagiat-memoire` — Anti-plagiat, paraphrase, Compilatio, Turnitin, seuils
Each article uses `BlogArticleTemplate` with Article JSON-LD schema (headline, author, datePublished, publisher, keywords).

### Pages (41 public)
Home `/`, Services `/services`, Tarifs `/tarifs`, À Propos `/a-propos`, Blog `/blog`, Contact `/contact`, 10 memoire pages (`/memoire-dscg`, `/memoire-dec`, `/memoire-finance`, `/memoire-marketing`, `/memoire-psychologie`, `/memoire-management`, `/memoire-educateur-specialise`, `/memoire-rh`, `/tfe-infirmier`, `/memoire-communication`), Rapport de Stage `/rapport-de-stage`, Article Scientifique `/article-scientifique`, VAE `/vae`, PowerPoint Soutenance `/powerpoint-soutenance`, Pitch Soutenance `/pitch-soutenance`, Coaching Soutenance `/coaching-soutenance`, FAQ `/faq`, 11 geo pages (`/redaction-memoire-france`, `/redaction-memoire-belgique`, `/redaction-memoire-suisse`, `/redaction-memoire-canada`, `/redaction-memoire-luxembourg`, `/redaction-memoire-cote-ivoire`, `/redaction-memoire-senegal`, `/redaction-memoire-guinee`, `/redaction-memoire-mali`, `/redaction-memoire-usa`, `/redaction-memoire-monaco`), Mentions Légales `/mentions-legales`, CGV `/cgv`, Politique de Confidentialité `/politique-de-confidentialite`

### Geo Pages Template
`GeoTemplate.tsx` in `src/pages/geo/` — reusable template for country-specific landing pages with: flag emoji hero, country-specific introduction, local university listing, localized FAQ with FAQPage JSON-LD schema, adapted pricing/currency info, and CTA sections. Helper function `locationText()` handles French preposition grammar (en/au/aux/à).

## Admin App (Babacar)

Separate admin app at `/admin/` for the freelancer (Babacar NDIAYE) to create devis/factures himself and draft contracts with AI. Independent from the public site, password-protected.

- **Frontend**: `artifacts/admin-redacteur` (React + Vite, wouter, shadcn/ui). Pages: Login, Dashboard, Devis (list/new/detail), Factures (list/new/detail), Contrats IA (list/template picker → AI gen → markdown editor).
- **Backend**: routes mounted at `/api/admin/*` in `artifacts/api-server/src/routes/{adminAuth,adminDevis,adminFactures,adminContracts}.ts`. All routes protected by `requireAdmin` middleware.
- **Auth**: cookie-based HMAC session (`admin_session`, 30 days, httpOnly, sameSite=lax). Single password (`ADMIN_PASSWORD` env var). Session secret in `ADMIN_SESSION_SECRET`. Login rate-limited per IP (5 attempts / 15 min, then 15 min lockout). Timing-safe password comparison.
- **DB tables** (in `lib/db/src/schema/admin.ts`): `clients`, `devis`, `factures`, `contracts` — all with JSON `lines`, decimal totals, status enums, unique numbers.
- **Doc numbering**: `DEV{yymmdd}-{rnd}` / `FAC{yymmdd}-{rnd}` with collision retry (`insertWithUniqueNumber` in `utils/generateDocPdf.ts`).
- **PDF**: on-demand via PDFKit (`utils/generateDocPdf.ts` — multi-line devis/facture template + markdown contract template, brand colours navy/cyan, logo from `redacteurmemoire/public/images/logo.png`).
- **Email**: SMTP via `utils/mailer.ts` (shared with public site). PDF attached to outgoing devis/facture emails.
- **AI contracts**: Anthropic `claude-sonnet-4-6` via `AI_INTEGRATIONS_ANTHROPIC_*` env vars. 3 templates in `utils/contractTemplates.ts`: contrat de prestation, NDA, coaching. Generated markdown stored in DB and editable.
- **ID parsing**: `parseId()` in `middleware/adminAuth.ts` validates positive integers, returns 400 on bad IDs.
- **Required env vars**: `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `DATABASE_URL`, `AI_INTEGRATIONS_ANTHROPIC_BASE_URL`, `AI_INTEGRATIONS_ANTHROPIC_API_KEY`, plus existing SMTP_* for emails.

### Security Headers
Express middleware in `api-server/src/app.ts` sets: HSTS, X-Frame-Options, X-Content-Type-Options, X-XSS-Protection, Referrer-Policy, Permissions-Policy, and Content-Security-Policy (with environment-aware `frame-ancestors` and `connect-src` — relaxed in dev for Replit preview, strict in production).
