/**
 * Bundle a TypeScript script with esbuild and run it: `node scripts/bundle-run.mjs scripts/x.ts [args…]`.
 *
 * Why this and not "esbuild … --outfile=node_modules/.cache/x.mjs && node …": several people (and
 * sessions) run `npm run lang:check` at once, and a shared output file lets one run overwrite the
 * bundle another is about to start. Each run here writes its own file beside the others and removes it
 * at the end. The bundle must stay inside node_modules/.cache: its bare imports (`marked`, …) are found
 * by walking up from where the file sits.
 */
import { build } from "esbuild";
import { spawnSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import path from "node:path";

const [entry, ...args] = process.argv.slice(2);
if (!entry) {
  console.error("usage: node scripts/bundle-run.mjs <script.ts> [args…]");
  process.exit(2);
}
const dir = path.resolve("node_modules/.cache");
mkdirSync(dir, { recursive: true });
const out = path.join(dir, `${path.basename(entry, path.extname(entry))}-${process.pid}.mjs`);
try {
  await build({ entryPoints: [entry], bundle: true, platform: "node", format: "esm", packages: "external", outfile: out, logLevel: "warning" });
  const r = spawnSync(process.execPath, [out, ...args], { stdio: "inherit" });
  process.exitCode = r.status ?? 1;
} finally {
  rmSync(out, { force: true });
}
