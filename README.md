# Unify

A closed-community student social platform for engineering college students. Features include activity feed, communities, direct messaging, marketplace, freelancing, hackathons, mentorship, announcements, and an admin panel.

---

## Prerequisites

Install these once on your machine:

| Tool | Version | Install |
|------|---------|---------|
| Node.js | 20 or later | [nodejs.org](https://nodejs.org) — download LTS |
| pnpm | latest | `npm install -g pnpm` |
| PostgreSQL | 14 or later | [postgresql.org/download](https://www.postgresql.org/download/) or use [Neon](https://neon.tech) (free hosted) |

Make sure PostgreSQL is **running** before you start.

---

## Quickstart

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd unify

# 2. Install all dependencies
pnpm install

# 3. Copy the environment template
#    Windows (Command Prompt):
copy .env.example .env
#    Windows (PowerShell) / macOS / Linux:
cp .env.example .env

# 4. Open .env and fill in DATABASE_URL (see Environment variables below)

# 5. Create the database (first time only)
psql -U postgres -c "CREATE DATABASE unify;"

# 6. Start the app
pnpm dev
```

On the first `pnpm dev` run:
- The Drizzle schema is pushed automatically.
- Demo data is seeded (160 students, communities, posts, etc.).
- Both the API server and frontend start together.

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| API | http://localhost:8080 |

Both services start with colour-coded output. Press `Ctrl+C` to stop both.

---

## Running on Replit

The project runs on Replit without a `.env` file. Replit provides `DATABASE_URL` automatically. Add `JWT_SECRET` and `SESSION_SECRET` via **Secrets** (the lock icon in the sidebar), then click **Run**.

The frontend is served on port 5000 (Replit's webview port) instead of 5173.

---

## VS Code

Open the project folder in VS Code, then:

- **Terminal → Run Task → Start Unify** (runs `pnpm dev`)
- **Ctrl+Shift+B** (same shortcut)

VS Code will suggest installing recommended extensions (ESLint, Prettier, Tailwind CSS IntelliSense, DotENV).

---

## Environment variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | ✅ | — | PostgreSQL connection string |
| `JWT_SECRET` | recommended | insecure dev value | Secret for signing auth tokens |
| `SESSION_SECRET` | optional | — | Session cookie secret |

See `.env.example` for a full annotated template.

---

## Demo accounts

After first boot the database is seeded. Log in with:

| Account | Role | Notes |
|---------|------|-------|
| `oghemz` | Student | Main demo user — followers, coins, DMs |
| `admin` | Admin | Admin panel access |
| `moderator` | Moderator | Moderation tools |

Passwords are in `artifacts/api-server/src/auto-seed.ts`.

---

## Resetting the database

```bash
# Drop and recreate
psql -U postgres -c "DROP DATABASE unify;"
psql -U postgres -c "CREATE DATABASE unify;"

# Push schema + start (seed runs automatically)
pnpm dev
```

---

## Common issues

### PostgreSQL is not reachable

Make sure the database server is running:

```bash
# macOS
brew services start postgresql@16

# Linux
sudo systemctl start postgresql

# Windows (run as Administrator)
net start postgresql-x64-16
```

### `DATABASE_URL` error on start

Copy `.env.example` to `.env` and fill in your PostgreSQL password:
```
postgresql://USERNAME:PASSWORD@localhost:5432/unify
```

Alternatively, use a hosted database like [Neon](https://neon.tech) (free tier) and paste its connection string.

### Port already in use

Stop the conflicting process, or change the default ports in your `.env`:
```env
# These override the defaults (8080 for API, 5173 for UI)
# Set them before running pnpm dev
```

Then edit `scripts/dev.mjs` and update the `PORT` values in the `concurrently` block.

### Schema push fails — "database does not exist"

```bash
psql -U postgres -c "CREATE DATABASE unify;"
```

### Uploaded files disappear after restart

Uploads are saved to the OS temp directory (`%TEMP%` on Windows, `/tmp` on macOS/Linux) and are cleared on restart. This is a known limitation — persistent object storage is a planned improvement.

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
│   ├── dev.mjs                # Local dev bootstrap (pnpm dev)
│   ├── start-replit.mjs       # Replit-specific start script
│   └── check-package-manager.mjs  # Cross-platform preinstall guard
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
