# Workspace

## Overview

pnpm workspace monorepo using TypeScript. AB Paving Glasgow — a multi-page paving company website built with React + Vite + TypeScript, plus a shared Express API server.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React 19 + Vite + TypeScript + Tailwind CSS v4 + shadcn/ui
- **Routing**: React Router DOM v6
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle for server), Vite (frontend)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── ab-paving/           # AB Paving Glasgow website (React + Vite)
│   │   ├── src/
│   │   │   ├── pages/       # Route pages (Index, About, Gallery, etc.)
│   │   │   │   ├── seo/     # SEO-targeted landing pages
│   │   │   │   ├── locations/ # Location-specific pages (Glasgow areas)
│   │   │   │   ├── projects/  # Case study pages
│   │   │   │   └── blog/    # Blog/guide pages
│   │   │   ├── components/  # Shared components (Header, Footer, etc.)
│   │   │   │   └── ui/     # shadcn/ui components
│   │   │   └── assets/     # Images (logo, hero, services, etc.)
│   │   └── public/         # Static assets (favicon, og image, sitemap)
│   └── api-server/          # Express API server
├── lib/                     # Shared libraries
│   ├── api-spec/            # OpenAPI spec + Orval codegen config
│   ├── api-client-react/    # Generated React Query hooks
│   ├── api-zod/             # Generated Zod schemas from OpenAPI
│   └── db/                  # Drizzle ORM schema + DB connection
├── scripts/                 # Utility scripts
├── pnpm-workspace.yaml      # pnpm workspace config
├── tsconfig.base.json       # Shared TS options
├── tsconfig.json            # Root TS project references
└── package.json             # Root package
```

## Running the Website

Dev server: `PORT=25057 BASE_PATH=/ pnpm --filter @workspace/ab-paving run dev`
- The workflow "AB Paving Website" handles this automatically
- PORT and BASE_PATH env vars are required by vite.config.ts

## Website Pages (ab-paving)

### Main pages
- `/` — Home (Index)
- `/about` — About the company
- `/block-paving-driveways` — Block paving service
- `/patios-slabbing` — Patios & slabbing service
- `/landscaping` — Landscaping service
- `/garden-transformations` — Garden transformations
- `/resin-driveways` — Resin driveways
- `/gravel-driveways` — Gravel driveways
- `/gallery` — Photo gallery
- `/reviews` — Customer reviews
- `/contact` — Contact / quote form
- `/privacy-policy` — Privacy policy
- `/terms` — Terms & conditions

### SEO pages
- `/gravel-driveway-cost`, `/cheap-driveways`, `/driveway-installers`, `/driveway-repairs`, `/gravel-vs-block-paving`

### Location pages
- `/driveways-giffnock`, `/driveways-newton-mearns`, `/driveways-clarkston`, and many more Glasgow-area pages

### Project case studies
- `/projects/block-paving-newton-mearns`, `/projects/patio-giffnock`, etc.

### Blog/guides
- `/driveway-cost-glasgow`, `/block-paving-vs-resin-driveways`, etc.

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all lib packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — only `.d.ts` files emitted; JS bundling via esbuild/vite
- **Project references** — libs must declare dependencies in `references`

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/ab-paving` (`@workspace/ab-paving`)

AB Paving Glasgow website. A static React + Vite site with no backend dependency. All data is static (in-component). Uses EmailJS for contact form.

- Dev: `PORT=25057 BASE_PATH=/ pnpm --filter @workspace/ab-paving run dev`
- Build: `pnpm --filter @workspace/ab-paving run build` → `dist/public/`
- Key deps: react-router-dom, tailwindcss, shadcn/ui, framer-motion, @emailjs/browser, react-hook-form, zod

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /healthz`
- Depends on: `@workspace/db`, `@workspace/api-zod`

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

### `lib/api-spec` (`@workspace/api-spec`)

OpenAPI spec and Orval codegen config.

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec.

### `scripts` (`@workspace/scripts`)

Utility scripts package.
