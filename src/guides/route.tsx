import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuidePage from "./GuidePage";
import { SITE, buildPageModel, contextAt, loadContent, pathOf, releaseAt, type AnyRelease, type Collection, type Lang } from "./model";
import { guideNow } from "./clock";
import { KK_OG_IMAGE, OG_IMAGE } from "../seo/site";
import { DEFAULT_LANG, LANGUAGES, REACHABLE_OTHER_LANGS, isIndexed, prefixOf } from "../i18n/languages";

/**
 * Glue between the app's guide routes and the renderer. The route trees
 * (/guides/…, /tools/…, /khata-kavach/… and their twins under each language's
 * prefix) are thin files that call these, so the languages cannot drift apart.
 *
 * A route names its collection and its root: the first part of the address
 * after the language ("guides", "tools", "khata-kavach").
 */

/** The public path for a route's params: ("hi", "guides", ["density"]) -> "/hi/guides/density/". */
export function guidePath(lang: Lang, root: string, slug: string[] = []): string {
  return `${prefixOf(lang)}/${root}/${slug.length ? `${slug.join("/")}/` : ""}`;
}

/** The path segments of every page of one root and language that has words. */
function slugs(col: Collection, lang: Lang, root: string): string[][] {
  const content = loadContent(col);
  const prefix = `${prefixOf(lang)}/${root}/`;
  return col.releases
    .filter((r) => r.lang === lang && r.path.startsWith(prefix) && r.path !== prefix && content.has(`${r.lang}:${r.page.id}`))
    .map((r) => r.path.slice(prefix.length, -1).split("/"));
}

/**
 * Does the build write this language's guide pages as files? See `prerenderGuides` in
 * src/i18n/languages.ts. When not, `generateStaticParams` names no page: the route stays
 * static (`dynamicParams` is on) and each page is made on its first visit and kept for
 * `revalidate` seconds, like an English page whose cached copy has been purged.
 */
function prerenders(lang: Lang): boolean {
  return LANGUAGES[lang].prerenderGuides || process.env.MDG_PRERENDER_ALL === "1";
}

/** `generateStaticParams` for a [...slug] route: every page under the root except the root's own page. */
export function guideParams(col: Collection, lang: Lang, root: string): { slug: string[] }[] {
  return prerenders(lang) ? slugs(col, lang, root).map((slug) => ({ slug })) : [];
}

/**
 * `generateStaticParams` for a `[lang]/…/[...slug]` route: `{ lang, slug }` for every page of every language that
 * prerenders (see `prerenders`). It names the language itself, instead of leaning on the layout's list: Next
 * answers an empty list for ONE parent value ("bn has no pages to prerender") by treating the whole route as not
 * prerenderable, and every Hindi page would go with it (measured on 27 Nov 2026: 655 pages became 398).
 * A language it leaves out is still served: its pages are made on the first visit (`dynamicParams` is on).
 */
export function langGuideParams(col: Collection, root: string): { lang: Lang; slug: string[] }[] {
  return REACHABLE_OTHER_LANGS.filter(prerenders).flatMap((lang) => slugs(col, lang, root).map((slug) => ({ lang, slug })));
}

/** `generateStaticParams` for /tools/[slug]. */
export function toolParams(col: Collection, lang: Lang): { slug: string }[] {
  return prerenders(lang) ? slugs(col, lang, "tools").map((slug) => ({ slug: slug[0] })) : [];
}

/** The same for `[lang]/tools/[slug]`: `{ lang, slug }`, see `langGuideParams`. */
export function langToolParams(col: Collection): { lang: Lang; slug: string }[] {
  return REACHABLE_OTHER_LANGS.filter(prerenders).flatMap((lang) => slugs(col, lang, "tools").map((slug) => ({ lang, slug: slug[0] })));
}

/** The page behind a route, or the site's 404 when there is none. */
export function releaseFor(col: Collection, lang: Lang, root: string, slug: string[] = []): AnyRelease {
  const r = releaseAt(col, guidePath(lang, root, slug));
  if (!r || !loadContent(col).has(`${r.lang}:${r.page.id}`)) notFound();
  return r;
}

export function guideMetadata(col: Collection, r: AnyRelease): Metadata {
  const ctx = contextAt(col, guideNow(), r.day);
  const m = buildPageModel(ctx, r);
  const { c, lang, page } = m;
  const image = col.key === "kk" ? KK_OG_IMAGE : OG_IMAGE;
  // Search engines are told about indexed languages only (src/i18n/languages.ts `status`): a language that is
  // open to readers but "noindex" says so on its own pages, and no indexed page points at it (hreflang must be
  // returned by the other side, so it is left out of both).
  const indexed = isIndexed(lang);
  const twins = m.versions.filter((v) => isIndexed(v.lang));
  return {
    ...(indexed ? {} : { robots: { index: false, follow: true } }),
    title: { absolute: `${c.metaTitle || c.title} | MDG Services` },
    description: c.description,
    alternates: {
      canonical: r.path,
      // hreflang only when another language is live: the page and every live version, and x-default
      ...(indexed && twins.length
        ? {
            languages: {
              [lang]: r.path,
              ...Object.fromEntries(twins.map((v) => [v.lang, v.href])),
              // English when the page is live in English; until then the page itself, as the sitemap says
              // (an x-default that points at a page not yet released is a 404 to a search engine).
              "x-default": lang === DEFAULT_LANG || twins.some((v) => v.lang === DEFAULT_LANG) ? pathOf(page, DEFAULT_LANG) : r.path,
            },
          }
        : {}),
    },
    openGraph: {
      type: "article",
      siteName: "MDG Services",
      title: c.title,
      description: c.description,
      url: r.path,
      locale: col.ui[lang].locale,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: [image.url] },
  };
}

/**
 * The page, as of right now. The live set is worked out at render time, and a
 * page is rendered at least as of its own release day (see `contextAt`), so
 * the cached copy of a page built ahead of its day never shows itself missing.
 */
export function GuideRoute({ col, release }: { col: Collection; release: AnyRelease }) {
  return <GuidePage ctx={contextAt(col, guideNow(), release.day)} release={release} />;
}

export { SITE };
