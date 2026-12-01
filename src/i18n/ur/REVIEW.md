# Urdu meaning check: pricing, refund, shipping, terms, register terms, shuruaat

For the native Urdu reviewer. Date of check: 2 Dec 2026.

This is a machine check. A native Urdu reader has not yet reviewed these files.

## How the check was done

Each Urdu file was read first, without the English open, and written out as a plain English back-translation. Only then was the English source opened and compared sentence by sentence. The focus was on things that cost a dealer money or trust: numbers, day counts, amounts, conditions (if / unless / only), negations ("do not"), who pays, who must act, refund and cancellation rules, deadlines, promises ("should" versus "must"), legal duties and the court city. Style was ignored.

As a second check, every number in each Urdu file was compared with the English file by a script (Urdu and Arabic-Indic digits normalised, placeholders such as {standard} removed). The Urdu has no number the English lacks. The only numbers found in English alone sit in code comments (ADR numbers, the 23 October owner note, the 15,000 and 3,000 figures that the page fills in from {everythingAround} and {standard}).

Files covered (6): pricing, refund, shipping, terms, the `terms` list in register (ten clauses), and shuruaat.

## Changes made

None. In every file the Urdu carries the same meaning as the English on amounts, day counts (7 working days, 7 days for an unpaid bill, 7 days for set-up, 10 days to pay an invoice, 30 days' notice, 12 months for the liability cap), the 18% GST and 18% interest, conditions, refund rules, who pays and who acts. No Urdu file was edited.

| File | Urdu before | Urdu now | Why |
|---|---|---|---|
| (none) | | | |

## Unsure items (for a native reader to confirm)

None of these changes a number or reverses a rule. Each is a place where the wording might be read in a way the English does not intend.

| # | File | Urdu sentence | English | Doubt |
|---|---|---|---|---|
| 1 | `src/i18n/ur/terms.ts` (section 5, payment, fourth point) | ... جب تک ادائیگی نہ ہو ہم آپ کا استعمال روک سکتے ہیں۔ | ... we may pause your access until it is paid. | "جب تک ... نہ ہو" is meant as "until it is paid", and in Urdu that is the usual idiom. A reader might still take it as "for as long as it is not paid". Both mean about the same here. |
| 2 | `src/i18n/ur/terms.ts` and `refund.ts` (the "closed" bill, Kavach Shuruaat) | وہ بند کر دیا جاتا ہے، اور پلان رکا رہتا ہے۔ | A bill that is not paid within 7 days of being sent is closed, and the plan waits / stays paused. | "بند" for a bill being closed is fine, but a dealer may read "پلان رکا رہتا ہے" as the plan being cancelled rather than paused. A word such as "عارضی طور پر رکا رہتا ہے" would match "paused" more closely. |
| 3 | `src/i18n/ur/terms.ts` section 12 versus the `terms` list in `src/i18n/ur/register.ts` (clause 10) | Terms page: گروگرام، ہریانہ کی عدالتیں. Register clause 10: دہلی کی عدالتیں. | Terms page: courts at Gurugram, Haryana. Register clause 10: courts at Delhi. | Not a translation fault. The Urdu copies the English faithfully, and the two English texts name different cities. The owner should confirm which court applies to which document. |
| 4 | `src/i18n/ur/shipping.ts` (good to know, third point) | ... ہم اسے ٹھیک کر دیں گے۔ | ... and we will sort it out. | Close match. "ٹھیک کر دیں گے" is a firm promise to fix it, as in the English. Listed only so the reader can check the tone is not stronger than intended. |
| 5 | `src/i18n/ur/refund.ts` (the "how to cancel" closing paragraph) | سوائے اس کے کہ وہ رقم غلطی سے لی گئی ہو یا وہ Dealer's Kavach کا آپ کا پہلا مہینہ ہو | unless it was charged in error or it is your first month of Dealer's Kavach | "سوائے اس کے کہ" is the right "unless". Listed because this is a refund rule, so a native reader should confirm it cannot be read the wrong way round. |

## Also noted (not an Urdu problem)

- The English pricing page still carries a note that "for one outlet" is the writer's own reading of the price (the file's header comment marks it as an open item for the owner). The Urdu says "ایک outlet کے لیے" as well, so the two agree. The owner should still confirm that the Rs 3,000 is per outlet.
- The English terms page and the register clauses differ on the court city (item 3) and on interest: the register clause charges 18% a year on a late invoice, the terms page mentions no late interest. The Urdu follows each English text.
- The Urdu terms page and register clauses say the Urdu is only a convenience and the English binds. The wording of that notice was not part of this check.
