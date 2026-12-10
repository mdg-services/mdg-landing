/**
 * The sitemap, one file per language.
 *
 * `/sitemap.xml` is an index; each language it lists has its own file
 * (`/sitemaps/hi.xml`), and a language with more than `MAX_URLS` pages is cut into
 * `hi.xml`, `hi-2.xml`, … Search engines accept 50,000 addresses or 50 MB a file, and
 * each address carries a line per language twin, so the cut is made far below
 * both (about 16 MB at the limit). Only languages that are "live" in
 * src/i18n/languages.ts are listed (a staged or "noindex" language is in no
 * sitemap), and every address names its twins in live languages only, and x-default.
 *
 * Built fresh on every request (see the route files): crawlers ask a few times a day,
 * and a cached copy once froze on Vercel for days.
 */
import { guideNow } from "../guides/clock";
import { COMPANY_ROUTES, pathFor, type SiteRoute } from "../i18n/lang";
import { DEFAULT_LANG, INDEXED_LANGS, isIndexed, type Lang } from "../i18n/languages";
import { SITE_PAGES } from "../../guide/copy.ts";
import { ALL, SITE, contextAt, lastModified, releasesOn } from "../guides/model";
import { VIDEO_SLUGS } from "../routing/videos";
import { HELP_LANG, helpUrl, indexableVideos } from "../help/model";

/** Addresses in one sitemap file. */
export const MAX_URLS = 10_000;

export interface SitemapEntry {
  url: string;
  lastModified?: string | Date;
  /** hreflang → absolute address, the entry's own language included. */
  alternates?: Record<string, string>;
}

/**
 * The site's own pages (home, register, grievance, the Khata Kavach product page, Kavach Shuruaat and its
 * questions hub, and the company pages), in every language. Each is one entry with its hreflang alternates, so a
 * search engine reads the languages as one page. Kept here, not in the guide's SITE_PAGES, which belongs to the guide machinery.
 */
const SITE_ROUTES: SiteRoute[] = ["", "/register", "/grievance", "/khata-kavach", "/new-pump", "/new-pump/questions", ...COMPANY_ROUTES];

/** The video library and one page per explainer. One address each: the English cut is `?lang=en` on the same page. */
const VIDEO_PAGES = ["/videos", ...VIDEO_SLUGS.map((slug) => `/videos/${slug}`)];

const abs = (p: string) => (p === "/" ? SITE : `${SITE}${p}`);

/** The pages that are not the site's own routes: the guide's static list (film, privacy, …) and the videos. They have one address, in no language. */
const OTHER_PAGES = [...SITE_PAGES.filter((p) => !SITE_ROUTES.some((r) => pathFor("en", r) === p)), ...VIDEO_PAGES];

/** Every address of one language: its site pages and its live guide pages (English also carries the pages that belong to no language). */
export function entriesForLang(lang: Lang, now: Date = guideNow()): SitemapEntry[] {
  if (!isIndexed(lang)) return [];
  const out: SitemapEntry[] = [];

  // the home page is listed as the bare origin, the same address its canonical and hreflang give
  for (const route of SITE_ROUTES) {
    out.push({
      url: abs(pathFor(lang, route)),
      alternates: { ...Object.fromEntries(INDEXED_LANGS.map((l) => [l, abs(pathFor(l, route))])), "x-default": abs(pathFor(DEFAULT_LANG, route)) },
    });
  }
  if (lang === DEFAULT_LANG) for (const p of OTHER_PAGES) out.push({ url: abs(p) });
  // the Hindi complaint how-tos (src/help): the front page, and each page whose video is on YouTube (the rest are noindex)
  if (lang === HELP_LANG) for (const url of [helpUrl(), ...indexableVideos().map((v) => helpUrl(v.slug))]) out.push({ url });

  for (const col of ALL) {
    const ctx = contextAt(col, now);
    const live = releasesOn(col, ctx.content, ctx.day).filter((r) => isIndexed(r.lang));
    for (const r of live.filter((x) => x.lang === lang)) {
      // the page in every language it is live in, so a search engine reads them as one page
      const same = live.filter((x) => x.page.id === r.page.id);
      out.push({
        url: `${SITE}${r.path}`,
        lastModified: lastModified(ctx, r),
        ...(same.length > 1
          ? { alternates: { ...Object.fromEntries(same.map((x) => [x.lang, `${SITE}${x.path}`])), "x-default": `${SITE}${same.find((x) => x.lang === DEFAULT_LANG)?.path ?? r.path}` } }
          : {}),
      });
    }
  }
  return out;
}

/** The files of the sitemap, in order: `en`, `hi`, … and `hi-2` when a language is long. Empty languages have none. */
export function sitemapFiles(now: Date = guideNow()): { name: string; lang: Lang; entries: SitemapEntry[] }[] {
  return INDEXED_LANGS.flatMap((lang) => {
    const all = entriesForLang(lang, now);
    const parts = Math.ceil(all.length / MAX_URLS);
    return Array.from({ length: parts }, (_, i) => ({ name: i === 0 ? lang : `${lang}-${i + 1}`, lang, entries: all.slice(i * MAX_URLS, (i + 1) * MAX_URLS) }));
  });
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const day = (d: string | Date) => (typeof d === "string" ? d : d.toISOString()).slice(0, 10);

/** One language's file, in the sitemap protocol with xhtml:link alternates. */
export function urlsetXml(entries: SitemapEntry[]): string {
  const body = entries
    .map((e) => {
      const links = e.alternates ? Object.entries(e.alternates).map(([hl, href]) => `<xhtml:link rel="alternate" hreflang="${esc(hl)}" href="${esc(href)}"/>`).join("") : "";
      return `<url><loc>${esc(e.url)}</loc>${e.lastModified ? `<lastmod>${day(e.lastModified)}</lastmod>` : ""}${links}</url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;
}

/** The index: one line per file. */
export function indexXml(files: { name: string; entries: SitemapEntry[] }[]): string {
  const body = files
    .map((f) => {
      const newest = f.entries.map((e) => (e.lastModified ? day(e.lastModified) : "")).filter(Boolean).sort().pop();
      return `<sitemap><loc>${SITE}/sitemaps/${f.name}.xml</loc>${newest ? `<lastmod>${newest}</lastmod>` : ""}</sitemap>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}
