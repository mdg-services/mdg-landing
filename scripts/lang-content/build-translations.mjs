#!/usr/bin/env node
/**
 * Writes guide/translations.ts from the pages that are DONE (see status.mjs) and the release plan.
 *
 *   node scripts/lang-content/build-translations.mjs [--start 2026-12-08] [--first 20] [--per-day 40] [--together] [--dry] [--out <file>] [--protected <file>] [--drop lang:dir/id,...]
 *
 * --together opens every language on the start day (no stagger), for a release the owner wants all at once.
 * --out <file> writes to another path instead of guide/translations.ts.
 * --protected <file> merges hand-added protected entries (default docs/languages/protected-translations.json).
 * --drop <items> allows deliberate removal of pages already in guide/translations.ts (comma-separated or repeated).
 *
 * Release plan (decision D10: waves, never thousands of pages in one hour):
 *   - each language has its own start date (languages are staggered by a day or two, see STAGGER);
 *   - wave 1 = the language's ~20 most-searched done pages (priority.json order: the front door and
 *     disclaimer of each collection first), on its start date;
 *   - then ~40 pages of that language each following day, in priority order;
 *   - a page never goes live before its English twin (manifest enDate);
 *   - held pages and pages that failed are not in the file: the language switch only offers pages that exist.
 * Odia's first 19 pages keep their live date of 21 Nov 2026.
 * The file is plain data: proxy.ts imports it through the calendars (no Node APIs).
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allStates } from "./status.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const arg = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d);
const argsAll = (n) => {
  const out = [];
  for (let i = 0; i < process.argv.length; i++) {
    if (process.argv[i] === n && process.argv[i + 1]) out.push(...process.argv[i + 1].split(",").map((x) => x.trim()).filter(Boolean));
  }
  return out;
};
const START = arg("--start", "2026-12-08");
const FIRST = Number(arg("--first", 20));
const PER_DAY = Number(arg("--per-day", 40));
const dry = process.argv.includes("--dry");
const outPath = arg("--out", null) ? path.resolve(arg("--out", null)) : path.join(root, "guide/translations.ts");
const protectedArg = arg("--protected", null);
const protectedPath = protectedArg ? path.resolve(protectedArg) : path.join(root, "docs/languages/protected-translations.json");
const dropSet = new Set(argsAll("--drop"));

if (protectedArg && !existsSync(protectedPath)) {
  console.error(`protected file not found: ${protectedPath}`);
  process.exit(1);
}
const protData = existsSync(protectedPath) ? JSON.parse(readFileSync(protectedPath, "utf8")) : { protected: [], held: [] };
const heldSet = new Set((protData.held || []).map((h) => `${h.lang}:${h.dir}/${h.id}`));

// start offsets in days after START: groups of languages open together so Google meets a few new languages a day
const STAGGER_PLAN = { bn: 0, ta: 0, te: 1, mr: 1, kn: 2, gu: 2, ml: 3, pa: 3, ur: 4, or: 0 };
const STAGGER = process.argv.includes("--together") ? Object.fromEntries(Object.keys(STAGGER_PLAN).map((c) => [c, 0])) : STAGGER_PLAN;
const OR_LEGACY_LIVE = "2026-11-21";
const priority = JSON.parse(readFileSync(path.join(root, "docs/languages/priority.json"), "utf8"));
const states = allStates();
const addDays = (d, n) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);
const COLLECTION_VAR = { guide: "MDG_TRANSLATIONS", "pump-guide": "PUMP_TRANSLATIONS", "kk-guide": "KK_TRANSLATIONS" };

const sets = { guide: [], "pump-guide": [], "kk-guide": [] };
const perDayCount = {};
for (const code of Object.keys(STAGGER)) {
  const done = priority.filter((p) => states[code][`${p.dir}/${p.id}`]?.state === "done" && !heldSet.has(`${code}:${p.dir}/${p.id}`));
  const legacy = priority.filter((p) => states[code][`${p.dir}/${p.id}`]?.state === "legacy");
  const byKey = new Map();
  const put = (lang, date, dir, id) => {
    const k = `${dir}|${date}`;
    if (!byKey.has(k)) byKey.set(k, { lang, live: date, dir, ids: [] });
    byKey.get(k).ids.push(id);
    perDayCount[date] = (perDayCount[date] || 0) + 1;
  };
  for (const p of legacy) put(code, OR_LEGACY_LIVE, p.dir, p.id);
  const base = addDays(START, STAGGER[code]);
  done.forEach((p, i) => {
    const day = i < FIRST ? 0 : 1 + Math.floor((i - FIRST) / PER_DAY);
    let date = addDays(base, day);
    if (p.enDate && p.enDate > date) date = p.enDate; // never before the English page
    put(code, date, p.dir, p.id);
  });
  for (const e of byKey.values()) sets[e.dir].push(e);
}

// Merge protected entries (e.g., native state pages not in priority.json)
for (const entry of protData.protected || []) {
  for (const id of entry.ids || []) {
    const contentFile = path.join(root, entry.dir, "content", entry.lang, `${id}.md`);
    if (!existsSync(contentFile)) {
      console.error(`refusing to write: protected page missing on disk: ${entry.lang}:${entry.dir}/${id}`);
      process.exit(1);
    }
  }
  const bucket = sets[entry.dir]?.find((x) => x.lang === entry.lang && x.live === entry.live);
  if (bucket) {
    for (const id of entry.ids || []) {
      if (!bucket.ids.includes(id)) {
        bucket.ids.push(id);
        perDayCount[entry.live] = (perDayCount[entry.live] || 0) + 1;
      }
    }
  } else if (sets[entry.dir]) {
    sets[entry.dir].push({ lang: entry.lang, live: entry.live, dir: entry.dir, ids: [...(entry.ids || [])] });
    perDayCount[entry.live] = (perDayCount[entry.live] || 0) + (entry.ids || []).length;
  }
}

// Guard: refuse to drop any page currently in checked-in guide/translations.ts unless listed in --drop
const checkedInPath = path.join(root, "guide/translations.ts");
if (existsSync(checkedInPath)) {
  const existingSrc = readFileSync(checkedInPath, "utf8");
  const existingTriples = new Set();
  for (const [dir, varName] of Object.entries(COLLECTION_VAR)) {
    const blockMatch = new RegExp(`export const ${varName}: TranslationSet = \\[([\\s\\S]*?)\\];`).exec(existingSrc);
    if (!blockMatch) continue;
    for (const m of blockMatch[1].matchAll(/\{\s*lang:\s*"([^"]+)",\s*live:\s*"([^"]+)",\s*ids:\s*(\[[^\]]*\])\s*\}/g)) {
      const ids = JSON.parse(m[3]);
      for (const id of ids) existingTriples.add(`${m[1]}:${dir}/${id}`);
    }
  }
  const nextTriples = new Set();
  for (const dir of Object.keys(sets)) {
    for (const e of sets[dir]) for (const id of e.ids) nextTriples.add(`${e.lang}:${dir}/${id}`);
  }
  const lost = [...existingTriples].filter((t) => !nextTriples.has(t) && !dropSet.has(t));
  if (lost.length) {
    console.error(`refusing to write: ${lost.length} existing translation(s) would be lost (pass --drop to allow):\n  ${lost.join("\n  ")}`);
    process.exit(1);
  }
}
const out = [];
out.push(`/**
 * The pages written in a language beyond English and Hindi, and the date they
 * go live. English and Hindi go out five (or ten) a day on each collection's
 * calendar; a further language is a hand-picked set that goes live together,
 * so adding it never moves a page that is already published.
 *
 * GENERATED by \`node scripts/lang-content/build-translations.mjs\` from the pages that passed
 * the translation checks (docs/languages/site-content-progress.md). Release plan: wave 1 is a
 * language's ~${FIRST} most-searched pages on its start day, then ~${PER_DAY} a day; a page is never live
 * before its English twin. Start day ${START}; languages open ${Object.entries(STAGGER).map(([c, d]) => `${c}+${d}`).join(" ")} days after it.
 * Change the dates by running the script again with --start; do not edit the lists by hand.
 *
 * To start a new language: LANGUAGES.md in the project root.
 *
 * Pure data: proxy.ts imports it through the schedules, so no Node APIs.
 */
