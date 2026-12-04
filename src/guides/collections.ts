/**
 * The site's two guide collections, put together from their data folders:
 * guide/ (the MDG guides) and kk-guide/ (the Khata Kavach pages). See
 * collection.ts for what each field means.
 *
 * No React and no Node APIs: the command line bundles this too.
 */
import { PAGES, PILLARS, VIDEOS } from "../../guide/inventory.ts";
import { RELEASES, LAST_DAY, dayOf, dateOfDay } from "../../guide/schedule.ts";
import { DISCLAIMER, NOTICE_SHORT, SITE, TOLL_FREE, TOPIC_BLURB, UI } from "../../guide/copy.ts";
/**
 * The fixed words of each collection, in every language. English and Hindi are
 * the originals; a further language's file (guide/copy.or.ts) is merged in, and
 * a language a collection has no words for reads English, which it never shows
 * because it has no pages there (guide/translations.ts).
 */
/** One field of every further language's copy object, as a table by language. */
function more<C, T>(all: Record<string, C>, pick: (c: C) => T): Record<string, T> {
  return Object.fromEntries(Object.entries(all).map(([l, c]) => [l, pick(c)]));
}
/** A topic card's line in every language: the original's, plus each further language's own when it wrote one. */
function blurbs(base: Record<string, PerLang<string>>, all: Record<string, { blurb: Record<string, string> }>): Record<string, Record<Lang, string>> {
  return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, fillLangs({ ...v, ...Object.fromEntries(Object.entries(all).filter(([, c]) => c.blurb[k]).map(([l, c]) => [l, c.blurb[k]])) })]));
}
const UI_MDG = fillLangs({ ...UI, ...more(MORE_MDG, (c) => c.ui) });
const UI_ALL = UI_MDG;
const NOTICE_ALL = fillLangs({ ...NOTICE_SHORT, ...more(MORE_MDG, (c) => c.notice) });
const DISCLAIMER_ALL = fillLangs({ ...DISCLAIMER, ...more(MORE_MDG, (c) => c.disclaimer) });
const BLURB_ALL = blurbs(TOPIC_BLURB, MORE_MDG);
const KK_UI_ALL = fillLangs({ ...KK_UI, ...more(MORE_KK, (c) => c.ui) });
const KK_CTA_ALL = fillLangs({ ...KK_CTA, ...more(MORE_KK, (c) => c.cta) });
const KK_NOTICE_ALL = fillLangs({ ...KK_NOTICE, ...more(MORE_KK, (c) => c.notice) });
const KK_DISCLAIMER_ALL = fillLangs({ ...KK_DISCLAIMER, ...more(MORE_KK, (c) => c.disclaimer) });
const KK_BLURB_ALL = blurbs(KK_TOPIC_BLURB, MORE_KK);
const PUMP_UI_ALL = fillLangs({ ...PUMP_UI, ...more(MORE_PUMP, (c) => c.ui) });
const PUMP_NOTICE_ALL = fillLangs({ ...PUMP_NOTICE, ...more(MORE_PUMP, (c) => c.notice) });
const PUMP_DISCLAIMER_ALL = fillLangs({ ...PUMP_DISCLAIMER, ...more(MORE_PUMP, (c) => c.disclaimer) });
/* The Petrol pump guide's closing box: New Pump Guide, its price filled in from
   NEW_PUMP (a whole number of rupees before GST, "₹199"). Exported so the
   language check can hold its words to the collection's forbidden patterns. */
export const PUMP_CTA_ALL = fillLangs({ ...PUMP_CTA, ...more(MORE_PUMP, (c) => c.cta) });
const newPumpPriceText = `₹${new Intl.NumberFormat("en-IN").format(NEW_PUMP.pricePaise / 100)}`;
const PUMP_BLURB_ALL = blurbs(PUMP_TOPIC_BLURB, MORE_PUMP);

