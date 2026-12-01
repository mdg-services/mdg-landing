# Malayalam meaning check: pricing, refund, shipping, terms, register terms, Kavach Shuruaat blocks

For the native Malayalam reviewer. Date of check: 2 Dec 2026.

This was a machine check. A native Malayalam reader has not yet reviewed these files.

## How the check was done

Each Malayalam file was read first, without the English open, and written out as a plain English back-translation. Only then was the English source opened and compared sentence by sentence. The focus was on things that cost a dealer money or trust: numbers, day counts, amounts, conditions (if / unless / only), negations ("do not"), who pays, who must act, refund and cancellation rules, deadlines, promises, legal duties, and the court city. Style was ignored.

As a second check, every number in each Malayalam file was compared with the English file by a script (Malayalam digits normalised first). Every difference found was inside an English code comment (ADR numbers, section numbers, the file header notes), never in page text. All page numbers match: Rs 3,000 style figures come from placeholders, 7 working days, 7 days to pay a Kavach Shuruaat bill, 30 days notice (twice), 18 or older, 12 months liability, 10 days to pay an invoice, 18% interest, 1 year term, 30 days termination notice, about 30 questions.

Files covered (6): `pricing.ts`, `refund.ts`, `shipping.ts`, `terms.ts`, `shuruaat.ts`, and the `terms` list (ten clauses) in `register.ts`.

## Changes made

None. In every file the Malayalam carries the same meaning as the English on amounts, days, conditions, refund rules, who pays and who acts. The refund exception ("unless charged in error or it is the first month of Dealer's Kavach") is written as an exception ("ഒഴികെ"), the Kavach Shuruaat "no first-month money-back" rule is kept in every place it appears, and no honorific was found.

| File | Before | Now | Why |
|---|---|---|---|
| (none) | | | |

## Unsure items (for a native reader to confirm)

None of these changes a number or reverses a rule.

| # | File | Malayalam sentence | English | Doubt |
|---|---|---|---|---|
| 1 | `src/i18n/ml/terms.ts` section 12 versus the `terms` list in `src/i18n/ml/register.ts` (last clause) | Terms page: ഗുരുഗ്രാമിലുള്ള കോടതികൾക്ക് മാത്രമായിരിക്കും അധികാരപരിധി. Register clause 10: ഡൽഹിയിലെ കോടതികളുടെ മാത്രം അധികാരപരിധിയിൽ. | Terms page: courts at Gurugram, Haryana. Register clause 10: courts at Delhi. | Not a translation fault. The Malayalam copies the English faithfully, and the two English texts name different cities. The owner should confirm which court applies to which document. |
| 2 | `src/i18n/ml/register.ts` clause 7 (defend and indemnify) | ... സംരക്ഷിക്കാനും നഷ്ടപരിഹാരം നൽകി ബാധ്യതയിൽ നിന്ന് ഒഴിവാക്കാനും (defend and indemnify) dealer സമ്മതിക്കുന്നു. | Dealer agrees to defend and indemnify the Service Provider against all suits, actions, penalties and liabilities. | Legal term with no everyday Malayalam word. The English term is kept in brackets. A native reader should confirm that the Malayalam phrase reads as "the dealer covers the provider's losses". |
| 3 | `src/i18n/ml/terms.ts` section 11 (first point) | ... നിങ്ങൾ നടപടി എടുക്കാതിരുന്ന ഒരു ഓർമ്മപ്പെടുത്തലിൽ നിന്നും ... ഉണ്ടാകുന്ന നഷ്ടത്തിന് ഞങ്ങൾ ഉത്തരവാദികളല്ല. | We are not responsible for a loss that comes from ... a reminder you did not act on ... | The three causes are joined in one long sentence. A reader could take "not responsible" as covering only the last cause. The English lists all three equally. |
| 4 | `src/i18n/ml/terms.ts` section 5 (fourth point) | ... അത് അടയ്ക്കുന്നതുവരെ നിങ്ങളുടെ ഉപയോഗം ഞങ്ങൾ താൽക്കാലികമായി നിർത്തിവച്ചേക്കാം. | ... we may pause your access until it is paid. | Matches the English ("pause", "may"). Listed only because it is a money-and-access rule: confirm "നിർത്തിവച്ചേക്കാം" reads as a possibility, not as something that always happens. |

## Also noted (not a Malayalam problem)

- The English pricing page header still carries an open item for the owner: "for one outlet" is the writer's own reading of the price. The Malayalam says "for one outlet" as well, so the two agree. The owner should still confirm that the Rs 3,000 is per outlet.
- The `showHindi` label in `register.ts` reads "മലയാളത്തിൽ വായിക്കുക" (read in Malayalam). This is the correct label for this language and was not part of the money and legal check.
- The `plannerTerms` list in `register.ts` (Kavach Shuruaat's own terms) was outside the named scope, but its figures (199, 18%, 234.82, 7 days) were glanced at and match the English.
