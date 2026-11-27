#!/usr/bin/env node
/**
 * Translation pipeline helper. Run from mdg-landing/.
 *   node scripts/lang-content/run.mjs manifest
 * (more commands are added below as the pipeline grows)
 */
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const cmd = process.argv[2];

function bundle(entry, out) {
  execFileSync("npx", ["esbuild", entry, "--bundle", "--platform=node", "--format=esm", "--packages=external", `--outfile=${out}`, "--log-level=warning"], { cwd: root, stdio: "inherit" });
}

if (cmd === "manifest") {
  const out = path.resolve(root, "../work/cache/manifest.mjs");
  bundle("scripts/lang-content/manifest.ts", out);
  execFileSync("node", [out], { cwd: root, stdio: "inherit" });
} else {
  console.log("commands: manifest");
  process.exit(1);
}
