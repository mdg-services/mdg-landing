/**
 * `npm run lang:check`: is every language the site lists really finished?
 *
 * It reads src/i18n/languages.ts and, for each language other than English,
 * checks every place a language has to be added by hand. Anything missing is
 * printed as one plain line and the command exits 1, so nobody ships a language
 * that is half wired. LANGUAGES.md is the same list as steps.
 *
 *  1. the words: src/i18n/<code>/ has every file the English folder has, and the
 *     dictionary has the same shape (same keys, same list lengths, no empty
 *     strings), and each sentence keeps the English one's numbers, links and
 *     {placeholders};
 *  2. the script: each sentence is in the language's own script (no letters of a
 *     neighbouring script, no English sentence left behind, no English word the
 *     source sentence did not have) and carries none of the forms the site
 *     avoids (a title for the reader such as "Sir");
 *  3. the wiring that must be spelled out because Next reads it as literal text
 *     (the proxy's matcher, the redirect prefixes in next.config.ts);
 *  4. the places that register a language (dictionaries, fonts);
 *  5. the guides: how many pages each collection has in the language, and that
 *     every page of that language has its words.
 *
 * A language whose status is "staged" (src/i18n/languages.ts) is being written:
 * its words that are still English are a note, not a failure. A "noindex" or
 * "live" language must have none. `--strict` holds every language to that.
 *
 * Options:
 *   --report         print everything and never fail
 *   --strict         treat a staged language like a live one
 *   --only bn,ta     check these languages only
 *   --files          list, per language, which dictionary files are translated and which still read English
 *   --max 40         print at most this many problems per language (default 25)
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { LANGUAGES, OTHER_LANGS, prefixOf, statusOf, type Lang } from "../src/i18n/languages.ts";
import { en } from "../src/i18n/en/index.ts";
import { getT } from "../src/i18n/server.ts";
import { checkParity } from "../src/i18n/parity.ts";
import { ALL } from "../src/guides/collections.ts";
import { pageLangs } from "../guide/calendar.ts";
import { loadAll } from "../src/guides/content.ts";

const root = process.cwd();
const argv = process.argv.slice(2);
const report = argv.includes("--report");
const strictAll = argv.includes("--strict");
const showFiles = argv.includes("--files");
const flag = (name: string) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};
const only = flag("--only")?.split(",").filter(Boolean);
const maxShown = Number(flag("--max") ?? 25);
const problems: string[] = [];
const notes: string[] = [];
const read = (rel: string) => (existsSync(path.join(root, rel)) ? readFileSync(path.join(root, rel), "utf8") : "");

/** Every string of a dictionary with its path. */
function strings(v: unknown, at = "dict", out: [string, string][] = []): [string, string][] {
  if (typeof v === "string") out.push([at, v]);
  else if (Array.isArray(v)) v.forEach((x, i) => strings(x, `${at}[${i}]`, out));
  else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) strings(x, `${at}.${k}`, out);
  return out;
}

/** What a translation must keep: digits, links, e-mail addresses and {placeholders}. */
function keepers(s: string): string[] {
  const found = [...(s.match(/\d+(?:[.,]\d+)*/g) ?? []), ...(s.match(/https?:\/\/\S+|mailto:\S+|[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []), ...(s.match(/\{[^}]+\}/g) ?? [])];
  return found.map((x) => x.replace(/[.,;)]+$/, "")).sort();
}

/**
 * English words a translation may keep in English letters without the source sentence
 * having them: the product's and the dealers' own words (MASTER PLAN D3). Anything else in
 * Latin letters must have been in the English sentence it translates, or it is a word left
 * behind (or made up).
 */
const KEEP_LATIN = new Set(
  [
    "app", "apps", "chat", "report", "reports", "button", "tanker", "tankers", "dsr", "kl", "otp", "gst", "peso", "whatsapp", "play", "store", "mdg", "dealer", "kavach",
    "khata", "sdms", "iras", "sap", "upi", "pdf", "qr", "sms", "id", "pan", "kyc", "ios", "android", "iphone", "google", "apple", "vruoom", "services", "email", "gstin",
    "dod", "stock", "pump", "login", "password", "cctv", "ro", "du", "iocl", "bpcl", "hpcl", "nayara", "jio", "bp", "omc", "rs", "inr", "ltr", "kg", "km",
  ].map((x) => x.toLowerCase()),
);

/** Each script's Unicode block, for the check that a sentence holds no letters of another script. */
const BLOCKS: Record<string, RegExp> = {
  devanagari: /[\u0900-\u0963\u0966-\u097F]/, // the danda (U+0964/5) is shared by Devanagari, Bengali, Odia and Gurmukhi sentences
  bengali: /[\u0980-\u09FF]/,
  gurmukhi: /[\u0A00-\u0A7F]/,
  gujarati: /[\u0A80-\u0AFF]/,
  odia: /[\u0B00-\u0B7F]/,
  tamil: /[\u0B80-\u0BFF]/,
  telugu: /[\u0C00-\u0C7F]/,
  kannada: /[\u0C80-\u0CFF]/,
  malayalam: /[\u0D00-\u0D7F]/,
  arabic: /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/,
};
const OWN_BLOCK: Record<Lang, string | null> = { en: null, hi: "devanagari", bn: "bengali", mr: "devanagari", te: "telugu", ta: "tamil", gu: "gujarati", ur: "arabic", kn: "kannada", or: "odia", ml: "malayalam", pa: "gurmukhi" };

