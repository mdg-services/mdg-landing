/**
 * The Hindi "how to file this complaint" pages: /hi/help/ (the front page) and
 * /hi/help/<slug>/ (one per help video).
 *
 * The words come from one file, `videos.json`, which is a copy of
 * marketing/reels/help/seo/help-videos.json (the same file the YouTube titles,
 * descriptions and chapters are made from). To refresh it when more videos are
 * uploaded, copy that file over this one: nothing else here lists a video.
 * A video with a `youtubeId` of null still has its page (the written steps), but
 * the page tells search engines to stay away and is left out of the sitemap, the
 * IndexNow list and llms.txt until an id is present.
 *
 * Pure data and arithmetic, no React: the pages, the sitemap, llms.txt and the
 * IndexNow route all read from here.
 */
import raw from "./videos.json";
import { SITE } from "../seo/site";
import { prefixOf } from "../i18n/languages";
import { HELP_NAME, HELP_ROOT } from "../routing/help";

export { HELP_NAME, HELP_ROOT };

export interface HelpFaq {
  q: string;
  a: string;
}

export interface HelpChapter {
  /** Seconds from the start of the video. */
  t: number;
  title: string;
}

export interface HelpVideo {
  slug: string;
  family: "du" | "efms";
  /** The complaint type as the portal spells it (English). */
  nature: string;
  /** The question a dealer asks, in Hindi. */
  hook: string;
  /** The complaint's English name, as in the title. */
  titleEn: string;
  /** The same thing in Roman Hindi, the way it is typed into a search box. */
  roman: string;
  /** The video's YouTube title; the page's heading and title are made from it. */
  title: string;
  /** The video's YouTube description: its first paragraph is the page's short summary. */
  description: string;
  steps: string[];
  faq: HelpFaq[];
  chapters: HelpChapter[];
  /** Seconds. */
  duration: number;
  youtubeId: string | null;
  /** Optional: the day the video was published (YYYY-MM-DD). Falls back to UPLOAD_DATE. */
  uploadDate?: string;
}

/** The day the ten DU videos went up; used for a video whose own `uploadDate` is not in the file. */
export const UPLOAD_DATE = "2026-12-09T00:00:00+05:30";

export const HELP_LANG = "hi" as const;
/** Every address here keeps its trailing slash, like the guides' (HELP_ROOT is the front page's). */
export const helpPath = (slug?: string): string => (slug ? `${HELP_ROOT}${slug}/` : HELP_ROOT);
export const helpUrl = (slug?: string): string => `${SITE}${helpPath(slug)}`;

export const FAMILIES: { id: HelpVideo["family"]; heading: string; intro: string; portal: string }[] = [
  {
    id: "du",
    heading: "डिस्पेंसर (DU) की शिकायतें",
    intro: "डिस्पेंसर यूनिट की दिक्कतें: कम या ज़्यादा तेल, धीमा तेल, मीटर, नोज़ल, होज़ पाइप, प्रिंटर, रजिस्टर और सक्शन।",
    portal: "e-Mitra पर डिस्पेंसर शिकायत",
  },
  {
    id: "efms",
    heading: "पंप की सुविधाओं (EFMS) की शिकायतें",
    intro: "टैंक, पाइपलाइन, चेक वाल्व, वेंट पाइप, मैनहोल चैंबर, कैमलॉक, अर्थिंग, होर्डिंग, मोनोलिथ और हाई मास्ट की दिक्कतें।",
    portal: "e-Mitra EFMS पर शिकायत",
  },
];

