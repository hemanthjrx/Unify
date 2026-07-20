# Unify

A closed-community student social platform for engineering college students. Features include activity feed, communities, direct messaging, marketplace, freelancing, hackathons, mentorship, announcements, and an admin panel.

## Architecture

- **Frontend**: React 19 + Vite 7, served on port 5000 (Replit) or 5173 (local). Lives in `artifacts/unify/`.
- **Backend**: Express 5 + TypeScript, served on port 8080. Lives in `artifacts/api-server/`.
- **Database**: PostgreSQL via Drizzle ORM. Schema in `lib/db/`. Pushed automatically on start.
- **Auth**: Custom JWT (`JWT_SECRET` env var). Sessions via `SESSION_SECRET`.
- **Package manager**: pnpm workspaces.

## How to run (Replit)

The **Start application** workflow runs `node scripts/start-replit.mjs`, which:
1. Pushes the Drizzle schema (safe no-op if up to date).
2. Starts the API on port 8080 and the frontend on port 5000.

`DATABASE_URL` and `SESSION_SECRET` are provided automatically. Add `JWT_SECRET` via Replit Secrets.

## How to run (local)

```bash
pnpm install
cp .env.example .env   # fill in DATABASE_URL
psql -U postgres -c "CREATE DATABASE unify;"
pnpm dev
```

`pnpm dev` runs `scripts/dev.mjs` — a cross-platform Node.js bootstrap that validates env vars, pushes the schema, and starts both services with concurrently.

## Key scripts

| Script | Purpose |
|--------|---------|
| `scripts/dev.mjs` | Local dev bootstrap (reads `.env`, validates, starts both services) |
| `scripts/start-replit.mjs` | Replit start script (no `.env` needed, uses port 5000 for frontend) |
| `scripts/check-package-manager.mjs` | Preinstall guard — enforces pnpm, removes stale lock files |

## Environment variables

| Variable | Required | Notes |
|----------|----------|-------|
| `DATABASE_URL` | ✅ | Auto-provided on Replit; set in `.env` locally |
| `JWT_SECRET` | recommended | Add via Replit Secrets |
| `SESSION_SECRET` | optional | Auto-provided on Replit |

## User preferences

- Keep the existing pnpm workspace structure; do not migrate to a different monorepo tool.
- All scripts must be cross-platform (Windows CMD/PowerShell, macOS, Linux, Replit).
- Do not use shell-only syntax (`sh`, `export`, `rm`, `cp`) in `package.json` scripts — use Node.js scripts instead.