/** Give each topic its name in a further language (a copy file's list), so the crumbs and cards can read it. */
function withNames<T extends Record<string, PillarMeta>>(pillars: T, all: Record<string, { pillarNames: Record<string, string> }>): T {
  for (const [lang, c] of Object.entries(all)) for (const [k, meta] of Object.entries(pillars)) if (c.pillarNames[k]) meta.names = { ...meta.names, [lang]: c.pillarNames[k] };
  return pillars;
}
import { KK_PAGES, KK_PILLARS } from "../../kk-guide/inventory.ts";
import { KK_RELEASES, KK_LAST_DAY, kkDayOf, kkDateOfDay } from "../../kk-guide/schedule.ts";
import { KK_CTA, KK_DISCLAIMER, KK_NOTICE, KK_TOPIC_BLURB, KK_UI } from "../../kk-guide/copy.ts";
import { PUMP_PAGES, PUMP_PILLARS } from "../../pump-guide/inventory.ts";
import { PUMP_RELEASES, PUMP_LAST_DAY, pumpDayOf, pumpDateOfDay } from "../../pump-guide/schedule.ts";
import { PUMP_CTA, PUMP_DISCLAIMER, PUMP_NOTICE, PUMP_TOPIC_BLURB, PUMP_UI } from "../../pump-guide/copy.ts";
import { KK_APPS } from "../data/kk.ts";
import { MORE_MDG } from "../../guide/copy-more.ts";
import { MORE_PUMP } from "../../pump-guide/copy-more.ts";
import { MORE_KK } from "../../kk-guide/copy-more.ts";
import { NEW_PUMP } from "../data/content.ts";
import { pageLangs } from "../../guide/calendar.ts";
import { fillLangs, localPath, type Lang, type PerLang } from "../i18n/languages.ts";
import { pathFor } from "../i18n/lang.ts";
import { funnelHref } from "../lib/funnel.ts";
import { guideSource } from "../routing/funnel.ts";
import type { AnyPage, AnyRelease, Collection, CollectionKey, PillarMeta } from "./collection";
import { mdgClauseTags, mdgPenaltyNotes, mdgTagOk, sourceTagOk, sourceTags } from "./tags";

const hiPrefix = localPath;

/**
 * The Petrol pump guide's front door and three main pages, offered from the
 * MDG guides that readers and crawlers visit most (the hub, each topic's main
 * page, the tools and the density pages). The titles are the pump pages' own.
 */
const PUMP_CROSS: PerLang<{ heading: string; cards: { path: string; title: string; description: string }[] }> = {
  en: {
    heading: "More from MDG Services: the petrol pump guide",
    cards: [
      { path: "/petrol-pump/", title: "Petrol pump guide for India", description: "Open, license and run a pump: nine topics, every fact with its official source and date." },
      { path: "/petrol-pump/dealership/", title: "How to open a petrol pump in India", description: "The route through the oil companies: who can apply and how a dealer is chosen." },
      { path: "/petrol-pump/licences/", title: "Licences and NOCs a petrol pump needs", description: "PESO, pollution consent, fire and more, and who gives each one." },
      { path: "/petrol-pump/equipment/", title: "How a petrol pump works: tanks and dispensers", description: "Tanks, dispensers, nozzles and vapour recovery, and how each is checked." },
    ],
  },
  hi: {
    heading: "MDG Services से और: पेट्रोल पंप गाइड",
    cards: [
      { path: "/petrol-pump/", title: "पेट्रोल पंप गाइड", description: "पंप खोलना, लाइसेंस और संचालन: नौ विषय, हर तथ्य के साथ सरकारी स्रोत और तारीख़।" },
      { path: "/petrol-pump/dealership/", title: "पेट्रोल पंप कैसे खोलें", description: "तेल कंपनियों के ज़रिए रास्ता: कौन आवेदन कर सकता है और डीलर कैसे चुना जाता है।" },
      { path: "/petrol-pump/licences/", title: "पेट्रोल पंप के लिए ज़रूरी लाइसेंस और NOC", description: "PESO, प्रदूषण की मंज़ूरी, फायर और बाकी, और हर एक कौन देता है।" },
      { path: "/petrol-pump/equipment/", title: "पेट्रोल पंप कैसे काम करता है: टैंक और डिस्पेंसर", description: "टैंक, डिस्पेंसर, नोज़ल और वेपर रिकवरी, और हर एक की जाँच कैसे होती है।" },
    ],
  },
};

