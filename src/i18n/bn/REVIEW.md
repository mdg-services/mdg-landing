# Bengali meaning check: pricing, refund, shipping, terms, register terms, Kavach Shuruaat blocks

For the native Bengali reviewer. Date of check: 2 Dec 2026.

This was a machine check. A native Bengali reader has not yet reviewed these files.

## How the check was done

Each Bengali file was read first, without the English open, and written out as a plain English back-translation. Only then was the English source opened and compared sentence by sentence. The focus was on things that cost a dealer money or trust: numbers, day counts, amounts, conditions (if / unless / only), negations ("do not"), who pays, who must act, refund and cancellation rules, deadlines, promises, legal duties, and the court city. Style was ignored.

As a second check, every number in each Bengali file was compared with the English file by a script (Bengali digits normalised to Latin digits, placeholders such as `{standard}` removed). Every number in the Bengali appears in the English with the same count. The only numbers found in English alone are ADR numbers and dates inside the English files' header comments, which are not page text.

Files covered (6): `pricing.ts`, `refund.ts`, `shipping.ts`, `terms.ts`, `shuruaat.ts`, and the `terms` list in `register.ts` (the ten outlet clauses). The `plannerTerms` list in `register.ts` was also read and matches (Rs 199, 18% GST, Rs 234.82, 7 days).

## Changes made

None. In every file the Bengali carries the same meaning as the English on amounts, days, conditions, refund rules, who pays and who acts. Specifically checked and found correct: the first-month money-back is once per dealer, first month only, GST included, Dealer's Kavach only; Kavach Shuruaat has no first-month money-back and a started month is not refunded; the 7 working day refund time; the 7 day unpaid bill rule; 10 days to pay an invoice and 18% yearly interest; 1 year term with 30 days' notice; the 30 day price-change notice; the 12 month liability cap; 18 years minimum age; the two courts (Gurugram on the terms page, Delhi in the register clauses).

| File | Bengali before | Bengali now | Why |
|---|---|---|---|
| (none) | | | |

## Unsure items (for a native reader to confirm)

None of these changes a number or reverses a rule. Each is wording that might read slightly differently from the English.

| # | File | Bengali sentence | English | Doubt |
|---|---|---|---|---|
| 1 | `src/i18n/bn/terms.ts` section 12 versus the `terms` list in `src/i18n/bn/register.ts` (clause 10) | Terms page: হরিয়ানার গুরুগ্রামের আদালতগুলোর একমাত্র এখতিয়ার. Register clause 10: দিল্লির আদালতের এখতিয়ার | Terms page: courts at Gurugram, Haryana. Register clause 10: courts at Delhi | Not a translation fault. The Bengali copies the English faithfully, and the two English texts name different cities. The owner should confirm which court applies to which document. |
| 2 | `src/i18n/bn/terms.ts` (section 7, fifth point) | ...যে মাসের টাকা দেওয়া হয়ে গেছে তার শেষে আপনার ব্যবহার করতে পারা শেষ হয়ে যায়। | ...your access ends at the end of the month already paid for. | "ব্যবহার করতে পারা শেষ হয়ে যায়" is clumsy and repeats "শেষ". The meaning is right; a plainer phrase such as "আপনার ব্যবহার বন্ধ হয়ে যায়" may read better. |
| 3 | `src/i18n/bn/terms.ts` (section 9, last point) | ...আপনার account আর যে তথ্য আইন অনুযায়ী আমাদের রাখতে হয় না, তা মুছে দিই। | ...we delete your account and the data we are not required by law to keep. | The "not required by law" part sits before "তা", so a reader could take it as applying only to the data, which is right, but could also stumble on it. Please confirm it reads as "the account, plus any data the law does not make us keep". |
| 4 | `src/i18n/bn/register.ts` (clause 5, the long sentence) | পরিষেবায় কোনো দেরি বা ত্রুটি হলে ... জরিমানা ... তার জন্য পরিষেবাদাতা দায়ী থাকবেন না। | ...Service Provider shall not be liable for fine/penalty which might be imposed on the Dealer... | A very long legal sentence. The meaning (the provider is not liable for the dealer's fines when delay comes from the listed causes) is kept, but a native reader should confirm it cannot be read as the provider being liable for the delay itself. |
| 5 | `src/i18n/bn/shipping.ts` (good to know, third point) | ...আমরা তা মিটিয়ে দেব। | ...and we will sort it out. | "মিটিয়ে দেব" is "we will settle it". Close to "sort it out"; confirm it does not sound like a payment. |
| 6 | `src/i18n/bn/pricing.ts` (Standard card) | একটি outlet-এর জন্য নয়টি standard পরিষেবা | The nine standard services, for one outlet | Agrees with the English. See "also noted" on whether the price is per outlet. |

## Also noted (not a Bengali problem)

- The English pricing page header comment still marks "for one outlet" as the writer's own reading of the price (an open item for the owner). The Bengali says "for one outlet" too, so Bengali and English agree. The owner should still confirm that the Rs 3,000 is per outlet.
- The English terms page says "courts at Gurugram" while the register clauses say "courts at Delhi" (item 1 above).
- The English register clause 6 calls the provider an "independent Consultant" acting on the dealer's behalf, while the English terms page says it is not that; this is a difference between the two English texts, kept as is in Bengali.
- The Bengali `bindingNotice` in register.ts (the Bengali is only a convenience, English binds) was not part of this check.
