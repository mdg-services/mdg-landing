/**
 * The one list of languages the site speaks.
 *
 * Everything that differs from one language to the next and is not a sentence
 * lives here: the address prefix, the name a reader recognises, the codes
 * search engines want, the small words the guide pages draw by themselves, the
 * rule for how long a page may run. The sentences live in `src/i18n/<code>/`.
 *
 * To add a language, start from LANGUAGES.md in the project root: this entry
 * is step one, and `npm run lang:check` lists every other step that is still
 * missing.
 *
 * Plain data, no React and no Node: the server, the proxy, the command-line
 * tools and the browser all import it.
 */

export interface Language {
  /** The address prefix: "" for the default language, "/hi" for Hindi. */
  prefix: string;
  /** What the reader calls it, in its own script. */
  native: string;
  /** The English name, for people and for structured data. */
  english: string;
  /** The label on the language switch (short). */
  short: string;
  /** What the switch's link says, written in the language it leads to. */
  switchTitle: string;
  /** "language", in this language: the switch's group label. */
  languageWord: string;
  /**
   * Which way the text runs. Urdu is "rtl": the page gets `dir="rtl"` and the
   * style sheet mirrors itself with logical properties (see LANGUAGES.md, "Right to left").
   */
  dir: "ltr" | "rtl";
  /**
   * Where the language is in its release (see "Release in waves" in LANGUAGES.md):
   *  - "staged": built and checked, but not on the site. Its addresses are a 404 and
   *    nothing else mentions it. This is where a new language starts.
   *  - "noindex": reachable and in the language menu, but tells search engines to stay
   *    away: no sitemap entry, no hreflang from other pages, `noindex` on its own pages.
   *    For a language that is open to readers while it waits for a native reader's check.
   *  - "live": everything on.
   * To look at staged languages on a local build, set NEXT_PUBLIC_MDG_LANGS=all.
   */
  status: "staged" | "noindex" | "live";
  /**
   * Whether the build writes every guide page of this language as a file. English, Hindi and
   * Odia do. A language with hundreds of pages of its own does not: Hindi's 340 pages are 94 MB of
   * build output (about 280 kB a page in an Indian script), so nine more would add about 850 MB to
   * every deployment. Those pages are made on the first visit and kept for an hour (Next's
   * incremental rendering), exactly as a Hindi page refreshes today. The language's own site
   * pages (home, register, about, …) are always built. `MDG_PRERENDER_ALL=1` builds everything.
   */
  prerenderGuides: boolean;
  /** IETF tag for `inLanguage` and the like. */
  bcp47: string;
  /** Open Graph locale. */
  ogLocale: string;
  /** Primary language subtags a browser may send in Accept-Language for this language. */
  accept: string[];
  /** True for scripts that need the taller line and the untracked letters (see index.css `data-indic`). */
  indic: boolean;
  /** A letter of the script, for the check that a page really is in it; null for Latin. */
  script: RegExp | null;
  /** Sentence end. */
  stop: string;
  /**
   * How many words a guide page may run, against English (1). Languages that
   * stand a word on its own for every little word (Hindi: के, में, की) need
   * more than ones that attach them.
   */
  wordFactor: number;
  /** The twelve months, January first, for the "checked on" dates. */
  months: string[];
  /** The word a table's accessible name starts with. */
  tableWord: string;
  /** The breadcrumb's accessible name. */
  breadcrumb: string;
}

