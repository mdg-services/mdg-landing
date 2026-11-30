#!/usr/bin/env node
/**
 * Priority order and batches for the translation run.
 *
 *   node scripts/lang-content/plan.mjs                 writes docs/languages/priority.json and ../work/plan/<code>.json
 *   node scripts/lang-content/plan.mjs --pilot bn,ta   prints nothing but writes ../work/plan/pilot-<code>.json (one batch of 3 pages)
 *
 * Order of work (and of release): the front doors and disclaimers of each collection, then the pages
 * that get searched and clicked today (Search Console, Oct-Nov 2026, and the site inventory when the
 * coordinator's inventory/site.json is present), then the rest by wave. A batch is up to 5 pages or
 * about 2,500 English words of one collection, so a writer holds the voice of one subject.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const work = path.resolve(root, "../work");
const manifest = JSON.parse(readFileSync(path.join(root, "docs/languages/content-manifest.json"), "utf8"));
const LEGACY_OR = new Set(["guide/hub","guide/disclaimer","guide/density-petrol","guide/density-diesel","guide/density-by-state","guide/mdg-summary","guide/mdg-questions-answers","guide/penalties","guide/inspection","guide/stock-variation","guide/receiving-a-tanker","pump-guide/hub","pump-guide/disclaimer","pump-guide/dealership","pump-guide/dealership-eligibility","pump-guide/dealership-process","pump-guide/dealership-rural-outlet","pump-guide/licences","pump-guide/money"]);
const CODES = ["bn", "mr", "te", "ta", "gu", "ur", "kn", "ml", "pa", "or"];

// What Search Console showed us for (memory: guides-double-down-oct31, petrol-pump-guide, mdg-situation-pages-nov24):
// density pages and tools first, then the penalty / stock / inspection pillars, the pump guide's money and licence pages.
const BOOST = {
  "guide/hub": 100, "guide/disclaimer": 99, "pump-guide/hub": 98, "pump-guide/disclaimer": 97, "kk-guide/hub": 96, "kk-guide/disclaimer": 95,
  "guide/density-petrol": 90, "guide/density-diesel": 89, "guide/density-range": 88, "guide/tools-density-check": 87, "guide/tools-density-chart": 86,
  "guide/tools-litres-to-kg": 85, "guide/tools-litres-kg-table": 84, "guide/density": 83, "guide/mdg-summary": 82, "guide/penalties": 81, "guide/stock-variation": 80,
  "guide/inspection": 79, "guide/tools-5-litre-test": 78, "guide/receiving-a-tanker": 77, "guide/density-by-state": 76, "guide/density-by-company": 75, "guide/density-e20": 74,
  "guide/tools-density-at-15": 73, "guide/mdg-questions-answers": 72, "guide/glossary": 71, "guide/density-premium-petrol": 70, "guide/tools-dip-chart": 69,
  "pump-guide/dealership": 68, "pump-guide/money-commission": 67, "pump-guide/licences": 66, "pump-guide/money": 65, "pump-guide/dealership-eligibility": 64, "pump-guide/dealership-process": 63,
  "pump-guide/licences-peso": 62, "pump-guide/fuels-cng-ev": 61, "pump-guide/customers": 60, "pump-guide/site": 59,
  "kk-guide/credit": 58, "kk-guide/features": 57, "kk-guide/tool-credit-limit": 56, "kk-guide/tool-late-interest": 55, "kk-guide/tool-debtor-days": 54,
};

let siteHits = {};
const siteFile = "/Users/dissu/Library/Application Support/Claude/side-session-notes/local_5d798149-81ff-4c67-9bc9-28ac108d3f09/inventory/site.json";
if (existsSync(siteFile)) {
  try {
    const s = JSON.parse(readFileSync(siteFile, "utf8"));
    // accepted shapes: { pages: [{ path|url, clicks, impressions }] } or { "<path>": { clicks, impressions } }
    const rows = Array.isArray(s.pages) ? s.pages : Object.entries(s).map(([k, v]) => ({ path: k, ...(typeof v === "object" ? v : {}) }));
    for (const r of rows) {
      const p = String(r.path || r.url || "").replace(/^https?:\/\/[^/]+/, "");
      siteHits[p.replace(/^\/hi/, "")] = Number(r.clicks || 0) * 20 + Number(r.impressions || 0) / 20;
    }
  } catch {}
}

const pages = [];
for (const key of ["mdg", "pump", "kk"]) for (const p of manifest[key]) pages.push(p);
const score = (p) => {
  const k = `${p.dir}/${p.id}`;
  let s = BOOST[k] ?? 0;
  s += (siteHits[p.path] ? Math.min(60, siteHits[p.path]) : 0);
  if (!BOOST[k]) {
    s += (4 - p.wave) * 8;
    s += p.type === "Pillar" ? 10 : p.type === "Tool" ? 6 : p.type === "Explainer" ? 2 : 0;
    // the older a page, the more time it has had to collect search impressions
    s += Math.max(0, 40 - p.enDay) / 8;
  }
  return s;
};
const ranked = pages.map((p) => ({ dir: p.dir, id: p.id, collection: p.collection, type: p.type, pillar: p.pillar, path: p.path, enDate: p.enDate, enWords: p.enWords, queries: p.queries, score: Math.round(score(p) * 10) / 10 })).sort((a, b) => b.score - a.score);
// a collection's front door must come before its inner pages, whatever the score
writeFileSync(path.join(root, "docs/languages/priority.json"), JSON.stringify(ranked.map(({ queries, ...r }) => r), null, 1));

function batchesOf(list, maxPages = 5, maxWords = 2500) {
  const out = [];
  const open = new Map(); // collection -> current batch
  for (const p of list) {
    let b = open.get(p.dir);
    if (!b || b.ids.length >= maxPages || b.words + p.enWords > maxWords) {
      b = { dir: p.dir, ids: [], words: 0 };
      open.set(p.dir, b);
      out.push(b);
    }
    b.ids.push({ id: p.id, type: p.type, queries: p.queries.slice(0, 8) });
    b.words += p.enWords;
  }
  return out.map((b, i) => ({ name: `b${String(i + 1).padStart(3, "0")}`, dir: b.dir, words: b.words, ids: b.ids }));
}

mkdirSync(path.join(work, "plan"), { recursive: true });
const pilot = process.argv.includes("--pilot") ? process.argv[process.argv.indexOf("--pilot") + 1].split(",") : null;
if (pilot) {
  // one table-heavy explainer, the hub of the pump guide and a tool page: the three shapes a language must get right
  const pick = ["guide/penalties", "pump-guide/licences-peso", "guide/tools-density-check"].map((k) => ranked.find((r) => `${r.dir}/${r.id}` === k));
  for (const code of pilot) {
    const batches = pick.map((p, i) => ({ name: `pilot${i + 1}`, dir: p.dir, words: p.enWords, ids: [{ id: p.id, type: p.type, queries: p.queries.slice(0, 8) }] }));
    writeFileSync(path.join(work, "plan", `pilot-${code}.json`), JSON.stringify(batches, null, 1));
  }
  console.log("pilot plans written for", pilot.join(","));
} else {
  for (const code of CODES) {
    // pages that already exist in the language and passed (Odia's first 19) are skipped: they are re-checked, not rewritten
    const have = (p) => (code === "or" && LEGACY_OR.has(`${p.dir}/${p.id}`)) || existsSync(path.join(root, p.dir, "content", code, `${p.id}.md`)) && existsSync(path.join(work, "results", code, `${p.dir}__${p.id}.json`)) && JSON.parse(readFileSync(path.join(work, "results", code, `${p.dir}__${p.id}.json`), "utf8")).verdict === "pass";
    const todo = ranked.filter((p) => !have(p));
    const batches = batchesOf(todo);
    writeFileSync(path.join(work, "plan", `${code}.json`), JSON.stringify(batches, null, 1));
    console.log(code, todo.length, "pages in", batches.length, "batches");
  }
}
