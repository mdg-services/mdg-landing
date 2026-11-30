/**
 * What the language menu lists, where each entry leads and how it is placed:
 * plain data and arithmetic, no React and no browser, so a test can run it.
 * `LanguageToggle.tsx` draws what this module decides.
 *
 * The menu has two groups:
 *
 *  - the page's twins: every language this page exists in (the caller's
 *    `versions`) that a reader can open, in the owner's display order, the
 *    page's own language marked;
 *  - the others: the reachable languages the page does NOT exist in. Each leads
 *    to that language's home page, so a reader on a page with no translation is
 *    never stranded.
 *
 * A language that is staged (not on the site yet, see `status` in
 * src/i18n/languages.ts) is in neither group.
 */
import { DEFAULT_LANG, LANGS, LANGUAGES, localPath, type Lang, type Versions } from "../i18n/lang";
import { isReachable } from "../i18n/languages";
import { siteRoute } from "../routing/site";

/** One language in the menu. */
export interface MenuItem {
  code: Lang;
  /** Where it leads. The page's own language leads to the page itself. */
  href: string;
  /** The name in its own script, which a reader recognises. */
  native: string;
  /** The English name (also matched when a reader types). */
  english: string;
  /** IETF tag for `hreflang`. */
  bcp47: string;
  dir: "ltr" | "rtl";
  /** The language the page is in now. */
  current: boolean;
  /** A tooltip, in the language the link leads to; only for a twin that is not the current page. */
  title?: string;
}

export interface Menu {
  /** This page's languages, the current one included, in display order. */
  twins: MenuItem[];
  /** Reachable languages this page does not exist in, each to its home page, in display order. */
  others: MenuItem[];
}

/**
 * The address of a language's page as a link: an English page of the site's own
 * (home, register, about…) is reached as a choice (`?lang=en`), which the proxy
 * turns into the clean address plus the language cookie, so choosing English
 * works from a Hindi browser without a script and in a new tab. Anywhere else
 * (the guides do not redirect by language) the address is left as it is.
 */