export const LANGUAGES = {
  en: {
    prefix: "",
    native: "English",
    english: "English",
    short: "EN",
    switchTitle: "Read this page in English",
    languageWord: "Language",
    dir: "ltr",
    status: "live",
    prerenderGuides: true,
    bcp47: "en-IN",
    ogLocale: "en_IN",
    accept: ["en"],
    indic: false,
    script: null,
    stop: ".",
    wordFactor: 1,
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    tableWord: "Table",
    breadcrumb: "Breadcrumb",
  },
  hi: {
    prefix: "/hi",
    native: "हिंदी",
    english: "Hindi",
    short: "हिंदी",
    switchTitle: "इस पेज को हिंदी में पढ़ें",
    languageWord: "भाषा",
    dir: "ltr",
    status: "live",
    prerenderGuides: true,
    bcp47: "hi-IN",
    ogLocale: "hi_IN",
    accept: ["hi"],
    indic: true,
    script: /[ऀ-ॿ]/,
    stop: "।",
    wordFactor: 1.6,
    months: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
    tableWord: "तालिका",
    breadcrumb: "नेविगेशन पथ",
  },
  bn: {
    prefix: "/bn",
    native: "বাংলা",
    english: "Bengali",
    short: "বাংলা",
    switchTitle: "এই পেজটি বাংলায় পড়ুন",
    languageWord: "ভাষা",
    dir: "ltr",
    status: "staged",
    prerenderGuides: false,
    bcp47: "bn-IN",
    ogLocale: "bn_IN",
    accept: ["bn"],
    indic: true,
    script: /[ঀ-৿]/,
    stop: "।",
    wordFactor: 1.2,
    months: ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"],
    tableWord: "সারণি",
    breadcrumb: "নেভিগেশন পথ",
  },
  mr: {
    prefix: "/mr",
    native: "मराठी",
    english: "Marathi",
    short: "मराठी",
    switchTitle: "हे पान मराठीत वाचा",
    languageWord: "भाषा",
    dir: "ltr",
    status: "staged",
    prerenderGuides: false,
    bcp47: "mr-IN",
    ogLocale: "mr_IN",
    accept: ["mr"],
    indic: true,
    script: /[ऀ-ॿ]/,
    stop: ".",
    wordFactor: 1.3,
    months: ["जानेवारी", "फेब्रुवारी", "मार्च", "एप्रिल", "मे", "जून", "जुलै", "ऑगस्ट", "सप्टेंबर", "ऑक्टोबर", "नोव्हेंबर", "डिसेंबर"],
    tableWord: "तक्ता",
    breadcrumb: "नेव्हिगेशन मार्ग",
  },
  te: {
    prefix: "/te",
    native: "తెలుగు",
    english: "Telugu",
    short: "తెలుగు",
    switchTitle: "ఈ పేజీని తెలుగులో చదవండి",
    languageWord: "భాష",
    dir: "ltr",
    status: "staged",
    prerenderGuides: false,
    bcp47: "te-IN",
    ogLocale: "te_IN",
    accept: ["te"],
    indic: true,
    script: /[ఀ-౿]/,
    stop: ".",
    wordFactor: 1.0,
    months: ["జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్", "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్"],
    tableWord: "పట్టిక",
    breadcrumb: "నావిగేషన్ మార్గం",
  },
  ta: {
    prefix: "/ta",
    native: "தமிழ்",
    english: "Tamil",
    short: "தமிழ்",
    switchTitle: "இந்தப் பக்கத்தைத் தமிழில் படியுங்கள்",
    languageWord: "மொழி",
    dir: "ltr",
    status: "staged",
    prerenderGuides: false,
    bcp47: "ta-IN",
    ogLocale: "ta_IN",
    accept: ["ta"],
    indic: true,
    script: /[஀-௿]/,
    stop: ".",
    wordFactor: 1.0,
    months: ["ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்", "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"],
    tableWord: "அட்டவணை",
    breadcrumb: "வழிசெலுத்தல் பாதை",
  },
  gu: {
    prefix: "/gu",
    native: "ગુજરાતી",
    english: "Gujarati",
    short: "ગુજરાતી",
    switchTitle: "આ પાનું ગુજરાતીમાં વાંચો",
    languageWord: "ભાષા",
    dir: "ltr",
    status: "staged",
    prerenderGuides: false,
    bcp47: "gu-IN",
    ogLocale: "gu_IN",
    accept: ["gu"],
    indic: true,
    script: /[઀-૿]/,
    stop: ".",
    wordFactor: 1.4,
    months: ["જાન્યુઆરી", "ફેબ્રુઆરી", "માર્ચ", "એપ્રિલ", "મે", "જૂન", "જુલાઈ", "ઑગસ્ટ", "સપ્ટેમ્બર", "ઑક્ટોબર", "નવેમ્બર", "ડિસેમ્બર"],
    tableWord: "કોષ્ટક",
    breadcrumb: "નેવિગેશન પથ",
  },
  ur: {
    prefix: "/ur",
    native: "اردو",
    english: "Urdu",
    short: "اردو",
    switchTitle: "یہ صفحہ اردو میں پڑھیں",
    languageWord: "زبان",
    dir: "rtl",
    status: "staged",
    prerenderGuides: false,
    bcp47: "ur-IN",
    ogLocale: "ur_IN",
    accept: ["ur"],
    indic: true,
    script: /[؀-ۿ]/,
    stop: "۔",
    wordFactor: 1.5,
    months: ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"],
    tableWord: "جدول",
    breadcrumb: "نیویگیشن راستہ",
  },
  kn: {
    prefix: "/kn",
    native: "ಕನ್ನಡ",
    english: "Kannada",
    short: "ಕನ್ನಡ",
    switchTitle: "ಈ ಪುಟವನ್ನು ಕನ್ನಡದಲ್ಲಿ ಓದಿ",
    languageWord: "ಭಾಷೆ",
    dir: "ltr",
    status: "staged",
    prerenderGuides: false,
    bcp47: "kn-IN",
    ogLocale: "kn_IN",
    accept: ["kn"],
    indic: true,
    script: /[ಀ-೿]/,
    stop: ".",
    wordFactor: 1.0,
    months: ["ಜನವರಿ", "ಫೆಬ್ರವರಿ", "ಮಾರ್ಚ್", "ಏಪ್ರಿಲ್", "ಮೇ", "ಜೂನ್", "ಜುಲೈ", "ಆಗಸ್ಟ್", "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್", "ನವೆಂಬರ್", "ಡಿಸೆಂಬರ್"],
    tableWord: "ಕೋಷ್ಟಕ",
    breadcrumb: "ನ್ಯಾವಿಗೇಶನ್ ಮಾರ್ಗ",
  },
  or: {
    prefix: "/or",
    native: "ଓଡ଼ିଆ",
    english: "Odia",
    short: "ଓଡ଼ିଆ",
    switchTitle: "ଏହି ପୃଷ୍ଠାକୁ ଓଡ଼ିଆରେ ପଢ଼ନ୍ତୁ",
    languageWord: "ଭାଷା",
    dir: "ltr",
    status: "live",
    prerenderGuides: true,
    bcp47: "or-IN",
    ogLocale: "or_IN",
    // "ory" is the code some phones send for Odia (Oriya, macrolanguage "or")
    accept: ["or", "ory"],
    indic: true,
    script: /[଀-୿]/,
    stop: "।",
    wordFactor: 1.3,
    months: ["ଜାନୁଆରୀ", "ଫେବୃଆରୀ", "ମାର୍ଚ୍ଚ", "ଏପ୍ରିଲ", "ମେ", "ଜୁନ", "ଜୁଲାଇ", "ଅଗଷ୍ଟ", "ସେପ୍ଟେମ୍ବର", "ଅକ୍ଟୋବର", "ନଭେମ୍ବର", "ଡିସେମ୍ବର"],
    tableWord: "ତାଲିକା",
    breadcrumb: "ନେଭିଗେସନ ପଥ",
  },
  ml: {
    prefix: "/ml",
    native: "മലയാളം",
    english: "Malayalam",
    short: "മലയാളം",
    switchTitle: "ഈ പേജ് മലയാളത്തിൽ വായിക്കുക",
    languageWord: "ഭാഷ",
    dir: "ltr",
    status: "staged",
    prerenderGuides: false,
    bcp47: "ml-IN",
    ogLocale: "ml_IN",
    accept: ["ml"],
    indic: true,
    script: /[ഀ-ൿ]/,
    stop: ".",
    wordFactor: 0.9,
    months: ["ജനുവരി", "ഫെബ്രുവരി", "മാർച്ച്", "ഏപ്രിൽ", "മേയ്", "ജൂൺ", "ജൂലൈ", "ഓഗസ്റ്റ്", "സെപ്റ്റംബർ", "ഒക്ടോബർ", "നവംബർ", "ഡിസംബർ"],
    tableWord: "പട്ടിക",
    breadcrumb: "നാവിഗേഷൻ പാത",
  },
  pa: {
    prefix: "/pa",
    native: "ਪੰਜਾਬੀ",
    english: "Punjabi",
    short: "ਪੰਜਾਬੀ",
    switchTitle: "ਇਹ ਪੰਨਾ ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ",
    languageWord: "ਭਾਸ਼ਾ",
    dir: "ltr",
    status: "staged",
    prerenderGuides: false,
    bcp47: "pa-IN",
    ogLocale: "pa_IN",
    accept: ["pa"],
    indic: true,
    script: /[਀-੿]/,
    stop: "।",
    wordFactor: 1.5,
    months: ["ਜਨਵਰੀ", "ਫ਼ਰਵਰੀ", "ਮਾਰਚ", "ਅਪ੍ਰੈਲ", "ਮਈ", "ਜੂਨ", "ਜੁਲਾਈ", "ਅਗਸਤ", "ਸਤੰਬਰ", "ਅਕਤੂਬਰ", "ਨਵੰਬਰ", "ਦਸੰਬਰ"],
    tableWord: "ਸਾਰਣੀ",
    breadcrumb: "ਨੈਵੀਗੇਸ਼ਨ ਮਾਰਗ",
  },
} as const satisfies Record<string, Language>;

