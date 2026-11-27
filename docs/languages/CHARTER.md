# Translating a guide page: the rules for every language

You turn one English guide page into the target language and write it to
`<collection>/content/<code>/<id>.md`. `<collection>` is `guide` (MDG guides),
`pump-guide` (Petrol pump guide) or `kk-guide` (Khata Kavach pages). The file
name is the English page id. Nobody has checked this text before it goes to
dealers, so a wrong number, a dropped "not" or a made-up promise is the worst
thing you can do. Plain, correct, natural beats clever.

## 1. Source and sources of help

- The **English page** is the only source of facts: `<collection>/content/en/<id>.md`.
  Do not open the Hindi page or a page in another language, and do not copy
  Hindi wording into another language.
- Read your language's file `docs/languages/glossary/<code>.md` first: its register, spelling
  and terms are binding. A term in the glossary is always written that way.
- If `docs/languages/seo/<code>.json` exists, it lists how people in that language
  phrase searches: use it for the title, description and FAQ questions.
- You may read the "Accuracy", "Legal" and "Voice" sections of `guide/README.md`; the points that
  matter are repeated below.

## 2. The file

Same shape as the English file: a JSON header between `---json` and `---`, then Markdown.

- Same header keys. `updated` is copied exactly. `related` is copied exactly (ids stay English).
- Translate these header fields: `title`, `metaTitle` (only if the English page has one, or if the
  title is over 50 characters), `description`, `answer`, and every `faq` question `q` and answer `a`.
- Same number of FAQ items, same order. Do not add or drop a section, heading, table row or
  column, list item, quote line or paragraph. Keep the blank lines between blocks.
- No `# ` heading in the body (the title is the only H1).
- Lengths are enforced by the page builder and counted in characters, not words (vowel signs and
  joined letters count): title 10-110, metaTitle at most 50 (a title over 50 needs one),
  description 70-170, answer 80-700, every FAQ answer 40 or more. Native scripts need more
  characters than English for the same idea, so write the short forms deliberately.
- Page length: the translation may not run longer than the page's word limit (the checker tells you).
  Tighter wording is fine; dropping a fact is not.

## 3. Copy these exactly, character for character

- Clause tags: `{{5.1.9}}`, `{{2012:8.3}}`, `{{circular}}`, `{{annexure 1}}`, `{{penalty-note}}` and so on.
  Same tags, same count, put after the same sentence.
- Links to other pages: `[words](@page-id)`: translate the words, never the `@page-id`.
- Web addresses, e-mail addresses, phone numbers.
- Every number, amount, percentage, date, unit, in Latin digits 0-9 (never ०-९, ০-৯, ௦-௯, ۰-۹ ...).
  Keep the English page's money style (`Rs 10,000`, `Rs 1,00,000`) and units (kL, kg/m³, °C, ml).
  The year in a date is a number too. Spell a month in the target language (months are in the glossary).
- The HTML block of a tool page (`<div class="tool">...`): same tags, same `id`, `for`, `type`, `class`,
  `role` and so on. Translate only the visible words, button text and the `placeholder` words.
- Names of laws, standards and documents the English page writes in Latin letters
  (`Marketing Discipline Guidelines 2024 (MDG 2024)`, `IS 2796`, `ASTM Table 53B`).

## 4. English words stay in English letters (a short list), everything else is the language

The owner's rule: English words are written in English letters, never spelled out in the native
script. It is a short list, not a licence to leave sentences half in English. A page must read as
{language} with a few English words in it: at least 75 % of its letters are in the language's script
(the checker fails a page below that).

- **Always Latin:** acronyms and codes (MDG, OMC, PESO, GST, UPI, HSD, MS, KL, OTP, NOC, QR ...),
  names of companies, apps and products (WhatsApp, Play Store, Dealer Kavach, Khata Kavach, Kavach
  Shuruaat, MDG Services), the names of documents and standards, units.
- **Also Latin, and only these** (the core list, the same for every language): app, chat, report, button,
  tanker, nozzle, dispenser, density, hydrometer, thermometer, dip, stock, register (the book), invoice,
  sample, seal, tank, lab, meter, calibration, dealer, dealership, outlet. A glossary may add at most 12
  more English words, and only when no everyday word exists in the language and dealers really say
  the English one. Do not transliterate any of them into the native script.
- **Everything else is written in the language, with the everyday word**: irregularity, penalty, fine,
  suspension, termination, inspection, notice, appeal, warning, critical / major / minor, agreement,
  oil company, licence, permission, customer, record, deadline, and the rest of the vocabulary.
  A word that looks technical is still translated if the language has a word dealers understand.
  Do not use a heavy, bookish word where a plain one is in use.
- Joining a case ending or suffix to a Latin word: follow the glossary (usually a hyphen: `tanker-ల్`).
- A short exception list in the glossary names the few words people also search in native script
  (for example "petrol pump"); use the native-script form where the glossary says so.
- The `AVOID:` lines in the glossary list spellings you must not write.

## 5. Titles, descriptions and questions are written for search

- The title is the page's question or topic the way a dealer in that language would type or say it.
  Put the main phrase early. If the language file has a search section, use its patterns.
- Meta description: one or two plain sentences saying what the reader gets. No two pages of the same
  language may share a description. No keyword stuffing. No "best", "No. 1", "complete guide", "guaranteed".
- FAQ questions are how people ask aloud. The first question is the page's main search question.
- Do not translate word for word. Keep the meaning, the numbers and the order of facts; build the
  sentence the way a native speaker would say it.

## 6. What the guide pages may and may not say (from the legal review)

- Same facts, same qualifiers as the English page: "minimum", "usually", "preferably", "in practice".
  A hedge in English stays a hedge. A "must" stays a "must". A "not" stays a "not". Never turn a
  rule into advice or advice into a rule.
- Name an oil company only where the English page does. Never call anything official, authorised,
  approved or certified by an oil company or the government unless the English says exactly that.
- The pages never say the work is done by software or a robot, never say "AI" or "artificial
  intelligence", never describe how the service works. Where the English says "our team" or "we",
  write the same.
- Keep "General information, not legal advice..." sentences and every disclaimer in full.
- No opinions on oil companies or their rules. No promises of outcomes.
- Do not add examples, advice, history or explanations that the English page does not have.

## 7. Quality checks

- Write natural prose that a pump owner reads aloud without stumbling. Polite "you" form throughout.
  Never "Sir". Use the dialect and register the glossary names (the standard spoken form of the home
  market, not heavy literary or regional forms).
- Do not leave English sentences, and do not mix in words of another Indian language (no Hindi in
  Marathi, no Urdu in Punjabi, and so on).
- Use one translation for one term on all pages (the glossary).

## 8. After writing every page

Run the checker from `mdg-landing/` and fix every line it prints, until it says OK:

```
node scripts/lang-content/check.mjs <code> <collection>/<id>
```

It cannot judge meaning; you still have to. Before you finish a page, reread the English once more
against yours for each number, each "not", each date, each duty ("must", "may", "should").
