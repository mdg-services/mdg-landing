/**
 * The language menu's rules, as tests: which languages it lists for a page, in
 * which order, where each entry leads, what a reader typing reaches, and where
 * the popup is placed. The component only draws what src/components/languageMenu.ts
 * decides.
 * Run: npm run check:menu
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LANGS, pathFor, type SiteRoute, type Versions } from "../src/i18n/lang.ts";
import { statusOf, type Lang } from "../src/i18n/languages.ts";
import { buildMenu, hrefFor, matchTyped, placePopup } from "../src/components/languageMenu.ts";

/** Every language is reachable: the menu's own rule, taken out of the picture. */
const all = () => true;
/** Only these are reachable. */
const only =
  (...codes: Lang[]) =>
  (c: Lang) =>
    codes.includes(c);
const codes = (items: { code: Lang }[]) => items.map((i) => i.code);
/** A site page in EVERY registered language (the site's own `versionsOf` leaves out the staged ones). */
const versionsOf = (route: SiteRoute): Versions => Object.fromEntries(LANGS.map((l) => [l, pathFor(l, route)])) as Versions;

// a guide page that exists in English, Hindi and Odia
const guide = { en: "/guides/density/", hi: "/hi/guides/density/", or: "/or/guides/density/" };

describe("which languages the menu lists", () => {
  it("lists this page's twins only, the current one marked", () => {
    const m = buildMenu("hi", guide, all)!;
    assert.deepEqual(codes(m.twins), ["en", "hi", "or"]);
    assert.deepEqual(m.twins.map((i) => i.current), [false, true, false]);
    assert.equal(m.twins.find((i) => i.current)!.code, "hi");
  });

  it("keeps the owner's display order whatever order the page lists its versions in", () => {
    const scrambled = { pa: "/pa/about", ur: "/ur/about", or: "/or/about", en: "/about", bn: "/bn/about", hi: "/hi/about", ml: "/ml/about" };
    const m = buildMenu("en", scrambled, all)!;
    assert.deepEqual(codes(m.twins), ["en", "hi", "bn", "ur", "or", "ml", "pa"]);
    assert.deepEqual(codes(m.twins), LANGS.filter((l) => l in scrambled));
  });

  it("offers the languages the page does not exist in as home pages, under their own group", () => {
    const m = buildMenu("en", guide, only("en", "hi", "or", "bn", "ur"))!;
    assert.deepEqual(codes(m.twins), ["en", "hi", "or"]);
    assert.deepEqual(codes(m.others), ["bn", "ur"]);
    assert.equal(m.others[0].href, "/bn");
    assert.equal(m.others[1].href, "/ur");
    // no language is in both groups, and none is lost
    assert.equal(new Set([...codes(m.twins), ...codes(m.others)]).size, 5);
  });

  it("sends the English fallback to the home page as a choice", () => {
    const m = buildMenu("hi", { hi: "/hi/guides/density/" }, only("en", "hi", "or"))!;
    assert.deepEqual(codes(m.others), ["en", "or"]);
    assert.equal(m.others[0].href, "/?lang=en");
    assert.equal(m.others[1].href, "/or");
  });

  it("never lists a language that is staged", () => {
    // a page that exists in every language: the menu still leaves the unreachable ones out
    const everywhere = versionsOf("/about");
    const m = buildMenu("en", everywhere, only("en", "hi", "or"))!;
    assert.deepEqual(codes(m.twins), ["en", "hi", "or"]);
    assert.deepEqual(m.others, []);
    // and with no language in the way of the real rule: nothing the site calls staged shows up
    const real = buildMenu("en", everywhere)!;
    for (const i of [...real.twins, ...real.others]) {
      assert.notEqual(statusOf(i.code), "staged", `${i.code} is staged and must not be offered`);
    }
    // a staged language in `versions` is ignored too, in both groups
    const withStaged = buildMenu("en", { en: "/about", bn: "/bn/about" }, only("en", "hi"))!;
    assert.deepEqual(codes(withStaged.twins), ["en"]);
    assert.deepEqual(codes(withStaged.others), ["hi"]);
  });

  it("renders nothing when the page's own language is the only one there is", () => {
    assert.equal(buildMenu("en", { en: "/about" }, only("en")), null);
    assert.equal(buildMenu("en", { en: "/about", hi: "/hi/about" }, only("en")), null);
    // one more language to reach (a home page) is enough to show it
    assert.notEqual(buildMenu("en", { en: "/guides/x/" }, only("en", "hi")), null);
  });

  it("describes each entry in its own words", () => {
    const m = buildMenu("en", versionsOf("/about"), all)!;
    const ur = m.twins.find((i) => i.code === "ur")!;
    assert.equal(ur.native, "اردو");
    assert.equal(ur.english, "Urdu");
    assert.equal(ur.dir, "rtl");
    assert.equal(ur.bcp47, "ur-IN");
    const en = m.twins.find((i) => i.code === "en")!;
    assert.equal(en.native, "English");
    assert.equal(en.dir, "ltr");
    assert.equal(m.twins.filter((i) => i.dir === "rtl").length, 1);
    // a tooltip on the entries that lead somewhere else, none on the page's own
    assert.equal(en.title, undefined);
    assert.ok(m.twins.find((i) => i.code === "hi")!.title);
  });
});

