# Malayalam: review notes for the guide pages

No native reader has checked this text. Every page below went through: writer, blind back-translation, meaning judge, deterministic checker (see docs/languages/CHARTER.md).

## Held pages (4): not released, failed four rounds

### pump-guide/hub
- minor: check.mjs fails the page with 'uses the glossary's avoided form "dealers"'. The substring "dealers" matches the start of the correct Latin word "dealership" (and "dealers-distributors" in a URL). This is a checker false positive, but the rule makes checkerOk false, so the verdict is fail until the checker is fixed (whole-word match, ignore URLs). (suggested: Fix check.mjs AVOID matching to whole words outside URLs, then re-run.)
- minor: 'വാതക' means gas; the equipment is vapour recovery (ബാഷ്പം). A dealer may read it as gas recovery. (suggested: ബാഷ്പ വീണ്ടെടുക്കൽ സംവിധാനം)
- checker: uses the glossary's avoided form "dealers"

### pump-guide/disclaimer
- minor: check.mjs fails the page with 'uses the glossary's avoided form "dealers"'. The substring "dealers" matches the start of the correct Latin word "dealership" (and "dealers-distributors" in a URL). This is a checker false positive, but the rule makes checkerOk false, so the verdict is fail until the checker is fixed (whole-word match, ignore URLs). (suggested: Fix check.mjs AVOID matching to whole words outside URLs, then re-run.)
- minor: Transliterated English word that few readers use; reads machine-made. (suggested: പൂർണ അറിയിപ്പിലെ / താഴെയുള്ള പൂർണ വിവരണത്തിലെ)
- minor: Other pages translate 'approvals' as അനുമതി (glossary); here അംഗീകാരം. (suggested: ലൈസൻസ്, അനുമതി)
- minor: Loanword + ചെയ്യുക where a native verb exists (glossary rule). (suggested: മുൻകൂട്ടി ഉറപ്പിച്ചുനൽകുകയോ (or ഒഴിവാക്കി 'വിൽക്കുകയോ അനുവദിക്കുകയോ ഏർപ്പാടാക്കുകയോ'))
- minor: Document title is translated and reordered, while the same kind of title stays in English elsewhere (first bullet, hub). 'brochure' is Latin although not on the glossary's Latin list. (suggested: Keep the document name in English as in the first bullet; if needed write ലഘുലേഖ/ബ്രോഷർ for the common noun.)
- checker: uses the glossary's avoided form "dealers"

### pump-guide/dealership
- minor: check.mjs fails the page with 'uses the glossary's avoided form "dealers"'. The substring "dealers" matches the start of the correct Latin word "dealership" (and "dealers-distributors" in a URL). This is a checker false positive, but the rule makes checkerOk false, so the verdict is fail until the checker is fixed (whole-word match, ignore URLs). (suggested: Fix check.mjs AVOID matching to whole words outside URLs, then re-run.)
- minor: -ണം makes a description of the route into a must; the English states how it is done. (suggested: ഓൺലൈനായി അപേക്ഷിക്കുന്നു / അപേക്ഷിക്കാം)
- minor: ലേലം means auction (back-translator wrote 'auction'); a tender-style bid is closer to ടെൻഡർ/ക്വട്ടേഷൻ. Meaning is close enough not to mislead. (suggested: Keep ലേലം but confirm with the glossary owner; 'ലേലം തുറക്കൽ' could be 'ബിഡ് തുറക്കൽ'.)
- minor: The 10-day limit now attaches only to the payment; the English is ambiguous but can cover both. (suggested: 10 ദിവസത്തിനകം രേഖകൾ അപ്ലോഡ് ചെയ്യുകയും സെക്യൂരിറ്റി ഡെപ്പോസിറ്റിന്റെ 10% അടയ്ക്കുകയും ചെയ്യുന്നു (only if the brochure covers both).)
- minor: Latin word that is not on the glossary's Latin list. (suggested: ബ്രോഷർ (script) or ലഘുലേഖ)
- minor: 'അപേക്ഷ തുറക്കുക' is a literal calque; people ask whether applications are being accepted. (suggested: 2026-ൽ പെട്രോൾ പമ്പ് dealership-ന് അപേക്ഷ സ്വീകരിക്കുന്നുണ്ടോ?)
- checker: uses the glossary's avoided form "dealers"
- checker: uses the glossary's avoided form "outlets"

