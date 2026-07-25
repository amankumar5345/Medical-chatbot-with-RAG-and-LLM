# Deploy Movie Reviewer Analysis to Vercel

This project is prepared for a Vercel deployment with:

- A Vite static frontend in `artifacts/movie-reviewer-analysis/dist/public`
- A serverless Express API entrypoint at `api/index.ts`
- SPA and API rewrites in `vercel.json`
- PostgreSQL-backed movie and review data through Drizzle

## 1. Push the project to GitHub

Create a GitHub repository and push this project:

```bash
git init
git add .
git commit -m "Build Movie Reviewer Analysis"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/movie-reviewer-analysis.git
git push -u origin main
```

## 2. Import it into Vercel

1. Open [vercel.com/new](https://vercel.com/new).
2. Import the GitHub repository.
3. Keep the repository root as the project root.
4. Vercel will use the checked-in `vercel.json`.
5. Deploy once to create the project.

## 3. Add the database connection

The API uses `DATABASE_URL` at runtime. In Vercel, open:

**Project Settings → Environment Variables**

Add:

```text
DATABASE_URL = your-production-postgres-connection-string
```

Add it for **Production**, **Preview**, and **Development** as needed.

Use a hosted PostgreSQL provider for Vercel, such as Neon, Supabase Postgres, or Railway Postgres. Do not copy a temporary local database URL into Vercel.

## 4. Create the production tables

The schema is defined in `lib/db/src/schema/movies.ts`. Apply it to your hosted database before relying on the API:

```bash
DATABASE_URL="your-production-postgres-connection-string" \
pnpm --filter @workspace/db run push
```

The API idempotently seeds the starter movie catalog on its first request. It is safe to redeploy or refresh after that.

## 5. Verify the deployment

After Vercel finishes, check:

```bash
curl https://YOUR_DOMAIN.vercel.app/api/healthz
curl https://YOUR_DOMAIN.vercel.app/api/dashboard/summary
```

Expected health response:

```json
{"status":"ok"}
```

If the frontend loads but API calls fail, check that `DATABASE_URL` is present in the same Vercel environment that was deployed, then redeploy.

## Notes

- No API key is required for the included analysis flow; it is a server-side explainable sentiment scorer based on review language signals.
- If you later replace it with an external model or movie-data API, add those credentials as Vercel environment variables and read them only from server-side code.
- Keep API calls under `/api/...`; the frontend already uses this path and Vercel routes it to `api/index.ts`.