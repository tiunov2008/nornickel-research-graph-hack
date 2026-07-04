/**
 * T097 [B10] Final Postgres/Prisma runtime removal script.
 *
 * After B0–B9 are merged, this script is a one-shot sweep that fails the
 * build if any residue from the previous data layer remains. It is
 * intentionally strict — it does not delete files, only reports drift.
 *
 * Run with `pnpm tsx scripts/remove-postgres-runtime.ts`. If any check
 * fails, exit code is 1 and the message points to the offending file.
 */

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const repoRoot = process.cwd();

const forbiddenGlobs: Array<{ label: string; path: string }> = [
  { label: "packages/db package directory", path: "packages/db" },
  {
    label: "Prisma runtime at apps/web/src/lib",
    path: "apps/web/src/lib/db.ts",
  },
  {
    label: "Postgres docker service compose file",
    path: "docker-compose.postgres.yml",
  },
];

const forbiddenPatterns: Array<{ file: string; pattern: RegExp }> = [
  { file: "apps/web/package.json", pattern: /@prisma\/(client|adapter-pg)/ },
  { file: "apps/web/package.json", pattern: /"pg":/ },
  { file: "apps/web/.env.example", pattern: /DATABASE_URL/ },
  { file: "package.json", pattern: /pnpm --filter @nornickel-research-graph\/db/ },
  { file: "docker-compose.yml", pattern: /^\s*postgres:/m },
];

let failed = 0;

console.log("[B10] Postgres/Prisma runtime residue sweep");

for (const target of forbiddenGlobs) {
  const absolute = join(repoRoot, target.path);
  if (!existsSync(absolute)) {
    console.log(`  ✓ ${target.label}`);
    continue;
  }
  const stat = statSync(absolute);
  if (stat.isDirectory()) {
    const entries = readdirSync(absolute);
    if (entries.length === 0) {
      console.log(`  ✓ ${target.label} (empty)`);
      continue;
    }
  }
  console.error(
    `  ✗ ${target.label} still exists at ${target.path}. Remove it.`,
  );
  failed += 1;
}

for (const { file, pattern } of forbiddenPatterns) {
  const absolute = join(repoRoot, file);
  if (!existsSync(absolute)) {
    console.log(`  ✓ ${file} (absent)`);
    continue;
  }
  const contents = readFileSync(absolute, "utf8");
  if (pattern.test(contents)) {
    console.error(
      `  ✗ ${file} matches ${pattern}. The Postgres/Prisma residue must go.`,
    );
    failed += 1;
  } else {
    console.log(`  ✓ ${file}`);
  }
}

if (failed > 0) {
  console.error(`\n[B10] FAIL: ${failed} residue check(s) failed.`);
  process.exit(1);
}

console.log("\n[B10] OK: no Postgres/Prisma runtime residue remains.");
