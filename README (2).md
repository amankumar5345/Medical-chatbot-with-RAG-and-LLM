# Movie Reviewer Analysis

An explainable, server-side sentiment analyzer for movie reviews — no external
AI/API key required. Scores are derived from review language signals directly
on the server.

![CI](https://github.com/amankumar5345/Movie-Review-analyzer/actions/workflows/ci.yml/badge.svg)

## Stack

- **Monorepo:** pnpm workspaces, Node.js 24, TypeScript 5.9
- **Frontend:** Vite (static build output)
- **Backend:** Express, exposed as a Vercel serverless function (`api/index.ts`)
- **Database:** PostgreSQL via Drizzle ORM
- **Validation:** Zod / `drizzle-zod`

## Project layout

```
.
├── api/
│   └── index.ts                     # Serverless Express API entrypoint
├── artifacts/
│   └── movie-reviewer-analysis/     # Frontend app (Vite)
│       └── dist/public/             # Build output served as the SPA
├── lib/
│   └── db/
│       └── src/schema/movies.ts     # Drizzle schema (source of truth for DB shape)
├── scripts/
├── vercel.json                      # Build/output config + SPA & API rewrites
└── VERCEL_DEPLOY.md                 # Step-by-step Vercel deployment notes
```

## Prerequisites

- Node.js 24
- [pnpm](https://pnpm.io) (`corepack enable` will provision it for you)
- A PostgreSQL database (local for development, hosted for production —
  e.g. Neon, Supabase, or Railway Postgres)

## Getting started

```bash
git clone https://github.com/amankumar5345/Movie-Review-analyzer.git
cd Movie-Review-analyzer
corepack enable
pnpm install
```

Create a `.env` file (or export in your shell) with:

```
DATABASE_URL=postgres://user:password@host:port/dbname
```

Push the Drizzle schema to your database:

```bash
pnpm --filter @workspace/db run push
```

Run the app in development mode:

```bash
pnpm --filter @workspace/movie-reviewer-analysis run dev
```

> Confirm the exact dev script name against
> `artifacts/movie-reviewer-analysis/package.json` — adjust the command above
> if it differs.

## Available scripts

| Command | Description |
|---|---|
| `pnpm run typecheck` | Type-check every package in the workspace |
| `pnpm run build` | Typecheck, then build every package (frontend + API bundle) |
| `pnpm --filter @workspace/db run push` | Push the Drizzle schema to `DATABASE_URL` |

## API

Once running, these endpoints are available under `/api`:

| Endpoint | Purpose |
|---|---|
| `GET /api/healthz` | Health check — returns `{"status":"ok"}` |
| `GET /api/dashboard/summary` | Dashboard summary data |

The starter movie catalog is seeded idempotently on first API request, so a
fresh database is safe to point the app at.

## Deployment

This project is pre-configured for **Vercel**:

- `vercel.json` defines the build command, static output directory, and the
  SPA/API rewrites
- Full walkthrough: see [`VERCEL_DEPLOY.md`](./VERCEL_DEPLOY.md)

In short:
1. Import the repo at [vercel.com/new](https://vercel.com/new)
2. Set `DATABASE_URL` in Project Settings → Environment Variables (use a
   hosted Postgres provider, not a local connection string)
3. Run `pnpm --filter @workspace/db run push` against that production
   database once, before relying on the API
4. Deploy

## Continuous Integration

`.github/workflows/ci.yml` runs on every push and pull request to `main`:

- Installs dependencies with a frozen lockfile
- Runs `pnpm run typecheck` across the workspace
- Runs `pnpm run build` to verify the frontend and API bundle both compile

This is a verification workflow (build/typecheck), not a deploy step — Vercel's
GitHub App handles deploys automatically on top of it unless you've disabled
that integration.

## License

MIT
