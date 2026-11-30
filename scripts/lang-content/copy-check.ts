/**
 * Checks one language's fixed words around the guide pages against the English originals:
 *   node scripts/lang-content/run.mjs copy-check <code>
 * Same keys, same number of disclaimer pairs, the same numbers / placeholders / addresses in every
 * string, the language's letters present, no Hindi or other script leaking in, no sentence left in
 * English, no forbidden words. Prints one line per problem; exit code 1 on any.
 */
import { UI, NOTICE_SHORT, DISCLAIMER, TOPIC_BLURB } from "../../guide/copy.ts";
import { PILLARS, VIDEOS } from "../../guide/inventory.ts";
import { PUMP_UI, PUMP_CTA, PUMP_NOTICE, PUMP_DISCLAIMER, PUMP_TOPIC_BLURB } from "../../pump-guide/copy.ts";
import { PUMP_PILLARS } from "../../pump-guide/inventory.ts";
import { KK_UI, KK_CTA, KK_NOTICE, KK_DISCLAIMER, KK_TOPIC_BLURB } from "../../kk-guide/copy.ts";
import { KK_PILLARS } from "../../kk-guide/inventory.ts";
import type { CopyCards, KkCopy, MdgCopy, PumpCopy } from "../../guide/copy-types.ts";
// @ts-expect-error plain JS module
import { LANG, NATIVE_DIGITS, FORBIDDEN, stripNoise, numbersOf, latinWords, diffSets, glossaryAvoid } from "./check.mjs";

type Copies = { mdg?: MdgCopy; pump?: PumpCopy; kk?: KkCopy };
const CROSS_PATHS = ["/petrol-pump/", "/petrol-pump/dealership/", "/petrol-pump/licences/", "/petrol-pump/equipment/"];
const FN = new Set(["the", "a", "an", "of", "to", "in", "for", "and", "or", "is", "are", "be", "you", "your", "with", "on", "at", "by", "from", "that", "this", "it", "as", "if", "not", "can", "must", "will", "when", "what", "how", "which", "do", "does", "have", "has"]);

