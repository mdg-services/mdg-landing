import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Enter } from "../lib/enter";
import JsonLd from "../seo/JsonLd";
import ToolScript from "./ToolScript";
import ShuruaatBlock from "../components/ShuruaatBlock";
import { guideSource } from "../routing/funnel";
import {
  buildPageModel,
  longDate,
  outline,
  renderBody,
  renderInline,
  structuredData,
  target,
  toolScript,
  type AnyRelease,
  type Card,
  type Ctx,
  type Lang,
  type PageModel,
} from "./model";
import { EMAIL, OFFICIAL } from "../../guide/copy.ts";
import { LANGS, LANGUAGES, homeHref, type Versions } from "../i18n/lang";
import { guideNav } from "./nav";

/** The jump-link list on a page with several sections. */
const ON_THIS_PAGE: Record<Lang, string> = {
  en: "On this page",
  hi: "इस पेज पर",
  bn: "এই পেজে",
  mr: "या पानावर",
  te: "ఈ పేజీలో",
  ta: "இந்தப் பக்கத்தில்",
  gu: "આ પાના પર",
  ur: "اس صفحے پر",
  kn: "ಈ ಪುಟದಲ್ಲಿ",
  or: "ଏହି ପୃଷ୍ଠାରେ",
  ml: "ഈ പേജിൽ",
  pa: "ਇਸ ਪੰਨੇ ਉੱਤੇ",
};

/** Four or more sections: worth a row of jump links. */
const TOC_FROM = 4;

/**
 * The body split before its second ## heading, so a block can sit after the
 * first section. A body with fewer than two headings is not split: the block
 * then follows the whole body.
 */
function splitAfterFirstSection(html: string): [string, string] {
  const starts = [...html.matchAll(/<h2[\s>]/g)].map((m) => m.index);
  if (starts.length < 2) return [html, ""];
  return [html.slice(0, starts[1]), html.slice(starts[1])];
}

/**
 * One page of the guides, drawn in the site's own design: its navbar and
 * footer, a dark band with the breadcrumb, the title and the short answer, a
 * calm reading column on the paper background, and the notice and disclaimer
 * kept in view but quiet.
 *
 * It is a server component. The only script on it is the tool's own, on a tool
 * page (`ToolScript`). Its styles are the `.guide-*` rules in index.css.
 */