const PUMP_CROSS_ALL = fillLangs({ ...PUMP_CROSS, ...more(MORE_MDG, (c) => c.pumpCross) });

export const MDG: Collection = {
  key: "mdg",
  label: "MDG guide",
  pages: PAGES,
  byId: new Map<string, AnyPage>(PAGES.map((p) => [p.id, p])),
  pillars: withNames(PILLARS, MORE_MDG),
  notTopics: ["hub", "tools"],
  videos: VIDEOS,
  videoTitles: more(MORE_MDG, (c) => c.videos),
  releases: RELEASES as AnyRelease[],
  lastDay: LAST_DAY,
  dayOf,
  dateOfDay,
  contentDir: "guide/content",
  toolsDir: "guide/tools",
  ui: UI_ALL,
  notice: NOTICE_ALL,
  disclaimer: DISCLAIMER_ALL,
  topicBlurb: BLURB_ALL,
  updatesId: "official-pdf-and-updates",
  crumbsBefore: () => [],
  hubInCrumbs: true,
  prepare: mdgPenaltyNotes,
  tags: mdgClauseTags,
  tagOk: mdgTagOk,
  // How the service works, and IndianOil's site (its linking policy asks for permission first).
  forbidden: [/\]\(https?:\/\/(www\.)?iocl\.com/i, /\bSDMS\b/i, /\bIRAS\b/i, /\bOCR\b/, /captcha/i, /scrap(e|ing|er)/i],
  about: () => ({ "@type": "CreativeWork", name: "Marketing Discipline Guidelines 2024 (MDG 2024)" }),
  nav: "guides",
  look: {
    root: "min-h-screen bg-paper text-ink",
    hero: "guide-hero relative overflow-hidden bg-navy-950 text-white",
    heroGlow: "radial-gradient(circle, rgba(245,165,36,.16), transparent 60%)",
    answerText: "text-navy-50",
    cardHover: "group-hover:text-navy-700",
    faqNumber: "text-navy-500",
    ctaBox: "relative mt-14 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950 p-6 text-white sm:p-9",
    ctaGlow: "radial-gradient(circle, rgba(245,165,36,.18), transparent 60%)",
    ctaTitle: "eyebrow-light guide-label !text-gold-300",
    ctaText: "mt-4 max-w-prose2 text-[16px] leading-[1.65] text-navy-100 sm:text-[17px]",
    ctaPrimary: "btn-gold",
    ctaSecondary: "btn-on-dark-ghost",
  },
  themeClass: "",
  officialBox: true,
  cta: (lang) => ({
    title: UI_ALL[lang].ctaTitle,
    text: UI_ALL[lang].cta,
    primary: { href: pathFor(lang, "/register"), label: UI_ALL[lang].register },
    secondary: { href: TOLL_FREE.href, label: UI_ALL[lang].call },
  }),
  crossLinks: (page, lang) => {
    if (!(page.type === "Hub" || page.type === "Pillar" || page.type === "Tool" || page.pillar === "density")) return null;
    const x = PUMP_CROSS_ALL[lang];
    // a card only for a petrol pump guide page that exists in this language (the Odia pack is a hand-picked set)
    const there = (path: string) => PUMP_PAGES.some((p) => p.path === path && pageLangs(p).includes(lang));
    const cards = x.cards.filter((c) => there(c.path)).map((c) => ({ href: hiPrefix(lang, c.path), title: c.title, description: c.description }));
    return cards.length ? { heading: x.heading, cards } : null;
  },
};