export function runCopyCheck(code: string, c: Copies): void {
  const L = LANG[code];
  const errs: string[] = [];
  const bad = (where: string, m: string) => errs.push(`${where}: ${m}`);
  const avoid: string[] = glossaryAvoid(code);
  const pair = (where: string, en: string, tr: string | undefined, opts: { keepEnglishOk?: boolean } = {}) => {
    if (typeof tr !== "string" || !tr.trim()) return bad(where, "missing or empty");
    if (!opts.keepEnglishOk && tr === en && /[A-Za-z]{4}/.test(en)) bad(where, "copied from English");
    const [a, b] = diffSets(numbersOf(en), numbersOf(tr));
    if (a.length || b.length) bad(where, `numbers differ: missing ${a.join(", ") || "-"}; extra ${b.join(", ") || "-"}`);
    const ph = (s: string) => [...s.matchAll(/\{[a-zA-Z]+\}/g)].map((m) => m[0]);
    { const [x, y] = diffSets(ph(en), ph(tr)); if (x.length || y.length) bad(where, `placeholders differ: missing ${x.join(" ") || "-"}; extra ${y.join(" ") || "-"}`); }
    const urls = (s: string) => [...s.matchAll(/(?:https?:\/\/[^\s)>"]+|[\w.+-]+@[\w-]+\.[\w.-]+|tel:\d+)/g)].map((m) => m[0].replace(/[.,;]+$/, ""));
    { const [x, y] = diffSets(urls(en), urls(tr)); if (x.length || y.length) bad(where, `addresses differ: missing ${x.join(" ") || "-"}; extra ${y.join(" ") || "-"}`); }
    if (NATIVE_DIGITS.test(tr)) bad(where, "native-script digits: write Latin digits");
    const nat = (stripNoise(tr).match(new RegExp(L.script.source, "gu")) || []).length;
    const lw = latinWords(tr);
    if (nat === 0 && lw.length >= 4 && lw.filter((w: string) => FN.has(w.toLowerCase())).length >= 2) bad(where, "left in English");
    if (nat === 0 && en.length > 25 && !opts.keepEnglishOk) bad(where, `no ${L.name} letters`);
    if (code !== "mr" && /[ऀ-ॣ०-ॿ]/.test(tr)) bad(where, "Devanagari letters (Hindi leaking in?)");
    for (const [other, o] of Object.entries(LANG) as [string, { name: string; script: RegExp }][]) if (other !== code && other !== "mr" && new RegExp(o.script.source, "u").test(tr)) bad(where, `${o.name} letters found`);
    for (const re of FORBIDDEN as RegExp[]) if (re.test(tr) && !re.test(en)) bad(where, `forbidden word ${re}`);
    for (const f of avoid) if (tr.includes(f)) bad(where, `glossary avoids "${f}"`);
  };
  const dict = (where: string, en: Record<string, string>, tr: Record<string, string> | undefined, skip: string[] = []) => {
    if (!tr) return bad(where, "missing");
    for (const k of Object.keys(en)) if (!(k in tr)) bad(`${where}.${k}`, "key missing");
    for (const k of Object.keys(tr)) if (!(k in en)) bad(`${where}.${k}`, "extra key");
    for (const k of Object.keys(en)) if (k in tr && !skip.includes(k)) pair(`${where}.${k}`, en[k], tr[k], { keepEnglishOk: ["locale", "brand"].includes(k) });
  };
  const pairs = (where: string, en: [string, string][], tr: [string, string][] | undefined) => {
    if (!tr) return bad(where, "missing");
    if (en.length !== tr.length) bad(where, `${tr.length} pairs, English has ${en.length}`);
    en.forEach((e, i) => { if (tr[i]) { pair(`${where}[${i}].heading`, e[0], tr[i][0]); pair(`${where}[${i}].text`, e[1], tr[i][1]); } });
  };
  const keys = (where: string, en: string[], tr: Record<string, string> | undefined, full = true) => {
    if (!tr) return bad(where, "missing");
    for (const k of en) if (!tr[k]) bad(`${where}.${k}`, "missing");
    if (full) for (const k of Object.keys(tr)) if (!en.includes(k)) bad(`${where}.${k}`, "extra key");
  };
  if (c.mdg) {
    const m = c.mdg;
    dict("mdg.ui", UI.en, m.ui);
    if (m.ui?.locale && m.ui.locale !== `${code}_IN`) bad("mdg.ui.locale", `expected ${code}_IN`);
    pair("mdg.notice", NOTICE_SHORT.en, m.notice);
    pairs("mdg.disclaimer", DISCLAIMER.en, m.disclaimer);
    keys("mdg.blurb", Object.keys(TOPIC_BLURB), m.blurb);
    for (const k of Object.keys(TOPIC_BLURB)) if (m.blurb?.[k]) pair(`mdg.blurb.${k}`, TOPIC_BLURB[k].en, m.blurb[k]);
    keys("mdg.pillarNames", Object.keys(PILLARS), m.pillarNames);
    for (const k of Object.keys(PILLARS)) if (m.pillarNames?.[k]) pair(`mdg.pillarNames.${k}`, (PILLARS as Record<string, { en: string }>)[k].en, m.pillarNames[k]);
    keys("mdg.videos", Object.keys(VIDEOS), m.videos);
    for (const k of Object.keys(VIDEOS)) if (m.videos?.[k]) pair(`mdg.videos.${k}`, (VIDEOS as Record<string, { en: string }>)[k].en, m.videos[k]);
    const cards: CopyCards | undefined = m.pumpCross;
    if (!cards || cards.cards.length !== 4 || cards.cards.some((x, i) => x.path !== CROSS_PATHS[i])) bad("mdg.pumpCross", `needs ${CROSS_PATHS.length} cards with the paths ${CROSS_PATHS.join(" ")}`);
    else { pair("mdg.pumpCross.heading", "More from MDG Services: the petrol pump guide", cards.heading); cards.cards.forEach((x, i) => { pair(`mdg.pumpCross.${i}.title`, "title", x.title, { keepEnglishOk: true }); pair(`mdg.pumpCross.${i}.description`, "description text here", x.description, { keepEnglishOk: true }); }); }
  }
  if (c.pump) {
    const p = c.pump;
    dict("pump.ui", PUMP_UI.en, p.ui);
    pair("pump.cta.title", PUMP_CTA.en.title, p.cta?.title);
    pair("pump.cta.text", PUMP_CTA.en.text, p.cta?.text);
    pair("pump.cta.primary", PUMP_CTA.en.primary, p.cta?.primary);
    pair("pump.notice", PUMP_NOTICE.en, p.notice);
    pairs("pump.disclaimer", PUMP_DISCLAIMER.en, p.disclaimer);
    keys("pump.blurb", Object.keys(PUMP_TOPIC_BLURB), p.blurb);
    for (const k of Object.keys(PUMP_TOPIC_BLURB)) if (p.blurb?.[k]) pair(`pump.blurb.${k}`, PUMP_TOPIC_BLURB[k].en, p.blurb[k]);
    keys("pump.pillarNames", Object.keys(PUMP_PILLARS), p.pillarNames);
  }
  if (c.kk) {
    const k = c.kk;
    dict("kk.ui", KK_UI.en, k.ui);
    pair("kk.cta.text", KK_CTA.en.text, k.cta?.text);
    pair("kk.cta.primary", KK_CTA.en.primary, k.cta?.primary);
    pair("kk.notice", KK_NOTICE.en, k.notice);
    pairs("kk.disclaimer", KK_DISCLAIMER.en, k.disclaimer);
    keys("kk.blurb", Object.keys(KK_TOPIC_BLURB), k.blurb);
    for (const key of Object.keys(KK_TOPIC_BLURB)) if (k.blurb?.[key]) pair(`kk.blurb.${key}`, KK_TOPIC_BLURB[key].en, k.blurb[key]);
    keys("kk.pillarNames", Object.keys(KK_PILLARS), k.pillarNames);
    if (!k.crumb || !/Khata Kavach/.test(k.crumb)) bad("kk.crumb", 'must be the product name "Khata Kavach" in Latin letters');
  }
  console.log(errs.length ? errs.join("\n") : `${code}: copy OK`);
  process.exit(errs.length ? 1 : 0);
}
