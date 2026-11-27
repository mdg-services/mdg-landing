/**
 * The shape of a further language's fixed words around the guide pages, one object per
 * collection. A language writes `guide/copy.<code>.ts` (exports COPY_MDG), `pump-guide/copy.<code>.ts`
 * (COPY_PUMP) and `kk-guide/copy.<code>.ts` (COPY_KK); `src/guides/collections.ts` merges them in
 * through guide/copy-more.ts. The English and Hindi originals stay in copy.ts of each folder.
 * `npm run lang:content -- copy-check <code>` holds them to the English: same keys, same numbers,
 * the script's letters, no sentence left in English.
 */
export interface CopyCards {
  heading: string;
  cards: { path: string; title: string; description: string }[];
}

export interface MdgCopy {
  /** The chrome words: same keys as UI.en in copy.ts. */
  ui: Record<string, string>;
  notice: string;
  /** [heading, text] pairs, in the same order as the English. */
  disclaimer: [string, string][];
  /** One line per topic card, keyed like TOPIC_BLURB. */
  blurb: Record<string, string>;
  /** Each topic's name, keyed like PILLARS in inventory.ts. */
  pillarNames: Record<string, string>;
  /** The Petrol pump guide's cards shown on MDG pages (PUMP_CROSS in collections.ts). */
  pumpCross: CopyCards;
  /** The title of each explainer video card, keyed like VIDEOS in inventory.ts. */
  videos: Record<string, string>;
}

export interface PumpCopy {
  ui: Record<string, string>;
  cta: { title: string; text: string; primary: string };
  notice: string;
  disclaimer: [string, string][];
  blurb: Record<string, string>;
  pillarNames: Record<string, string>;
}

export interface KkCopy {
  ui: Record<string, string>;
  cta: { text: string; primary: string };
  notice: string;
  disclaimer: [string, string][];
  blurb: Record<string, string>;
  pillarNames: Record<string, string>;
  /** "Khata Kavach" as the first crumb. */
  crumb: string;
}