describe("where an entry leads", () => {
  it("puts ?lang=en on the English link of a site page", () => {
    const m = buildMenu("hi", versionsOf("/about"), all)!;
    assert.equal(m.twins.find((i) => i.code === "en")!.href, "/about?lang=en");
    assert.equal(m.twins.find((i) => i.code === "or")!.href, "/or/about");
    // the home page too
    const home = buildMenu("hi", versionsOf(""), all)!;
    assert.equal(home.twins.find((i) => i.code === "en")!.href, "/?lang=en");
    assert.equal(home.twins.find((i) => i.code === "hi")!.href, "/hi");
  });

  it("leaves the English link of a guide page as it is", () => {
    const m = buildMenu("hi", guide, all)!;
    assert.equal(m.twins.find((i) => i.code === "en")!.href, "/guides/density/");
    assert.equal(m.twins.find((i) => i.code === "or")!.href, "/or/guides/density/");
  });

  it("leaves the page's own entry on the clean address, never a choice", () => {
    const en = buildMenu("en", versionsOf("/about"), all)!;
    assert.equal(en.twins.find((i) => i.current)!.href, "/about");
    const hi = buildMenu("hi", versionsOf("/about"), all)!;
    assert.equal(hi.twins.find((i) => i.current)!.href, "/hi/about");
  });

  it("only English gets the query, and a query or a hash already there is kept", () => {
    assert.equal(hrefFor("en", "/pricing"), "/pricing?lang=en");
    assert.equal(hrefFor("en", "/new-pump/questions"), "/new-pump/questions?lang=en");
    assert.equal(hrefFor("hi", "/hi/pricing"), "/hi/pricing");
    assert.equal(hrefFor("or", "/or"), "/or");
    assert.equal(hrefFor("en", "/guides/density/"), "/guides/density/");
    assert.equal(hrefFor("en", "/about#team"), "/about?lang=en#team");
    assert.equal(hrefFor("en", "/about?ref=nav"), "/about?ref=nav&lang=en");
  });
});

describe("typing in the list", () => {
  const items = buildMenu("en", versionsOf("/about"), all)!.twins; // en hi bn mr te ta gu ur kn or ml pa
  const at = (code: Lang) => items.findIndex((i) => i.code === code);

  it("jumps to the name that starts with the letter, in English or in its own script", () => {
    assert.equal(matchTyped(items, "h", at("en")), at("hi"));
    assert.equal(matchTyped(items, "U", at("en")), at("ur")); // case does not matter
    assert.equal(matchTyped(items, "ह", at("en")), at("hi"));
    assert.equal(matchTyped(items, "ଓ", at("en")), at("or"));
    assert.equal(matchTyped(items, "ا", at("en")), at("ur"));
  });

  it("moves to the next match when the same letter is pressed again, and wraps round", () => {
    // Marathi, Malayalam start with M; Telugu, Tamil with T; Punjabi with P
    assert.equal(matchTyped(items, "m", at("en")), at("mr"));
    assert.equal(matchTyped(items, "m", at("mr")), at("ml"));
    assert.equal(matchTyped(items, "mm", at("mr")), at("ml"));
    assert.equal(matchTyped(items, "m", at("ml")), at("mr"));
    assert.equal(matchTyped(items, "t", at("te")), at("ta"));
    assert.equal(matchTyped(items, "p", at("pa")), at("pa")); // the only one: stays
  });

  it("keeps the entry it is on while a longer word still fits it, and moves on when it does not", () => {
    assert.equal(matchTyped(items, "ma", at("mr")), at("mr"));
    assert.equal(matchTyped(items, "mal", at("mr")), at("ml"));
    assert.equal(matchTyped(items, "gu", at("en")), at("gu"));
    assert.equal(matchTyped(items, "be", at("en")), at("bn"));
  });

  it("answers -1 when nothing matches, or nothing was typed", () => {
    assert.equal(matchTyped(items, "z", 0), -1);
    assert.equal(matchTyped(items, "", 0), -1);
    assert.equal(matchTyped([], "e", 0), -1);
  });
});

