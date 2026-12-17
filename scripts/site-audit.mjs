#!/usr/bin/env node
/**
 * Site audit: reads the sitemap and checks every page it lists, in all 12 languages.
 *
 *   npm run audit:site -- [--base https://mdgservices.in] [--only bn,hi] [--sample 20]
 *                          [--concurrency 4] [--delay 250] [--json out.json] [--state state.json]
 *
 * Public GET only. Redirects are recorded, never followed. No cookie is sent; Node's fetch adds
 * `Accept-Language: *`, which the site ignores (no 307 to a language twin). `/api/*` and `/app/*`
 * are never requested. The sitemap is always read whole (13 small files), so a page's twins can be
 * checked against it even when only some languages are crawled.
 *
 * A live run makes Vercel render the guide pages of the nine newer languages on first visit: at most
 * one full live run a day, after 07:30 India time, never during a deploy. The run stops on the first
 * 402 (the team is blocked) and on 5 refusals or server errors (403, 429, 5xx) in a row.
 *
 * With a local `--base` (a `next start`), the sitemap's and the head's `https://mdgservices.in`
 * addresses are compared by path, so the same rules hold.
 *
 * Exit code: 0 no hard failure, 1 hard failures, 2 the run stopped (blocked, refused, or bad input).
 */
import { gzipSync } from "node:zlib";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

// ── thresholds and known-deliberate cases (keep them all here) ─────────────────────────────────

const LIVE = "https://mdgservices.in";
const USER_AGENT = "mdg-site-audit/1.0 (+https://mdgservices.in)";
const DEFAULTS = { concurrency: 4, delay: 250 };
/** "Shared by many pages": this many pages of one language with the same title or description. */
const SHARED_BY_MANY = 5;
/** "Heavy": gzipped HTML plus head fonts more than this times the language's median. */
const HEAVY_VS_MEDIAN = 1.5;
/** Stop after this many refusals or server errors in a row. */
const MAX_BAD_IN_A_ROW = 5;
/** Pages known to carry no JSON-LD (any language prefix). */
const NO_JSONLD_OK = ["/register", "/grievance", "/privacy"];
/**
 * Video and film pages: English addresses with Hindi chrome (`html lang="hi"`), and their head hreflang
 * `en` points at `?lang=en`, which the sitemap does not list as a twin. Their `?lang=en` copies are
 * sitemap URLs whose canonical is the plain address.
 */
const isVideoOrFilm = (path) => /^\/(videos|film)(\/|$|\?)/.test(path);
/** JSON-LD node types whose `inLanguage` must be the page's language (the home's WebSite lists all 12 on purpose). */
const LANG_CHECKED_TYPES = new Set(["FAQPage", "Article", "WebPage"]);

/** The 12 languages, as `src/i18n/languages.ts` has them: the letters of the script (null for Latin) and the direction. */
const LANGS = {
  en: { script: null, dir: "ltr" },
  hi: { script: /[ऀ-ॿ]/, dir: "ltr" },
  bn: { script: /[ঀ-৿]/, dir: "ltr" },
  mr: { script: /[ऀ-ॿ]/, dir: "ltr" },
  te: { script: /[ఀ-౿]/, dir: "ltr" },
  ta: { script: /[஀-௿]/, dir: "ltr" },
  gu: { script: /[઀-૿]/, dir: "ltr" },
  ur: { script: /[؀-ۿ]/, dir: "rtl" },
  kn: { script: /[ಀ-೿]/, dir: "ltr" },
  or: { script: /[଀-୿]/, dir: "ltr" },
  ml: { script: /[ഀ-ൿ]/, dir: "ltr" },
  pa: { script: /[਀-੿]/, dir: "ltr" },
};

// ── arguments ─────────────────────────────────────────────────────────────────────────────

function parseArgs(argv) {
  const a = { base: LIVE, only: null, sample: 0, concurrency: DEFAULTS.concurrency, delay: DEFAULTS.delay, json: null, state: null };
  for (let i = 0; i < argv.length; i += 1) {
    const k = argv[i];
    const v = () => {
      const x = argv[++i];
      if (x === undefined) throw new Error(`${k} needs a value`);
      return x;
    };
    if (k === "--base") a.base = v().replace(/\/+$/, "");
    else if (k === "--only") a.only = v().split(",").map((s) => s.trim()).filter(Boolean);
    else if (k === "--sample") a.sample = Number(v());
    else if (k === "--concurrency") a.concurrency = Math.max(1, Number(v()));
    else if (k === "--delay") a.delay = Math.max(0, Number(v()));
    else if (k === "--json") a.json = v();
    else if (k === "--state") a.state = v();
    else throw new Error(`unknown argument ${k}`);
  }
  for (const l of a.only ?? []) if (!LANGS[l]) throw new Error(`unknown language ${l}`);
  return a;
}