export function hrefFor(code: Lang, to: string): string {
  if (code !== DEFAULT_LANG) return to;
  const m = /^([^?#]*)(\?[^#]*)?(#.*)?$/.exec(to);
  if (!m || !siteRoute(m[1])) return to;
  const query = m[2] ? `${m[2]}&lang=${code}` : `?lang=${code}`;
  return `${m[1]}${query}${m[3] ?? ""}`;
}

function entry(code: Lang, href: string, current: boolean, withTitle: boolean): MenuItem {
  const l = LANGUAGES[code];
  return {
    code,
    href,
    native: l.native,
    english: l.english,
    bcp47: l.bcp47,
    dir: l.dir,
    current,
    ...(withTitle ? { title: l.switchTitle } : {}),
  };
}

/**
 * The menu for a page. `null` when there is nothing to choose: the page's own
 * language is the only one the menu could list.
 *
 * `reachable` says which languages a reader can open (default: the site's own
 * rule); tests pass their own.
 */
export function buildMenu(
  current: Lang,
  versions: Versions,
  reachable: (code: Lang) => boolean = isReachable,
): Menu | null {
  const twins: MenuItem[] = [];
  const others: MenuItem[] = [];
  for (const code of LANGS) {
    if (code === current) {
      // the page's own language is on screen whatever its release status
      twins.push(entry(code, versions[code] ?? localPath(code, "/"), true, false));
    } else if (!reachable(code)) {
      continue;
    } else if (versions[code]) {
      twins.push(entry(code, hrefFor(code, versions[code]!), false, true));
    } else {
      others.push(entry(code, hrefFor(code, localPath(code, "/")), false, false));
    }
  }
  return twins.length + others.length < 2 ? null : { twins, others };
}

/** The letters a reader types, made comparable: lower case, one Unicode form. */
function fold(s: string): string {
  return s.normalize("NFC").toLocaleLowerCase();
}

/**
 * Type-ahead in a list: which entry a typed word points at.
 *
 * `typed` is what the reader has typed in the last moment; `from` is the entry
 * focused now. A name matches when it starts with the letters, in its own
 * script or in English ("h" and "हि" both reach Hindi). One letter, or one
 * letter repeated, moves on to the NEXT match after `from` (typing "p" twice
 * walks through every name that starts with p); several different letters
 * search from `from` itself, so the entry already on is kept while the word
 * still fits it. Returns the index, or -1 when nothing matches.
 */
export function matchTyped(
  items: ReadonlyArray<Pick<MenuItem, "native" | "english">>,
  typed: string,
  from: number,
): number {
  const q = fold(typed);
  const n = items.length;
  if (!q || n === 0) return -1;
  const chars = Array.from(q);
  const cycle = chars.every((c) => c === chars[0]);
  const needle = cycle ? chars[0] : q;
  const start = cycle ? from + 1 : Math.max(from, 0);
  for (let k = 0; k < n; k++) {
    const i = (((start + k) % n) + n) % n;
    if (fold(items[i].native).startsWith(needle) || fold(items[i].english).startsWith(needle)) return i;
  }
  return -1;
}

/** A rectangle in page pixels (what `getBoundingClientRect` gives). */
export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface Placement {
  /** Open under the button, or above it when there is no room below. */
  side: "below" | "above";
  /** How far the popup's inline-start edge sits from the button's inline-start edge, in px (negative: beyond it). */
  inlineStart: number;
  /** The tallest the popup may be, in px: it scrolls inside beyond that. */
  maxHeight: number;
  /** The widest the popup may be, in px. */
  maxWidth: number;
}

/**
 * Where the popup goes so that it stays on screen. It lines up with the button's
 * inline END edge (the right edge in a left-to-right page, the left edge in a
 * right-to-left one) and flips to the START edge when that would run out of the
 * `bounds`; if neither fits it is pushed back inside. Below the button unless
 * the room above is larger, and never taller than `capHeight` (70 % of the
 * screen) or the room there is.
 *
 * `bounds` is the part of the page the popup may use: the screen, cut down by any
 * ancestor that clips what overflows it (the phone menu panel does).
 */
export function placePopup(opts: {
  anchor: Box;
  width: number;
  height: number;
  bounds: Box;
  rtl: boolean;
  capHeight: number;
  gap?: number;
  edge?: number;
}): Placement {
  const { anchor: a, width: w, height: h, bounds: b, rtl, capHeight } = opts;
  const gap = opts.gap ?? 6;
  const edge = opts.edge ?? 8;

  const maxWidth = Math.max(0, b.right - b.left - 2 * edge);
  const width = Math.min(w, maxWidth);
  const minLeft = b.left + edge;
  const maxLeft = b.right - edge - width;

  // physical left edge of the popup, aligned to the inline end first, then the inline start
  const atEnd = rtl ? a.left : a.right - width;
  const atStart = rtl ? a.right - width : a.left;
  const fits = (left: number) => left >= minLeft - 0.5 && left <= maxLeft + 0.5;
  let left = fits(atEnd) ? atEnd : fits(atStart) ? atStart : Math.min(Math.max(atEnd, minLeft), maxLeft);
  if (maxLeft < minLeft) left = minLeft;

  const roomBelow = b.bottom - a.bottom - gap - edge;
  const roomAbove = a.top - b.top - gap - edge;
  const want = Math.min(h, capHeight);
  const side: Placement["side"] = roomBelow >= want || roomBelow >= roomAbove ? "below" : "above";
  const room = Math.max(0, side === "below" ? roomBelow : roomAbove);

  return {
    side,
    inlineStart: rtl ? a.right - (left + width) : left - a.left,
    maxHeight: Math.floor(Math.min(capHeight, room)),
    maxWidth: Math.floor(maxWidth),
  };
}
