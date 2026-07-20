# Unify

A student social platform for engineering college students in Bangalore-area colleges. Closed community — accounts require admin approval before access is granted.

## How to run

The **Start application** workflow starts both services:
- **Frontend** (React + Vite): port 18662, preview at `/`
- **API server** (Express 5): port 8080, mounted at `/api`

Alternatively, the managed artifact workflows can run each service independently:
- `artifacts/unify: web` — frontend only
- `artifacts/api-server: API Server` — backend only

On first boot, the database is auto-seeded with 160 demo students, communities, posts, announcements, mentorship threads, marketplace listings, and DM conversations.

## Stack

| Layer | Technology |
|---|---|
| Package manager | pnpm workspaces (monorepo) |
| Language | TypeScript 5.9 |
| Backend | Express 5 |
| Database | PostgreSQL (Replit managed) |
| ORM | Drizzle ORM |
| Auth | Custom JWT (not Clerk) |
| Frontend | React 19 + Vite 7 |
| Routing | Wouter v3 |
| Data fetching | TanStack Query v5 |
| Styling | Tailwind CSS v4 + shadcn/ui |

## Demo credentials

Log in as the demo user: **oghemz** (password in auto-seed.ts). Admin panel is available to admin-role accounts.

## User preferences