// ── small helpers ─────────────────────────────────────────────────────────────────────────

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");

/** Path and query of an address, the bare home as "/", no trailing slash otherwise. */
function pathOf(href) {
  const u = new URL(href, LIVE);
  let p = u.pathname.length > 1 ? u.pathname.replace(/\/+$/, "") : "/";
  return p + u.search;
}

/** The language a path is in: its first segment when that is a language code, else English. */
function langOfPath(path) {
  const seg = path.split(/[/?]/)[1] ?? "";
  return LANGS[seg] && seg !== "en" ? seg : "en";
}

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? "");
  return out;
}

/** What the audit reads from a page: the tags that matter, wherever Next put them (head or streamed into the body). */
function readPage(html) {
  const htmlTag = attrs(html.match(/<html\b[^>]*>/i)?.[0] ?? "");
  const noSvg = html.replace(/<svg\b[\s\S]*?<\/svg>/gi, "");
  const head = noSvg.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? "";
  const titleIn = (s) => s.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  const title = decode((titleIn(head) ?? titleIn(noSvg) ?? "").trim());
  let description = "";
  let robots = "";
  let canonical = null;
  const hreflang = {};
  const fonts = [];
  for (const m of noSvg.matchAll(/<(meta|link)\b[^>]*>/gi)) {
    const a = attrs(m[0]);
    if (m[1].toLowerCase() === "meta") {
      if (a.name === "description" && !description) description = a.content ?? "";
      if (a.name === "robots") robots += ` ${a.content ?? ""}`;
    } else {
      const rel = (a.rel ?? "").toLowerCase();
      if (rel === "canonical" && canonical === null) canonical = a.href ?? "";
      if (rel === "alternate" && a.hreflang && !(a.hreflang in hreflang)) hreflang[a.hreflang] = a.href ?? "";
      if (rel === "preload" && a.as === "font" && a.href) fonts.push(a.href);
    }
  }
  const jsonld = [];
  const jsonldErrors = [];
  for (const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      jsonld.push(JSON.parse(m[1]));
    } catch (e) {
      jsonldErrors.push(String(e.message).slice(0, 120));
    }
  }
  const imgsWithoutAlt = [...noSvg.matchAll(/<img\b[^>]*>/gi)].filter((m) => !/\salt\s*=/i.test(m[0])).length;
  return { lang: htmlTag.lang ?? "", dir: htmlTag.dir ?? "", title, description, robots, canonical, hreflang, fonts, jsonld, jsonldErrors, imgsWithoutAlt };
}

/** Every JSON-LD node, flattening arrays and `@graph`. */
function nodesOf(json) {
  const out = [];
  const walk = (x) => {
    if (Array.isArray(x)) x.forEach(walk);
    else if (x && typeof x === "object") {
      if (x["@type"]) out.push(x);
      if (x["@graph"]) walk(x["@graph"]);
    }
  };
  walk(json);
  return out;
}

// ── fetching ──────────────────────────────────────────────────────────────────────────────

class Stop extends Error {}
let badInARow = 0;

async function get(url) {
  // A dropped connection is tried twice more after a pause; one that never answers counts as a refusal
  // and is reported as status 0, so a single network hiccup does not end a run of hundreds of pages.
  let res;
  for (let attempt = 0; ; attempt += 1) {
    try {
      res = await fetch(url, { redirect: "manual", headers: { "user-agent": USER_AGENT } });
      break;
    } catch (err) {
      if (attempt < 2) {
        await sleep(2000 * (attempt + 1));
        continue;
      }
      badInARow += 1;
      if (badInARow >= MAX_BAD_IN_A_ROW) throw new Stop(`${MAX_BAD_IN_A_ROW} failures in a row (last: no answer from ${url})`);
      return { status: 0, location: null, body: "", error: String(err.cause?.code ?? err.message) };
    }
  }
  if (res.status === 402) throw new Stop(`402 from ${url}: the hosting team is blocked; stop and tell the owner`);
  if (res.status === 403 || res.status === 429 || res.status >= 500) {
    badInARow += 1;
    if (badInARow >= MAX_BAD_IN_A_ROW) throw new Stop(`${MAX_BAD_IN_A_ROW} refusals or server errors in a row (last ${res.status} from ${url})`);
  } else badInARow = 0;
  const body = res.status >= 300 && res.status < 400 ? "" : await res.text();
  return { status: res.status, location: res.headers.get("location"), body };
}

