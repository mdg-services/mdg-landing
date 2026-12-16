/* The company's public profiles and its YouTube videos.

   The profiles are the same everywhere they are shown: the footer, the
   `sameAs` list in the structured data, and the video pages' own footers.
   Add a new profile here and all of them pick it up. */
export const LINKEDIN = "https://www.linkedin.com/company/mdgservices-in/";
/** The Hindi channel, "MDG Services - Dealer Kavach". */
export const YOUTUBE_HI = "https://www.youtube.com/@mdgservicesin";
/** The English channel, "Dealer Kavach - English". */
export const YOUTUBE_EN = "https://www.youtube.com/@DealerKavachEnglish";
/** What the structured data lists as the same organisation elsewhere. */
export const SAME_AS: string[] = [LINKEDIN, YOUTUBE_HI, YOUTUBE_EN];

export const watchUrl = (id: string): string => `https://www.youtube.com/watch?v=${id}`;

/** The channel in a page's language; any language but English reads the Hindi channel, as the explainers do. */
export const channelFor = (lang: string): string => (lang === "en" ? YOUTUBE_EN : YOUTUBE_HI);

/** The video's watch address in the page's own language (English, else Hindi, the language the other pages read); null when the channel has none, so a Hindi reader is never sent to an English video. */
export function youtubeFor(ids: YtIds | undefined, lang: string): string | null {
  const id = lang === "en" ? ids?.en : ids?.hi;
  return id ? watchUrl(id) : null;
}

/* YouTube video ids, by what they are about. Filled from the two public channels on 17 Dec 2026.
   Only PUBLIC videos are listed: the unlisted ones (Indian Oil only) are meant to be shared by link, not found from here.
   `YT_BY_SLUG` is a /videos/<slug> explainer; `YT_BY_PAGE` is the English address of the guide page the video was made from. */
export interface YtIds { en?: string; hi?: string }
export const YT_BY_SLUG: Record<string, YtIds> = {
  "broken-dip": { en: "zHHqHk4mL-A" },
  "cost-of-a-litre": { en: "Xi2Z0guSY50" },
  "cumulative-column": { en: "RHZqVqz4SIg" },
  "daily-books": { en: "A8uDFtu4D30", hi: "_bwGkvsAa1w" },
  "decantation": { en: "vUfotKOU0oc" },
  "density-15": { en: "b270KeZHtHM" },
  "dip-settle": { en: "w_B8Jj39aVg" },
  "du-seals": { en: "SqQvygP2OSE" },
  "equipment-audit": { en: "yK7B26JYnxY" },
  "invoice-vs-decant": { en: "FnJMTUr99mE" },
  "ledger-lines": { en: "vCMDorcpo1o" },
  "plus-vs-minus": { en: "KZtVEgWa5Oc" },
  "prove-the-meter": { en: "4PHRctcpU_U" },
  "shift-close": { en: "gazqcuk-2SE" },
  "staff-rewards": { en: "0Tba7H_ET3g" },
  "stock-variation": { en: "E1io8RwHxIE" },
  "tanker-day": { en: "lvcuDIXSUek" },
  "testing-litres": { en: "0-MEoxUk_5g" },
  "wall-papers": { en: "x-T8-USjJlA" },
  "water-dip": { en: "q5giWEU6Xck" },
};
export const YT_BY_PAGE: Record<string, YtIds> = {
  "/guides/automation/atg-not-working/": { en: "zHHqHk4mL-A" },
  "/guides/customer-service/complaint-book/": { en: "h6ONio91A4Q", hi: "AfKcej9d6h8" },
  "/guides/customer-service/display-boards/": { en: "x-T8-USjJlA" },
  "/guides/density/density-register/": { en: "A8uDFtu4D30", hi: "_bwGkvsAa1w" },
  "/guides/density/invoice-density-check/": { en: "b270KeZHtHM" },
  "/guides/density/out-of-range-what-happens/": { hi: "9tu5d3AWzcM" },
  "/guides/inspection/dealer-absent-who-signs/": { en: "fRS-NIa2qiw", hi: "ZFe64YFhQRI" },
  "/guides/inspection/night-before-checklist/": { hi: "f1aQTWRhQKA" },
  "/guides/inspection/show-cause-notice/": { en: "kcvZl8IATUo", hi: "U6JCKIjnOhc" },
  "/guides/penalties/minor-irregularity-ladder/": { en: "UoefxnBhRgA", hi: "MhHdLu6a4Cc" },
  "/guides/quantity/5-litre-test/": { en: "0-MEoxUk_5g" },
  "/guides/quantity/broken-seal-first-steps/": { en: "KtOgVvlVy-U", hi: "n9CXo8v0GY4" },
  "/guides/quantity/wm-and-totaliser-seals/": { en: "SqQvygP2OSE" },
  "/guides/receiving-a-tanker/": { en: "lvcuDIXSUek" },
  "/guides/receiving-a-tanker/invoice-and-tanker-do-not-match/": { en: "FnJMTUr99mE" },
  "/guides/receiving-a-tanker/seal-or-lock-mismatch/": { hi: "aUBaeGsxTIU" },
  "/guides/receiving-a-tanker/water-finding-paste/": { en: "q5giWEU6Xck" },
  "/guides/sampling/retention-samples/": { en: "Vvt4eYIgATI", hi: "xrKt5gUsfvg" },
  "/guides/stock-variation/book-and-dip-do-not-match/": { en: "RHZqVqz4SIg" },
  "/guides/stock-variation/daily-stock-register/": { en: "gazqcuk-2SE" },
  "/guides/stock-variation/four-percent-of-what/": { en: "E1io8RwHxIE" },
  "/guides/stock-variation/positive-vs-negative/": { en: "KZtVEgWa5Oc" },
  "/guides/stock-variation/what-is-dip/": { en: "w_B8Jj39aVg" },
  "/petrol-pump/money/dealer-commission/": { en: "vCMDorcpo1o" },
  "/petrol-pump/running/nozzle-attendant-duties/": { en: "0Tba7H_ET3g" },
};
