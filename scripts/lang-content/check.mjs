#!/usr/bin/env node
/**
 * Deterministic check of a translated guide page against its English page.
 *
 *   node scripts/lang-content/check.mjs <code> <collection>/<id> [<collection>/<id> ...]
 *   node scripts/lang-content/check.mjs <code> --all            every page of the language that exists
 *   add --json for one machine-readable line per page
 *
 * <code> is one of bn mr te ta gu ur kn ml pa or. <collection> is guide, pump-guide or kk-guide
 * (the folder name). Run from mdg-landing/. Exit code 1 when any page has a problem.
 *
 * It holds a translation to what the English page says in shape and in fact:
 * same header keys, same headings, tables, lists, links, clause tags, numbers
 * and web addresses; real script letters; no English sentence left over; no
 * Hindi leaking in; no forbidden words; the word count a language may spend;
 * the lengths the page builder enforces. It cannot judge meaning: the blind
 * back-translation and the meaning judge do that.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");

export const LANG = {
  bn: { name: "Bengali", script: /[ঀ-৿]/u, factor: 1.3, ratio: [0.5, 1.8] },
  mr: { name: "Marathi", script: /[ऀ-ॿ]/u, factor: 1.3, ratio: [0.5, 1.8] },
  te: { name: "Telugu", script: /[ఀ-౿]/u, factor: 1.3, ratio: [0.45, 1.8] },
  ta: { name: "Tamil", script: /[஀-௿]/u, factor: 1.3, ratio: [0.45, 1.8] },
  gu: { name: "Gujarati", script: /[઀-૿]/u, factor: 1.4, ratio: [0.5, 1.9] },
  ur: { name: "Urdu", script: /[؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿]/u, factor: 1.5, ratio: [0.5, 1.9] },
  kn: { name: "Kannada", script: /[ಀ-೿]/u, factor: 1.3, ratio: [0.45, 1.8] },
  ml: { name: "Malayalam", script: /[ഀ-ൿ]/u, factor: 1.3, ratio: [0.4, 1.7] },
  pa: { name: "Punjabi", script: /[਀-੿]/u, factor: 1.6, ratio: [0.5, 1.9] },
  or: { name: "Odia", script: /[଀-୿]/u, factor: 1.3, ratio: [0.5, 1.8] },
};
export const NATIVE_DIGITS = /[०-९০-৯੦-੯૦-૯୦-୯௦-௯౦-౯೦-೯൦-൯٠-٩۰-۹]/u;
// Hindi function words that do not belong in Marathi (Marathi says आहे, नाही, आणि, मध्ये, साठी, पाहिजे ...)
export const HINDI_MARKERS = ["है", "हैं", "नहीं", "और", "में", "लिए", "चाहिए", "करें", "सकते", "सकता", "सकती", "वाला", "वाले", "वाली", "जाता", "जाती", "जाते", "होता", "होती", "होते", "कीजिए", "किया", "करना", "रहा", "रही", "तथा", "अपना", "अपनी", "आपका", "आपकी", "आपके", "क्योंकि"];

/** Words that describe how the service works or overclaim (src/guides/content.ts and the three collections). */
export const FORBIDDEN = [/complete guide/i, /\bwe guarantee\b|\bguaranteed? (compliance|accuracy|results?)\b/i, /100\s?%\s?accurate/i, /admin (panel|portal)/i, /\bour AI\b/i, /artificial intelligence/i, /ChatGPT/i, /\bClaude\b/i, /\bLLM\b/, /\bAI\b/, /\]\(https?:\/\/(www\.)?iocl\.com/i];
const FORBIDDEN_BY_COLLECTION = {
  "guide": [/\bSDMS\b/i, /\bIRAS\b/i, /\bOCR\b/, /captcha/i, /scrap(e|ing|er)/i],
  "pump-guide": [],
  "kk-guide": [],
};

export const stripNoise = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/\{\{[^}]*\}\}/g, " ")
    .replace(/\]\(@[^)]*\)/g, "] ")
    .replace(/\]\((https?:|mailto:|tel:)[^)]*\)/g, "] ")
    .replace(/https?:\/\/[^\s)>"]+/g, " ")
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, " ");

