/**
 * The site's proxy (what Next.js 16 calls middleware): the small amount of
 * per-request logic that cannot be decided when a page is built.
 *
 * 1. Language. `/`, `/register`, `/grievance`, `/grievances`, `/khata-kavach`, `/new-pump`,
 *    `/new-pump/questions` and the
 *    company pages (`/about`, `/contact`, `/pricing`, `/terms`, `/refund-policy`,
 *    `/shipping`) are English, `/hi…` is Hindi, `/or…` is Odia and so on for every language in src/i18n/languages.ts; a `?lang=` choice,
 *    the `mdg_lang` cookie or the browser's language can send a visitor of an English
 *    address to its twin (src/routing/site.ts). The matcher below must name every
 *    prefix, because Next reads it as literal text: `npm run lang:check` fails when a
 *    language is missing from it.
 * 2. The guide pages: the MDG guides (/guides/, /tools/), the Khata Kavach
 *    pages (/khata-kavach/…) and the Petrol pump guide (/petrol-pump/…). Each
 *    set goes live a few pages a day on its own calendar (guide/schedule.ts,
 *    kk-guide/schedule.ts, pump-guide/schedule.ts); a page whose day has
 *    not come is a real 404, and guide addresses keep their trailing slash
 *    (src/routing/guides.ts).
 * 3. The film pages (/film, /film/short). They hand the page the visitor's
 *    place in a short-lived cookie and pick the Hindi or English file; the
 *    pages themselves are static files generated into public/film.
 *
 * 4. One address each. /film, /film/short and /privacy are served at one
 *    address; the same address with a trailing slash is sent to it.
 *
 * 5. The video pages (/videos, /videos/<slug>): the explainers that used to
 *    live on the guide site. Built into public/videos in Hindi and English;
 *    this picks the file (the same language rules as the film pages), turns an
 *    address that is no video into a real 404, and sends the trailing-slash form
 *    to the one address.
 *
 * 6. The help pages (/hi/help/, /hi/help/<slug>/): Hindi complaint how-tos. Like the
 *    guides they keep their trailing slash; the form without one is sent to it.
 *
 * Nothing else runs through here, and every page works the same with no cookie
 * at all.
 */
import { NextResponse, type NextRequest } from "next/server";
import { langCookie } from "./src/i18n/lang.ts";
import { filmFile, filmLang, geoCookie, isFilmPath } from "./src/routing/film.ts";
import { isVideosPath, videoSlugOf, videosFile, videosLang } from "./src/routing/videos.ts";
import { guideNow } from "./src/guides/clock.ts";
import { guideGate, isGuidePath } from "./src/routing/guides.ts";
import { isHelpPath } from "./src/routing/help.ts";
import { langRedirect, siteRoute } from "./src/routing/site.ts";

// Only the paths that need it. The matcher also takes the trailing-slash form
// of each path. A request for any other page never reaches this file.
export const config = {
  matcher: [
    "/",
    "/register",
    "/grievance",
    "/grievances",
    "/khata-kavach",
    "/new-pump",
    "/new-pump/questions",
    "/about",
    "/contact",
    "/pricing",
    "/terms",
    "/refund-policy",
    "/shipping",
    "/film",
    "/film/short",
    "/privacy",
    // the video pages: the library and one address per explainer
    "/videos",
    "/videos/:slug",
    "/guides",
    "/guides/:path*",
    "/:lang(hi|bn|mr|te|ta|gu|ur|kn|or|ml|pa)/guides",
    "/:lang(hi|bn|mr|te|ta|gu|ur|kn|or|ml|pa)/guides/:path*",
    "/tools/:path*",
    "/:lang(hi|bn|mr|te|ta|gu|ur|kn|or|ml|pa)/tools/:path*",
    // the Khata Kavach pages below the product page (one or more parts after it)
    "/khata-kavach/:path+",
    "/:lang(hi|bn|mr|te|ta|gu|ur|kn|or|ml|pa)/khata-kavach/:path+",
    // the Petrol pump guide: its front door and every page below it
    "/petrol-pump",
    "/petrol-pump/:path*",
    "/:lang(hi|bn|mr|te|ta|gu|ur|kn|or|ml|pa)/petrol-pump",
    "/:lang(hi|bn|mr|te|ta|gu|ur|kn|or|ml|pa)/petrol-pump/:path*",
    // the Hindi complaint how-to pages: the front page and one address per video
    "/hi/help",
    "/hi/help/:slug",
    // a ?lang= on an address of another language is a choice too
    { source: "/:lang(hi|bn|mr|te|ta|gu|ur|kn|or|ml|pa)/:path*", has: [{ type: "query", key: "lang" }] },
    { source: "/:lang(hi|bn|mr|te|ta|gu|ur|kn|or|ml|pa)", has: [{ type: "query", key: "lang" }] },
  ],
};