export type Lang = keyof typeof LANGUAGES;

/** Every language, the default first. */
export const LANGS = Object.keys(LANGUAGES) as Lang[];

/** The language of the bare address (`/`, `/register`, …). */
export const DEFAULT_LANG: Lang = "en";

/** The languages that live under a prefix (every one in the list, staged or not: an address is read the same way either way). */
export const OTHER_LANGS = LANGS.filter((l) => l !== DEFAULT_LANG);

/**
 * Looking at staged languages on a local build: NEXT_PUBLIC_MDG_LANGS=all turns every
 * registered language fully on (routes, menu, sitemap, hreflang). Next reads the name
 * as plain text at build time, in the browser bundle and the proxy as well.
 */
const PREVIEW_ALL = process.env.NEXT_PUBLIC_MDG_LANGS === "all";

/** Where a language is in its release (see `Language.status`). */
export function statusOf(lang: Lang): Language["status"] {
  return PREVIEW_ALL ? "live" : LANGUAGES[lang].status;
}

/** A reader can open its pages (status "noindex" or "live"): it has routes and shows in the language menu. */
export function isReachable(lang: Lang): boolean {
  return statusOf(lang) !== "staged";
}

/** Search engines are told about it (status "live"): sitemap, hreflang, llms.txt, structured data. */
export function isIndexed(lang: Lang): boolean {
  return statusOf(lang) === "live";
}

