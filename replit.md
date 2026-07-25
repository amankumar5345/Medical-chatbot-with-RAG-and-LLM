# Movie Reviewer Analysis

A research workspace that turns movie reviews into explainable sentiment, theme, and comparison insights.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/movie-reviewer-analysis` — responsive React/Vite product UI and route pages.
- `artifacts/api-server/src/routes/movies.ts` — movie catalog, dashboard, compare, and review analysis endpoints.
- `lib/api-spec/openapi.yaml` — source of truth for typed API generation.
- `lib/db/src/schema/movies.ts` — PostgreSQL movie and review tables.
- `api/index.ts` and `vercel.json` — Vercel serverless API entrypoint and SPA routing.

## Architecture decisions

- The review analyzer is intentionally stateless and server-side so it works in serverless environments without local model files.
- Starter catalog rows are idempotently seeded on first API request, making a fresh environment immediately useful.
- The frontend uses generated OpenAPI hooks rather than hand-written fetch calls.

## Product

- Dashboard with review volume, sentiment trend, positive share, and recurring themes.
- Searchable movie library with sortable sentiment and rating signals.
- Per-movie analysis with sentiment breakdown, themes, evidence highlights, and recent reviews.
- Review text analyzer with confidence, summary, themes, and phrase-level signals.
- Two-movie comparison with rating, sentiment, and review-volume metrics.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Run `pnpm --filter @workspace/api-spec run codegen` after changing `lib/api-spec/openapi.yaml`.
- Local API requests use the `/api` prefix; Vercel serves the same prefix through `api/index.ts`.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