describe("where the popup goes", () => {
  const screen = { left: 0, top: 0, right: 1280, bottom: 800 };
  const base = { width: 220, height: 560, rtl: false, capHeight: 560, bounds: screen };

  it("lines up with the button's right edge in a left-to-right page, and with its left edge in a right-to-left one", () => {
    const a = { left: 1000, top: 12, right: 1130, bottom: 52 };
    const ltr = placePopup({ ...base, anchor: a });
    // popup spans 910..1130: its start is 90 px before the button's start
    assert.equal(ltr.inlineStart, 1130 - 220 - 1000);
    const rtl = placePopup({ ...base, anchor: a, rtl: true });
    // popup spans 1000..1220: its start (the right edge) is 90 px beyond the button's start (also its right edge)
    assert.equal(rtl.inlineStart, 1130 - 1220);
  });

  it("flips to the other edge when the first would leave the screen", () => {
    // a button at the left edge of a phone (the menu in the burger panel)
    const phone = { left: 0, top: 0, right: 375, bottom: 667 };
    const a = { left: 24, top: 500, right: 154, bottom: 544 };
    const p = placePopup({ ...base, anchor: a, bounds: phone, capHeight: 400 });
    // end-aligned would start at 154 - 220 = -66 (off screen); start-aligned starts at 24
    assert.equal(p.inlineStart, 0);
    // the same button in a right-to-left page: end-aligned = its left edge, 24..244, fits
    const r = placePopup({ ...base, anchor: a, bounds: phone, rtl: true, capHeight: 400 });
    assert.equal(r.inlineStart, 154 - 244);
  });

  it("is pushed back inside when neither edge fits, and never wider than the screen minus 16 px", () => {
    const narrow = { left: 0, top: 0, right: 320, bottom: 600 };
    const a = { left: 100, top: 10, right: 180, bottom: 50 };
    const p = placePopup({ ...base, anchor: a, bounds: narrow, width: 300, height: 300, capHeight: 300 });
    // 300 wide in 320: at most 8 px from each side
    assert.equal(p.maxWidth, 304);
    assert.equal(p.inlineStart, 8 - 100);
  });

  it("opens below, never taller than the cap, and above when that is where the room is", () => {
    const low = { left: 20, top: 600, right: 150, bottom: 640 };
    const below = placePopup({ ...base, anchor: { left: 20, top: 12, right: 150, bottom: 52 }, capHeight: 560 });
    assert.equal(below.side, "below");
    assert.equal(below.maxHeight, 560);
    const above = placePopup({ ...base, anchor: low, capHeight: 400, height: 400 });
    assert.equal(above.side, "above");
    assert.equal(above.maxHeight, 400);
    // short screen: the list shrinks to the room and scrolls inside
    const tight = placePopup({ ...base, anchor: { left: 20, top: 12, right: 150, bottom: 52 }, bounds: { ...screen, bottom: 300 }, capHeight: 210, height: 560 });
    assert.equal(tight.side, "below");
    assert.equal(tight.maxHeight, 210);
    const tiny = placePopup({ ...base, anchor: { left: 20, top: 12, right: 150, bottom: 52 }, bounds: { ...screen, bottom: 200 }, capHeight: 140, height: 560 });
    assert.equal(tiny.maxHeight, 134); // 200 - 52 - 6 - 8
  });

  it("stays inside a clipping ancestor: opens upward from the bottom of a panel that cuts off what overflows", () => {
    // the phone menu panel: 0..700, the button is the last thing in it
    const panel = { left: 0, top: 64, right: 375, bottom: 700 };
    const a = { left: 24, top: 640, right: 154, bottom: 684 };
    const p = placePopup({ ...base, anchor: a, bounds: panel, capHeight: 467, height: 560 });
    assert.equal(p.side, "above");
    assert.equal(p.maxHeight, 467);
  });
});
