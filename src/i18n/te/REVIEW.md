# Telugu meaning check for pricing, refund, shipping, terms, register, grievance and membership

For the native Telugu reviewer. Date of check: 2 Dec 2026.

This was a machine review. A native Telugu reader has yet to review these files.

## How the check was done

The decision-bearing Telugu clauses were restated in English and compared with the source by topic. The comparison covered who acts and pays, amounts and deadlines, conditions and exceptions, refund and cancellation rules, legal duties, and the court city. A separate script compared the runtime string keys, digits, amounts, link targets and placeholders in all seven translations against English. It checked 479 strings. The Telugu register modal's three extra courtesy-translation labels follow the Bengali modal.

| File | English back-translation of the points checked |
|---|---|
| `pricing.ts` | The paid monthly standard plan covers nine services for one outlet. The full price includes GST; the first month is paid and is refunded in full, including GST, if the dealer tells us by the end of that month, for any reason, once per dealer. The approximate all-services quote includes the standard services and four premium services, with GST extra and the exact price agreed in writing before starting. Khata Kavach is ₹0 while new, with advance warning before charging. Kavach Shuruaat is paid by autopay and begins on first payment; cancellation leaves access to the end of the paid month, with no refund for a started month or first-month guarantee. |
| `refund.ts` | Cancel before the next billing month to avoid the next charge. No cancellation fee. Access continues through the paid month. No partial refund of a started month except for an erroneous charge or the first Dealer's Kavach month. Request the first-month refund by month end; no reason required. Full amount with GST, 7 working days, original method, subscription ends. The Kavach Shuruaat unpaid bill closes 7 days from sending and the plan waits. Full refund for duplicate or erroneous charges or charges for months after cancellation takes effect. Refund sent 7 working days from confirmation; the bank or card issuer controls when it appears. |
| `shipping.ts` | Online software; nothing physical is sent and there is no delivery, courier or handling charge. Dealer's Kavach outlet set up within seven days of written agreement. Khata Kavach works straight away once the pump is set up in about a minute, then transporters can be added on WhatsApp. |
| `terms.ts` | Minimum age 18 and legal capacity under Indian law. Account holder is responsible for staff use. Price held during the agreed period; at least 30 days' written notice before a subsequent change or before charging for Khata Kavach. If payment remains outstanding, access may be suspended; the stated fault and correction conditions apply. Kavach Shuruaat charges via Razorpay autopay outside the app, closes unpaid bills after 7 days, and ends with autopay on switching to Dealer's Kavach. Service data belongs to the customer; on request delete the account and data the law does not require us to keep. Liability is capped at fees paid in the 12 months before the claim arose. Gurugram, Haryana courts alone have jurisdiction. |
| `register.ts` | Outlet agreement preserves the mutual Annexure-I scope and rates, confidentiality, conditional urgent on-site service, the dealer's responsibility for accurate material and the provider's stated limits. The dealer pays within 10 days of receiving the invoice and the provider may charge 18% annual interest thereafter. Dealer agrees to defend and indemnify the provider. One year from signing with successive one-year renewals possible, subject to 30 days' written notice; the provider can end immediately if payment misses the invoice deadline. Delhi courts alone have jurisdiction. Kavach Shuruaat is ₹199 plus 18% GST, ₹234.82 total, and the 7-day unpaid-bill rule applies. |
| `grievance.ts` | A person reviews and replies. Submitted details are used only to look into the issue and reply. A complaint number is sent to the given email where possible; the number shown on screen is sufficient if the email does not arrive. Minimum 10 characters. |
| `membership.ts` | One monthly subscription covers the modules actually activated and used. Price in writing before work starts; no surprise fee or mid-year increase. Each outlet is set up and checked before the next one starts. Onboarding within seven days. |

## Changes made

