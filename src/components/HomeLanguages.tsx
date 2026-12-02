"use client";

import { LANGUAGES, REACHABLE_LANGS, localPath, type Lang } from "../i18n/languages";
import { rememberLanguage } from "../i18n/preference";
import { hrefFor } from "./languageMenu";

export default function HomeLanguages({ lang, heading }: { lang: Lang; heading: string }) {
  if (REACHABLE_LANGS.length < 2) return null;

  return (
    <nav aria-label={heading} className="border-b border-white/10 bg-navy-900 text-white">
      <div className="wrap-full flex flex-col gap-2 py-3 lg:flex-row lg:items-center lg:gap-5">
        <p className="shrink-0 text-sm font-semibold text-gold-300">
          {heading}
        </p>
        <ul className="flex flex-wrap gap-x-1.5 gap-y-1">
          {REACHABLE_LANGS.map((code) => {
            const { native, bcp47, dir } = LANGUAGES[code];
            return (
              <li key={code}>
                <a
                  href={code === lang ? localPath(code, "/") : hrefFor(code, localPath(code, "/"))}
                  lang={code}
                  hrefLang={bcp47}
                  dir={dir}
                  aria-current={code === lang ? "page" : undefined}
                  onClick={() => rememberLanguage(code)}
                  className="inline-flex min-h-9 items-center rounded-full border border-white/20 px-3 text-sm text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 aria-[current=page]:border-gold-400/60 aria-[current=page]:text-gold-300"
                >
                  {native}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
