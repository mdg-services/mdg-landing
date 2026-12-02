import type { IconName } from "../components/Icon";
import { APP_STORE, PLAY_STORE } from "../lib/appStores";

/* ─────────────────────────────────────────────────────────────
   The things about mdgservices.in that do not change when the
   language does.

   Identifiers, icons, link targets, portal names and the numbers
   behind the counters. Every string a dealer actually reads lives
   in `src/i18n/en` and `src/i18n/hi`, keyed by the ids below.

   Copy and data are sourced from the Dealer's कवच brochure and
   the established MDG Services voice. No placeholders.
   ───────────────────────────────────────────────────────────── */

/** The registered office in parts, for the page's structured data. */
export const OFFICE = {
  street: "Flat 103, First Floor, Plot No. 3P, Sector 23",
  city: "Gurugram",
  state: "Haryana",
  pin: "122017",
} as const;

export const BRAND = {
  name: "MDG Services",
  legalName: "VRUOOM PRIVATE LIMITED",
  cin: "U29194HR2021PTC098450",
  program: "Dealer's कवच",
  programLatin: "Dealer's Kavach",
  /* There is deliberately no phone number here. The site offers the call
     itself — see `components/CallUs.tsx` — and a number left in this object
     is a number that creeps back onto the page. If one is ever needed again,
     it belongs behind that component, not beside it. */
  site: "mdgservices.in",
  email: "hello@mdgservices.in",
  /* The address the company pages (/about, /contact, /terms, /refund-policy …)
     print. The same as `email` on purpose: one address on every page, because a
     payment gateway's review compares what each page says (owner, 23 Oct 2026). */
  companyEmail: "hello@mdgservices.in",
  /** The registered office on one line, as vruoom.com prints it in its footer.
      A fact, not a sentence, so it reads the same in both languages. */
  registeredOffice: `${OFFICE.street}, ${OFFICE.city}, ${OFFICE.state} ${OFFICE.pin}`,
  /** The names our two WhatsApp Business numbers show. Meta approves a name only
      if it appears on this site, so the footer prints both, in both languages.
      Spelled exactly as submitted, straight apostrophe included. */
  whatsappNames: ["Dealer's Kavach", "MDG Services"],
  /** The Dealer Kavach app on Google Play and on the App Store: the only two places a dealer registers. */
  playStore: PLAY_STORE,
  appStore: APP_STORE,
  /** The Dealer Kavach Chrome extension: the same account's chat beside any site on a computer. */
  chromeExtension: "https://chromewebstore.google.com/detail/dealer-kavach/fdeceedgoipgpnkcodehalppchjndped",
  since: 2021,
  /** A brand line, not a sentence: it stays in English in both languages. */
  tagline: "Fueling Success",
};

/* What Dealer's Kavach costs, as the site assistant already quotes it
   (mdg-backend/src/assist/llm/prompts.ts) and as /pricing prints it: the nine
   standard services at 3,000 rupees a month plus GST, and everything together
   "in the region of" 15,000 plus GST, quoted on the work. Whole rupees and
   display only: what an outlet is actually billed is the amount an admin
   raises for it, in paise, on the server. Khata Kavach has no published price,
   so none is written here. */
export const PRICING = {
  standard: 3000,
  everythingAround: 15000,
  gstPercent: 18,
} as const;

/* New Pump Guide (ADR 0058): the rule-book chat in the Dealer Kavach app for
   someone planning a petrol pump. USUALLY 199 rupees a month plus 18% GST, paid by
   autopay from a link on WhatsApp; FREE for a limited time since 2 Dec 2026 (the sale,
   words in i18n/sale.ts), when the pages show this price struck through. Kept in paise
   because the GST on 199 is not
   a whole rupee (35.82). The server's own figure is PLANNER_MONTHLY_PRICE_PAISE
   (23482, the total); this is the same price, for display only.

   `enabled` follows the server's PLANNER_ENABLED switch: when the owner turns New
   Pump Guide off, the site build sets NEXT_PUBLIC_PLANNER_ENABLED=false and the
   cards and menu rows that offer it disappear (the /new-pump page itself stays,
   so an old link does not break). Read at build time, so it needs a redeploy. */
export const NEW_PUMP = {
  pricePaise: 19900,
  gstPercent: 18,
  enabled: process.env.NEXT_PUBLIC_PLANNER_ENABLED !== "false",
} as const;

