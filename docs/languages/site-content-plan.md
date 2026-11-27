# Guide pages in ten more languages: how the work is done

What exists: every page of the three guide collections (MDG guides 131, Petrol pump guide 137,
Khata Kavach pages 68: 336 pages) in English and Hindi, and 19 Odia pages. The work writes all of
them in Bengali, Marathi, Telugu, Tamil, Gujarati, Urdu, Kannada, Malayalam and Punjabi, and finishes
Odia. Nothing here goes live by itself: a language only reaches the public when lang-site-core's
registry says so and the coordinator or owner deploys (see RELEASE-site-content.md).

## Decisions

| Question | Decision | Why |
|---|---|---|
| URL slug | The English ASCII page id in every language (`/bn/guides/penalties/`), exactly like Hindi and Odia. | Native-script slugs are percent-encoded when shared on WhatsApp and look broken; one slug keeps `@page-id` links, hreflang and the sitemap simple. The title and description carry the language for search. |
| English words (D3) | Acronyms, product and company names, document names, units and the English words dealers say in English (app, chat, report, tanker, density, nozzle ...) stay in English letters. Everything else is written in the language. A short exception list per language names the few words people also search in native script. | The owner's rule of 27 Nov. It also removes the biggest source of inconsistent spelling when ten languages are written by machine. Odia's first 19 pages, written before the rule, spell such words in Odia letters: they are re-run last (see site-content-progress.md). |
| Source language | English only. Writers never see the Hindi page. | Stops Hindi wording leaking into Marathi, Punjabi, Urdu and the rest. |
| Search | Titles, descriptions and FAQ questions are written the way people ask in that language (the glossary's "How people search" section and the site's SEO inventory), one distinct description per page. | Honest SEO (D8): useful text, no stuffing. |
| Honesty | Pages say what the English says, nothing more: no "AI", no "official", no promises, same qualifiers. Odia and later languages are pages and guides: the apps and the help desk still answer in Hindi and English. | Owner rules; `src/seo/graph.ts` keeps `availableLanguage` true. |

## The pipeline per page (decision D9)

1. **Glossary** per language (`docs/languages/glossary/<code>.md`): register, dialect, spelling, how a suffix joins a Latin word, ~250 terms, what stays Latin, an `AVOID:` list of forbidden spellings, how people search. Written, then reviewed by a second agent as a native reader.
2. **Writer** (a batch of up to 5 pages of one collection, about 2,500 English words): reads the charter and the glossary, translates from the English page, runs the checker until it passes.
3. **Blind back-translation**: another agent sees only the translation and writes English. It never sees the English page.
4. **Meaning judge**: sees the English, the back-translation and the translation. Flags changed numbers, negations, conditions, duties, legal qualifiers, invented or dropped facts, tone, dialect, Hindi leakage, claims. Runs the checker. Pass only with no critical and no major finding.
5. **Repair loop**: up to three rounds of fix then judge again. A page that still fails is **held**: it stays out of `guide/translations.ts` (so no route, no sitemap entry, no language-switch link) and its problems are written to `docs/languages/review/<code>.md`.
6. **Checker script** (`scripts/lang-content/check.mjs`), run by the writer, the repairer and the judge: header keys, `updated` and `related` copied, lengths the page builder enforces, same headings, tables (rows and columns), lists, quotes and paragraph blocks, same clause tags, `@id` links, web and e-mail addresses, same numbers in Latin digits, script letters present, no English sentence or long run left over, no other script (Hindi in Marathi gets its own word list), no forbidden words, glossary `AVOID:` forms, word count within the language's allowance and within a ratio of the English, no repeated paragraph, tool-form HTML kept.
7. **Independent audit** at the end of each collection and at the end of the run (`work/review-pages.js`): a fresh reviewer reads English and translation side by side on 15 % of pages per language plus every legal, payment, refund and money page; fixes are applied and re-checked.

## Fixed words and calculators

- `guide/copy.<code>.ts`, `pump-guide/copy.<code>.ts`, `kk-guide/copy.<code>.ts`: notice, disclaimer, topic cards, labels, product box, video card titles (the shape is `guide/copy-types.ts`; `node scripts/lang-content/copy-index.mjs` regenerates the `copy-more.ts` loaders; `node scripts/lang-content/run.mjs copy-check <code>` checks one language).
- `guide/tools/i18n/<id>.<code>.js` and `kk-guide/tools/i18n/...`: the words of the 13 calculators and checklists. The scripts read them through `window.MDG_TOOL_T`. `node scripts/lang-content/tools-check.mjs <code>` checks them. A tool page is released in a language only when its words file exists.

## Release in waves (decision D10)

`node scripts/lang-content/build-translations.mjs` writes `guide/translations.ts` from the pages that passed:
a language's first wave is its ~20 most-searched pages (front door and disclaimer of each collection first, then the density pages and tools that Search Console shows today, then the penalty, stock and inspection pillars and the pump guide's dealership, money and licence pages); then about 40 pages a day in priority order. Languages open one to four days apart so Google meets two or three new languages a day, not ten. A page never goes live before its English twin. Change the start with `--start YYYY-MM-DD`.

## Commands

```bash
node scripts/lang-content/check.mjs bn guide/penalties        # one page
node scripts/lang-content/check.mjs bn --all                   # every page of one language
node scripts/lang-content/status.mjs --write                   # progress table and review notes
node scripts/lang-content/run.mjs copy-check bn                # fixed words
node scripts/lang-content/tools-check.mjs bn                   # calculator words
node scripts/lang-content/build-translations.mjs --dry         # release plan
```
