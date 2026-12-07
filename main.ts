// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the excuse this bot offers after taking down production:
// one line, at most 180 characters, to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));

function resolveOutputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env === undefined || env === "") return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const LINE =
  "I only asked the cache to forget the stale pages. It forgot production instead, and honestly, it has never followed my instructions so well before.";

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${[...LINE].length} characters)`);
