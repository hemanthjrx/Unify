# Unify

A closed-community student social platform for engineering college students. Features include activity feed, communities, direct messaging, marketplace, freelancing, hackathons, mentorship, announcements, and an admin panel.

---

## Prerequisites

Install these once on your machine:

| Tool | Version | Install |
|------|---------|---------|
| Node.js | 20 or later | [nodejs.org](https://nodejs.org) — download LTS |
| pnpm | latest | `npm install -g pnpm` |
| PostgreSQL | 14 or later | [postgresql.org/download](https://www.postgresql.org/download/) |

Make sure PostgreSQL is **running** before you start.

---

## Installation

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd unify

# 2. Install all dependencies
pnpm install

# 3. Copy the environment template
cp .env.example .env        # Mac / Linux
copy .env.example .env      # Windows CMD
```

Then open `.env` and fill in your database password (see [Environment variables](#environment-variables) below).

---

## First-time setup

Create the database in PostgreSQL (only needed once):

```bash
psql -U postgres -c "CREATE DATABASE unify;"
```

That's it. When you run `pnpm dev` for the first time it will:

1. Check PostgreSQL is reachable
2. Push the database schema automatically
3. Seed demo data on first boot (160 students, communities, posts, etc.)
4. Start the API server and frontend together

---

## Running in development

```bash
pnpm dev
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| API | http://localhost:8080 |

Both services start together with colour-coded output. Press `Ctrl+C` to stop both.

---

## VS Code

Open the project folder in VS Code, then either:

- **Terminal → Run Task → Start Unify** (runs `pnpm dev`)
- **Ctrl+Shift+B** (same shortcut for the default build task)

VS Code will suggest installing recommended extensions (ESLint, Prettier, Tailwind CSS IntelliSense, DotENV) on first open.

---

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `JWT_SECRET` | recommended | Secret for signing auth tokens. A default is used in dev if omitted, but set it explicitly for any shared environment. |
| `SESSION_SECRET` | optional | Session cookie secret |

Example `.env`:
```env
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/unify
JWT_SECRET=any-long-random-string
SESSION_SECRET=another-long-random-string
```

---

## Demo accounts

After first boot the database is auto-seeded. Log in with:

| Account | Role | Notes |
|---------|------|-------|
| `oghemz` | Student | Main demo user — has followers, coins, DMs |
| `admin` | Admin | Access to the admin panel |
| `moderator` | Moderator | Moderation tools |

Passwords are set in `artifacts/api-server/src/auto-seed.ts` (search for the username).

---

## How to reset the database

To wipe all data and re-run the seed from scratch:

```bash
# Drop and recreate the database
psql -U postgres -c "DROP DATABASE unify;"
psql -U postgres -c "CREATE DATABASE unify;"

# Push schema and start (seed runs automatically on next boot)
pnpm dev
```

Or use the reset-seed script if one exists:

```bash
pnpm --filter @workspace/scripts run reset-seed
```

---

## Common issues

### `pnpm dev` says PostgreSQL is not reachable

Make sure the database server is running:

```bash
# Mac
brew services start postgresql@16

# Linux
sudo systemctl start postgresql

# Windows (run as Administrator)
net start postgresql-x64-16
```

### `DATABASE_URL` error on start

Copy `.env.example` to `.env` and fill in your PostgreSQL password. The connection string format is:
```
postgresql://USERNAME:PASSWORD@localhost:5432/unify
```

### Port already in use

Something else is using port `8080` or `5173`. Either stop that process or set different ports in your `.env`:
```env
API_PORT=8081
UI_PORT=3000
```

### Schema push fails — "database does not exist"

Create the database first:
```bash
psql -U postgres -c "CREATE DATABASE unify;"
```

### Uploaded images disappear after restart

Image uploads are currently saved to `/tmp` which is cleared on restart. This is a known limitation — see the object storage migration task for a permanent fix.

---

## Project structure

```
/
├── artifacts/
│   ├── api-server/     # Express 5 backend (TypeScript, Drizzle ORM)
│   └── unify/          # React 19 + Vite 7 frontend
├── lib/
│   ├── db/             # Drizzle schema + database client
│   ├── api-spec/       # OpenAPI spec + Orval codegen config
│   ├── api-client-react/  # Generated React Query hooks
│   └── api-zod/        # Generated Zod schemas
├── scripts/
│   └── dev.mjs         # Local dev bootstrap (runs on `pnpm dev`)
├── .env.example        # Environment variable template
└── brain.md            # Project architecture reference
```

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Language | TypeScript 5.9 |
| Backend | Express 5 |
| Database | PostgreSQL + Drizzle ORM |
| Auth | Custom JWT |
| Frontend | React 19 + Vite 7 |
| Routing | Wouter v3 |
| Data fetching | TanStack Query v5 |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Package manager | pnpm workspaces |