const words = (x) => (x.replace(/<[^>]+>/g, " ").replace(/\{\{[^}]*\}\}/g, " ").match(/[\p{L}\p{M}\p{N}]+/gu) || []).length;

export function parsePage(raw) {
  const m = /^---json\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/.exec(raw);
  if (!m) throw new Error("missing the ---json header");
  let head;
  try {
    head = JSON.parse(m[1]);
  } catch (e) {
    throw new Error(`header is not valid JSON (${e.message})`);
  }
  return { head, body: m[2].trim() };
}

function multiset(arr) {
  const m = new Map();
  for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
  return m;
}
export function diffSets(a, b) {
  // returns [onlyInA, onlyInB] as strings with counts
  const A = multiset(a), B = multiset(b);
  const onlyA = [], onlyB = [];
  for (const [k, n] of A) if ((B.get(k) || 0) < n) onlyA.push(`${k}${n - (B.get(k) || 0) > 1 ? ` x${n - (B.get(k) || 0)}` : ""}`);
  for (const [k, n] of B) if ((A.get(k) || 0) < n) onlyB.push(`${k}${n - (A.get(k) || 0) > 1 ? ` x${n - (A.get(k) || 0)}` : ""}`);
  return [onlyA, onlyB];
}

function tables(body) {
  const out = [];
  let cur = null;
  for (const line of body.split("\n")) {
    if (/^\s*\|/.test(line)) {
      if (!cur) out.push((cur = []));
      cur.push(line);
    } else cur = null;
  }
  return out.map((t) => ({ rows: t.length, cols: (t[0].replace(/^\s*\||\|\s*$/g, "").match(/\|/g) || []).length + 1 }));
}

function htmlSkeleton(body) {
  // tag names and the attributes that must not be translated, in order
  const keep = ["id", "for", "type", "inputmode", "autocomplete", "name", "class", "role", "aria-live", "value", "min", "max", "step", "href", "colspan", "rowspan", "style"];
  const out = [];
  for (const m of body.matchAll(/<\/?([a-zA-Z][\w-]*)([^>]*)>/g)) {
    const attrs = [];
    for (const a of m[2].matchAll(/([\w-]+)\s*=\s*"([^"]*)"/g)) if (keep.includes(a[1])) attrs.push(`${a[1]}=${a[2]}`);
    out.push(`${m[0].startsWith("</") ? "/" : ""}${m[1]}${attrs.length ? " " + attrs.join(" ") : ""}`);
  }
  return out;
}

export function numbersOf(text) {
  const t = stripNoise(text).replace(/^\s*\d+\.\s/gm, "");
  return (t.match(/\d[\d,]*(?:\.\d+)?/g) || []).map((x) => x.replace(/[,.]$/, "").replace(/,/g, ""));
}

/** All the readable text units of a page (header strings, body lines, table cells) for the left-over-English check. */
function textUnits(head, body) {
  const units = [];
  for (const k of ["title", "metaTitle", "description", "answer"]) if (typeof head[k] === "string") units.push([k, head[k]]);
  for (const f of head.faq || []) units.push(["faq q", f.q], ["faq a", f.a]);
  for (const line of body.split("\n")) {
    const t = line.trim();
    if (!t || /^\|?[\s:|-]+\|?$/.test(t) || /^<\/?\w/.test(t) && !/>[^<]/.test(t)) continue;
    if (/^\|/.test(t)) for (const cell of t.replace(/^\||\|$/g, "").split("|")) units.push(["cell", cell]);
    else units.push(["line", t]);
  }
  return units;
}

