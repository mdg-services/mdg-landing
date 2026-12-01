# Marathi meaning check: pricing, refund, shipping, terms, register terms, Kavach Shuruaat blocks

For the native Marathi reviewer. Date of check: 2 Dec 2026.

This was a machine check. A native Marathi reader has not yet reviewed these files.

## How the check was done

Each Marathi file was read first, without the English open, and written out as a plain English back-translation. Only then was the English source opened and compared sentence by sentence. The focus was on things that cost a dealer money or trust: numbers, day counts, amounts, conditions (if / unless / only), negations ("do not"), who pays, who must act, refund and cancellation rules, deadlines, promises, legal duties and the court city. Style was ignored.

As a second check, every number in each Marathi file was compared with the English file by a script (native digits normalised). Every number in the Marathi appears in the English. The only numbers found in English alone sit in code comments (ADR numbers, dates, section references), not in page text. The ten register clauses match number for number (10 days, 18% a year, 1 year, 30 days, 1 year renewals).

Files covered (6): `pricing.ts`, `refund.ts`, `shipping.ts`, `terms.ts`, `shuruaat.ts`, and the `terms` list in `register.ts`.

## Changes made

Two wording fixes, both places where the Marathi could be read the wrong way round. No number, amount or day count needed a change.

| File | Before | Now | Why |
|---|---|---|---|
| `refund.ts` ("How to cancel", closing paragraph) | ...आम्ही परत करत नाही, मात्र तो चुकून आकारला गेला असेल किंवा ... पहिला महिना असेल तर (खाली पाहा). | ...आम्ही परत करत नाही. अपवाद: तो चुकून आकारला गेला असेल, किंवा ... पहिला महिना असेल (खाली पाहा). | English says "unless it was charged in error or it is your first month". The old "मात्र ... तर" left the sentence without a verb and could be read as a condition for not refunding. It is a refund rule, so the exception is now stated plainly. |
| `terms.ts` (section 7, opening paragraph) | ...बाकी भागांव्यतिरिक्त हे मुद्दे त्याला लागू होतात. | ...बाकी भागांसोबतच हे मुद्दे त्याला लागू होतात. | English says these points apply "on top of the rest of these terms". "व्यतिरिक्त" can mean "apart from", which would read as if the other terms do NOT apply to Kavach Shuruaat. |

## Unsure items (for a native reader to confirm)

None of these changes a number or reverses a rule. Each is a place where the wording might be read in a way the English does not intend.

| # | File | Marathi sentence | English | Doubt |
|---|---|---|---|---|
| 1 | `terms.ts` section 12 versus the `terms` list in `register.ts` (last clause) | Terms page: गुरुग्राम, हरियाणा येथील न्यायालये. Register clause 10: दिल्ली येथील न्यायालये. | Terms page: courts at Gurugram, Haryana. Register clause 10: courts at Delhi. | Not a translation fault. The Marathi copies each English text faithfully, and the two English texts name different cities. The owner should confirm which court applies to which document. |
| 2 | `terms.ts` section 5, fourth point | ...आम्ही आपल्याला आठवण करून देऊ, आणि तो होईपर्यंत आपला वापर तात्पुरता थांबवू शकतो. | ...we will remind you, and we may pause your access until it is paid. | The subject of the second half is dropped ("may pause" has no "we"). Marathi allows this, but a reader might not see that it is "we" who may pause. Meaning is kept. |
| 3 | `terms.ts` section 3 and 7, `register.ts` | "मंजुरी" for "approval", "प्राधिकरण" for "authority" | "approval", "authority" | Check these are the words a dealer would use for an oil-company or PESO approval, not only for a formal sanction. |
| 4 | `shipping.ts` (good to know, third point) | ...आम्ही ते मार्गी लावू. | ...we will sort it out. | "मार्गी लावू" is close to "sort out" but could be read as a softer "we will see to it". The promise is not removed. |
| 5 | `register.ts` clauses 5 and 8 | "दंड भरण्यास ... जबाबदार असणार नाही", "defend and indemnify" kept in English in brackets | no fine liability; defend and indemnify | Legal clauses from the signed agreement. Meaning matches; a native reader or lawyer may prefer a fixed Marathi legal term for "indemnify" (नुकसानभरपाई). |
| 6 | `pricing.ts` card body ("एका outlet साठी नऊ standard सेवा") | "एका outlet साठी" | "for one outlet" | English file carries an owner TODO that "for one outlet" is the writer's own reading. Marathi agrees with English. |

## Also noted (not a Marathi problem)

- The English pricing page still has an open owner item: confirm that the Rs 3,000 is per outlet. Marathi says "for one outlet" as well.
- `register.ts` has the key `showHindi` carrying "मराठीत वाचा" (Read in Marathi). The key name is a leftover from Hindi; the text is right.
- The Marathi terms page and register clauses say the Marathi is only a convenience and the English binds. The wording of that notice was not part of this check.
