import type { Metadata } from "next";
import { OG_IMAGE } from "../seo/site";
import { LANGUAGES } from "../i18n/languages";
import { HELP_LANG, HELP_NAME, helpPath, hubDescription, hubTitle, isIndexable, pageDescription, pageTitle, type HelpVideo } from "./model";

/**
 * The head of a help page. Hindi only, so there is no hreflang. A page whose
 * video is not on YouTube yet tells search engines to stay away (it still
 * follows links); it flips by itself when `videos.json` gets the id.
 */
export function helpMetadata(v: HelpVideo): Metadata {
  const title = pageTitle(v);
  const description = pageDescription(v);
  const canonical = helpPath(v.slug);
  return {
    ...(isIndexable(v) ? {} : { robots: { index: false, follow: true } }),
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: { type: "article", siteName: "MDG Services", title, description, url: canonical, locale: LANGUAGES[HELP_LANG].ogLocale, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}

export function helpHubMetadata(): Metadata {
  const canonical = helpPath();
  return {
    title: { absolute: hubTitle },
    description: hubDescription,
    alternates: { canonical },
    openGraph: { type: "website", siteName: "MDG Services", title: `${HELP_NAME}: ${hubTitle}`, description: hubDescription, url: canonical, locale: LANGUAGES[HELP_LANG].ogLocale, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: hubTitle, description: hubDescription, images: [OG_IMAGE.url] },
  };
}