export default function GuidePage({ ctx, release }: { ctx: Ctx; release: AnyRelease }) {
  const m = buildPageModel(ctx, release);
  const { page, lang, c } = m;
  const { col } = ctx;
  const t = col.ui[lang];
  const look = col.look;
  const cta = col.cta(lang, page);
  /** A full stop in the page's own script */
  const stop = LANGUAGES[lang].stop;
  // The switch offers every language this page is live in; for a language it has no version in, nothing:
  // a tap never lands on a page that is not there. (Where the page has no other version at all, the
  // switch falls back to each language's guides front door, so a reader can still change language.)
  const versions: Versions = { [lang]: release.path, ...Object.fromEntries(m.versions.map((v) => [v.lang, v.href])) };
  if (!m.versions.length) {
    for (const l of LANGS) {
      if (l === lang) continue;
      const hub = target(ctx, "hub", l);
      versions[l] = hub && hub.lang === l ? hub.href : homeHref(l);
    }
  }
  const body = renderBody(ctx, lang, c.body);
  const answer = c.answer ? renderInline(ctx, lang, c.answer) : "";
  const script = toolScript(col, page, lang);
  const disclaimer = col.disclaimer[lang];
  // "MDG 2024" stays on one line in the heading; a break inside it reads as two things
  const h1 = c.title.replace(/MDG 2024/g, "MDG\u00a02024");
  const sections = page.id === "hub" ? [] : outline(c.body);
  // A card is shown once: the hub lists the topics and tools, so the related list skips them
  const shown = new Set(m.children.flatMap((g) => g.cards.map((card) => card.href)));
  const related = m.related.filter((card) => !shown.has(card.href));
  const cross = col.crossLinks(page, lang);
  const groups = m.children.map((group) => (
    <section key={group.heading} className="guide-section">
      <h2 className="guide-h2">{group.heading}</h2>
      <CardGrid cards={group.cards} t={t} hover={look.cardHover} />
    </section>
  ));
  // the hub is a front page: its topic cards come first, the explanation after
  const hubFirst = page.id === "hub";
  // Kavach Shuruaat (ADR 0059 §6): a card on each front door; on every other page a strip after the
  // first section (Petrol pump guide), a box near the end (MDG guides, tools, density) or one line
  // (Khata Kavach). Never on the disclaimer. Each names its page, and inside a guide it is an advertisement.
  const from = guideSource(col.key, page.id, page.type);
  const shuruaat = page.type === "Legal" ? null : hubFirst ? "card" : col.key === "pump" ? "strip" : col.key === "mdg" ? "box" : "line";
  const [bodyHead, bodyRest] = shuruaat === "strip" ? splitAfterFirstSection(body) : [body, ""];

  return (
    <div className={col.themeClass ? `${look.root} ${col.themeClass}` : look.root}>
      <JsonLd data={structuredData(ctx, m)} />
      <Navbar versions={versions} current={col.nav} {...guideNav(col, lang)} />

      <main>
        {/* hero band: breadcrumb, title, short answer */}
        <section className={look.hero}>
          <div aria-hidden className="absolute inset-0 bg-grid-dark opacity-40" />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-20 h-[22rem] w-[22rem] rounded-full sm:h-[26rem] sm:w-[26rem]"
            style={{ background: look.heroGlow }}
          />
          <div className="wrap-narrow relative py-12 sm:py-14 md:py-16">
            <Enter>
              <nav aria-label={LANGUAGES[lang].breadcrumb} className="eyebrow-light guide-label">
                <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {m.crumbs.slice(0, -1).map((b, i) => (
                    <li key={b.href} className="flex items-center gap-2.5">
                      {i > 0 && (
                        <span aria-hidden className="text-white/30">
                          /
                        </span>
                      )}
                      {/* padded for a thumb, with the padding taken back so the line does not grow */}
                      <a href={b.href} className="-my-1.5 inline-block py-1.5 transition-colors hover:text-white">
                        {b.name}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </Enter>
            <Enter delay={0.06}>
              <h1 className="mt-5 text-balance text-display text-white" style={{ fontSize: "clamp(30px, 4.6vw, 52px)" }}>
                {h1}
              </h1>
            </Enter>
            {answer && (
              <Enter delay={0.12}>
                <div className="mt-7 rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur sm:p-6">
                  <p className="eyebrow-light guide-label">{t.shortAnswer}</p>
                  <p
                    className={`guide-answer mt-3 text-[16px] leading-[1.65] ${look.answerText} sm:text-[17px]`}
                    dangerouslySetInnerHTML={{ __html: answer }}
                  />
                </div>
              </Enter>
            )}
          </div>
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
        </section>

        {/* the notice: a slim strip, always in view */}
        <div className="border-b border-ink-hairline bg-paper-warm">
          <p className="guide-notice wrap-narrow py-3 text-[13px] leading-[1.6] text-ink-muted">{col.notice[lang]}</p>
        </div>

        {/* the reading column */}
        <article className="wrap-narrow pb-16 pt-8 sm:pb-20 sm:pt-10">
          <p className="guide-checked guide-label mb-8 font-mono text-[12px] leading-[1.6] text-ink-muted">
            {t.checked} {longDate(c.updated, lang)}
            {stop} {t.published} {longDate(m.published, lang)}
            {stop}
          </p>

          {sections.length >= TOC_FROM && (
            <nav aria-label={ON_THIS_PAGE[lang]} className="guide-toc">
              <p className="eyebrow guide-label">{ON_THIS_PAGE[lang]}</p>
              <ul>
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`}>{sec.text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* the groups bring their own top margin (mt-14); pull back 1.5rem of it so the gap under the checked line matches the other pages */}
          {hubFirst && <div className="-mt-6">{groups}</div>}
          {shuruaat === "card" && <ShuruaatBlock lang={lang} from={from} variant="card" ad className="mt-14" />}

          <div className={hubFirst ? "guide-prose mt-14" : "guide-prose"} dangerouslySetInnerHTML={{ __html: bodyHead }} />
          {shuruaat === "strip" && <ShuruaatBlock lang={lang} from={from} variant="strip" ad className="mb-14 mt-10" />}
          {bodyRest && <div className="guide-prose" dangerouslySetInnerHTML={{ __html: bodyRest }} />}
          {script && <ToolScript code={script} />}

          {page.id === "disclaimer" && (
            <div className="guide-prose">
              {disclaimer.map(([h, x]) => (
                <section key={h}>
                  <h2>{h}</h2>
                  <p>{x}</p>
                </section>
              ))}
            </div>
          )}

          {(m.videos.length > 0 || m.youtube) && (
            <section className="guide-section">
              <h2 className="guide-h2">{t.watch}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {m.videos.map((v) => (
                  <a key={v.href} href={v.href} rel="noopener" className="guide-card group">
                    <span className="eyebrow guide-label">{t.video} · 1 min</span>
                    <strong className={`mt-3 block font-display text-[17px] font-semibold leading-snug text-ink ${look.cardHover}`}>
                      {v.title}
                    </strong>
                  </a>
                ))}
                {/* the same topic as a video on our YouTube channel ("YouTube" is the brand name, so the same in every language) */}
                {m.youtube && (
                  <a href={m.youtube.href} target="_blank" rel="noopener" className="guide-card group">
                    <span className="eyebrow guide-label">YouTube · {t.video}</span>
                    <strong className={`mt-3 block font-display text-[17px] font-semibold leading-snug text-ink ${look.cardHover}`}>
                      {m.youtube.title}
                    </strong>
                  </a>
                )}
              </div>
            </section>
          )}

          {!hubFirst && groups}

          {c.faq && c.faq.length > 0 && (
            <section className="guide-section">
              <h2 className="guide-h2">{t.faq}</h2>
              <div className="border-b border-ink-hairline">
                {c.faq.map((f, i) => (
                  <details key={f.q} className="guide-faq">
                    <summary>
                      <span className={`num text-[15px] font-semibold ${look.faqNumber}`}>{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className="font-display text-[17px] font-semibold leading-snug text-ink md:text-[19px]"
                        dangerouslySetInnerHTML={{ __html: renderInline(ctx, lang, f.q) }}
                      />
                      <span aria-hidden className="guide-faq-plus">
                        <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                          <path d="M9 2.5v13M2.5 9h13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      </span>
                    </summary>
                    <p className="guide-faq-a" dangerouslySetInnerHTML={{ __html: renderInline(ctx, lang, f.a) }} />
                  </details>
                ))}
              </div>
            </section>
          )}

          {col.officialBox && (
            <p className="mt-12 rounded-2xl border border-ink-hairline bg-white p-4 text-[15px] leading-[1.6] text-ink-soft">
              <b className="font-semibold text-ink">{t.officialTitle}:</b>{" "}
              <a href={OFFICIAL.bpcl} rel="noopener" target="_blank" className="guide-link">
                {t.officialBpcl}
              </a>{" "}
              ({t.officialAlso}).
            </p>
          )}

          {shuruaat === "box" && <ShuruaatBlock lang={lang} from={from} variant="box" ad className="mt-12" />}
          {shuruaat === "line" && <ShuruaatBlock lang={lang} from={from} variant="line" ad className="mt-12" />}

          {related.length > 0 && (
            <section className="guide-section">
              <h2 className="guide-h2">{t.related}</h2>
              <CardGrid cards={related} t={t} hover={look.cardHover} />
            </section>
          )}

          {/* a few links into another guide, on the pages readers and crawlers visit most */}
          {cross && (
            <section className="guide-section">
              <h2 className="guide-h2">{cross.heading}</h2>
              <CardGrid cards={cross.cards} t={t} hover={look.cardHover} />
            </section>
          )}

          {/* the one sales line, and it says it is an advertisement */}
          <section
            aria-labelledby="guide-ad"
            className={look.ctaBox}
          >
            <div aria-hidden className="absolute inset-0 bg-grid-dark opacity-30" />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-[18rem] w-[18rem] rounded-full"
              style={{ background: look.ctaGlow }}
            />
            <div className="relative">
              <h2 id="guide-ad" className={look.ctaTitle}>
                {cta.title}
              </h2>
              <p className={look.ctaText}>{cta.text}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href={cta.primary.href} rel={cta.primary.rel} className={look.ctaPrimary}>
                  {cta.primary.label}
                </a>
                <a href={cta.secondary.href} className={look.ctaSecondary}>
                  {cta.secondary.label}
                </a>
              </div>
            </div>
          </section>
        </article>

        {/* the small print: the full disclaimer, the topic links, who publishes and how to report an error */}
        <section aria-label={t.disclaimerLink} className="border-t border-ink-hairline bg-paper-warm">
          <div className="guide-small wrap-narrow py-8 text-[12.5px] leading-[1.65] text-ink-muted">
            {page.id !== "disclaimer" && (
              <>
                {disclaimer.map(([h, x]) => (
                  <p key={h} className="mb-2.5">
                    <b className="font-semibold text-ink-soft">{h}.</b> {x}
                  </p>
                ))}
                {m.disclaimerHref && (
                  <p className="mt-3">
                    <a href={m.disclaimerHref} className="guide-link tap-pad">
                      {t.disclaimerLink}
                    </a>
                  </p>
                )}
              </>
            )}
            <SmallLinks m={m} t={t} />
            {/* who publishes (company and CIN) is in the disclaimer above and the site footer below; not a third time */}
            <p className="mt-5">
              {t.report}:{" "}
              <a href={`mailto:${EMAIL}`} className="guide-link tap-pad">
                {EMAIL}
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}

/**
 * Cards under a heading. The title is the link (so a link's words are the page's
 * name, not a title and description run together) and a stretched `::after`
 * makes the whole card tappable; the description and the page count sit beside
 * it as ordinary text. See `.guide-card-link` in index.css.
 */
function CardGrid({ cards, t, hover }: { cards: Card[]; t: Record<string, string>; hover: string }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {cards.map((card) => (
        <div key={card.href} className="guide-card group relative">
          <strong className={`block font-display text-[17px] font-semibold leading-snug text-ink ${hover}`}>
            <a href={card.href} className="guide-card-link">
              {card.title}
            </a>
            {card.otherLang && <span className="ml-2 text-[13px] font-normal text-ink-muted">({t.english})</span>}
          </strong>
          {card.description && <span className="mt-2 block text-[14.5px] leading-[1.55] text-ink-soft">{card.description}</span>}
          {card.count !== undefined && (
            <small className="guide-label mt-3 block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
              {card.count} {card.count === 1 ? t.page : t.pages}
            </small>
          )}
        </div>
      ))}
    </div>
  );
}

/** The guides hub, each live topic and the updates page: links on every page, for readers and for crawlers. (Home and Privacy are in the site footer below.) */
function SmallLinks({ m, t }: { m: PageModel; t: Record<string, string> }) {
  const links: { href: string; label: string }[] = [
    ...(m.hub ? [{ href: m.hub.href, label: t.guide }] : []),
    ...m.pillarLinks,
    ...(m.updatesHref ? [{ href: m.updatesHref, label: t.updates }] : []),
  ];
  return (
    <ul className="mt-5 flex flex-wrap gap-x-5 text-[13px]">
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} className="guide-link inline-flex min-h-[32px] items-center">
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
