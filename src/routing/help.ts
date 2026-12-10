/**
 * The help pages (/hi/help/ and /hi/help/<slug>/, src/help): Hindi only, and,
 * like the guides, every address keeps its trailing slash. The proxy sends the
 * form without one to the form with one; whether the slug is a real page is the
 * route's own check (an address that is none is a 404 there).
 *
 * Pure function on a path; proxy.ts does the responding.
 */
import { prefixOf } from "../i18n/languages.ts";

/** The front page's address, trailing slash included. */
export const HELP_ROOT = `${prefixOf("hi")}/help/`;
/** The front page's name, in the breadcrumb and the footer link. */
export const HELP_NAME = "शिकायत कैसे करें";

const HELP = new RegExp(`^${prefixOf("hi")}/help(?:/[^/]+)?/?$`);

/** `/hi/help`, `/hi/help/<anything>`, with or without a trailing slash. */
export function isHelpPath(pathname: string): boolean {
  return HELP.test(pathname);
}
