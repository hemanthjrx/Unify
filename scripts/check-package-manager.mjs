#!/usr/bin/env node
/**
 * scripts/check-package-manager.mjs
 * Cross-platform preinstall guard — works on Windows, macOS, and Linux.
 *
 * 1. Removes stale package-lock.json / yarn.lock if present (so they do not
 *    confuse pnpm's resolution).
 * 2. Aborts the install with a clear message if pnpm is not the package
 *    manager being used.
 */

import { existsSync, unlinkSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// Remove stale lock files left by npm or Yarn.
for (const file of ["package-lock.json", "yarn.lock"]) {
  const full = resolve(ROOT, file);
  if (existsSync(full)) {
    try {
      unlinkSync(full);
    } catch {
      // Ignore — not critical if removal fails.
    }
  }
}

// Enforce pnpm.
const agent = process.env.npm_config_user_agent ?? "";
if (!agent.startsWith("pnpm/")) {
  process.stderr.write(
    "\nError: This project requires pnpm.\n" +
      "       Install it with:  npm install -g pnpm\n" +
      "       Then run:         pnpm install\n\n",
  );
  process.exit(1);
}