### pump-guide/money-commission
- minor: check.mjs fails the page with 'uses the glossary's avoided form "dealers"'. The substring "dealers" matches the start of the correct Latin word "dealership" (and "dealers-distributors" in a URL). This is a checker false positive, but the rule makes checkerOk false, so the verdict is fail until the checker is fixed (whole-word match, ignore URLs). (suggested: Fix check.mjs AVOID matching to whole words outside URLs, then re-run.)
- major: 'GST കൂടാതെ' is ambiguous in Malayalam: it can mean 'plus GST' or 'without GST'. Whether the fee includes or excludes 18% GST changes the amount a dealer pays. The back-translator happened to read it as 'plus'; a Kerala reader can read it the other way. (suggested: ... പട്ടികപ്പെടുത്തുന്നു; ഇതിനു പുറമേ 18% GST ബാധകമാണ്)
- minor: Glossary says never attach a suffix to Rs amounts; a detached 'ഉം' after a figure reads oddly and is hard to parse in a rate. (suggested: KL-ന് Rs 3,144.03, കൂടെ ഉൽപ്പന്നത്തിന്റെ ... വിലയുടെ 0.870%)
- minor: Glossary: margin is typed in script (മാർജിൻ), not Latin. (suggested: dealer മാർജിൻ)
- minor: 'slab' and 'credit note' left in Latin though not on the glossary's Latin list; 'slab' is not an everyday word for Kerala dealers. (suggested: credit note stays only if the glossary adds it; write സ്ലാബ് അടിസ്ഥാനത്തിലുള്ള ഇൻസെന്റീവ്, ക്രെഡിറ്റ് നോട്ട് വഴി)
- minor: Loanword + ചെയ്യുക calque; a reader may not see that this is the price on which the bill is raised. (suggested: ബില്ലിൽ ചേർക്കുന്ന വില (once explained, keep it consistent))
- minor: 'staff' became 'staff salaries', narrower than the English (staff costs). (suggested: ജീവനക്കാർക്കുള്ള ചെലവ്, വൈദ്യുതി, നഷ്ടങ്ങൾ, പലിശ)
- checker: uses the glossary's avoided form "dealers"

## Minor points the judge noted on released pages (71)

