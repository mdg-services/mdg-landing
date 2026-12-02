import { LANG_STORE_KEY, langCookie, type Lang } from "./lang";

/** A choice made on purpose: kept for a year, where the proxy and the film pages can read it. */
export function rememberLanguage(lang: Lang) {
  try {
    document.cookie = langCookie(lang);
  } catch {
    /* cookies blocked: the page still switches, it just will not be remembered */
  }
  try {
    localStorage.setItem(LANG_STORE_KEY, lang);
  } catch {
    /* private mode, storage disabled */
  }
}
