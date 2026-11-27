#!/usr/bin/env node
/**
 * Checks a language's calculator words (guide/tools/i18n/<id>.<code>.js, kk-guide/tools/i18n/<id>.<code>.js)
 * against the English table inside each tool script.
 *   node scripts/lang-content/tools-check.mjs <code> [<dir>/<id> ...]      (default: every tool script)
 * The file is one object literal, the same keys as the script's English table: strings, arrays of strings,
 * nested objects and small functions. Checks: it parses; same keys and array lengths; same function
 * arities; every string carries the same numbers and placeholders as the English; functions called with the
 * same sample values return the same numbers; the language's letters are present; no other script.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { LANG, NATIVE_DIGITS, stripNoise, numbersOf, latinWords, diffSets, glossaryAvoid } from "./check.mjs";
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
const free = () => new Proxy({}, { has: (_, k) => typeof k === "string" && k !== "window", get: (_, k) => (typeof k === "string" ? `‹${k}›` : undefined) });
function evalObj(src) {
  try { return new Function("scope", `with (scope) { return (${src}); }`)(free()); } catch (e) { throw new Error(`does not parse as one object literal: ${e.message}`); }
}
function baseTables(script) {
  const start = script.indexOf("window.MDG_TOOL_T || (hi ? {");
  if (start < 0) throw new Error("script has no language table");
  const hiOpen = script.indexOf("{", start);
  const hiClose = matchBrace(script, hiOpen);
  const enOpen = script.indexOf("{", hiClose + 1);
  const enClose = matchBrace(script, enOpen);
  return { hi: evalObj(script.slice(hiOpen, hiClose + 1)), en: evalObj(script.slice(enOpen, enClose + 1)) };
}
const SAMPLE = [1234.5, 6, 78, 9, 3, 2];
function walk(en, tr, p, bad, L, avoid) {
  if (typeof en === "string") {
    if (typeof tr !== "string") return bad(`${p}: must be a string`);
    cmp(en, tr, p, bad, L, avoid);
  } else if (typeof en === "function") {
    if (typeof tr !== "function") return bad(`${p}: must be a function`);
    if (en.length !== tr.length) bad(`${p}: takes ${tr.length} arguments, English takes ${en.length}`);
    let a, b;
    try { a = String(en(...SAMPLE)); } catch { a = null; }
    try { b = String(tr(...SAMPLE)); } catch (e) { return bad(`${p}: throws (${e.message})`); }
    if (a !== null) cmp(a, b, `${p}()`, bad, L, avoid);
  } else if (Array.isArray(en)) {
    if (!Array.isArray(tr) || tr.length !== en.length) return bad(`${p}: must be a list of ${en.length}`);
    en.forEach((x, i) => walk(x, tr[i], `${p}[${i}]`, bad, L, avoid));
  } else if (en && typeof en === "object") {
    if (!tr || typeof tr !== "object") return bad(`${p}: must be an object`);
    for (const k of Object.keys(en)) if (!(k in tr)) bad(`${p}.${k}: missing`);
    for (const k of Object.keys(tr)) if (!(k in en)) bad(`${p}.${k}: extra key`);
    for (const k of Object.keys(en)) if (k in tr) walk(en[k], tr[k], `${p}.${k}`, bad, L, avoid);
  } else if (en !== tr) bad(`${p}: must equal ${JSON.stringify(en)}`);
}
function cmp(en, tr, p, bad, L, avoid) {
  const [a, b] = diffSets(numbersOf(en), numbersOf(tr));
  if (a.length || b.length) bad(`${p}: numbers differ: missing ${a.join(", ") || "-"}; extra ${b.join(", ") || "-"}`);
  const ph = (s) => [...s.matchAll(/‹[^›]*›/g)].map((m) => m[0]);
  { const [x, y] = diffSets(ph(en), ph(tr)); if (x.length || y.length) bad(`${p}: values differ: missing ${x.join(" ") || "-"}; extra ${y.join(" ") || "-"}`); }
  const units = (s) => (s.match(/(?<![A-Za-z])(?:ml|kg|kL|KL|°C|m³|kg\/m³|Rs|₹|%|km)(?![A-Za-z])/g) || []);
  { const [x, y] = diffSets(units(en), units(tr)); if (x.length || y.length) bad(`${p}: units differ: missing ${x.join(" ") || "-"}; extra ${y.join(" ") || "-"}`); }
  if (NATIVE_DIGITS.test(tr)) bad(`${p}: native digits`);
  if (/[ऀ-ॣ०-ॿ]/.test(tr) && L.name !== "Marathi") bad(`${p}: Devanagari (Hindi leaking in?)`);
  for (const f of avoid) if (tr.includes(f)) bad(`${p}: glossary avoids "${f}"`);
  const nat = (stripNoise(tr).match(new RegExp(L.script.source, "gu")) || []).length;
  if (nat === 0 && /[A-Za-z]{4,}/.test(en.replace(/‹[^›]*›/g, "")) && latinWords(tr).length >= 3) bad(`${p}: left in English: "${tr.slice(0, 60)}"`);
}

const code = process.argv[2];
if (!LANG[code]) { console.error("usage: tools-check.mjs <code> [<dir>/<id> ...]"); process.exit(2); }
const L = LANG[code];
const avoid = glossaryAvoid(code);
let targets = process.argv.slice(3);
if (!targets.length) for (const d of ["guide/tools", "kk-guide/tools"]) for (const f of readdirSync(path.join(root, d))) if (f.endsWith(".js")) targets.push(`${d.split("/")[0]}/${f.slice(0, -3)}`);
let failed = 0;
for (const t of targets) {
  const [dir, id] = t.split("/");
  const errs = [];
  const bad = (m) => errs.push(m);
  const script = readFileSync(path.join(root, dir, "tools", `${id}.js`), "utf8");
  const file = path.join(root, dir, "tools", "i18n", `${id}.${code}.js`);
  if (!existsSync(file)) { console.log(`${code}:${t}: missing file`); failed++; continue; }
  try {
    const { en } = baseTables(script);
    const tr = evalObj(readFileSync(file, "utf8").trim().replace(/;$/, ""));
    walk(en, tr, "T", bad, L, avoid);
  } catch (e) { bad(e.message); }
  if (errs.length) { failed++; console.log(`${code}:${t}: ${errs.length} problem(s)\n  - ${errs.slice(0, 30).join("\n  - ")}`); } else console.log(`${code}:${t}: OK`);
}
process.exit(failed ? 1 : 0);
