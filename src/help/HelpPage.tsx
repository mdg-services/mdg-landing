import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";
import Icon from "../components/Icon";
import JsonLd from "../seo/JsonLd";
import HelpVideo from "./HelpVideo";
import { LANGUAGES } from "../i18n/languages";
import { homeHref, pathFor } from "../i18n/lang";
import {
  FAMILIES,
  HELP_LANG,
  HELP_NAME,
  HELP_ROOT,
  directAnswer,
  helpJsonLd,
  helpPath,
  inFamily,
  pageHeading,
  thumbnailUrl,
  watchUrl,
  type HelpVideo as Video,
} from "./model";

/**
 * /hi/help/<slug>/: one complaint, one page. The heading carries the phrase a
 * dealer types; the short answer, the video, the numbered steps and the
 * questions follow, then the offer to have it done for them and the other
 * complaints of the same kind. Server HTML with no script of its own, except the
 * video poster (HelpVideo), which loads the player only when pressed.
 */
export default function HelpPage({ video: v }: { video: Video }) {
  const lang = HELP_LANG;
  const family = FAMILIES.find((f) => f.id === v.family)!;
  const siblings = inFamily(v.family).filter((x) => x.slug !== v.slug);
  const answer = directAnswer(v);
  const register = pathFor(lang, "/register");

  return (
    <div className="min-h-screen bg-paper text-ink">
      <JsonLd data={helpJsonLd(v)} />
      <ScrollProgress />
      <Navbar versions={{ [lang]: helpPath(v.slug) }} />

      <main>
        {/* ── Breadcrumb, the phrase people type, and the short answer ── */}
        <section className="relative overflow-hidden bg-navy-950 text-white" aria-labelledby="help-title">
          <div aria-hidden className="absolute inset-0 bg-grid-dark mask-radial opacity-50" />
          <div className="wrap-narrow relative pb-12 pt-12 md:pb-16 md:pt-16">
            <nav aria-label={LANGUAGES[lang].breadcrumb} className="font-mono text-[12px] uppercase tracking-[0.14em] text-navy-100">
              <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <li>
                  <Link href={homeHref(lang)} className="-my-1.5 inline-block py-1.5 transition-colors hover:text-white">
                    MDG Services
                  </Link>
                </li>
                <li className="flex items-center gap-2.5">
                  <span aria-hidden className="text-white/30">
                    /
                  </span>
                  <a href={HELP_ROOT} className="-my-1.5 inline-block py-1.5 transition-colors hover:text-white">
                    {HELP_NAME}
                  </a>
                </li>
              </ol>
            </nav>
            <p className="mt-6 text-[16px] font-semibold text-gold-300">{v.hook}</p>
            <h1 id="help-title" className="mt-3 text-balance font-display font-semibold text-white" style={{ fontSize: "clamp(26px, 4.2vw, 42px)", lineHeight: 1.15 }}>
              {pageHeading(v)}
            </h1>
            <div className="mt-6 max-w-[42rem] space-y-3 text-[17px] leading-[1.65] text-navy-100">
              {answer.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
          </div>
        </section>

        <div className="wrap-narrow py-12 md:py-16">
          {/* ── The video, loaded only when pressed ── */}
          {v.youtubeId && (
            <section aria-label="वीडियो" className="mb-12 md:mb-14">
              <HelpVideo id={v.youtubeId} title={v.title} thumbnail={thumbnailUrl(v.youtubeId)} watch={watchUrl(v.youtubeId)} />
              <p className="mt-3 text-[14.5px] leading-[1.6] text-ink-muted">वीडियो में दिखाए गए नंबर और नाम उदाहरण हैं।</p>
            </section>
          )}

          {/* ── The steps ── */}
          <section aria-labelledby="help-steps">
            <h2 id="help-steps" className="text-balance font-display font-semibold text-ink" style={{ fontSize: "clamp(22px, 2.8vw, 30px)", lineHeight: 1.25 }}>
              {v.titleEn} की शिकायत दर्ज करने के स्टेप
            </h2>
            <ol className="mt-6 space-y-3">
              {v.steps.map((s, i) => (
                <li key={s} className="flex gap-4 rounded-2xl border border-ink-hairline bg-white p-4 shadow-card sm:p-5">
                  <span aria-hidden className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-50 font-mono text-[14px] font-semibold text-navy-700">
                    {i + 1}
                  </span>
                  <p className="min-w-0 text-[16.5px] leading-[1.65] text-ink">{s}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* ── The offer: have it filed for them ── */}
          <section aria-labelledby="help-offer" className="mt-12 md:mt-14">
            <div className="rounded-3xl bg-navy-950 p-6 text-white sm:p-9">
              <h2 id="help-offer" className="text-balance font-display font-semibold text-white" style={{ fontSize: "clamp(22px, 2.8vw, 30px)", lineHeight: 1.25 }}>
                ये सारे स्टेप खुद करने की ज़रूरत नहीं
              </h2>
              <p className="mt-3 max-w-[40rem] text-[17px] leading-[1.6] text-navy-100">
                डीलर कवच पर रजिस्टर कीजिए और हमें बस बता दीजिए कि क्या दिक्कत है। आपकी शिकायत हम दर्ज कर देंगे।
              </p>
              <a
                href={register}
                className="mt-6 inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-gold-400 px-6 py-3 text-center text-[17px] font-semibold text-navy-950 shadow-card transition-colors hover:bg-gold-300 sm:w-auto"
              >
                डीलर कवच पर रजिस्टर कीजिए <Icon name="arrow" size={18} />
              </a>
            </div>
          </section>

          {/* ── The questions, always open ── */}
          <section aria-labelledby="help-faq" className="mt-12 md:mt-14">
            <h2 id="help-faq" className="font-display font-semibold text-ink" style={{ fontSize: "clamp(22px, 2.8vw, 30px)", lineHeight: 1.25 }}>
              अक्सर पूछे जाने वाले सवाल
            </h2>
            <dl className="mt-6 space-y-4">
              {v.faq.map((f) => (
                <div key={f.q} className="rounded-2xl border border-ink-hairline bg-white p-5 shadow-card sm:p-6">
                  <dt className="font-display text-[18px] font-semibold leading-snug text-ink">{f.q}</dt>
                  <dd className="mt-2 text-[16.5px] leading-[1.65] text-ink-soft">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ── The same kind of complaint, and the front page ── */}
          <nav aria-labelledby="help-more" className="mt-12 md:mt-14">
            <h2 id="help-more" className="font-display font-semibold text-ink" style={{ fontSize: "clamp(22px, 2.8vw, 30px)", lineHeight: 1.25 }}>
              {family.heading}: और वीडियो
            </h2>
            <ul className="mt-5 grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {siblings.map((x) => (
                <li key={x.slug}>
                  <a
                    href={helpPath(x.slug)}
                    className="-my-1 flex min-h-[48px] items-center gap-2 py-2 text-[16px] font-semibold text-navy-700 underline decoration-navy-700/30 underline-offset-4 hover:decoration-navy-700"
                  >
                    {x.titleEn}
                    <span className="font-normal text-ink-muted">: {x.hook}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <a href={HELP_ROOT} className="inline-flex min-h-[48px] items-center gap-2 font-semibold text-navy-700 underline decoration-navy-700/40 underline-offset-4 hover:decoration-navy-700">
                सभी शिकायतें देखिए <Icon name="arrow" size={16} />
              </a>
            </p>
          </nav>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