export const latinWords = (s) => stripNoise(s).match(/[A-Za-z][A-Za-z'’-]*/g) || [];

export function glossaryAvoid(code) {
  const out = [];
  for (const f of [`docs/languages/glossary/${code}.md`]) {
    const p = path.join(root, f);
    if (!existsSync(p)) continue;
    for (const line of readFileSync(p, "utf8").split("\n")) {
      const m = /^AVOID:\s*(.+)$/.exec(line.trim());
      if (m) for (const w of m[1].split("|")) if (w.trim()) out.push(w.trim());
    }
  }
  return out;
}

export function hasAvoidedForm(text, form) {
  const cleaned = text
    .replace(/\]\(@[^)]*\)/g, "] ")
    .replace(/\]\((?:https?:|mailto:|tel:)[^)]*\)/g, "] ")
    .replace(/(?:https?:\/\/|mailto:|tel:)[^\s)>"]+/g, " ")
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, " ");
  if (/^[A-Za-z0-9'’.\s-]+$/.test(form) && /[A-Za-z]/.test(form)) {
    const escaped = form.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pre = /^[A-Za-z]/.test(form) ? "(?<![A-Za-z])" : "";
    const post = /[A-Za-z]$/.test(form) ? "(?![A-Za-z])" : "";
    return new RegExp(`${pre}${escaped}${post}`).test(cleaned);
  }
  return cleaned.includes(form);
}

export function coreFactor(code) {
  // the language registry's wordFactor once lang-site-core has merged it; our proposal until then
  try {
    const src = readFileSync(path.join(root, "src/i18n/languages.ts"), "utf8");
    const m = new RegExp(`\\n  ${code}: \\{[\\s\\S]*?wordFactor: ([0-9.]+)`).exec(src);
    if (m) return Number(m[1]);
  } catch {}
  return LANG[code].factor;
}

