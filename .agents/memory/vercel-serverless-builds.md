---
name: Vercel serverless builds
description: Vercel deployment requires static build defaults and a serverless API adapter in this workspace.
---

For Vercel-ready React/Vite apps in this workspace, the Vite config must tolerate standalone builds without workflow-provided `PORT` and `BASE_PATH`, while the API needs a root-level serverless entrypoint and SPA/API rewrites.

**Why:** Managed preview workflows inject `PORT` and `BASE_PATH`, but Vercel invokes the build outside those workflows and otherwise fails before compiling the frontend.

**How to apply:** Keep local preview values as safe defaults, preserve `/api` as the browser-facing prefix, and require production database configuration through Vercel environment variables rather than local files.