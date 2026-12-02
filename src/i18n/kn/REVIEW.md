# Kannada meaning check for the money and legal pages

For a native Kannada reviewer. Checked 2 Dec 2026. A native Kannada reader has yet to review these files.

## How the check was done

The Kannada text was read back into plain English and compared with the English site copy. The review covered `pricing.ts`, `refund.ts`, `terms.ts`, `register.ts` (including its outlet and planner clauses), `shipping.ts`, `grievance.ts` and `membership.ts`. It checked the actor, the condition, the deadline, and the outcome of each commitment. The prices and cancellation copy on the Kavach Shuruaat page were also checked against its English page.

| Page | Back-translation of the main conditions |
|---|---|
| Pricing | Nine standard services for one outlet. GST is added. There are four additional premium services. The exact premium-inclusive quote is agreed in writing before starting. Pay the first month and tell us by its end if unhappy for any reason. We return the full amount including GST, once per dealer and only for that first month. Khata Kavach is free while new. |
| Refund | Cancel before the next billing month and pay nothing for it. Use continues through the month already paid for. The Dealer's Kavach first-month exception and qualifying mistaken or duplicate charges are returned in full to the original method within 7 working days. The first-month refund ends the subscription. For other approved refunds we send the money within 7 working days of confirmation, and the bank or issuer determines when it appears. Kavach Shuruaat has no first-month or started-month refund. Its unpaid bill closes after 7 days from sending, and payment details can be requested again. |
| Terms | The minimum age is 18 and the user must be able to contract under Indian law. A post-agreement price change or new Khata Kavach charge has at least 30 days' written notice. We may pause access after an unpaid due date. Liability for a claim is capped at what the customer paid in the preceding 12 months, subject to the statutory exception. The Haryana courts at Gurugram alone have jurisdiction. A conflicting signed outlet agreement governs for that outlet. |
| Register | Outlet invoices are due within 10 days of receipt, with the provider entitled to 18% annual interest thereafter. The agreement lasts 1 year and may renew for further 1-year terms unless ended with 30 days' advance written notice. The provider may terminate immediately if the invoice is unpaid past its deadline. Delhi courts alone have jurisdiction. Kavach Shuruaat is ₹199 plus 18% GST, ₹234.82 total, paid by autopay outside the app. Its unpaid bill closes after 7 days, and a started month is excluded from refunds. |
| Shipping | Online delivery only, with no physical item, courier or associated fee. Dealer's Kavach is set up within seven days of agreeing the arrangement in writing. Khata Kavach starts straight away with about a minute of self-setup. The signup language choices are Hindi and English. |
| Grievance | The minimum is 10 characters. The team uses the details only to investigate and reply. The number is given on screen and suffices if no email reaches the address. |
| Membership | The monthly subscription covers the modules used. The price is agreed in writing before starting with no mid-year increase. Each outlet is set up and checked before the next begins, and onboarding is within seven days. |

## Changes made

| File | Kannada before | Kannada now | Why |
|---|---|---|---|
| `register.ts`, planner clause 4 | ಯೋಜನೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗುತ್ತದೆ | ಯೋಜನೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಂತೇ ಇರುತ್ತದೆ | The plan remains paused, which is the state described by the English clause. |
| `refund.ts`, Kavach Shuruaat unpaid bill | ಯೋಜನೆ ಕಾಯುತ್ತದೆ | ಯೋಜನೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಂತಿರುತ್ತದೆ | Makes it clear the plan waits in a paused state while the payment is outstanding. |

## Unsure items for a native reader to confirm

| # | File | Kannada sentence | English | Wording to confirm |
|---|---|---|---|---|
| 1 | `terms.ts`, section 12 and `register.ts`, outlet clause 10 | ಯಾವುದೇ ವಿವಾದವನ್ನು ವಿಚಾರಣೆ ಮಾಡುವ ಅಧಿಕಾರ ಹರಿಯಾಣದ ಗುರುಗ್ರಾಮದ ನ್ಯಾಯಾಲಯಗಳಿಗೆ ಮಾತ್ರ ಇದೆ. / ದೆಹಲಿಯ ನ್ಯಾಯಾಲಯಗಳಿಗೆ ಮಾತ್ರ ಇದೆ (exclusive jurisdiction) | The terms page gives exclusive jurisdiction to Gurugram, Haryana, and the signup contract gives it to Delhi. | Confirm each phrase means those courts alone have authority. The court choice remains an open owner decision. |
| 2 | `register.ts`, outlet clause 8 | ಸೇವೆ ಒದಗಿಸುವವರನ್ನು ರಕ್ಷಿಸಿ ಅವರ ನಷ್ಟವನ್ನು ಭರಿಸಲು (defend and indemnify) dealer ಒಪ್ಪುತ್ತಾರೆ. | The dealer agrees to defend and indemnify the provider. | Confirm this covers both defending proceedings and making good the loss. |
| 3 | `register.ts`, outlet clause 5 | dealer ಮೇಲೆ ವಿಧಿಸಬಹುದಾದ ದಂಡಕ್ಕೆ ಸೇವೆ ಒದಗಿಸುವವರು ಹೊಣೆಗಾರರಾಗುವುದಿಲ್ಲ ಎಂದು ಪಕ್ಷಗಳು ಒಪ್ಪಿವೆ. | The provider is not liable for fines imposed on the dealer for noncompliance in the stated circumstances. | Confirm the long lead-in ties this to the listed causes and the dealer's fines. |
| 4 | `terms.ts`, section 11 | ಯಾವುದೇ ಹಕ್ಕು ದಾವೆಗೆ ಸಂಬಂಧಿಸಿ ನಿಮ್ಮ ಎದುರು ನಮ್ಮ ಒಟ್ಟು ಹೊಣೆಗಾರಿಕೆ, ಆ ಹಕ್ಕು ದಾವೆ ಉಂಟಾಗುವ ಮುಂಚಿನ 12 ತಿಂಗಳಲ್ಲಿ ಸೇವೆಗೆ ನೀವು ನಮಗೆ ಕೊಟ್ಟ ಶುಲ್ಕಕ್ಕೆ ಸೀಮಿತ. | Liability is limited to the fees paid in the 12 months before the claim arose. | Confirm the 12 months are measured back from when the claim arose. |
| 5 | `shipping.ts`, self-setup table | ತಕ್ಷಣ: Khata Kavach Pump app ನಲ್ಲಿ ಸುಮಾರು ಒಂದು ನಿಮಿಷದಲ್ಲಿ ನಿಮ್ಮ pump ಸೇರಿಸಿ. | Straight away, set up your pump in about a minute. | Confirm this reads as setting up the pump in the app. |
| 6 | `grievance.ts`, successful submission | ದಯವಿಟ್ಟು ಈ ಸಂಖ್ಯೆಯನ್ನು ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ. {email} ಗೆ email ತಲುಪದಿದ್ದರೆ ಈ ಸಂಖ್ಯೆಯೊಂದೇ ಸಾಕು. | Note the number down. If the email does not reach you, the number is all you need. | Confirm the number alone is enough to follow up. |

## Also noted

- The English pricing text says “for one outlet.” The Kannada carries that condition, and the source comment still marks it for owner confirmation.
- The account sign-in details in the public terms and the credential sharing required by the signed outlet clauses both follow their respective English text.
- The Kannada registration notice says the translation is provided for convenience and the English terms bind.
