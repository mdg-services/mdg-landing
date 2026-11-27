/**
 * The dictionaries, for server components. Importing this from a component
 * that runs in the browser would ship both languages, so the browser side
 * never does: it reads the slices it needs from `client.tsx`'s context, which
 * the layout fills from here.
 */
import { en } from "./en";
import { hi } from "./hi";
import { bn } from "./bn";
import { mr } from "./mr";
import { te } from "./te";
import { ta } from "./ta";
import { gu } from "./gu";
import { ur } from "./ur";
import { kn } from "./kn";
import { or } from "./or";
import { ml } from "./ml";
import { pa } from "./pa";
import type { CommonDict, Dict, Lang } from "./lang";

const DICTS: Record<Lang, Dict> = { en, hi, bn, mr, te, ta, gu, ur, kn, or, ml, pa };

export function getT(lang: Lang): Dict {
  return DICTS[lang];
}

/** What every page needs in the browser: the call sheet, the navbar, the switch. */
export function commonDict(lang: Lang): CommonDict {
  const { ui, nav } = DICTS[lang];
  return { ui, nav };
}
