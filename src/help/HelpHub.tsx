import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";
import Icon from "../components/Icon";
import JsonLd from "../seo/JsonLd";
import { LANGUAGES } from "../i18n/languages";
import { homeHref, pathFor } from "../i18n/lang";
import { FAMILIES, HELP_LANG, HELP_NAME, hubHeading, helpHubJsonLd, helpPath, inFamily } from "./model";

/**
 * /hi/help/: every complaint video in two groups, each with the question it
 * answers and a link to its page. Server HTML, no script.
 */
export default function HelpHub() {
  const lang = HELP_LANG;
  return (
    <div className="min-h-screen bg-paper text-ink">
      <JsonLd data={helpHubJsonLd()} />
      <ScrollProgress />
      <Navbar versions={{ [lang]: helpPath() }} />

      <main>
        <section className="relative overflow-hidden bg-navy-950 text-white" aria-labelledby="help-hub-title">
          <div aria-hidden className="absolute inset-0 bg-grid-dark mask-radial opacity-50" />
          <div className="wrap-full relative pb-12 pt-12 md:pb-16 md:pt-16">
            <nav aria-label={LANGUAGES[lang].breadcrumb} className="font-mono text-[12px] uppercase tracking-[0.14em] text-navy-100">
              <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <li>
                  <Link href={homeHref(lang)} className="-my-1.5 inline-block py-1.5 transition-colors hover:text-white">
                    MDG Services
                  </Link>
                </li>
              </ol>
            </nav>
            <p className="mt-6 text-[16px] font-semibold text-gold-300">{HELP_NAME}</p>
            <h1 id="help-hub-title" className="mt-3 max-w-[52rem] text-balance font-display font-semibold text-white" style={{ fontSize: "clamp(26px, 4.2vw, 44px)", lineHeight: 1.15 }}>
              {hubHeading}
            </h1>
            <p className="mt-6 max-w-[42rem] text-[17px] leading-[1.65] text-navy-100">
              हर शिकायत का हिंदी वीडियो और एक-एक स्टेप। अपनी दिक्कत चुनिए और देखिए कि e-Mitra पर शिकायत कैसे दर्ज होती है। ये सब खुद करने की ज़रूरत नहीं: डीलर कवच पर रजिस्टर कीजिए, हम शिकायत दर्ज कर देंगे।
            </p>
            <a
              href={pathFor(lang, "/register")}
              className="mt-7 inline-flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-xl bg-gold-400 px-6 py-3 text-center text-[17px] font-semibold text-navy-950 shadow-card transition-colors hover:bg-gold-300 sm:w-auto"
            >
              डीलर कवच पर रजिस्टर कीजिए <Icon name="arrow" size={18} />
            </a>
          </div>
        </section>

        <div className="wrap-full py-12 md:py-16">
          {FAMILIES.map((f) => (
            <section key={f.id} id={f.id} aria-labelledby={`${f.id}-h`} className="scroll-mt-20 border-t border-ink-hairline py-10 first:border-t-0 first:pt-0 md:py-12">
              <h2 id={`${f.id}-h`} className="text-balance font-display font-semibold text-ink" style={{ fontSize: "clamp(24px, 3vw, 34px)", lineHeight: 1.2 }}>
                {f.heading}
              </h2>
              <p className="mt-3 max-w-[48rem] text-[16.5px] leading-[1.6] text-ink-soft">{f.intro}</p>
              <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {inFamily(f.id).map((v) => (
                  <li key={v.slug}>
                    <a href={helpPath(v.slug)} className="group flex h-full flex-col rounded-2xl border border-ink-hairline bg-white p-5 shadow-card transition-shadow hover:shadow-lift sm:p-6">
                      <span className="font-display text-[18px] font-semibold leading-snug text-ink">{v.hook}</span>
                      <span className="mt-2 text-[15px] leading-[1.55] text-ink-soft">
                        {v.titleEn} complaint kaise kare: e-Mitra पर शिकायत के स्टेप।
                      </span>
                      <span className="mt-4 inline-flex items-center gap-2 pt-1 text-[15px] font-semibold text-navy-700">
                        स्टेप देखिए <Icon name="arrow" size={15} />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p className="max-w-[60ch] text-[14.5px] leading-[1.6] text-ink-muted">वीडियो में दिखाए गए नंबर और नाम उदाहरण हैं।</p>
        </div>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
