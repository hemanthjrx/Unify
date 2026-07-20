#!/usr/bin/env node
/**
 * scripts/dev.mjs
 * Local development bootstrap — works on Windows, Mac, and Linux.
 *
 * What it does:
 *   1. Checks that .env exists — prints clear instructions if not.
 *   2. Parses .env and injects vars into process.env.
 *   3. Validates required environment variables.
 *   4. Checks that PostgreSQL is reachable on the configured host/port.
 *   5. Pushes the Drizzle schema (safe no-op if already up to date).
 *   6. Starts the API server and Vite frontend concurrently.
 */

import { existsSync, readFileSync } from "fs";
import { createConnection } from "net";
import { spawn } from "child_process";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const IS_WIN = process.platform === "win32";
const PNPM = IS_WIN ? "pnpm.cmd" : "pnpm";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function parseEnvFile(filePath) {
  const lines = readFileSync(filePath, "utf-8").split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const raw = trimmed.slice(eq + 1).trim();
    const val = raw.replace(/^(["'`])([\s\S]*)\1$/, "$2"); // strip quotes
    if (key && !(key in process.env)) process.env[key] = val;
  }
}

function checkPostgres(url, timeoutMs = 5000) {
  return new Promise((resolve, reject) => {
    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      return reject(new Error(`DATABASE_URL is not a valid URL: ${url}`));
    }
    const host = parsed.hostname || "localhost";
    const port = parseInt(parsed.port || "5432", 10);
    const socket = createConnection({ host, port });
    const timer = setTimeout(() => {
      socket.destroy();
      reject(new Error(`Timed out after ${timeoutMs}ms connecting to ${host}:${port}`));
    }, timeoutMs);
    socket.on("connect", () => { clearTimeout(timer); socket.destroy(); resolve(); });
    socket.on("error", (err) => { clearTimeout(timer); reject(err); });
  });
}

function runCommand(cmd, args, extraEnv = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      stdio: "inherit",
      cwd: ROOT,
      env: { ...process.env, ...extraEnv },
      shell: IS_WIN,
    });
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Command exited with code ${code}`));
    });
    child.on("error", reject);
  });
}

// ─── Step 1 — Check .env exists ───────────────────────────────────────────────

const envPath = resolve(ROOT, ".env");

if (!existsSync(envPath)) {
  console.error(`
╔═══════════════════════════════════════════════════════════════╗
║  ❌  .env file not found                                      ║
╠═══════════════════════════════════════════════════════════════╣
║                                                               ║
║  1. Copy the template:                                        ║
║       cp .env.example .env        (Mac / Linux)               ║
║       copy .env.example .env      (Windows CMD)               ║
║                                                               ║
║  2. Open .env and fill in your PostgreSQL details:            ║
║       DATABASE_URL=postgresql://postgres:pass@localhost/unify ║
║                                                               ║
║  3. Run again:  pnpm dev                                      ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
`);
  process.exit(1);
}

// ─── Step 2 — Parse .env ──────────────────────────────────────────────────────

parseEnvFile(envPath);

// ─── Step 3 — Validate required variables ────────────────────────────────────

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error(`
❌  DATABASE_URL is missing from your .env file.

Add a line like:
    DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/unify

Then run: pnpm dev
`);
  process.exit(1);
}

if (!process.env.JWT_SECRET) {
  console.warn("⚠️   JWT_SECRET not set — using insecure default. Set it in .env for production.");
}

// ─── Step 4 — Check PostgreSQL is reachable ───────────────────────────────────

process.stdout.write("🔍  Checking PostgreSQL connection... ");
try {
  await checkPostgres(DATABASE_URL);
  console.log("✅  connected\n");
} catch (err) {
  console.log("❌  failed\n");

  let parsed;
  try { parsed = new URL(DATABASE_URL); } catch { parsed = null; }
  const host = parsed?.hostname ?? "localhost";
  const port = parsed?.port ?? "5432";

  console.error(`PostgreSQL is not reachable at ${host}:${port}.
Check that PostgreSQL is running:

  Windows:  Open Services (services.msc) and start "postgresql-x64-XX"
            or run in an admin terminal:
            net start postgresql-x64-16

  Mac:      brew services start postgresql@16

  Linux:    sudo systemctl start postgresql

Then run: pnpm dev

Error detail: ${err.message}
`);
  process.exit(1);
}

// ─── Step 5 — Push DB schema (idempotent) ────────────────────────────────────

console.log("📦  Pushing database schema (safe no-op if already up to date)...");
try {
  await runCommand(PNPM, ["--filter", "@workspace/db", "run", "push"]);
  console.log();
} catch (err) {
  console.error("❌  Schema push failed:", err.message);
  console.error("    Is your DATABASE_URL correct and does the database exist?");
  console.error("    Create it with:  psql -U postgres -c \"CREATE DATABASE unify;\"");
  process.exit(1);
}

// ─── Step 6 — Start API + Frontend ───────────────────────────────────────────

console.log("🚀  Starting Unify...");
console.log("    API  →  http://localhost:8080");
console.log("    App  →  http://localhost:5173\n");

// Use concurrently's Node API for clean prefixed output on all platforms.
const { concurrently } = await import("concurrently");

const { result } = concurrently(
  [
    {
      command: `${PNPM} --filter @workspace/api-server run dev:local`,
      name: "api",
      prefixColor: "cyan",
      env: { PORT: "8080", NODE_ENV: "development" },
    },
    {
      command: `${PNPM} --filter @workspace/unify run dev`,
      name: "ui",
      prefixColor: "magenta",
      env: { PORT: "5173", BASE_PATH: "/" },
    },
  ],
  {
    killOthers: ["failure"],
    restartTries: 0,
    prefix: "[{name}]",
    timestampFormat: "HH:mm:ss",
  },
);

try {
  await result;
} catch {
  process.exit(1);
}
