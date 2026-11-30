import type { Metadata } from "next";
import { getT } from "../i18n/server";
import { DOC_KEY } from "../i18n/doc";
import { docFacts, fill } from "../lib/docText";
import { LANGUAGES, pathFor, type CompanyRoute, type Lang, type SiteRoute } from "../i18n/lang";
import { INDEXED_LANGS, isIndexed } from "../i18n/languages";

export const SITE = "https://mdgservices.in";
export const OG_IMAGE = { url: "/og.png", width: 2400, height: 1260, alt: "MDG Services · Dealer's कवच" };
/** Khata Kavach's own card (scripts/og.mjs, ONLY=kk): the product page and its guides. */
export const KK_OG_IMAGE = { url: "/og-kk.png", width: 2400, height: 1260, alt: "Khata Kavach · MDG Services: every litre written once, seen by both" };

/** Bing Webmaster Tools ownership check; keep it, Bing re-checks. */
export const BING_VERIFICATION = "573ECDE597341A4280A1604DF38F4ADC";

/** The page that stands for a route in search: the plural grievance address is the same page. */
function canonicalRoute(route: SiteRoute): SiteRoute {
  return route === "/grievances" ? "/grievance" : route;
}

/**
 * The head of a page that exists in every language: title, description,
 * canonical, hreflang (one per language in src/i18n/languages.ts, and
 * x-default), Open Graph and Twitter. The URL decides the language, so the
 * same builder serves `/`, `/hi` and `/or`, `/register` and `/hi/register`, and
 * so on.
 */
export function siteMetadata(lang: Lang, route: SiteRoute): Metadata {
  const t = getT(lang);
  const home = route === "";
  const page = canonicalRoute(route);
  /* a company page's head: its own title, and its description with the facts (a price, the company) filled in */
  const company = (r: CompanyRoute) => {
    const doc = t[DOC_KEY[r]];
    const description = fill(doc.metaDescription, docFacts(lang));
    return { title: doc.pageTitle, description, ogTitle: doc.pageTitle, ogDescription: description };
  };
  /* what each page says about itself in search and in a link preview */
  const heads: Record<SiteRoute, { title: string; description: string; ogTitle: string; ogDescription: string }> = {
    "": { title: t.meta.title, description: t.meta.description, ogTitle: t.meta.ogTitle, ogDescription: t.meta.ogDescription },
    "/register": { title: t.register.pageTitle, description: t.register.intro, ogTitle: t.register.pageTitle, ogDescription: t.register.intro },
    "/grievance": { title: t.grievance.pageTitle, description: t.grievance.metaDescription, ogTitle: t.grievance.pageTitle, ogDescription: t.grievance.metaDescription },
    "/grievances": { title: t.grievance.pageTitle, description: t.grievance.metaDescription, ogTitle: t.grievance.pageTitle, ogDescription: t.grievance.metaDescription },
    "/khata-kavach": { title: t.kk.meta.title, description: t.kk.meta.description, ogTitle: t.kk.meta.ogTitle, ogDescription: t.kk.meta.description },
    /* the price in its description is a fact, filled in like a company page's */
    "/new-pump": {
      title: t.newPump.meta.title,
      description: fill(t.newPump.meta.description, docFacts(lang)),
      ogTitle: t.newPump.meta.ogTitle,
      ogDescription: fill(t.newPump.meta.description, docFacts(lang)),
    },
    /* the questions hub (ADR 0059 §6): a short title, like a guide page's */
    "/new-pump/questions": {
      title: t.newPumpQuestions.meta.title,
      description: t.newPumpQuestions.meta.description,
      ogTitle: t.newPumpQuestions.meta.title,
      ogDescription: t.newPumpQuestions.meta.description,
    },
    "/about": company("/about"),
    "/contact": company("/contact"),
    "/pricing": company("/pricing"),
    "/terms": company("/terms"),
    "/refund-policy": company("/refund-policy"),
    "/shipping": company("/shipping"),
  };
  const { title, description, ogTitle, ogDescription } = heads[route];
  /* the Khata Kavach page wears its own card */
  const image = route === "/khata-kavach" ? KK_OG_IMAGE : OG_IMAGE;
  const canonical = pathFor(lang, page);

  return {
    title: { absolute: title },
    description,
    authors: [{ name: "VRUOOM PRIVATE LIMITED" }],
    // A language that is open to readers but still "noindex" (src/i18n/languages.ts `status`) tells search engines to
    // stay away, and every other page's hreflang leaves it out, so the two sides always agree.
    ...(isIndexed(lang) ? {} : { robots: { index: false, follow: true } }),
    alternates: {
      canonical,
      ...(isIndexed(lang)
        ? {
            languages: {
              ...Object.fromEntries(INDEXED_LANGS.map((l) => [l, pathFor(l, page)])),
              "x-default": pathFor("en", page),
            },
          }
        : {}),
    },
    openGraph: {
      type: "website",
      siteName: "MDG Services · VRUOOM PRIVATE LIMITED",
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      locale: LANGUAGES[lang].ogLocale,
      alternateLocale: INDEXED_LANGS.filter((l) => l !== lang).map((l) => LANGUAGES[l].ogLocale),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [image.url],
    },
    // Bing Webmaster Tools ownership check; keep it, Bing re-checks.
    ...(home ? { other: { "msvalidate.01": BING_VERIFICATION } } : {}),
  };
}