export function checkPage(code, dir, id, manifestEntry) {
  const L = LANG[code];
  const errs = [];
  const bad = (m) => errs.push(m);
  const enFile = path.join(root, dir, "content/en", `${id}.md`);
  const trFile = path.join(root, dir, "content", code, `${id}.md`);
  if (!existsSync(trFile)) return { errs: ["missing file"], info: {} };
  let en, tr;
  try {
    en = parsePage(readFileSync(enFile, "utf8"));
  } catch (e) {
    return { errs: [`English source: ${e.message}`], info: {} };
  }
  try {
    tr = parsePage(readFileSync(trFile, "utf8"));
  } catch (e) {
    return { errs: [e.message], info: {} };
  }
  const type = manifestEntry?.type || "Explainer";
  const eh = en.head, th = tr.head;
  const keysOf = (h) => Object.keys(h).filter((k) => k !== "metaTitle").sort().join(",");
  if (keysOf(eh) !== keysOf(th)) bad(`header keys differ: english has [${keysOf(eh)}], translation has [${keysOf(th)}]`);
  if (th.updated !== eh.updated) bad(`updated must be exactly "${eh.updated}"`);
  if (JSON.stringify(th.related || []) !== JSON.stringify(eh.related || [])) bad(`related must be exactly ${JSON.stringify(eh.related || [])}`);

  // lengths the page builder enforces (src/guides/content.ts)
  const t = th;
  if (!(typeof t.title === "string" && t.title.length >= 10 && t.title.length <= 110)) bad(`title must be 10-110 characters (has ${t.title?.length ?? 0})`);
  if (t.metaTitle !== undefined) {
    if (t.metaTitle.length > 50) bad(`metaTitle must be at most 50 characters (has ${t.metaTitle.length})`);
  } else if ((t.title || "").length > 50) bad(`title is ${t.title.length} characters: over 50 needs a metaTitle of at most 50`);
  if (!(typeof t.description === "string" && t.description.length >= 70 && t.description.length <= 170)) bad(`description must be 70-170 characters (has ${t.description?.length ?? 0})`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t.updated || "")) bad("updated must be YYYY-MM-DD");
  if (type !== "Legal" && type !== "Hub") {
    if (!(typeof t.answer === "string" && t.answer.length >= 80 && t.answer.length <= 700)) bad(`answer must be 80-700 characters (has ${t.answer?.length ?? 0})`);
    if (!(Array.isArray(t.faq) && t.faq.length >= 3 && t.faq.length <= 10)) bad("faq must have 3-10 questions");
  }
  if ((eh.faq || []).length !== (th.faq || []).length) bad(`faq has ${(th.faq || []).length} items, english has ${(eh.faq || []).length}`);
  for (const f of th.faq || []) {
    if (!(f && f.q && f.a && f.a.length >= 40)) bad(`faq item "${f?.q}" needs a question and an answer of 40+ characters`);
    if (f && f.q && f.q === f.a) bad("faq question equals its answer");
  }
  if (t.description && eh.description && t.description === eh.description) bad("description is copied from English");
  if (/^#\s/m.test(tr.body)) bad("body must not contain a level-1 heading (# ...)");

  // structure
  const hc = (b, re) => (b.match(re) || []).length;
  const h2e = hc(en.body, /^##\s/gm), h2t = hc(tr.body, /^##\s/gm);
  if (h2e !== h2t) bad(`## headings: english ${h2e}, translation ${h2t}`);
  const h3e = hc(en.body, /^###\s/gm), h3t = hc(tr.body, /^###\s/gm);
  if (h3e !== h3t) bad(`### headings: english ${h3e}, translation ${h3t}`);
  const te = tables(en.body), tt = tables(tr.body);
  if (te.length !== tt.length) bad(`tables: english ${te.length}, translation ${tt.length}`);
  else te.forEach((x, i) => { if (x.rows !== tt[i].rows || x.cols !== tt[i].cols) bad(`table ${i + 1}: english ${x.rows} rows x ${x.cols} columns, translation ${tt[i].rows} x ${tt[i].cols}`); });
  const li = (b) => hc(b, /^\s*(?:[-*]|\d+\.)\s/gm);
  if (li(en.body) !== li(tr.body)) bad(`list items: english ${li(en.body)}, translation ${li(tr.body)}`);
  const bq = (b) => hc(b, /^>\s?/gm);
  if (bq(en.body) !== bq(tr.body)) bad(`blockquote lines: english ${bq(en.body)}, translation ${bq(tr.body)}`);
  const paras = (b) => b.split(/\n\s*\n/).filter((x) => x.trim()).length;
  if (paras(en.body) !== paras(tr.body)) bad(`paragraph blocks: english ${paras(en.body)}, translation ${paras(tr.body)} (keep the blank lines where the English has them)`);

  const all = (p) => [p.head.title, p.head.metaTitle || "", p.head.description, p.head.answer || "", ...(p.head.faq || []).flatMap((f) => [f.q, f.a]), p.body].join("\n");
  const allEn = all(en), allTr = all(tr);

  const tags = (s) => [...s.matchAll(/\{\{([^}]*)\}\}/g)].map((m) => m[1].trim());
  { const [a, b] = diffSets(tags(allEn), tags(allTr)); if (a.length || b.length) bad(`clause tags differ: missing {{${a.join("}}, {{")}}}${b.length ? `; extra {{${b.join("}}, {{")}}}` : ""}`); }
  const links = (s) => [...s.matchAll(/\]\(@([a-z0-9-]+)(?:#[^)]*)?\)/g)].map((m) => m[1]);
  { const [a, b] = diffSets(links(allEn), links(allTr)); if (a.length || b.length) bad(`page links (@id) differ: missing ${a.join(", ") || "-"}; extra ${b.join(", ") || "-"}`); }
  const urls = (s) => [...s.matchAll(/(?:https?:\/\/[^\s)>"]+|mailto:[^\s)>"]+|tel:[^\s)>"]+)/g)].map((m) => m[0].replace(/[.,;]+$/, ""));
  { const [a, b] = diffSets(urls(allEn), urls(allTr)); if (a.length || b.length) bad(`web addresses differ: missing ${a.join(" ") || "-"}; extra ${b.join(" ") || "-"}`); }
  const emails = (s) => [...s.matchAll(/[\w.+-]+@[\w-]+\.[\w.-]+/g)].map((m) => m[0].replace(/[.,;]+$/, ""));
  { const [a, b] = diffSets(emails(allEn), emails(allTr)); if (a.length || b.length) bad(`e-mail addresses differ: missing ${a.join(" ") || "-"}; extra ${b.join(" ") || "-"}`); }
  if (/<[a-zA-Z]/.test(en.body)) {
    const se = htmlSkeleton(en.body), st = htmlSkeleton(tr.body);
    if (se.join("\n") !== st.join("\n")) bad(`the HTML block (tool form) must keep the same tags and the same id/for/type/class/role attributes; only the words inside change (english has ${se.length} tags, translation ${st.length})`);
  }

  // numbers: the same digits, in Latin digits
  if (NATIVE_DIGITS.test(allTr)) bad("native-script digits found: write every number with Latin digits 0-9");
  { const [a, b] = diffSets(numbersOf(allEn), numbersOf(allTr)); if (a.length || b.length) bad(`numbers differ: missing ${a.join(", ") || "-"}; extra ${b.join(", ") || "-"}`); }

  // script and left-over English
  const counted = stripNoise(tr.body + "\n" + th.title + "\n" + th.description + "\n" + (th.answer || "") + "\n" + (th.faq || []).map((f) => f.q + " " + f.a).join("\n"));
  const nat = (counted.match(new RegExp(L.script.source, "gu")) || []).length;
  const lat = (counted.match(/[A-Za-z]/g) || []).length;
  if (!L.script.test(tr.body)) bad(`${L.name} page has no ${L.name} letters in its body`);
  const natRatio = nat / Math.max(1, nat + lat);
  if (natRatio < 0.75) bad(`only ${(natRatio * 100).toFixed(0)}% of the letters are ${L.name}; too much is left in English letters (keep acronyms, names and the charter's short list of English words only; write everything else in the language)`);
  // English text units with no native letters at all (a sentence left untranslated, not a name or a label)
  const FN = new Set(["the", "a", "an", "of", "to", "in", "for", "and", "or", "is", "are", "be", "you", "your", "with", "on", "at", "by", "from", "that", "this", "it", "as", "if", "not", "can", "must", "will", "when", "what", "how", "which", "do", "does", "have", "has"]);
  const sentenceLike = (ws) => ws.filter((w) => FN.has(w)).length >= 2;
  const srcLower = allEn.toLowerCase().replace(/\s+/g, " ");
  for (const [where, text] of textUnits(th, tr.body)) {
    const lw = latinWords(text);
    const nl = (stripNoise(text).match(new RegExp(L.script.source, "gu")) || []).length;
    if (lw.length >= 4 && nl === 0 && sentenceLike(lw.map((w) => w.toLowerCase()))) bad(`${where} left in English: "${text.slice(0, 80)}"`);
    // long English runs that are not a phrase of the source
    const runs = stripNoise(text).match(/[A-Za-z][A-Za-z'’,-]*(?:\s+[A-Za-z][A-Za-z'’,-]*){4,}/g) || [];
    for (const r of runs) {
      const ws = r.split(/\s+/);
      if (ws.every((w) => /^[A-Z0-9]/.test(w))) continue; // a list of names
      if (!srcLower.includes(r.toLowerCase().replace(/\s+/g, " ")) && sentenceLike(ws.map((w) => w.toLowerCase()))) bad(`${where} has an English run: "${r.slice(0, 80)}"`);
    }
  }
  // other scripts leaking in
  const trAll = all(tr);
  if (code !== "mr") {
    const dev = (trAll.match(/[\u0900-\u0963\u0966-\u097F]/g) || []).length;
    if (dev > 0) bad(`${dev} Devanagari letter(s) found (Hindi leaking in?): ${(trAll.match(/[\u0900-\u0963\u0966-\u097F]+/g) || []).slice(0, 4).join(" ")}`);
  } else {
    const hits = HINDI_MARKERS.filter((w) => new RegExp(`(^|[\\s,.;:()"'।])${w}($|[\\s,.;:()"'।?!])`, "u").test(trAll));
    if (hits.length >= 2) bad(`Hindi words found in a Marathi page: ${hits.slice(0, 8).join(" ")}`);
  }
  for (const [other, o] of Object.entries(LANG)) {
    if (other === code || other === "mr") continue;
    const n = (trAll.match(new RegExp(o.script.source, "gu")) || []).length;
    if (n > 0) bad(`${o.name} letters found in a ${L.name} page (${n})`);
  }

  // forbidden words
  for (const re of [...FORBIDDEN, ...(FORBIDDEN_BY_COLLECTION[dir] || [])]) {
    // the English page decides: a word the English page itself contains (a clause quoting it) is not our doing
    if (re.test(allTr) && !re.test(allEn)) bad(`contains a forbidden word (${re}); say what the reader gets, never how the work is done`);
  }
  for (const form of glossaryAvoid(code)) {
    if (hasAvoidedForm(allTr, form)) bad(`uses the glossary's avoided form "${form}"`);
  }

  // length
  const prose = tr.body.replace(/<div class="tool"[\s\S]*?(\n\s*\n|$)/g, " ");
  const total = words(prose) + (th.faq || []).reduce((n, f) => n + words(f.q) + words(f.a), 0);
  const proseEn = en.body.replace(/<div class="tool"[\s\S]*?(\n\s*\n|$)/g, " ");
  const totalEn = words(proseEn) + (eh.faq || []).reduce((n, f) => n + words(f.q) + words(f.a), 0);
  const base = type === "Glossary" ? 1100 : type === "Tool" ? 750 : type === "Hub" || type === "Pillar" ? 800 : 650;
  const limit = Math.round(base * coreFactor(code));
  if (total > limit) bad(`too long: ${total} words (limit ${limit}); tighten the wording, do not drop facts`);
  const ratio = total / Math.max(1, totalEn);
  if (ratio < L.ratio[0]) bad(`only ${total} words against ${totalEn} in English (ratio ${ratio.toFixed(2)}): something is missing`);
  if (ratio > L.ratio[1]) bad(`${total} words against ${totalEn} in English (ratio ${ratio.toFixed(2)}): too wordy or padded`);

  // the same paragraph twice
  const seen = new Set();
  for (const p of tr.body.split(/\n\s*\n/)) {
    const k = p.trim();
    if (k.length > 60 && !/^\|/.test(k)) {
      if (seen.has(k)) bad(`a paragraph appears twice: "${k.slice(0, 50)}"`);
      seen.add(k);
    }
  }
  if (/\b(TODO|lorem|translation here|\[\?\])\b|\[\?\]/i.test(allTr)) bad("placeholder text left in the page");
  return { errs, info: { words: total, wordsEn: totalEn, ratio: Number(ratio.toFixed(2)), nativeShare: Number(natRatio.toFixed(2)), limit } };
}

export function loadManifest() {
  return JSON.parse(readFileSync(path.join(root, "docs/languages/content-manifest.json"), "utf8"));
}

function main() {
  const args = process.argv.slice(2);
  const json = args.includes("--json");
  const rest = args.filter((a) => a !== "--json");
  const code = rest[0];
  if (!LANG[code]) {
    console.error(`usage: check.mjs <${Object.keys(LANG).join("|")}> <guide|pump-guide|kk-guide>/<id> ... | --all [--json]`);
    process.exit(2);
  }
  const manifest = loadManifest();
  const byDir = {};
  for (const key of Object.keys(manifest)) for (const p of manifest[key]) byDir[`${p.dir}/${p.id}`] = p;
  let targets = rest.slice(1);
  if (targets[0] === "--all") {
    targets = [];
    for (const dir of ["guide", "pump-guide", "kk-guide"]) {
      const d = path.join(root, dir, "content", code);
      if (existsSync(d)) for (const f of readdirSync(d)) if (f.endsWith(".md") && !/^[A-Z]/.test(f)) targets.push(`${dir}/${f.slice(0, -3)}`);
    }
  }
  let failed = 0;
  for (const tgt of targets) {
    const m = /^(guide|pump-guide|kk-guide)\/([a-z0-9-]+)$/.exec(tgt);
    if (!m) {
      console.error(`bad target ${tgt}`);
      failed++;
      continue;
    }
    const entry = byDir[tgt];
    if (!entry) {
      console.error(`${tgt}: not a page of the collection`);
      failed++;
      continue;
    }
    const { errs, info } = checkPage(code, m[1], m[2], entry);
    if (errs.length) failed++;
    if (json) console.log(JSON.stringify({ page: tgt, code, ok: !errs.length, errors: errs, ...info }));
    else if (errs.length) console.log(`${code}:${tgt}: ${errs.length} problem(s)\n  - ${errs.join("\n  - ")}`);
    else console.log(`${code}:${tgt}: OK (${info.words} words, ${info.ratio}x English, ${(info.nativeShare * 100).toFixed(0)}% ${LANG[code].name} letters)`);
  }
  process.exit(failed ? 1 : 0);
}

if (process.argv[1] && path.basename(process.argv[1]) === "check.mjs") main();
