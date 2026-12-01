# Tamil meaning check: pricing, refund, shipping, terms, register terms, shuruaat

For the native Tamil reviewer. Date of check: 2 Dec 2026.

This is a machine check. A native Tamil reader has not yet reviewed these files.

## How the check was done

Each Tamil file was read first, without the English open, and written out as a plain English back-translation. Only then was the English source opened and compared sentence by sentence. The focus was on things that cost a dealer money or trust: numbers, day counts, amounts, conditions (if / unless / only), negations ("do not"), who pays, who must act, refund and cancellation rules, deadlines, promises, legal duties and the court city. Style was ignored.

As a second check, every number in each Tamil file was compared with the English file by a script (Tamil digits normalised). All numbers match. The only gaps are in the English code comments (ADR 0058, section 13.2, 13.3), which are not page text. The ten clauses in the `terms` list of register.ts also carry exactly the same numbers as the English (1, 10, 18% interest, 30 days, and so on).

Files covered (6): `pricing.ts`, `refund.ts`, `shipping.ts`, `terms.ts`, `shuruaat.ts`, and the `terms` list in `register.ts`.

## Changes made

None. In every file the Tamil carries the same meaning as the English on amounts, days, conditions, refund rules, who pays and who acts. The first-month money-back is kept to Dealer's Kavach, once per dealer, first month only. Kavach Shuruaat keeps "no refund for a month that has begun". The 7 working days, the 7-day unpaid bill, the 30-day notice, the 12-month liability cap, the 18 years age, and the 18% interest in the register clauses all match. No honorific was found or added.

| File | Tamil before | Tamil now | Why |
|---|---|---|---|
| (none) | | | |

## Unsure items (for a native reader to confirm)

None of these changes a number or reverses a rule.

| # | File | Tamil sentence | English | Doubt |
|---|---|---|---|---|
| 1 | `src/i18n/ta/terms.ts` (section 5, second point) | ...Razorpay எங்களுக்கு உறுதி செய்யும்போதுதான் அது செலுத்தப்பட்டதாகக் கணக்கிடப்படும். | A payment counts as made when Razorpay confirms it to us. | "-தான்" adds "only then". The English says "when", not "only when". The meaning is close, but a native reader may prefer to drop the "தான்". |
| 2 | `src/i18n/ta/terms.ts` section 12 versus the `terms` list in `src/i18n/ta/register.ts` (last clause) | Terms page: ஹரியானா மாநிலம், குருகிராம். Register clause 10: டெல்லி நீதிமன்றங்கள். | Terms page: courts at Gurugram, Haryana. Register clause 10: courts at Delhi. | Not a translation fault. The Tamil copies the English faithfully, and the two English texts name different cities. The owner should confirm which court applies to which document. |
| 3 | `src/i18n/ta/refund.ts` and `terms.ts` ("இடைநிறுத்து") | ...பயன்படுத்தும் வசதியை இடைநிறுத்தலாம் | we may pause / suspend your access | "இடைநிறுத்து" is "pause / suspend", which matches. Please confirm it reads as temporary, not as ending the service. |
| 4 | `src/i18n/ta/shipping.ts` (good to know, third point) | ...நாங்கள் அதைச் சரிசெய்வோம். | ...and we will sort it out. | "சரிசெய்வோம்" is "we will fix it". The English "sort out" is softer. The promise is the same. |

## Also noted (not a Tamil problem)

- The English pricing page still carries a note that "for one outlet" is the writer's own reading (the header comment marks it as an open item for the owner). The Tamil says "for one outlet" as well, so the two agree. The owner should still confirm that the price is per outlet.
- The register clauses (older agreement) still say the Dealer shares User ID and Password and that MDG acts as an independent consultant. The Tamil copies the English; the English header comment says these need the owner's rewrite.
- The binding notice (English binds, Tamil is a convenience) was not part of this check.