import type { Lang, Translation } from "./calendar.ts";

export type TranslationSet = ReadonlyArray<Translation>;
`);
for (const dir of ["guide", "kk-guide", "pump-guide"]) {
  const entries = sets[dir].sort((a, b) => a.live.localeCompare(b.live) || a.lang.localeCompare(b.lang));
  out.push(`export const ${COLLECTION_VAR[dir]}: TranslationSet = [`);
  for (const e of entries) out.push(`  { lang: "${e.lang}", live: "${e.live}", ids: ${JSON.stringify(e.ids)} },`);
  out.push(`];\n`);
}
out.push(`/** Give each page the further languages it is written in (idempotent; keeps the lists on the page objects). */
export function applyTranslations<P extends { id: string; more?: Lang[] }>(pages: P[], set: TranslationSet): void {
  for (const t of set) {
    for (const id of t.ids) {
      const page = pages.find((p) => p.id === id);
      if (!page) throw new Error(\`translation \${t.lang}: unknown page \${id}\`);
      page.more = [...new Set([...(page.more ?? []), t.lang])];
    }
  }
}
`);
const days = Object.entries(perDayCount).sort();
console.log("pages released per day (all languages):", days.map(([d, n]) => `${d}:${n}`).join("  "));
if (!dry) {
  writeFileSync(outPath, out.join("\n"));
  console.log(`${path.relative(root, outPath) || outPath} written`);
}