/** Pages that are about Khata Kavach itself (its features, how it compares, where it fits). */
const ABOUT_THE_APP = new Set(["Comparison", "Feature", "Trade", "Example"]);

export const KK: Collection = {
  key: "kk",
  label: "Khata Kavach pages",
  pages: KK_PAGES,
  byId: new Map<string, AnyPage>(KK_PAGES.map((p) => [p.id, p])),
  pillars: withNames(KK_PILLARS, MORE_KK),
  notTopics: ["hub"],
  videos: {},
  releases: KK_RELEASES as AnyRelease[],
  lastDay: KK_LAST_DAY,
  dayOf: kkDayOf,
  dateOfDay: kkDateOfDay,
  contentDir: "kk-guide/content",
  toolsDir: "kk-guide/tools",
  ui: KK_UI_ALL,
  notice: KK_NOTICE_ALL,
  disclaimer: KK_DISCLAIMER_ALL,
  topicBlurb: KK_BLURB_ALL,
  updatesId: null,
  crumbsBefore: (lang) => [{ name: MORE_KK[lang]?.crumb ?? (lang === "hi" ? "खाता कवच" : "Khata Kavach"), href: hiPrefix(lang, "/khata-kavach") }],
  hubInCrumbs: false,
  prepare: (md) => md,
  tags: (html) => sourceTags(html),
  tagOk: sourceTagOk,
  forbidden: [
    // superlatives we cannot prove (ASCI / CCPA): say what it does, not that it is the most
    /\b(simplest|easiest|cheapest|fastest|safest)\b/i,
    /\bnumber one\b|\bno\.\s?1\b|#1\b/i,
    /सबसे (आसान|सस्ता|सस्ती|तेज़|सुरक्षित)/,
    // the price is not published
    /(Khata Kavach|खाता कवच)[^.।]{0,40}\b(free|मुफ़्त|मुफ्त|फ्री|फ़्री)\b/i,
    // how it is built
    /\b(MongoDB|Atlas|AWS|Amazon S3|Vercel|pdfkit|IndexedDB|nginx|pm2)\b/i,
  ],
  about: (page) =>
    ABOUT_THE_APP.has(page.type)
      ? {
          "@type": "SoftwareApplication",
          name: "Khata Kavach",
          url: `${SITE}/khata-kavach`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
        }
      : { "@type": "Thing", name: "Selling on credit (udhar) to regular customers" },
  nav: "khata",
  look: {
    root: "min-h-screen bg-kk-paper text-kk-ink",
    hero: "guide-hero relative overflow-hidden bg-kk-coal text-white",
    heroGlow: "radial-gradient(circle, rgba(227,238,232,.14), transparent 60%)",
    answerText: "text-kk-wash",
    cardHover: "group-hover:text-kk-siyahi",
    faqNumber: "text-kk-siyahi",
    ctaBox: "relative mt-14 overflow-hidden rounded-3xl bg-gradient-to-br from-kk-siyahi via-kk-deep to-kk-coal p-6 text-white sm:p-9",
    ctaGlow: "radial-gradient(circle, rgba(244,239,227,.14), transparent 60%)",
    ctaTitle: "eyebrow-light guide-label !text-kk-cream",
    ctaText: "mt-4 max-w-prose2 text-[16px] leading-[1.65] text-kk-wash sm:text-[17px]",
    ctaPrimary: "kk-btn-light",
    ctaSecondary: "btn-on-dark-ghost",
  },
  themeClass: "kk-guide",
  officialBox: false,
  cta: (lang) => ({
    title: KK_UI_ALL[lang].ctaTitle,
    text: KK_CTA_ALL[lang].text,
    // A business starts on its own in the Business app; the call is the second way in.
    primary: { href: KK_APPS.signup, label: KK_CTA_ALL[lang].primary },
    secondary: { href: TOLL_FREE.href, label: KK_UI_ALL[lang].call },
  }),
  crossLinks: () => null,
};

