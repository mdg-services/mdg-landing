import ScrollProgress from "../components/ScrollProgress";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HomeLanguages from "../components/HomeLanguages";
import Products from "../components/Products";
import Films from "../components/Films";
import Marquee from "../components/Marquee";
import Numbers from "../components/Numbers";
import Problem from "../components/Problem";
import Training from "../components/Training";
import Services from "../components/Services";
import MoreServices from "../components/MoreServices";
import WhyUs from "../components/WhyUs";
import Mission from "../components/Mission";
import Process from "../components/Process";
import Membership from "../components/Membership";
import Contact from "../components/Contact";
import FAQ from "../components/FAQ";
import HomeGuides from "../components/HomeGuides";
import Footer from "../components/Footer";
import ShuruaatBlock from "../components/ShuruaatBlock";
import { REACHABLE_LANGS } from "../i18n/languages";
import { getT } from "../i18n/server";
import { versionsOf, type Lang } from "../i18n/lang";

/**
 * The home page, server-rendered in one language: `/` is English, `/hi` is
 * Hindi, `/or` is Odia, and everything on it comes from that language's
 * dictionary.
 */
export default function HomePage({ lang }: { lang: Lang }) {
  const t = getT(lang);
  return (
    <div className="min-h-screen bg-paper text-ink">
      <ScrollProgress />
      <Navbar onHome versions={versionsOf("")} />
      <main>
        <HomeLanguages lang={lang} heading={t.hero.chooseLanguage.replace("{count}", String(REACHABLE_LANGS.length))} />
        <Hero lang={lang} />
        <Products lang={lang} />
        <Films lang={lang} />
        <Marquee lang={lang} />
        <Numbers lang={lang} />
        <Problem lang={lang} />
        <Services lang={lang} />
        <MoreServices lang={lang} />
        <WhyUs lang={lang} />
        <Mission lang={lang} />
        <Process lang={lang} />
        <Training lang={lang} />
        <Membership lang={lang} />
        <Contact c={t.contact} />
        <HomeGuides lang={lang} />
        {/* Kavach Shuruaat, beside the guides: the visitor reading about pumps may be planning one (ADR 0059 §6) */}
        <div className="bg-paper">
          <div className="wrap-full pb-20 md:pb-24">
            <ShuruaatBlock lang={lang} from="home" variant="card" />
          </div>
        </div>
        <FAQ faq={t.faq} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