/** Section anchors. The labels are per-language; the targets are not. */
export const NAV = [
  { id: "services", href: "#services" },
  { id: "why", href: "#why" },
  { id: "process", href: "#process" },
  { id: "membership", href: "#membership" },
] as const;

export type NavId = (typeof NAV)[number]["id"];

/* ── The counters. The figures are the same in either language. ── */
export type Stat = {
  id: string;
  value: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
};

export const STATS = [
  { id: "matched", value: 536 },
  { id: "items", value: 45 },
  { id: "cycles", value: 9 },
  { id: "languages", value: 2 },
] as const satisfies readonly Stat[];

export type StatId = (typeof STATS)[number]["id"];

/* The 9 "Program Service covers" — the spine of the brochure. */
export type Service = {
  id: string;
  no: string;
  noDeva: string;
  icon: IconName;
};

export const SERVICES = [
  { id: "sdms", no: "01", noDeva: "०१", icon: "doc" },
  { id: "mdg", no: "02", noDeva: "०२", icon: "gauge" },
  { id: "inspection", no: "03", noDeva: "०३", icon: "clipboard" },
  { id: "reminder", no: "04", noDeva: "०४", icon: "bell" },
  { id: "automation", no: "05", noDeva: "०५", icon: "cpu" },
  { id: "webportal", no: "06", noDeva: "०६", icon: "globe" },
  { id: "xtra", no: "07", noDeva: "०७", icon: "gift" },
  { id: "dod", no: "08", noDeva: "०८", icon: "fuel" },
  { id: "preparepro", no: "09", noDeva: "०९", icon: "grad" },
] as const satisfies readonly Service[];

export type ServiceId = (typeof SERVICES)[number]["id"];

/* "More services?" — the speech-bubble cluster on page 2 */
export const EXTRAS = [
  { id: "payments", icon: "card" },
  { id: "safety", icon: "siren" },
  { id: "accounts", icon: "wallet" },
  { id: "cyber", icon: "lock" },
] as const satisfies readonly { id: string; icon: IconName }[];

export type ExtraId = (typeof EXTRAS)[number]["id"];

/* "Why choose us?" — the four-tile block */
export const PILLARS = [
  { id: "deadline", icon: "bell" },
  { id: "monitoring", icon: "gauge" },
  { id: "portals", icon: "shield" },
  { id: "person", icon: "phone" },
] as const satisfies readonly { id: string; icon: IconName }[];

export type PillarId = (typeof PILLARS)[number]["id"];

/* The portals / tokens MDG absorbs — used in marquee + hero orbit.
   Names of other people's systems: identical in both languages. */
export const TOKENS: string[] = [
  "SDMS", "MDG", "Dhruva", "MDT", "QRC", "AAC", "DSR", "DAR",
  "Mobile Lab", "DO Team", "ATR", "Mock Drill", "DOD", "XTRA Rewards",
  "Fire NOC", "Weights & Measures",
];

/** The portals that flow into the shield in the hero diagram. */
export const ORBIT: string[] = ["SDMS", "Dhruva", "QRC", "AAC", "MDT", "DSR", "DAR", "Fire NOC"];

/* Onboarding process */
export const STEPS = [
  { id: "call", no: "01", noDeva: "०१", icon: "phone" },
  { id: "pick", no: "02", noDeva: "०२", icon: "doc" },
  { id: "live", no: "03", noDeva: "०३", icon: "shield" },
] as const satisfies readonly { id: string; no: string; noDeva: string; icon: IconName }[];

export type StepId = (typeof STEPS)[number]["id"];

/** The training library: the video pages on this site (they used to be a separate guide site). */
export const TRAINING_HREF = "/videos";

/**
 * Site type. The value is what the enrolment API is sent and what the
 * signed agreement calls it, so it never changes with the language; only
 * the label a dealer reads does.
 */
export const SITE_TYPES = ["Type A", "Type B"] as const;

export type SiteType = (typeof SITE_TYPES)[number];

/**
 * What a grievance can be about. The value is what the grievance API is sent
 * and what the admin panel groups by, so it never changes with the language;
 * only the label a visitor reads does.
 */
export const GRIEVANCE_CATEGORIES = ["service", "app", "billing", "staff", "privacy", "other"] as const;

export type GrievanceCategory = (typeof GRIEVANCE_CATEGORIES)[number];