- guide/disclaimer: "guide" is kept in Latin letters but is not on the glossary Latin list; also unnatural for a Kerala reader. Used 3 times.
- guide/disclaimer: "ക്ലോസ്" is an English loan; glossary uses ചട്ടം for rule. Also "അടുത്തു" is vague.
- guide/disclaimer: "അവസാനം" can be read as "at the end of the page" (the back-translation did), not "most recently".
- guide/disclaimer: "to us" is lost; and "എന്താണ്, എന്തല്ല" for plural guides is slightly awkward.
- guide/disclaimer: Bookish; readers would say "അറിയിപ്പ്" or "നിരാകരണ കുറിപ്പ്". Acceptable for a legal page.
- guide/disclaimer: Back-translation read "inspection standards"; "test" vs "inspection" blurred (പരിശോധന covers both).
- guide/penalties: Follows the glossary, but a blind reader got "the stock exceeds the limit", losing "variation"; a reader may take it as total stock.
- guide/penalties: Glossary forbids a suffix on a Rs amount ("Rs 5,000-ഉം"); put a word after it.
- guide/penalties: Glossary says "termination of dealership" = "dealership റദ്ദാക്കൽ". The page says "dealer agreement" instead (a consistent choice that is plain and reads fine, but off-glossary).
- guide/penalties: Drops "each irregularity" and the idea of cost; "penalty" is rendered as "action" throughout, though the page is about penalties (പിഴ/നടപടി).
- guide/penalties: Latin word + ചെയ്യുക where a native verb exists (glossary rule); also colloquial "പിന്നെ" repeated in the answer.
- guide/inspection: "അത്" sits right after "notice", so it can read as "until the notice is proved". Meaning is recoverable but this is the legal "established first" qualifier.
- guide/inspection: Omits samples, lab results and show cause notice; search snippet is thinner than English.
- guide/inspection: "ബങ്ക്" is not the everyday Kerala word; people say പമ്പ്.
- guide/inspection: "ക്രമരഹിതം" sits close to ക്രമക്കേട് (irregularity) and can read as "disorderly".
- guide/inspection: Literal and stiff for a pump owner; bookish "സംയുക്ത".
- guide/density: Glossary writes pump in native script (പമ്പ്) and nozzle in Latin.
- guide/density: Transliterated loanword; a native word (അളവ്) exists.
- guide/density: Latin word plus ചെയ്യുക; glossary prefers a native verb and bans കാലിബ്രേഷൻ forms.
- guide/density: State became record; the page then adds write it in the register, so near-duplicate.
- guide/density: Passes rendered as വിജയിച്ചാൽ (wins); slightly odd for a test.
- guide/density: Transliterated word; fine but not glossary.
- guide/density-range: "reading" is kept in Latin letters throughout but is not on the glossary Latin list ("Nothing else is Latin"); a Kerala reader would say റീഡിങ് or അളവ്.
- guide/density-range: Masculine form; owners can be women (house rule: no gendered address).
- guide/density-range: Awkward, machine-like construction.
- guide/density-range: "ദിവസവും രാവിലെയും" can be read as "every day, and in the morning"; "ലോഡ്" is a loan.
- guide/stock-variation: "കുറഞ്ഞ നടപടി" can read as "a light action" not "at least"; the penalties page says "ചുരുങ്ങിയ നടപടികൾ ... ഇതിൽ കുറയില്ല". The blind reader still got "minimum", so it is minor.
- guide/stock-variation: Bare "കുറവ്" is the glossary word for "minus"; blind reader took it as the whole rate being lower. The body table is correct (lower rate only on the part above 600 KL).
- guide/stock-variation: Literal "the price of this"; the table is about suspension/termination.
- guide/stock-variation: Vague; "ഉൾപ്പെടുത്തുന്നത്" does not say it covers MS and HSD allowances.
- guide/stock-variation: Faithful to English, but "will do it for you" slightly promises a result; wording could say it shows the sum.
- guide/stock-variation: Glossary says "termination of dealership" = "dealership റദ്ദാക്കൽ". The page says "dealer agreement" instead (a consistent choice that is plain and reads fine, but off-glossary).
- guide/tools-litres-to-kg: Same stiff word as on the other pages.
- guide/tools-litres-to-kg: 'calculator' not in title; fine for Malayalam search.
- guide/tools-density-chart: Literal and unclear; the back-translation read 'the other way round'.
- guide/tools-density-chart: 'not a printed chart' dropped from the description; harmless because the page body says it.
- guide/tools-density-chart: Slightly awkward; meaning kept.
- guide/density-petrol: Glossary: never turn "should" into -ണം. Back-translation reads "must show". In effect the limit binds, so impact is low, but the hedge is lost.
- guide/density-petrol: Glossary says "termination of dealership" = "dealership റദ്ദാക്കൽ"; the page says "dealer കരാർ" (dealer agreement), a different term.
- guide/density-petrol: "reading" is kept in Latin letters throughout but is not on the glossary Latin list ("Nothing else is Latin"); a Kerala reader would say റീഡിങ് or അളവ്.
- guide/density-petrol: "കാണിക്കുക" is an imperative ("show!"), not "will show"; reads wrongly in a header.
- guide/density-petrol: Three English loans in a row; glossary uses ഉദ്യോഗസ്ഥൻ for officer.
- guide/density-petrol: Subject ("the reading") is unclear in the description.
- guide/density-diesel: Glossary says "termination of dealership" = "dealership റദ്ദാക്കൽ"; the page says "dealer കരാർ" (dealer agreement), a different term.
- guide/density-diesel: "reading" is kept in Latin letters throughout but is not on the glossary Latin list ("Nothing else is Latin"); a Kerala reader would say റീഡിങ് or അളവ്.
- guide/density-diesel: "വാറ്റൽ" suggests liquor distilling to a Kerala reader; "ഡിസ്റ്റിലേഷൻ" is what labs say.
- guide/density-diesel: Loan words; glossary prefers ഉദ്യോഗസ്ഥൻ.
- guide/tools-density-check: ഉപകരണം means a physical instrument; for an on-page calculator it reads slightly stiff.
- guide/tools-density-check: Fine for search; 'sample' for a warm sample reads as 'hot' in back-translation (ചൂടുള്ള), English says warm.
- guide/tools-litres-kg-table: calculator and load are not in the glossary Latin list, which says nothing else is Latin. Kerala readers write കാൽക്കുലേറ്റർ and ലോഡ്.
- guide/tools-litres-kg-table: Word order is literal; a Malayalam reader would say the table name first.
- guide/tools-litres-kg-table: Rounded became approximate; the page also says the litres-to-kg figures are exact, so the contrast is slightly blurred.
- guide/tools-litres-kg-table: Slightly stiff; says approximate where English says a guide figure.
- guide/tools-litres-kg-table: Mixed Latin and transliterated word; point is not in glossary.
- kk-guide/hub: "Starting arrangement" is a clumsy way to say "by default"; the blind back-translation turned the sentence into "naturally there is no credit", so the setting is not clear.
- kk-guide/hub: "Suspicious" suggests fraud; the English only says the fill looks wrong or odd.
- kk-guide/hub: Amber is rendered as yellow. Harmless; the checker accepts it.
- kk-guide/hub: The Hindi term in brackets is dropped. Acceptable for Kerala readers.
- kk-guide/hub: "By default" (a setting the owner can change) is rendered as "usually/normally", which reads as a habit, not a setting. The meaning is close, and the back-translation keeps "Normally".
- kk-guide/disclaimer: "അറിയിപ്പ്" means notice or announcement, not disclaimer; the legal sense is weak.
- kk-guide/disclaimer: "ചട്ടം" legally means subordinate Rules, not a provision of an Act, so it can mislead. The qualifier "general position, not advice" is kept.
- kk-guide/disclaimer: "നിലപാട്" means a stand someone takes; "പൊതുവായ അവസ്ഥ" is more natural.
- kk-guide/credit: "ചട്ടങ്ങൾ" means regulations and sounds official. The back-translation gave "terms"; "നിബന്ധനകൾ" is the plain word. Same in the FAQ ("rules a pump sets for itself").
- kk-guide/credit: Clumsy word order. The hedge ("may") is kept.
- kk-guide/credit: The Hindi search phrase is replaced by a Malayalam one that may not be what Kerala readers type. Harmless. The blind back-translation shows the Hindi phrase, so check the file version is the one intended.
- kk-guide/credit: "By default" (a setting the owner can change) is rendered as "usually/normally", which reads as a habit, not a setting. The meaning is close, and the back-translation keeps "Normally".
- kk-guide/credit: "Gives money" loses the idea of lending; harmless in context.
- kk-guide/features: "By default" (a setting the owner can change) is rendered as "usually/normally", which reads as a habit, not a setting. The meaning is close, and the back-translation keeps "Normally".
- kk-guide/features: "തവണകൾ" (times) is vague for fills.
- kk-guide/features: Transliterated English words where a Malayalam word is as short.
- kk-guide/features: Amber rendered as yellow; harmless.
