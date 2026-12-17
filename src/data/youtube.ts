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
  "broken-dip": { en: "zHHqHk4mL-A", hi: "K3fHBxirMUs" },
  "cost-of-a-litre": { en: "Xi2Z0guSY50", hi: "ghGcE3AndxM" },
  "cumulative-column": { en: "RHZqVqz4SIg", hi: "Rfu3m4fzPyA" },
  "daily-books": { en: "A8uDFtu4D30", hi: "_bwGkvsAa1w" },
  "decantation": { en: "vUfotKOU0oc", hi: "fy3mgxTsOeI" },
  "density-15": { en: "b270KeZHtHM", hi: "_Cyh4fprNMg" },
  "dip-settle": { en: "w_B8Jj39aVg", hi: "3NP_1YprX3Y" },
  "du-seals": { en: "SqQvygP2OSE", hi: "WGxgINKWEq0" },
  "equipment-audit": { en: "yK7B26JYnxY", hi: "WkRLEhwozpQ" },
  "invoice-vs-decant": { en: "FnJMTUr99mE", hi: "mSyZ9sRh2Mg" },
  "ledger-lines": { en: "vCMDorcpo1o", hi: "yGN6JCNlZ3s" },
  "plus-vs-minus": { en: "KZtVEgWa5Oc", hi: "q6pA3N9iqxg" },
  "prove-the-meter": { en: "4PHRctcpU_U", hi: "IiWHDs7rz2o" },
  "shift-close": { en: "gazqcuk-2SE", hi: "bQQp1AYHQc0" },
  "staff-rewards": { en: "0Tba7H_ET3g", hi: "NHZEWc2EHPI" },
  "stock-variation": { en: "E1io8RwHxIE", hi: "dq9xJOf0MJ0" },
  "tanker-day": { en: "lvcuDIXSUek", hi: "DdMPcPQ9K44" },
  "testing-litres": { en: "0-MEoxUk_5g", hi: "s7k0vgppv9E" },
  "wall-papers": { en: "x-T8-USjJlA", hi: "EEMBom_19-g" },
  "water-dip": { en: "q5giWEU6Xck", hi: "8nDntu9XzTU" },
};
export const YT_BY_PAGE: Record<string, YtIds> = {
  "/guides/automation/atg-not-working/": { en: "zHHqHk4mL-A", hi: "K3fHBxirMUs" },
  "/guides/customer-service/complaint-book/": { en: "h6ONio91A4Q", hi: "AfKcej9d6h8" },
  "/guides/customer-service/display-boards/": { en: "x-T8-USjJlA", hi: "EEMBom_19-g" },
  "/guides/density/density-register/": { en: "A8uDFtu4D30", hi: "_bwGkvsAa1w" },
  "/guides/density/invoice-density-check/": { en: "b270KeZHtHM", hi: "_Cyh4fprNMg" },
  "/guides/density/out-of-range-what-happens/": { en: "J3arkqJc2sw", hi: "9tu5d3AWzcM" },
  "/guides/inspection/dealer-absent-who-signs/": { en: "fRS-NIa2qiw", hi: "ZFe64YFhQRI" },
  "/guides/inspection/night-before-checklist/": { en: "OySeq2s7spI", hi: "f1aQTWRhQKA" },
  "/guides/inspection/show-cause-notice/": { en: "kcvZl8IATUo", hi: "U6JCKIjnOhc" },
  "/guides/penalties/minor-irregularity-ladder/": { en: "UoefxnBhRgA", hi: "MhHdLu6a4Cc" },
  "/guides/quantity/5-litre-test/": { en: "0-MEoxUk_5g", hi: "s7k0vgppv9E" },
  "/guides/quantity/broken-seal-first-steps/": { en: "KtOgVvlVy-U", hi: "n9CXo8v0GY4" },
  "/guides/quantity/wm-and-totaliser-seals/": { en: "SqQvygP2OSE", hi: "WGxgINKWEq0" },
  "/guides/receiving-a-tanker/": { en: "lvcuDIXSUek", hi: "DdMPcPQ9K44" },
  "/guides/receiving-a-tanker/invoice-and-tanker-do-not-match/": { en: "FnJMTUr99mE", hi: "mSyZ9sRh2Mg" },
  "/guides/receiving-a-tanker/seal-or-lock-mismatch/": { en: "ciHvotnAfec", hi: "aUBaeGsxTIU" },
  "/guides/receiving-a-tanker/selling-during-decant/": { en: "jLeyuR3cI78", hi: "sCVVM74g53o" },
  "/guides/receiving-a-tanker/water-finding-paste/": { en: "q5giWEU6Xck", hi: "8nDntu9XzTU" },
  "/guides/sampling/retention-samples/": { en: "Vvt4eYIgATI", hi: "xrKt5gUsfvg" },
  "/guides/stock-variation/book-and-dip-do-not-match/": { en: "RHZqVqz4SIg", hi: "Rfu3m4fzPyA" },
  "/guides/stock-variation/daily-stock-register/": { en: "gazqcuk-2SE", hi: "bQQp1AYHQc0" },
  "/guides/stock-variation/four-percent-of-what/": { en: "E1io8RwHxIE", hi: "dq9xJOf0MJ0" },
  "/guides/stock-variation/positive-vs-negative/": { en: "KZtVEgWa5Oc", hi: "q6pA3N9iqxg" },
  "/guides/stock-variation/what-is-dip/": { en: "w_B8Jj39aVg", hi: "3NP_1YprX3Y" },
  "/petrol-pump/money/dealer-commission/": { en: "vCMDorcpo1o", hi: "yGN6JCNlZ3s" },
  "/petrol-pump/running/nozzle-attendant-duties/": { en: "0Tba7H_ET3g", hi: "NHZEWc2EHPI" },
  "/petrol-pump/running/stock-loss-and-evaporation/": { hi: "ghGcE3AndxM" },
  "/petrol-pump/safety/earthing-and-bonding/": { hi: "WkRLEhwozpQ" },
};