/** The sitemap: every URL with the language file it came from and its alternates (when it has any). */
async function readSitemap(base) {
  const index = await get(`${base}/sitemap.xml`);
  if (index.status !== 200) throw new Stop(`/sitemap.xml answered ${index.status}`);
  const files = [...index.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
  const entries = [];
  for (const f of files) {
    const name = f.match(/\/sitemaps\/([^/]+)\.xml$/)?.[1] ?? "";
    const fileLang = name.split("-")[0];
    const r = await get(`${base}${pathOf(f)}`);
    if (r.status !== 200) throw new Stop(`${pathOf(f)} answered ${r.status}`);
    for (const u of r.body.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = decode(u[1].match(/<loc>([^<]+)<\/loc>/)?.[1] ?? "");
      const alt = {};
      for (const l of u[1].matchAll(/<xhtml:link\b[^>]*>/g)) {
        const a = attrs(l[0]);
        alt[a.hreflang] = a.href;
      }
      const u2 = new URL(loc, LIVE);
      // `raw` is the address exactly as listed (with its trailing slash), what is fetched; `path` is what is compared.
      entries.push({ path: pathOf(loc), raw: u2.pathname + u2.search, file: name, fileLang, alternates: Object.keys(alt).length ? alt : null });
    }
  }
  return { files, entries };
}

async function pool(items, n, delay, fn) {
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const item = items[next++];
      await fn(item);
      if (delay) await sleep(delay);
    }
  };
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, worker));
}

