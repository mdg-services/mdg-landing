import * as en from "./en";
import * as hi from "./hi";
import * as bn from "./bn";
import * as mr from "./mr";
import * as te from "./te";
import * as ta from "./ta";
import * as gu from "./gu";
import * as ur from "./ur";
import * as kn from "./kn";
import * as or from "./or";
import * as ml from "./ml";
import * as pa from "./pa";
import type { Lang } from "../i18n/languages";

/**
 * The faces of each language's pages. A language is a file here (copy
 * `or.ts`, swap the script's Google font) and one line below. Keep automatic
 * preload off for script faces: Next injects preloads for every font imported
 * by the shared [lang] layout, regardless of which language is shown.
 */
const FACES: Record<Lang, { fontClassNames: string; lateFontClassNames: string }> = { en, hi, bn, mr, te, ta, gu, ur, kn, or, ml, pa };

export function fontsFor(lang: Lang) {
  return FACES[lang];
}
