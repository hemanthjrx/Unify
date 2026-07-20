#!/usr/bin/env node
/**
 * scripts/start-replit.mjs
 * Replit-specific bootstrap for Unify.
 *
 * Differences from scripts/dev.mjs:
 *   - No .env file required — environment variables come from Replit secrets.
 *   - Skips the "is .env present?" check.
 *   - Runs the frontend on port 5000 (Replit webview port).
 *   - DATABASE_URL is injected automatically by Replit's managed PostgreSQL.
 */

import { spawn } from "child_process";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PNPM = "pnpm";

function runCommand(cmd, args, extraEnv = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      stdio: "inherit",
      cwd: ROOT,
      env: { ...process.env, ...extraEnv },
    });
    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Command exited with code ${code}`));
    });
    child.on("error", reject);
  });
}

// ─── Validate required variables ─────────────────────────────────────────────

if (!process.env.DATABASE_URL) {
  console.error("❌  DATABASE_URL is not set. Replit should provide this automatically.");
  process.exit(1);
}

if (!process.env.JWT_SECRET) {
  console.warn("⚠️   JWT_SECRET not set — tokens will use an insecure default. Set it in Replit Secrets.");
}

// ─── Push DB schema (idempotent) ─────────────────────────────────────────────

console.log("📦  Pushing database schema...");
try {
  await runCommand(PNPM, ["--filter", "@workspace/db", "run", "push"]);
  console.log("✅  Schema ready\n");
} catch (err) {
  console.error("❌  Schema push failed:", err.message);
  process.exit(1);
}

// ─── Start API + Frontend ─────────────────────────────────────────────────────

console.log("🚀  Starting Unify...");
console.log("    API  →  http://localhost:8080");
console.log("    App  →  http://localhost:5000\n");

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
      env: { PORT: "5000", BASE_PATH: "/" },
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
