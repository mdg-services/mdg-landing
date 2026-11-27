#!/usr/bin/env node
/**
 * One-off refactor of the calculator scripts (guide/tools/*.js, kk-guide/tools/*.js):
 *   var T = hi ? { Hindi words } : { English words };
 * becomes
 *   var T = window.MDG_TOOL_T || (hi ? { Hindi words } : { English words });
 * so a language file guide/tools/i18n/<id>.<code>.js (an object literal with the same keys) can
 * replace the table. The page builder (src/guides/model.ts toolScript) puts that file in front
 * of the script as `window.MDG_TOOL_T = (<file>);`.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import path from "node:path";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");

function matchBrace(s, open) {
  let depth = 0, q = null;
  for (let i = open; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === "\\") i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === "`") { q = c; continue; }
    if (c === "{") depth++;
    else if (c === "}") { depth--; if (depth === 0) return i; }
  }
  throw new Error("unbalanced");
}
for (const dir of ["guide/tools", "kk-guide/tools"]) {
  for (const f of readdirSync(path.join(root, dir)).filter((x) => x.endsWith(".js"))) {
    const p = path.join(root, dir, f);
    let s = readFileSync(p, "utf8");
    if (s.includes("MDG_TOOL_T")) continue;
    const start = s.indexOf("var T = hi ? {");
    if (start < 0) { console.log("no table:", f); continue; }
    const hiOpen = s.indexOf("{", start);
    const hiClose = matchBrace(s, hiOpen);
    const rest = s.slice(hiClose + 1);
    const m = /^\s*:\s*\{/.exec(rest);
    if (!m) throw new Error("no else branch in " + f);
    const enOpen = hiClose + 1 + m[0].length - 1;
    const enClose = matchBrace(s, enOpen);
    // statement ends with ";" right after the closing brace
    if (s[enClose + 1] !== ";") throw new Error("no semicolon in " + f);
    s = s.slice(0, start) + "var T = window.MDG_TOOL_T || (hi ? " + s.slice(hiOpen, enClose + 1).replace(/^\{/, "{") + ");" + s.slice(enClose + 2);
    writeFileSync(p, s);
    console.log("refactored", f);
  }
}
