/**
 * The guide pages' head hreflang agrees with the sitemap: `x-default` is the English page only while
 * that page is live in English; before its English day it is the page itself (an x-default pointing at
 * a page not yet released answers 404 to a search engine). Checked weekly over the next year of releases.
 * (On 11 Dec 2026 no page in the calendar goes live before its English day, so today this guards the rule
 * for the future rather than a live fault.)
 *
 *   cd mdg-landing && npm run check:hreflang
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { ALL } from "../src/guides/collections.ts";
import { contextAt, loadContent, releasesOn } from "../src/guides/model.ts";
import { guideMetadata } from "../src/guides/route.tsx";
import { DEFAULT_LANG, isIndexed } from "../src/i18n/languages.ts";

const DAY = 86_400_000;
const start = Date.now();

describe("guide x-default", () => {
  it("is the English page when it is live in English, else the page itself, as in the sitemap", () => {
    let checked = 0;
    let beforeEnglish = 0;
    for (let offset = 0; offset <= 364; offset += 7) {
      const now = new Date(start + offset * DAY);
      process.env.GUIDE_FAKE_NOW = now.toISOString();
      for (const col of ALL) {
        const ctx = contextAt(col, now);
        const live = releasesOn(col, loadContent(col), ctx.day).filter((r) => isIndexed(r.lang));
        for (const r of live) {
          const same = live.filter((x) => x.page.id === r.page.id);
          const langs = guideMetadata(col, r).alternates?.languages as Record<string, string> | undefined;
          if (same.length < 2) continue;
          assert.ok(langs, `${r.path} is live in ${same.length} languages but has no hreflang`);
          const english = same.find((x) => x.lang === DEFAULT_LANG);
          assert.equal(langs["x-default"], english ? english.path : r.path, `${r.path} on +${offset} days`);
          if (!english) beforeEnglish += 1;
          checked += 1;
        }
      }
    }
    delete process.env.GUIDE_FAKE_NOW;
    assert.ok(checked > 0, "no page with twins was found");
    console.log(`  ${checked} page-days checked, ${beforeEnglish} of them live before their English day`);
  });
});