/** A real 404 in the site's own design: a rewrite to an address nothing serves. */
function notFound(request: NextRequest): NextResponse {
  return NextResponse.rewrite(new URL("/_not-live", request.url), { status: 404 });
}

export function proxy(request: NextRequest): NextResponse {
  const raw = new URL(request.url);
  const pathname = raw.pathname;

  // ── The guides ────────────────────────────────────────────────────────
  if (isGuidePath(pathname)) {
    const gate = guideGate(pathname, raw.search, guideNow());
    if (gate.kind === "redirect") return NextResponse.redirect(new URL(gate.to, request.url), 308);
    if (gate.kind === "notFound") return notFound(request);
    return NextResponse.next();
  }

  // ── The help pages: one address each, with the trailing slash ─────────
  if (isHelpPath(pathname)) {
    if (!pathname.endsWith("/")) return NextResponse.redirect(new URL(`${pathname}/${raw.search}`, request.url), 308);
    return NextResponse.next();
  }

  // ── A trailing slash on the film pages and the privacy page ───────────
  // (they have no slash form; the guides, above, are the opposite)
  if (pathname.length > 1 && pathname.endsWith("/") && (isFilmPath(pathname) || pathname === "/privacy/")) {
    return NextResponse.redirect(new URL(pathname.replace(/\/+$/, "") + raw.search, request.url), 308);
  }
  if (pathname === "/privacy") return NextResponse.next();

  // ── The film pages ────────────────────────────────────────────────────
  if (isFilmPath(pathname)) {
    const { lang, asked } = filmLang(raw, request.headers.get("cookie"));
    const headers = new Headers();
    const geo = geoCookie(request.headers);
    if (geo) headers.append("set-cookie", geo);
    if (asked) headers.append("set-cookie", langCookie(lang));
    return NextResponse.rewrite(new URL(filmFile(pathname, lang) + raw.search, request.url), { headers });
  }

  // ── The video pages ───────────────────────────────────────────────────
  if (isVideosPath(pathname)) {
    if (pathname.length > 1 && pathname.endsWith("/")) {
      return NextResponse.redirect(new URL(pathname.replace(/\/+$/, "") + raw.search, request.url), 308);
    }
    const slug = videoSlugOf(pathname);
    if (slug === null) return notFound(request);
    const { lang, asked } = videosLang(raw, request.headers.get("cookie"));
    const headers = new Headers();
    if (asked) headers.append("set-cookie", langCookie(lang));
    return NextResponse.rewrite(new URL(videosFile(slug, lang) + raw.search, request.url), { headers });
  }

  // ── The site's own pages: which language ──────────────────────────────
  if (siteRoute(pathname)) {
    // a trailing slash is not part of these addresses
    if (pathname.length > 1 && pathname.endsWith("/")) {
      return NextResponse.redirect(new URL(pathname.replace(/\/+$/, "") + raw.search, request.url), 308);
    }
    const redirect = langRedirect(raw, request.headers.get("cookie"), request.headers.get("accept-language"));
    if (redirect) {
      const res = NextResponse.redirect(new URL(redirect.location, request.url), 307);
      if (redirect.cookie) res.headers.append("set-cookie", langCookie(redirect.cookie));
      // the answer depends on who asks, so no shared cache may keep it
      res.headers.set("cache-control", "private, no-store");
      res.headers.set("vary", "Accept-Language, Cookie");
      return res;
    }
  }
  return NextResponse.next();
}
