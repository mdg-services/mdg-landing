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
} else if (cmd === "copy-check") {
  const code = process.argv[3];
  if (!code) throw new Error("usage: run.mjs copy-check <code>");
  const out = path.resolve(root, `../work/cache/copycheck-${code}.mjs`);
  const entry = path.resolve(root, `../work/cache/copycheck-${code}.ts`);
  execFileSync("node", [path.join(here, "copy-index.mjs")], { cwd: root, stdio: "ignore" });
  const { writeFileSync } = await import("node:fs");
  writeFileSync(entry, `import { MORE_MDG } from "${root}/guide/copy-more.ts";\nimport { MORE_PUMP } from "${root}/pump-guide/copy-more.ts";\nimport { MORE_KK } from "${root}/kk-guide/copy-more.ts";\nimport { runCopyCheck } from "${root}/scripts/lang-content/copy-check.ts";\nrunCopyCheck(${JSON.stringify(code)}, { mdg: MORE_MDG[${JSON.stringify(code)}], pump: MORE_PUMP[${JSON.stringify(code)}], kk: MORE_KK[${JSON.stringify(code)}] });\n`);
  bundle(entry, out);
  try { execFileSync("node", [out], { cwd: root, stdio: "inherit" }); } catch { process.exit(1); }
} else {
  console.log("commands: manifest | copy-check <code>");
  process.exit(1);
}