function validate(list: unknown): HelpVideo[] {
  if (!Array.isArray(list)) throw new Error("src/help/videos.json must be a list");
  const seen = new Set<string>();
  for (const v of list as Partial<HelpVideo>[]) {
    const who = `src/help/videos.json: ${v.slug ?? "(no slug)"}`;
    if (!v.slug || !/^[a-z0-9-]+$/.test(v.slug)) throw new Error(`${who}: bad slug`);
    if (seen.has(v.slug)) throw new Error(`${who}: listed twice`);
    seen.add(v.slug);
    if (v.family !== "du" && v.family !== "efms") throw new Error(`${who}: family must be du or efms`);
    for (const k of ["nature", "hook", "titleEn", "roman", "title", "description"] as const) {
      if (typeof v[k] !== "string" || !v[k]) throw new Error(`${who}: ${k} is missing`);
    }
    if (!v.title!.includes(" | ")) throw new Error(`${who}: the title must have a " | " in it`);
    if (!Array.isArray(v.steps) || !v.steps.length) throw new Error(`${who}: no steps`);
    if (!Array.isArray(v.faq) || !v.faq.length || !/ में।$/.test(v.faq[0]!.a)) throw new Error(`${who}: the first FAQ answer must say where the complaint is filed and end in " में।"`);
    if (!Array.isArray(v.chapters)) throw new Error(`${who}: chapters is missing`);
    if (typeof v.duration !== "number" || v.duration <= 0) throw new Error(`${who}: duration is missing`);
    if (v.youtubeId !== null && !(typeof v.youtubeId === "string" && /^[\w-]{11}$/.test(v.youtubeId))) throw new Error(`${who}: youtubeId must be null or an 11-character id`);
  }
  return list as HelpVideo[];
}

/** Every video, in the file's order (the DU ten, then the EFMS twelve). */
export const HELP_VIDEOS: readonly HelpVideo[] = validate(raw);

export const helpSlugs = (): string[] => HELP_VIDEOS.map((v) => v.slug);
export const helpBySlug = (slug: string): HelpVideo | undefined => HELP_VIDEOS.find((v) => v.slug === slug);
export const inFamily = (family: HelpVideo["family"]): HelpVideo[] => HELP_VIDEOS.filter((v) => v.family === family);

/** A page is shown to search engines only once its video is on YouTube. */
export const isIndexable = (v: HelpVideo): boolean => v.youtubeId !== null;
export const indexableVideos = (): HelpVideo[] => HELP_VIDEOS.filter(isIndexable);

export const thumbnailUrl = (id: string): string => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const embedUrl = (id: string): string => `https://www.youtube.com/embed/${id}`;
export const watchUrl = (id: string): string => `https://www.youtube.com/watch?v=${id}`;

/** 87 -> "PT1M27S". */
export function isoDuration(seconds: number): string {
  const s = Math.round(seconds);
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return `PT${m ? `${m}M` : ""}${rest || !m ? `${rest}S` : ""}`;
}

/** "DU Short Delivery Complaint Kaise Kare": the part of the YouTube title before " | ". */
const lead = (v: HelpVideo): string => v.title.split(" | ")[0]!;

/** What the title says after the dash: where, and how. */
const where = (v: HelpVideo): string => (v.family === "du" ? "e-Mitra पर डिस्पेंसर शिकायत दर्ज करने का तरीका" : "e-Mitra EFMS पर शिकायत दर्ज करने का तरीका");

/** The page's heading: the phrase people type, then what the page is. */
export const pageHeading = (v: HelpVideo): string => `${lead(v)} — ${where(v)}`;

/** The browser title: the same phrase, with a short tail so it fits a result line. */
export const pageTitle = (v: HelpVideo): string => `${lead(v)} | e-Mitra ${v.family === "du" ? "शिकायत" : "EFMS"}`;

/** The page's meta description. */
export const pageDescription = (v: HelpVideo): string =>
  `${v.hook} e-Mitra पर ${v.titleEn} की शिकायत कैसे दर्ज करें: हिंदी वीडियो और एक-एक स्टेप। ${v.roman} complaint kaise kare.`;

/** The two or three sentences at the top: where the complaint is filed, then what to do, then the offer. All from the file's own words. */
export function directAnswer(v: HelpVideo): string[] {
  const filedAt = v.faq[0]!.a.replace(/ में।$/, " में दर्ज होती है।");
  return [
    `${v.hook} ${v.titleEn} की शिकायत ${filedAt}`,
    `साइन इन करके शिकायत की किस्म “${v.nature}” चुनिए, एक लाइन रिमार्क्स में लिखिए और Submit दबाइए।${isIndexable(v) ? " पूरे स्टेप नीचे वीडियो में दिखाए गए हैं और लिखे भी हैं।" : " पूरे स्टेप नीचे लिखे हैं।"}`,
    "ये सारे स्टेप खुद करने की ज़रूरत नहीं है: डीलर कवच पर रजिस्टर कीजिए, हम शिकायत दर्ज कर देंगे।",
  ];
}

