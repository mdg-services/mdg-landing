import { indexXml, sitemapFiles } from "@/seo/sitemap";

/**
 * /sitemap.xml: the index of the per-language sitemaps (/sitemaps/en.xml, /sitemaps/hi.xml, …).
 *
 * Built fresh on every request. With `revalidate = 3600` the sitemap worked under `next start` but
 * never refreshed on Vercel: the CDN kept answering with the copy made at deploy time (on 22 Oct 2026
 * it still listed 20 Oct's pages, 20 live guide pages missing). Crawlers ask for it a few times a
 * day, so the cost is nothing. Each language's file lists the guide pages that are live today
 * (India time); each list grows by itself with no deploy.
 */
export const dynamic = "force-dynamic";

export function GET(): Response {
  return new Response(indexXml(sitemapFiles()), { headers: { "content-type": "application/xml; charset=utf-8" } });
}
