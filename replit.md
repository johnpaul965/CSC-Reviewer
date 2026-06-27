# CSE Intelligence System

An evidence-based Philippine Civil Service Exam preparation platform with a question bank, frequency analysis, high-yield reviewers, study plans, and a full practice exam engine.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/cse-intel run dev` — run the frontend
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/scripts run seed` — reseed the database with questions, topics, and reviewer items
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, wouter, TanStack Query, shadcn/ui, Recharts
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — single source of truth for all API contracts
- `lib/db/src/schema/questions.ts` — questions, topics, reviewer items tables
- `artifacts/api-server/src/routes/` — all API route handlers
- `artifacts/cse-intel/src/` — React frontend (pages + components)
- `scripts/src/seed.ts` — database seed script

## Architecture decisions

- Content (questions, reviewer items, study plans) is seeded into the DB from `scripts/src/seed.ts`. Study plans are in-memory on the API server since they are static reference data.
- Practice exam state (active exam questions) is stored in a server-side Map keyed by UUID. For production, replace with Redis or a DB table.
- The CSE passing rate is hardcoded at 80% (the official CSE passing threshold).
- Frequency analysis data is also served as static structured data from the topics route (no need to recompute).

## Product

- **Dashboard** — real-time overview: indexed questions, high-confidence topic count, avg exam relevance, top-ranked high-yield topics, subject breakdown with progress bars
- **Question Bank** — filterable question browser (by subject, difficulty, search), expandable answers and explanations with exam relevance scores
- **Frequency Analysis** — six-category statistical breakdown of most likely exam topics with confidence levels and importance scores
- **High-Yield Reviewer** — Top 100 lists across Grammar, Math, Analogies, Logic, Constitution, Government, General Info — each with rank, why it matters, common traps, and fast solution strategies
- **Study Plans** — 7, 14, 30, and 60-day structured plans with daily schedules, focus areas, and activities
- **Practice Exam** — configurable mock exam (subject, difficulty, count), timed active exam with question navigator, and detailed results with subject breakdown and per-question review

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Always run `pnpm --filter @workspace/db run push` after schema changes, then run seed to repopulate data
- The seed script DELETES all existing data before inserting — do not run it in production
- After each OpenAPI spec change, re-run `pnpm --filter @workspace/api-spec run codegen` before editing routes or frontend

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