/** The first paragraph of the YouTube description: what the video is, for the structured data. */
export const summary = (v: HelpVideo): string => v.description.split("\n\n")[0]!.trim();

const uploaded = (v: HelpVideo): string => v.uploadDate ?? UPLOAD_DATE;

const ORG = { "@type": "Organization", "@id": `${SITE}/#org`, name: "MDG Services", legalName: "VRUOOM PRIVATE LIMITED", url: `${SITE}/` };
const homeCrumb = { "@type": "ListItem", position: 1, name: "MDG Services", item: `${SITE}${prefixOf(HELP_LANG)}` };

/** One page's structured data: the article, the video (when it is on YouTube), the crumbs and the questions. */
export function helpJsonLd(v: HelpVideo) {
  const url = helpUrl(v.slug);
  const id = v.youtubeId;
  const ends = v.chapters.map((_, i) => v.chapters[i + 1]?.t ?? v.duration);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: pageHeading(v),
        description: pageDescription(v),
        inLanguage: "hi-IN",
        mainEntityOfPage: url,
        url,
        datePublished: uploaded(v),
        dateModified: uploaded(v),
        author: { "@id": `${SITE}/#org` },
        publisher: { "@id": `${SITE}/#org` },
        ...(id ? { image: thumbnailUrl(id), video: { "@id": `${url}#video` } } : {}),
      },
      ORG,
      ...(id
        ? [
            {
              "@type": "VideoObject",
              "@id": `${url}#video`,
              name: v.title,
              description: summary(v),
              thumbnailUrl: thumbnailUrl(id),
              uploadDate: uploaded(v),
              duration: isoDuration(v.duration),
              embedUrl: embedUrl(id),
              inLanguage: "hi-IN",
              publisher: { "@id": `${SITE}/#org` },
              hasPart: v.chapters.map((c, i) => ({
                "@type": "Clip",
                name: c.title,
                startOffset: Math.round(c.t),
                endOffset: Math.round(ends[i]!),
                url: `${watchUrl(id)}&t=${Math.round(c.t)}s`,
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#crumbs`,
        itemListElement: [
          homeCrumb,
          { "@type": "ListItem", position: 2, name: HELP_NAME, item: helpUrl() },
          { "@type": "ListItem", position: 3, name: `${v.titleEn} Complaint`, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: "hi-IN",
        mainEntity: v.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

export const hubTitle = "Complaint Kaise Kare: e-Mitra DU और EFMS शिकायत गाइड";
export const hubHeading = "e-Mitra पर शिकायत कैसे करें: डिस्पेंसर (DU) और पंप की सुविधाओं (EFMS) की शिकायतें, वीडियो और स्टेप के साथ";
export const hubDescription = "डिस्पेंसर या पंप की सुविधा खराब है? e-Mitra पर DU और EFMS शिकायत कैसे दर्ज करें: हर शिकायत का हिंदी वीडियो और एक-एक स्टेप। DU complaint kaise kare.";

/** The front page's structured data: the list of the pages that are on YouTube, and the crumbs. */
export function helpHubJsonLd() {
  const url = helpUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        url,
        name: hubTitle,
        description: hubDescription,
        inLanguage: "hi-IN",
        publisher: { "@id": `${SITE}/#org` },
      },
      ORG,
      {
        "@type": "ItemList",
        "@id": `${url}#list`,
        itemListElement: indexableVideos().map((v, i) => ({ "@type": "ListItem", position: i + 1, url: helpUrl(v.slug), name: lead(v) })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#crumbs`,
        itemListElement: [homeCrumb, { "@type": "ListItem", position: 2, name: HELP_NAME, item: url }],
      },
    ],
  };
}