| File | Telugu before | Telugu now | Why |
|---|---|---|---|
| `refund.ts` | మీ రద్దు అమల్లోకి వచ్చిన తర్వాతి నెలకు డబ్బు తీసుకుంటే. | మీ రద్దు అమల్లోకి వచ్చాక ఏ నెలకైనా డబ్బు తీసుకుంటే. | Covers a charge for any month after cancellation takes effect. |
| `terms.ts` | మాతో వేరే రాత ఒప్పందం కుదుర్చుకుని ఉంటే | మాతో వేరే రాత ఒప్పందంపై సంతకం చేసి ఉంటే | Preserves the condition that the separate agreement has been signed. |
| `terms.ts` | దాని సామర్థ్యానికి మించి భారం పెట్టడానికి, దాన్ని పాడు చేయడానికి ప్రయత్నించకండి. | దాని సామర్థ్యానికి మించి భారం పెట్టకండి. దాన్ని పాడు చేయడానికి ప్రయత్నించకండి. | Makes the overload prohibition explicit. |
| `membership.ts` | మీరు ఎంచుకున్న modules ఆధారంగా | మీరు మొదలుపెట్టిన modules ఆధారంగా | Ties the subscription to activated modules. |

## Unsure items for a native reader to confirm

| # | File | Telugu sentence | English | Doubt |
|---|---|---|---|---|
| 1 | `terms.ts` section 12 and `register.ts` clause 10 | ఏ వివాదమైనా హర్యానాలోని గురుగ్రామ్ న్యాయస్థానాల పరిధిలోకి మాత్రమే వస్తుంది. / ఈ ఒప్పందం కింద సేవా ప్రదాత అందించే సేవల గురించి వచ్చే వివాదాలన్నీ ఢిల్లీ న్యాయస్థానాల పరిధిలోకి మాత్రమే వస్తాయని ఇరు పక్షాలు అంగీకరిస్తాయి. | Courts at Gurugram, Haryana on the terms page. Courts at Delhi in the outlet agreement. | Both cities match their English originals. Confirm the phrasing conveys exclusive jurisdiction in both places. The owner decides the courts. |
| 2 | `register.ts` clause 5 | అటువంటి సందర్భాల్లో PESO/OMC/ప్రభుత్వ నియమాలు లేదా guidelines పాటించకపోవడం, ఆలస్యంగా పాటించడం లేదా పాటించలేకపోవడం వల్ల dealer కు వేసే జరిమానాలకు సేవా ప్రదాత బాధ్యులు కారు. | The provider is not liable for fines or penalties imposed on the dealer for the listed kinds of noncompliance when the stated causes delay or impair service. | Confirm that a reader will tie “అటువంటి సందర్భాల్లో” to the list of causes in the preceding sentence. |
| 3 | `register.ts` clause 8 | ...సేవా ప్రదాతను కాపాడటానికి, నష్టపరిహారం చెల్లించడానికి dealer అంగీకరిస్తారు. | The dealer agrees to defend and indemnify the provider against the listed suits, actions, penalties and liabilities. | Confirm that “కాపాడటానికి” reads as legal defense in context. |
| 4 | `terms.ts` section 9 | మీరు అడిగితే మీ account ను తొలగిస్తాం. చట్టం ప్రకారం మా దగ్గర ఉంచాల్సిన అవసరం లేని సమాచారాన్ని కూడా తొలగిస్తాం. | On request, we delete your account and any data the law does not require us to keep. | Confirm that “మీరు అడిగితే” applies to both sentences. |
| 5 | `refund.ts` cancellation section | మొదలైన నెలకు కొంత డబ్బు తిరిగి ఇవ్వం. పొరపాటున తీసుకున్న చెల్లింపుకి, లేదా Dealer's Kavach లో మీ మొదటి నెలకి ఈ నియమం వర్తించదు. | No partial refund of a month that has begun, unless charged in error or it is the first Dealer's Kavach month. | Confirm “కొంత డబ్బు” reads as a partial refund, and the exceptions read as exceptions to that rule. |
| 6 | `shipping.ts` steps | మొదటి నెల మీకు నచ్చకపోతే ఆ నెల చెల్లింపు మీకు తిరిగి వస్తుంది. | If your first month does not suit you, you get that month's payment back. | The shipping sentence, like English, does not name a product. The refund policy explicitly limits the promise to Dealer's Kavach. |
| 7 | `pricing.ts` Standard card | ఒక outlet కు తొమ్మిది ప్రామాణిక సేవలు. | The nine standard services, for one outlet. | Confirm the one-outlet scope reads clearly. |

## Also noted

- The English pricing source leaves the one-outlet scope as an owner question in a comment. The reader-facing Telugu preserves that scope as written in the English page.
- The English terms page and outlet agreement name different courts. The Telugu follows each source separately.
- Outlet agreement clause 6 describes the provider as an independent consultant acting for the dealer. The Telugu preserves the clause.
