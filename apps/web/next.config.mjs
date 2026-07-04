import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Load secrets from the repository root `.env` so the web app shares the
// single source of truth with the Python agents (see `/.env.example`).
//
// We do NOT use `@next/env.loadEnvConfig` here: in Next.js 16 + Turbopack
// the `next.config.ts` -> `next.config.compiled.js` pipeline emits code
// that fails to evaluate inside ESM scope (`exports is not defined`).
// Reading the file ourselves keeps the loader logic a few lines, ESM
// only, and dependency-free.
const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..", "..");
const envPath = resolve(repoRoot, ".env");

if (existsSync(envPath)) {
  const text = readFileSync(envPath, "utf8");
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const eq = line.indexOf("=");
    if (eq <= 0) continue;

    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();

    // Strip optional surrounding quotes.
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    resolveAlias: {
      graphql: "./node_modules/graphql/index.js",
    },
  },
};

export default nextConfig;