/** The words a site for dealers must never use to address the reader: owners can be women, and the pages never say "Sir". */
const HONORIFIC: Partial<Record<Lang, RegExp>> = {
  hi: /(^|[\s,।])सर(?=[\s,।.]|$)/,
  bn: /(^|[\s,।])স্যার(?=[\s,।.]|$)/,
  mr: /(^|[\s,.])सर(?=[\s,.]|$)|साहेब/,
  te: /(^|[\s,.])సార్(?=[\s,.]|$)/,
  ta: /(^|[\s,.])சார்(?=[\s,.]|$)/,
  gu: /(^|[\s,.])સર(?=[\s,.]|$)|સાહેબ/,
  ur: /(^|\s)سر(?=[\s،۔]|$)|صاحب/,
  kn: /(^|[\s,.])ಸರ್(?=[\s,.]|$)/,
  or: /(^|[\s,।])ସାର୍(?=[\s,।.]|$)/,
  ml: /സർ(?=[\s,.]|$)/,
  pa: /(^|[\s,।])ਸਰ(?=[\s,।.]|$)|ਸਾਹਿਬ/,
};

const enStrings = new Map(strings(en));
const wantStrict = (lang: Lang) => strictAll || statusOf(lang) !== "staged";

for (const lang of OTHER_LANGS) {
  if (only && !only.includes(lang)) continue;
  const info = LANGUAGES[lang];
  const code = lang;
  const own = OWN_BLOCK[lang];
  const strict = wantStrict(lang);
  const found: string[] = [];
  const soft: string[] = [];
  /** A finding about the words: a failure for a live language, a note for a staged one. */
  const wordProblem = (msg: string) => (strict ? found : soft).push(`${code}: ${msg}`);
  const fail = (msg: string) => found.push(`${code}: ${msg}`);

  // 1. the words
  const enFiles = readdirSync(path.join(root, "src/i18n/en")).filter((f) => f.endsWith(".ts") && f !== "index.ts");
  for (const f of enFiles) if (!existsSync(path.join(root, `src/i18n/${code}`, f))) fail(`src/i18n/${code}/${f} is missing`);
  const dict = getT(lang) as unknown as Record<string, unknown>;

  // which files still read English (the placeholder a translator replaces)
  const sections = Object.keys(en) as (keyof typeof en)[];
  const stillEnglish = sections.filter((k) => dict[k] === en[k]);
  const translated = sections.filter((k) => dict[k] !== en[k]);
  if (showFiles) notes.push(`${code}: translated ${translated.length}/${sections.length}${stillEnglish.length ? `; still English: ${stillEnglish.join(", ")}` : ""}`);
  if (stillEnglish.length) wordProblem(`${stillEnglish.length} of ${sections.length} dictionary files still read English: ${stillEnglish.join(", ")}`);

  for (const p of checkParity(en, dict)) fail(p.replace(/Hindi/g, info.english));

  const mine = new Map(strings(dict));
  let drift = 0;
  let shown = 0;
  for (const [at, s] of strings(en)) {
    const t = mine.get(at);
    if (t === undefined) continue;
    const section = at.split(/[.[]/)[1] as keyof typeof en;
    if (dict[section] === en[section]) continue; // a placeholder file says nothing yet
    const a = keepers(s).join("|");
    const b = keepers(t).join("|");
    if (a !== b) {
      drift++;
      if (shown++ < 6) soft.push(`${code}: ${at}: numbers, links or {placeholders} differ from English\n      en: ${a || "-"}\n      ${code}: ${b || "-"}`);
    }
  }
  if (drift) {
    const msg = `${drift} sentence(s) differ from English in numbers, links or {placeholders}`;
    // a handful differ on purpose in Hindi and Odia (the word "9 lakh" vs a spoken form); the new languages keep them exactly
    if (strict && !["hi", "or"].includes(code)) fail(`${msg} (the first few are listed above in the notes)`);
    else soft.push(`${code}: ${msg} (a few shown above; some are deliberate)`);
  }

  // 2. the script
  let latinLeft = 0;
  let foreign = 0;
  let stray = 0;
  let honorific = 0;
  for (const [at, s] of strings(dict)) {
    const section = at.split(/[.[]/)[1] as keyof typeof en;
    if (dict[section] === en[section]) continue;
    const bare = s.replace(/\{[^}]+\}|\*\*|\[[^\]]*\]\([^)]*\)|\]\([^)]*\)|https?:\/\/\S+|[\w.+-]+@[\w-]+\.[\w.]+/g, " ");
    // a hyphen or apostrophe at the end belongs to the language's own ending ("Store-ൽ" in Malayalam), not the word
    const latinWords = (bare.match(/[A-Za-z][A-Za-z'’-]{2,}/g) ?? []).map((w) => w.replace(/[-'’]+$/, "")).filter((w) => w.length >= 3);
    // a sentence that is still all English
    if (info.script && latinWords.length >= 6 && !info.script.test(s)) {
      latinLeft++;
      if (latinLeft <= 5) wordProblem(`${at} looks untranslated (no ${info.english} letters, ${latinWords.length} English words)`);
    }
    // letters of a neighbouring script (the कवच mark, the "...Deva" accent fields, the switch's "Read this page in
    // Hindi" label and a phrase quoted from another language's screen, "…", are in another script on purpose)
    if (own && !/Deva\b|\.switchTo/.test(at)) {
      const text = bare.replace(/कवच/g, "").replace(/“[^”]*”/g, " ");
      for (const [name, re] of Object.entries(BLOCKS)) {
        if (name === own || (name === "devanagari" && lang === "hi")) continue;
        if (re.test(text)) {
          foreign++;
          if (foreign <= 5) wordProblem(`${at} has ${name} letters in a ${info.english} sentence`);
          break;
        }
      }
    }
    // an English word the source sentence did not have
    const source = (enStrings.get(at) ?? "").toLowerCase();
    const extra = latinWords.filter((w) => !KEEP_LATIN.has(w.toLowerCase()) && !source.includes(w.toLowerCase()));
    if (info.script && extra.length >= 3) {
      stray++;
      if (stray <= 5) wordProblem(`${at} has English words the source sentence does not (${[...new Set(extra)].slice(0, 5).join(", ")})`);
    }
    const hon = HONORIFIC[lang];
    if (hon && hon.test(bare)) {
      honorific++;
      if (honorific <= 5) wordProblem(`${at} addresses the reader with a title (Sir): owners can be women, use their name or no title`);
    }
  }
  if (latinLeft > 5) wordProblem(`${latinLeft - 5} more untranslated-looking sentences`);
  if (foreign > 5) wordProblem(`${foreign - 5} more sentences with letters of another script`);
  if (stray > 5) wordProblem(`${stray - 5} more sentences with stray English words`);
  if (honorific > 5) wordProblem(`${honorific - 5} more sentences with a title for the reader`);

  // 3. wiring that is literal text
  const proxy = read("proxy.ts");
  const prefixes = OTHER_LANGS.map((l) => prefixOf(l).slice(1));
  if (!proxy.includes(`(${prefixes.join("|")})`)) fail(`proxy.ts matcher does not name every prefix: it must read "/:lang(${prefixes.join("|")})/…"`);
  const nextConfig = read("next.config.ts");
  const want = `const LANG_PREFIXES = [${OTHER_LANGS.map((l) => `"${prefixOf(l)}"`).join(", ")}];`;
  if (!nextConfig.includes(want)) fail(`next.config.ts must read: ${want}`);

  // 4. registrations
  if (!read("src/i18n/server.ts").match(new RegExp(`import \\{ ${code} \\} from "\\./${code}"`))) fail(`src/i18n/server.ts does not import the dictionary`);
  if (!read("src/i18n/server.ts").match(new RegExp(`DICTS[^\\n]*\\b${code}\\b`))) fail(`src/i18n/server.ts DICTS does not list it`);
  if (!existsSync(path.join(root, `src/fonts/${code}.ts`))) fail(`src/fonts/${code}.ts is missing (copy bn.ts, swap the script's font)`);
  if (!read("src/fonts/index.ts").match(new RegExp(`import \\* as ${code} from`))) fail(`src/fonts/index.ts does not list it`);
  if (code !== "hi" && !existsSync(path.join(root, `src/i18n/${code}/GLOSSARY.md`))) wordProblem(`no src/i18n/${code}/GLOSSARY.md yet (the terms a reviewer checks; every language has one)`);
  if (code !== "hi" && !existsSync(path.join(root, `src/i18n/${code}/REVIEW.md`))) wordProblem(`no src/i18n/${code}/REVIEW.md yet (what a machine check found and what is still unsure, see or/REVIEW.md)`);

  // 5. the guides
  for (const col of ALL) {
    const pages = col.pages.filter((p) => pageLangs(p).includes(lang));
    const { errors } = loadAll(root, col);
    const here = errors.filter((e) => e.includes(`${code}/`));
    for (const e of here) fail(e);
    notes.push(`${code}: ${col.label}: ${pages.length} of ${col.pages.length} pages written`);
  }

  const status = statusOf(lang);
  notes.push(`${code} (${status}${strict ? ", held to the live rules" : ""}): ${found.length} problem(s)${soft.length ? `, ${soft.length} note(s)` : ""}`);
  notes.push(...soft.slice(0, maxShown));
  problems.push(...found.slice(0, maxShown));
  if (found.length > maxShown) problems.push(`${code}: …and ${found.length - maxShown} more`);
}

console.log(notes.join("\n"));
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join("\n")}`);
  if (!report) process.exit(1);
} else {
  console.log(`\nEvery language checked: ${(only ?? OTHER_LANGS).join(", ")} (and English).`);
}