/** The languages a reader can open, the default first. Everything a visitor sees reads this one. */
export const REACHABLE_LANGS = LANGS.filter(isReachable);

/** The languages search engines are told about, the default first. Sitemaps, hreflang and structured data read this one. */
export const INDEXED_LANGS = LANGS.filter(isIndexed);

/** Reachable languages that live under a prefix (what `generateStaticParams` builds). */
export const REACHABLE_OTHER_LANGS = REACHABLE_LANGS.filter((l) => l !== DEFAULT_LANG);

export function isLang(v: unknown): v is Lang {
  return typeof v === "string" && Object.prototype.hasOwnProperty.call(LANGUAGES, v);
}

/** The language's registry entry, typed as the general shape (so optional lookups type-check). */
export function languageOf(lang: Lang): Language {
  return LANGUAGES[lang];
}

/** "/hi" for Hindi, "" for English: `${prefixOf(lang)}/guides/` is a guide address. */
export function prefixOf(lang: Lang): string {
  return LANGUAGES[lang].prefix;
}

/** A site-relative path in a language: ("or", "/guides/") -> "/or/guides/", ("en", "/") -> "/". */
export function localPath(lang: Lang, path: string): string {
  if (lang === DEFAULT_LANG) return path;
  return path === "/" ? prefixOf(lang) || "/" : `${prefixOf(lang)}${path}`;
}

/** Which language an address is in, by its prefix. English when no prefix matches. */
export function langOfPath(pathname: string): Lang {
  for (const l of OTHER_LANGS) {
    const p = prefixOf(l);
    if (pathname === p || pathname.startsWith(`${p}/`)) return l;
  }
  return DEFAULT_LANG;
}

/** The address without its language prefix: "/or/about" -> "/about", "/or" -> "/". */
export function stripPrefix(pathname: string): string {
  const l = langOfPath(pathname);
  if (l === DEFAULT_LANG) return pathname;
  const rest = pathname.slice(prefixOf(l).length);
  return rest === "" ? "/" : rest;
}

/**
 * A table of words by language: English and Hindi are required, a further
 * language may add its own. A language the table leaves out reads English
 * (`fillLangs`), so a collection that has no pages in a language never needs
 * words for it.
 */
export type PerLang<T> = Record<"en" | "hi", T> & Partial<Record<Lang, T>>;

/** The table with every language present: the ones it lacks read English. */
export function fillLangs<T>(m: PerLang<T>): Record<Lang, T> {
  return Object.fromEntries(LANGS.map((l) => [l, m[l] ?? m.en])) as Record<Lang, T>;
}