// ── the audit ─────────────────────────────────────────────────────────────────────────────

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const started = new Date().toISOString();
  const hard = [];
  const warn = [];
  const fail = (path, rule, detail) => hard.push({ path, rule, detail });
  const note = (path, rule, detail) => warn.push({ path, rule, detail });

  const { files, entries } = await readSitemap(args.base);
  const inSitemap = new Map(entries.map((e) => [e.path, e]));

  // Each sitemap URL belongs to its file's language.
  for (const e of entries) {
    const lang = langOfPath(e.path);
    if (lang !== e.fileLang) fail(e.path, "sitemap-lang-prefix", `listed in ${e.file}.xml but its address is ${lang}`);
    if (/^\/(api|app)(\/|$)/.test(e.path)) fail(e.path, "sitemap-private-path", "the sitemap lists a private path");
  }

  // Which pages to fetch.
  let todo = entries.filter((e) => !args.only || args.only.includes(e.fileLang)).filter((e) => !/^\/(api|app)(\/|$)/.test(e.path));
  if (args.sample > 0 && todo.length > args.sample) {
    const step = todo.length / args.sample;
    todo = Array.from({ length: args.sample }, (_, i) => todo[Math.floor(i * step)]);
  }

  // Resumable: a state file keeps what was already read.
  const state = args.state && existsSync(args.state) ? JSON.parse(readFileSync(args.state, "utf8")) : { pages: {} };
  const pages = new Map(Object.entries(state.pages));
  const save = () => args.state && writeFileSync(args.state, JSON.stringify({ started, pages: Object.fromEntries(pages) }));

  let done = 0;
  let stopped = null;
  try {
    await pool(
      todo.filter((e) => !pages.has(e.path)),
      args.concurrency,
      args.delay,
      async (e) => {
        if (stopped) return;
        const r = await get(`${args.base}${e.raw}`);
        const page = { status: r.status, location: r.location, gz: 0, ...(r.status === 200 ? readPage(r.body) : {}) };
        if (r.status === 200) page.gz = gzipSync(r.body).length;
        pages.set(e.path, page);
        done += 1;
        if (done % 25 === 0) {
          save();
          process.stderr.write(`  ${done} pages read\n`);
        }
      },
    );
  } catch (err) {
    if (!(err instanceof Stop)) throw err;
    stopped = err.message;
  }
  save();

  // Fonts named in the heads: one GET each, for the page weight.
  const fontBytes = new Map();
  if (!stopped) {
    const fonts = [...new Set([...pages.values()].flatMap((p) => p.fonts ?? []))];
    for (const f of fonts) {
      const r = await get(`${args.base}${pathOf(f)}`).catch(() => null);
      fontBytes.set(f, r && r.status === 200 ? Buffer.byteLength(r.body) : 0);
    }
  }

  // ── the rules, page by page ──
  const fetched = todo.map((e) => [e, pages.get(e.path)]).filter(([, p]) => p);
  for (const [e, p] of fetched) {
    const path = e.path;
    const lang = langOfPath(path);
    if (p.status !== 200) {
      fail(path, "status", p.location ? `${p.status} → ${pathOf(p.location)}` : String(p.status));
      continue;
    }
    if (/noindex/i.test(p.robots)) fail(path, "noindex-in-sitemap", p.robots.trim());
    // Canonical: the page's own address. A `?lang=en` video or film copy names the plain address.
    const canon = p.canonical === null ? null : pathOf(p.canonical);
    if (canon === null) fail(path, "canonical-missing", "");
    else if (canon !== path && !(isVideoOrFilm(path) && path.includes("?"))) fail(path, "canonical", `canonical is ${canon}`);
    // html lang and dir.
    const wantLang = isVideoOrFilm(path) ? null : lang;
    if (wantLang && p.lang.split("-")[0] !== wantLang) fail(path, "html-lang", `html lang="${p.lang}", expected ${wantLang}`);
    if (lang === "ur" && p.dir !== "rtl") fail(path, "dir", `dir="${p.dir}" on an Urdu page`);
    if (lang !== "ur" && p.dir === "rtl") fail(path, "dir", "rtl on a page that is not Urdu");
    // Title and description.
    if (!p.title) fail(path, "title-missing", "");
    if (!p.description) fail(path, "description-missing", "");
    if (lang !== "en" && LANGS[lang].script && !isVideoOrFilm(path)) {
      const twin = p.hreflang?.en ? pages.get(pathOf(p.hreflang.en)) : null;
      for (const [field, value] of [["title", p.title], ["description", p.description]]) {
        if (!value || LANGS[lang].script.test(value)) continue;
        if (twin && twin.status === 200 && twin[field] === value) fail(path, `${field}-english`, value.slice(0, 90));
        else note(path, `${field}-no-script`, `no ${lang} letter: ${value.slice(0, 90)}`);
      }
    }
    // JSON-LD.
    for (const err of p.jsonldErrors) fail(path, "jsonld-parse", err);
    const nodes = p.jsonld.flatMap(nodesOf);
    for (const n of nodes) {
      const types = [].concat(n["@type"]);
      if (!types.some((t) => LANG_CHECKED_TYPES.has(t)) || n.inLanguage === undefined) continue;
      const il = [].concat(n.inLanguage).map((x) => String(x).split("-")[0]);
      if (!isVideoOrFilm(path) && !il.includes(lang)) fail(path, "jsonld-inLanguage", `${types.join("/")} inLanguage ${JSON.stringify(n.inLanguage)} on a ${lang} page`);
    }
    const bare = path.replace(/^\/(hi|bn|mr|te|ta|gu|ur|kn|or|ml|pa)(?=\/|$)/, "") || "/";
    if (p.jsonld.length === 0 && !NO_JSONLD_OK.includes(bare)) note(path, "no-jsonld", "");
    if (p.imgsWithoutAlt) note(path, "img-alt", `${p.imgsWithoutAlt} img without alt`);
    // hreflang: as the sitemap says (when its entry has alternates), and every twin listed and answering.
    const head = Object.fromEntries(Object.entries(p.hreflang ?? {}).map(([k, v]) => [k, pathOf(v)]));
    if (e.alternates && !isVideoOrFilm(path)) {
      const map = Object.fromEntries(Object.entries(e.alternates).map(([k, v]) => [k, pathOf(v)]));
      const keys = new Set([...Object.keys(map), ...Object.keys(head)]);
      const diff = [...keys].filter((k) => map[k] !== head[k]).map((k) => `${k}: sitemap ${map[k] ?? "-"} head ${head[k] ?? "-"}`);
      if (diff.length) fail(path, "hreflang-vs-sitemap", diff.slice(0, 4).join("; "));
    }
    for (const [hl, href] of Object.entries(head)) {
      if (isVideoOrFilm(path) && hl === "en") continue;
      if (!inSitemap.has(href)) fail(path, "hreflang-not-in-sitemap", `${hl} → ${href}`);
      const twin = pages.get(href);
      if (twin && twin.status !== 200) fail(path, "hreflang-not-200", `${hl} → ${href} answers ${twin.status}`);
      if (hl === "x-default" || href === path) continue;
      if (twin && twin.status === 200 && !Object.values(twin.hreflang ?? {}).some((v) => pathOf(v) === path)) {
        fail(path, "hreflang-not-reciprocal", `${hl} → ${href}, which does not point back`);
      }
    }
  }

  // Shared titles and descriptions, and page weight, per language.
  const byLang = new Map();
  for (const [e, p] of fetched) if (p.status === 200) byLang.set(langOfPath(e.path), [...(byLang.get(langOfPath(e.path)) ?? []), [e.path, p]]);
  for (const [lang, list] of byLang) {
    for (const field of ["title", "description"]) {
      const count = new Map();
      for (const [, p] of list) if (p[field]) count.set(p[field], (count.get(p[field]) ?? 0) + 1);
      for (const [value, n] of count) if (n >= SHARED_BY_MANY) fail(`/${lang}`, `${field}-shared`, `${n} pages share "${value.slice(0, 80)}"`);
    }
    const weight = (p) => p.gz + (p.fonts ?? []).reduce((s, f) => s + (fontBytes.get(f) ?? 0), 0);
    const sorted = list.map(([, p]) => weight(p)).sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)] ?? 0;
    for (const [path, p] of list) if (median && weight(p) > HEAVY_VS_MEDIAN * median) note(path, "heavy", `${Math.round(weight(p) / 1024)} kB vs median ${Math.round(median / 1024)} kB`);
  }

  // llms.txt pages the sitemap does not list (it can lag the sitemap by an hour after midnight).
  if (!stopped) {
    const llms = await get(`${args.base}/llms.txt`).catch(() => null);
    if (llms && llms.status === 200) {
      for (const m of llms.body.matchAll(/https:\/\/mdgservices\.in[^\s)>\]]*/g)) {
        const p = pathOf(m[0].replace(/[.,;:!?'"]+$/, ""));
        // `/videos/<slug>?lang=en` is the known duplicate address of a video page (not in the sitemap on purpose).
        if (!inSitemap.has(p) && !(isVideoOrFilm(p) && p.includes("?"))) note(p, "llms-not-in-sitemap", "");
      }
    }
  }

  // ── report ──
  const summary = {
    base: args.base,
    started,
    finished: new Date().toISOString(),
    sitemapFiles: files.length,
    sitemapUrls: entries.length,
    pagesChecked: fetched.length,
    status: Object.fromEntries([...fetched.reduce((m, [, p]) => m.set(p.status, (m.get(p.status) ?? 0) + 1), new Map())]),
    hardFailures: hard.length,
    warnings: warn.length,
    stopped,
  };
  const byRule = (list) => Object.entries(list.reduce((m, x) => ((m[x.rule] = (m[x.rule] ?? 0) + 1), m), {}));
  console.log(`Site audit of ${args.base}: ${summary.pagesChecked} of ${summary.sitemapUrls} sitemap pages read (${files.length} sitemap files).`);
  console.log(`Answers: ${Object.entries(summary.status).map(([s, n]) => `${n} × ${s}`).join(", ") || "none"}`);
  if (stopped) console.log(`STOPPED: ${stopped}`);
  console.log(`Hard failures: ${hard.length}${hard.length ? ` (${byRule(hard).map(([r, n]) => `${r} ${n}`).join(", ")})` : ""}`);
  for (const f of hard.slice(0, 40)) console.log(`  ✗ ${f.rule} ${f.path}${f.detail ? `: ${f.detail}` : ""}`);
  if (hard.length > 40) console.log(`  … and ${hard.length - 40} more (see --json)`);
  console.log(`Warnings: ${warn.length}${warn.length ? ` (${byRule(warn).map(([r, n]) => `${r} ${n}`).join(", ")})` : ""}`);
  for (const f of warn.slice(0, 15)) console.log(`  ! ${f.rule} ${f.path}${f.detail ? `: ${f.detail}` : ""}`);
  if (args.json) writeFileSync(args.json, JSON.stringify({ summary, hard, warn }, null, 2));
  process.exitCode = stopped ? 2 : hard.length ? 1 : 0;
}

main().catch((err) => {
  console.error(`site audit: ${err instanceof Stop ? "STOPPED: " : ""}${err.message}`);
  process.exitCode = 2;
});