/** The Petrol pump guide: getting, licensing and running a petrol pump. Looks like the MDG guides; cites sources, not MDG clauses. */
export const PUMP: Collection = {
  key: "pump",
  label: "Petrol pump guide",
  pages: PUMP_PAGES,
  byId: new Map<string, AnyPage>(PUMP_PAGES.map((p) => [p.id, p])),
  pillars: withNames(PUMP_PILLARS, MORE_PUMP),
  notTopics: ["hub"],
  videos: VIDEOS,
  videoTitles: MDG.videoTitles,
  releases: PUMP_RELEASES as AnyRelease[],
  lastDay: PUMP_LAST_DAY,
  dayOf: pumpDayOf,
  dateOfDay: pumpDateOfDay,
  contentDir: "pump-guide/content",
  toolsDir: "pump-guide/tools",
  ui: PUMP_UI_ALL,
  notice: PUMP_NOTICE_ALL,
  disclaimer: PUMP_DISCLAIMER_ALL,
  topicBlurb: PUMP_BLURB_ALL,
  updatesId: null,
  crumbsBefore: () => [],
  hubInCrumbs: true,
  prepare: (md) => md,
  tags: (html) => sourceTags(html),
  tagOk: sourceTagOk,
  forbidden: [
    // IndianOil's site (its linking policy asks for permission first), and how our service works
    /\]\(https?:\/\/(www\.)?iocl\.com/i,
    /\bSDMS\b/i, /\bIRAS\b/i, /\bOCR\b/, /captcha/i, /scrap(e|ing|er)/i,
    // promises nobody can keep: a dealership, a licence, an income
    /\b(guaranteed?|assured|sure(-| )shot) (dealership|licen[cs]e|approval|profit|income|returns?)\b/i,
    /\b(we|MDG Services) (can )?(get|arrange|book|allot|sell) (you )?(a |your )?(petrol pump|dealership|licen[cs]e)/i,
    // superlatives we cannot prove
    /\b(best|cheapest|easiest|fastest|safest) (way|petrol pump|dealership)\b/i,
  ],
  about: () => ({ "@type": "Thing", name: "Opening and running a petrol pump in India" }),
  nav: "guides",
  look: MDG.look,
  themeClass: "",
  officialBox: false,
  // Readers of these pages are mostly people planning a pump, so the box offers
  // Kavach Shuruaat (ADR 0058 §8) through the funnel link, which names the page
  // (ADR 0059 §2); with it switched off, the Dealer Kavach box as before.
  cta: (lang, page) =>
    NEW_PUMP.enabled
      ? {
          title: PUMP_CTA_ALL[lang].title,
          text: PUMP_CTA_ALL[lang].text.replace("{price}", newPumpPriceText),
          // the disclaimer carries no funnel link (ADR 0059 §6): there the box points at the page itself
          primary:
            page?.type === "Legal"
              ? { href: pathFor(lang, "/new-pump"), label: PUMP_CTA_ALL[lang].primary }
              : { href: funnelHref(page ? guideSource("pump", page.id, page.type) : "pump", lang), label: PUMP_CTA_ALL[lang].primary, rel: "nofollow" },
          secondary: { href: TOLL_FREE.href, label: UI_MDG[lang].call },
        }
      : {
          title: UI_MDG[lang].ctaTitle,
          text: UI_MDG[lang].cta,
          primary: { href: pathFor(lang, "/register"), label: UI_MDG[lang].register },
          secondary: { href: TOLL_FREE.href, label: UI_MDG[lang].call },
        },
  crossLinks: () => null,
};

export const COLLECTIONS: Record<CollectionKey, Collection> = { mdg: MDG, kk: KK, pump: PUMP };

/** Every collection, MDG first. */
export const ALL: Collection[] = [MDG, KK, PUMP];
