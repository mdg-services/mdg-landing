# Kannada glossary — mdgservices.in

For every translator of the Kannada site dictionaries. Built from the English and Hindi site dictionaries and the Kannada narrator notes. No search data existed (`seo-kn.json` is not there) and no native reader has checked it yet. KEEP = write the English word in English letters. In the Hindi column, "—" means the Hindi site does not use the term, and a Latin word means the Hindi site keeps it in Latin letters.

## 1. Style

- **Register.** Modern written Kannada as a newspaper prints it, read on a phone: short sentences, everyday words. Not literary (ಮಾಡಿರಿ, ತಾವು) and not spoken slang (ಬಂದ್ರೆ, ಮಾಡ್ತೀವಿ, ಇಲ್ಲಾಂದ್ರೆ): write ಬಂದರೆ, ಮಾಡುತ್ತೇವೆ, ಇಲ್ಲದಿದ್ದರೆ.
- **"You".** ನೀವು / ನಿಮ್ಮ / ನಿಮಗೆ (polite plural), always. Never ನೀನು, ನಿನ್ನ, ತಾವು. Commands end in the polite -ಿ / -ಯಿರಿ: ಮಾಡಿ, ಕೇಳಿ, ಕಳುಹಿಸಿ, ತೆರೆಯಿರಿ, ಬರೆಯಿರಿ. "Please" = ದಯವಿಟ್ಟು, only where English says please.
- **No title for the reader.** Never ಸರ್, ಸಾರ್, ಮೇಡಂ, ಅಣ್ಣ, ಅಕ್ಕ, ಸ್ವಾಮಿ, ಶ್ರೀ, ಶ್ರೀಮತಿ, ಮಾನ್ಯ, ಬಾಸ್. Use no address at all, or the name. The owner is ಮಾಲೀಕರು, never a vocative like "ಮಾಲೀಕರೇ".
- **Gender.** Kannada verbs for "you" and "I" carry no gender, so the trap is in "he / she" and in nouns: ಮಾಲೀಕರು (not ಮಾಲೀಕ / ಮಾಲಕಿ), ಚಾಲಕರು, ಅವರು / ಅವರ for any person in a story (never ಅವನು / ಅವಳು, never a verb in -ಾನೆ / -ಾಳೆ). Where English says "he" for the transporter or the nozzle staff, repeat the noun or use ಅವರು.
- **"We".** ನಾವು / ನಮ್ಮ. Every MDG action is done by ನಮ್ಮ ತಂಡ: "a team member calls" = ನಮ್ಮ ತಂಡದವರು ಕರೆ ಮಾಡುತ್ತಾರೆ.
- **Strength of a verb.** must = ಬೇಕು / ಕಡ್ಡಾಯ, may = ಬಹುದು, must not = ಬಾರದು. "We may suspend" = ನಿಲ್ಲಿಸಬಹುದು, never ನಿಲ್ಲಿಸುತ್ತೇವೆ; "we do not promise" stays a denial. A condition (if / unless / only) keeps its word: ಆದರೆ, ಹೊರತು, ಮಾತ್ರ.
- **Sentence marks.** Full stop "." (U+002E, never the danda "।"), "?" and "," as in English, curly quotes “ ” as English has them. A heading or button has no stop if English has none.
- **Latin word + grammar ending.** A SPACE, then the ending: `app ನಲ್ಲಿ`, `WhatsApp ನ`, `report ಕಳುಹಿಸಿ`. Never a hyphen (the checker reads "app-" as another word) and never glued. After a Latin word use only the consonant forms ನ, ನಲ್ಲಿ, ನಿಂದ, ಗೆ, never ಯ / ಯಲ್ಲಿ (the narrator adds a stray vowel to "MDG ಯ"). Leave out ಅನ್ನು when the thing is not a person (`app ತೆರೆಯಿರಿ`); where it is needed write it apart (`report ಅನ್ನು`). A separate word (ಮೂಲಕ, ಬಗ್ಗೆ, ಜೊತೆ) also takes a space (`UPI ಮೂಲಕ`). Plural of a Latin noun = English "s" (`apps`, `bills`), never "-ಗಳು". Use a Latin word only where the English sentence has it: the checker flags a sentence with three or more English words the source lacks.
- **Numbers.** Digits are Latin 0-9, never ೦-೯. A suffix after a digit is joined with no space: 9ರಿಂದ, 18ರಷ್ಟು, 10ನೇ ತರಗತಿ, 26 ನವೆಂಬರ್ 2026ರಂದು. Where English spells a number, spell it: ಒಂದು, ಎರಡು, ಮೂರು, ನಾಲ್ಕು, ಐದು, ಆರು, ಏಳು, ಎಂಟು, ಒಂಬತ್ತು, ಹತ್ತು, ಇಪ್ಪತ್ತು, ಇಪ್ಪತ್ತಾರು. Amounts exactly as English: ₹3,000, ₹234.82, ₹2 ಲಕ್ಷ, ₹250 ಕೋಟಿ. Percent glued: 18%, "18% GST". Units with a figure stay Latin (200 L, 12 KL, 35 m, 15°C, 9 MB); the word alone is ಲೀಟರ್, ಕಿಲೋಲೀಟರ್, ರೂಪಾಯಿ.
- **Dates and times.** 26 ನವೆಂಬರ್ 2026. Months exactly as `languages.ts` lists them: ಜನವರಿ, ಫೆಬ್ರವರಿ, ಮಾರ್ಚ್, ಏಪ್ರಿಲ್, ಮೇ, ಜೂನ್, ಜುಲೈ, ಆಗಸ್ಟ್, ಸೆಪ್ಟೆಂಬರ್, ಅಕ್ಟೋಬರ್, ನವೆಂಬರ್, ಡಿಸೆಂಬರ್. Opening hours, one fixed phrase everywhere: **ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ**. "Seven days a week" = ವಾರದ ಎಲ್ಲ ದಿನ.
- **After a final virama** put U+200C before ನ so the letters do not fuse: ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ, ಲೀಟರ್‌ಗೆ.

## 2. Names and taglines

| English | Write it as | Rule |
|---|---|---|
| MDG Services, MDG, Marketing Discipline Guidelines (MDG 2024) | same | Latin letters, never spelled in Kannada. `MDG Services ನ`, not `MDG ಯ`. |
| Dealer's Kavach / Dealer Kavach | same | Latin, exactly as the English file prints it; never swap one for the other. Where English prints "Dealer's कवच" (`meta.ts`, the hero's inline mark) keep the Devanagari कवच untouched. |
| Khata Kavach (Pump, Transporter), Kavach Shuruaat, Prepare Pro Manager | same | Latin. |
| VRUOOM PRIVATE LIMITED, CIN | same | Latin capitals; the number is filled in by the page. |
| Fueling Success; the four E's (Empower, Enhance, Enable, Engage) | same | Brand device; stays English. |
| "Paperwork, handled. You run the pump." (`hero.headline`) | ಕಾಗದಪತ್ರದ ಕೆಲಸ, / ನಮಗೆ ಬಿಡಿ. / pump ನೀವು ನಡೆಸಿ. | Same three lines; the gold middle line keeps the promise word. "Handled" = ನಮಗೆ ಬಿಡಿ, never ನಮ್ಮ ಹೊಣೆ (reads as legal liability). |
| "Credit fuel, no paper coupons." / "Every litre written once. Seen by both." / "We don't lend. We keep the account." | credit ಮೇಲೆ ಇಂಧನ, ಕಾಗದದ ಚೀಟಿ ಇಲ್ಲ. / ಪ್ರತಿ ಲೀಟರ್ ಒಮ್ಮೆ ಬರೆದದ್ದು. ಇಬ್ಬರಿಗೂ ಕಾಣುತ್ತದೆ. / ನಾವು ಸಾಲ ಕೊಡುವುದಿಲ್ಲ. ಲೆಕ್ಕ ಇಡುತ್ತೇವೆ. | Khata Kavach lines: no "best", no "No. 1". |
| "Maximize profit. Minimize loss. Never a missed deadline." / "Your satisfaction fuels our energy." | ಲಾಭ ಹೆಚ್ಚು. ನಷ್ಟ ಕಡಿಮೆ. ಗಡುವು ಎಂದೂ ತಪ್ಪದು. / ನಿಮ್ಮ ತೃಪ್ತಿಯೇ ನಮ್ಮ ಶಕ್ತಿ. | Same rhythm as English; "Never a missed deadline" is English's own claim, no stronger. |
| `meta.title`, `meta.description` | prefix `Dealer's कवच · MDG Services:` unchanged, then the tagline | Search exception, a judgement call: in `meta` and `og` fields write ಪೆಟ್ರೋಲ್ ಬಂಕ್ once; in the page body write `petrol pump`. |
| Fixed notices (`docs.bindingNotice`, `register.bindingNotice`, `readEnglish` / `showEnglish`, `showHindi`) | ಈ ಕನ್ನಡ ಅನುವಾದ ನಿಮ್ಮ ಅನುಕೂಲಕ್ಕಾಗಿ ಮಾತ್ರ. ಕಾನೂನಿನ ಪ್ರಕಾರ ಇಂಗ್ಲಿಷ್ ಪಠ್ಯವೇ ಮಾನ್ಯ. (register page: ಈ ಕನ್ನಡ ಅನುವಾದ ನಿಮ್ಮ ಅನುಕೂಲಕ್ಕಾಗಿ ಮಾತ್ರ, ನೀವು ಏನನ್ನು ಒಪ್ಪುತ್ತಿದ್ದೀರಿ ಎಂದು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು. ಕಾನೂನಿನ ಪ್ರಕಾರ ಇಂಗ್ಲಿಷ್ ನಿಯಮಗಳೇ ಮಾನ್ಯ.) / ಇಂಗ್ಲಿಷ್ ಮೂಲ ಓದಿ / ಕನ್ನಡದಲ್ಲಿ ಓದಿ | Same words every time. `...Deva` accent fields: `undefined` where the type allows, else ಉಚಿತ (`tollFreeDeva`); `switchToEnglish` / `switchToHindi` as English has them. |

Taglines: 3 to 7 words, the English rhythm and line breaks, the polite form, one idea. Never add a promise English does not make.

## 3. Kept in English letters (KEEP)

Every word here is KEEP: Latin letters, never ಆ್ಯಪ್ / ರಿಪೋರ್ಟ್ / ಬಟನ್ / ಟ್ಯಾಂಕರ್ / ಇನ್‌ವಾಯ್ಸ್ / ಲೈಸೆನ್ಸ್ / ನೋಜಲ್ / ಸ್ಟಾಕ್ (AVOID those spellings).

| Group | KEEP |
|---|---|
| Names and brands | MDG, MDG Services, Dealer Kavach, Dealer's Kavach, Khata Kavach, Kavach Shuruaat, Prepare Pro Manager, VRUOOM PRIVATE LIMITED, WhatsApp, Razorpay, Google, Google Play, Play Store, App Store, Chrome, iPhone, Android, IndianOil, BPCL, HPCL, MoRTH, NHAI, PPAC, PNGRB |
| Portals, schemes, codes | SDMS, IRAS, SAP, DSR, DAR, DOD, D.O.D, AAC, QRC, MDT, Dhruva, XTRA, XTRA Rewards, Safety & Swachhta, Weights & measures, Legal Metrology, PESO, OMC, GST, GSTIN, CIN, UPI, PAN, KYC, NDA, PDF, QR, OTP, PIN, SMS, NOC, Fire NOC, LOI, CNG, MS, HSD, E20, KL, L, kg, m, Form XIV, Annexure-I, Type A, Type B, ATR, SC/ST/OBC |
| Phone and screen | app, apps, chat, button, link, login, password, photo, alert, email, mobile, phone, online, website, browser, download, menu, screen, video, film, subtitles, assistant, reminder, mic, recording, signal, network, internet, demo, FAQ, "Talk live" |
| Money | bill, invoice, GST invoice, credit, autopay, UPI transfer, bank transfer, debit card, credit card, netbanking, wallet, commission, letterhead, statement, toll-free |
| Pump and trade | pump, petrol pump, petrol, diesel, tank, tanker, nozzle, dispenser, dip, density, stock, outlet, dealer, dealership, transporter, manager, fill, full tank, sample, seal, lab, mobile lab, portal, module, onboarding, automation, vendor, campaign, declaration, calibration, subsidy, subsidy claim, permit, work permit, licence, notice, show-cause notice, load plan, mock drill, water ingress, sales officer, follow up, affidavit, brochure, draw, bidding, agent, toilet, premium, standard, digital, brand, private limited |

**Decided NOT to keep** although dealers sometimes say them in English (a plain Kannada word exists and is used): inspection, compliance, renewal, penalty, refund, subscription, plan, team, message, register, account, payment, receipt, complaint, grievance, support, guide, truck, owner, staff, company, price, deadline, application. **Written in Kannada letters on purpose:** place and person names (ಬೆಂಗಳೂರು, ಮೈಸೂರು, ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ, ಮಂಗಳೂರು, ಬೆಳಗಾವಿ, ದೆಹಲಿ, ಗುರುಗ್ರಾಮ, ಹರಿಯಾಣ, ಭಾರತ), the languages (ಕನ್ನಡ, ಹಿಂದಿ, ಹಿಂಗ್ಲಿಷ್, ಇಂಗ್ಲಿಷ್), unit words (ಲೀಟರ್, ರೂಪಾಯಿ), ಲಾರಿ, and the one search word ಪೆಟ್ರೋಲ್ ಬಂಕ್ (meta only).

## 4. Recurring terms

| English | Hindi site word | Kannada word |
|---|---|---|
| **The screen and the page** | | |
| home | होम | ಮುಖಪುಟ |
| menu | मेन्यू | KEEP menu |
| open / close | खोलें / बंद करें | ತೆರೆಯಿರಿ / ಮುಚ್ಚಿ |
| page | पेज | ಪುಟ |
| language / other languages | भाषा / अन्य भाषाएँ | ಭಾಷೆ / ಇತರ ಭಾಷೆಗಳು |
| talk to us | बात कीजिए | ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ (now = ಈಗಲೇ ಮಾತನಾಡಿ) |
| call us / call (noun) | कॉल कीजिए / कॉल | ನಮಗೆ ಕರೆ ಮಾಡಿ / ಕರೆ |
| tap / press / hold | टैप / दबाइए / दबाए रखिए | ಒತ್ತಿ / ಒತ್ತಿ ಹಿಡಿಯಿರಿ (tap to call = ಕರೆ ಮಾಡಲು ಒತ್ತಿ) |
| type / write / enter | लिखिए | ಬರೆಯಿರಿ |
| pick / choose | चुनिए | ಆರಿಸಿ |
| send | भेजिए | ಕಳುಹಿಸಿ (sending… = ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…) |
| submit | भेजिए | ಸಲ್ಲಿಸಿ (submitting… = ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ…) |
| show / hide | दिखाइए / छिपाइए | ತೋರಿಸಿ / ಮರೆಮಾಡಿ |
| switch on / on / off | चालू / बंद | ಚಾಲೂ ಮಾಡಿ / ಚಾಲೂ / ನಿಲ್ಲಿಸಿದ |
| required (field marked *) | ज़रूरी | ಕಡ್ಡಾಯ (field = ಕ್ಷೇತ್ರ) |
| thank you | धन्यवाद | ಧನ್ಯವಾದಗಳು |
| please try again | कृपया दोबारा कोशिश कीजिए | ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ |
| something went wrong | कुछ गड़बड़ हो गई | ಏನೋ ತಪ್ಪಾಗಿದೆ |
| received / got it | मिल गया | ಸ್ವೀಕರಿಸಲಾಗಿದೆ |
| not now | अभी नहीं | ಈಗ ಬೇಡ |
| back to home | होम पर वापस | ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ |
| last updated | आख़िरी बदलाव | ಕೊನೆಯ ಬದಲಾವಣೆ |
| on this page | इस पेज पर | ಈ ಪುಟದಲ್ಲಿ |
| why us | हम क्यों | ನಮ್ಮನ್ನೇ ಏಕೆ |
| how it works | कैसे चलता है | ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ |
| pricing / price | क़ीमत | ಬೆಲೆ |
| about us | हमारे बारे में | ನಮ್ಮ ಬಗ್ಗೆ |
| contact us / get in touch | संपर्क कीजिए | ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ |
| explore | और देखिए | ಇನ್ನಷ್ಟು ನೋಡಿ |
| process | प्रोसेस | ಪ್ರಕ್ರಿಯೆ |
| our apps / products | हमारे ऐप | ನಮ್ಮ apps |
| get the app / download | ऐप डाउनलोड करें / ऐप लीजिए | app ಪಡೆಯಿರಿ / download ಮಾಡಿ |
| watch the film | फ़िल्म देखिए | film ನೋಡಿ |
| company / policies | कंपनी / नीतियाँ | ಕಂಪನಿ / ನೀತಿಗಳು |
| all rights reserved | सभी अधिकार सुरक्षित | ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ |
| **People and contact** | | |
| our team | हमारी टीम | ನಮ್ಮ ತಂಡ |
| a real person | असली इंसान | ನಿಜವಾದ ವ್ಯಕ್ತಿ |
| support / help | सपोर्ट / मदद | ಸಹಾಯ (Automation ಸಹಾಯ, ಲೆಕ್ಕಪತ್ರ ಸಹಾಯ) |
| our line / helpline | हमारी लाइन | ನಮ್ಮ ಸಹಾಯವಾಣಿ |
| help desk / the desk | डेस्क | ಸಹಾಯ ಕೇಂದ್ರ |
| toll-free number | टोल-फ़्री नंबर | toll-free ಸಂಖ್ಯೆ |
| free call | Free call | ಉಚಿತ ಕರೆ |
| mobile number | मोबाइल नंबर | mobile ಸಂಖ್ಯೆ |
| callback | कॉलबैक | ಮರಳಿ ಕರೆ (we call you back = ನಾವೇ ಮರಳಿ ಕರೆ ಮಾಡುತ್ತೇವೆ) |
| leave your number | अपना नंबर छोड़िए | ನಿಮ್ಮ ಸಂಖ್ಯೆ ನೀಡಿ |
| name / place | नाम / जगह | ಹೆಸರು / ಊರು |
| assistant | सहायक / असिस्टेंट | KEEP assistant |
| guide | गाइड | ಮಾರ್ಗದರ್ಶಿ (guides = ಮಾರ್ಗದರ್ಶಿಗಳು) |
| tool | — | ಉಪಕರಣ |
| question / answer | सवाल / जवाब | ಪ್ರಶ್ನೆ / ಉತ್ತರ |
| listening / speaking / thinking | सुन रहे हैं / बोल रहे हैं / सोच रहे हैं | ಆಲಿಸುತ್ತಿದ್ದೇವೆ / ಮಾತನಾಡುತ್ತಿದ್ದೇವೆ / ಯೋಚಿಸುತ್ತಿದ್ದೇವೆ |
| mic / mute / unmute | माइक / माइक बंद / माइक चालू | KEEP mic / mic ನಿಲ್ಲಿಸಿ / mic ಚಾಲೂ ಮಾಡಿ |
| recording / end call | रिकॉर्डिंग / कॉल बंद कीजिए | KEEP recording / ಕರೆ ಮುಗಿಸಿ |
| Hindi, Hinglish and English (keep this list as English has it) | हिंदी, हिंग्लिश या अंग्रेज़ी | ಹಿಂದಿ, ಹಿಂಗ್ಲಿಷ್ ಮತ್ತು ಇಂಗ್ಲಿಷ್ (or = ಅಥವಾ) |
| **Account and sign-in** | | |
| account | खाता | ಖಾತೆ |
| accounts (bookkeeping) | अकाउंट्स | ಲೆಕ್ಕಪತ್ರ |
| sign up / register | साइन अप / रजिस्टर | ನೋಂದಣಿ ಮಾಡಿ (enrolment = ನೋಂದಣಿ) |
| log in / sign in | साइन इन | login ಮಾಡಿ |
| forgot the password | पासवर्ड भूल गए | password ಮರೆತಿದ್ದೀರಾ |
| password / PIN / OTP | पासवर्ड / PIN / — | KEEP |
| access | इस्तेमाल | ಬಳಕೆ (may pause your access = ನಿಮ್ಮ ಬಳಕೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಬಹುದು) |
| data | डेटा | KEEP data |
| information / details | जानकारी | ಮಾಹಿತಿ / ವಿವರಗಳು |
| privacy / privacy policy | प्राइवेसी | ಗೌಪ್ಯತೆ / ಗೌಪ್ಯತಾ ನೀತಿ |
| confidential | गोपनीय | ಗೌಪ್ಯ |
| share (never share your number) | साझा | ಹಂಚಿಕೊಳ್ಳುವುದಿಲ್ಲ |
| digit / character / at least | अंक / — / कम से कम | ಅಂಕಿ / ಅಕ್ಷರ / ಕನಿಷ್ಠ |
| **Services and compliance** | | |
| service(s) | सेवा | ಸೇವೆ / ಸೇವೆಗಳು |
| SDMS / MDG / Inspection Compliance | SDMS का सारा काम / MDG की रोज़ाना जाँच / इंस्पेक्शन की तैयारी | SDMS ನಿಯಮ ಪಾಲನೆ / MDG ನಿಯಮ ಪಾಲನೆ / ತಪಾಸಣೆ ನಿಯಮ ಪಾಲನೆ |
| Document Reminders | काग़ज़ों के रिमाइंडर | ದಾಖಲೆಗಳ reminders |
| Automation / Web Portal / XTRA Campaign Support | ऑटोमेशन सपोर्ट / वेब पोर्टल सपोर्ट / XTRA कैंपेन सपोर्ट | Automation ಸಹಾಯ / Web Portal ಸಹಾಯ / XTRA Campaign ಸಹಾಯ |
| D.O.D & Stock Punctuality | DOD और समय पर स्टॉक | D.O.D ಮತ್ತು ಸಮಯಕ್ಕೆ stock |
| Digital Payment Reconciliation | डिजिटल पेमेंट का मिलान | digital payment ಲೆಕ್ಕ ತಾಳೆ |
| Quick Response for Safety | सुरक्षा के लिए तुरंत मदद | ಸುರಕ್ಷತೆಗೆ ತ್ವರಿತ ಸ್ಪಂದನೆ |
| Account Support / Cyber Security | अकाउंट्स में मदद / साइबर सुरक्षा | ಲೆಕ್ಕಪತ್ರ ಸಹಾಯ / cyber ಸುರಕ್ಷತೆ |
| compliance | — | ನಿಯಮ ಪಾಲನೆ |
| declaration | डिक्लेरेशन | KEEP declaration |
| inspection | इंस्पेक्शन | ತಪಾಸಣೆ (inspection-ready = ತಪಾಸಣೆಗೆ ಸಿದ್ಧ) |
| stock variation | स्टॉक वेरिएशन | stock ವ್ಯತ್ಯಾಸ |
| calibration | — | KEEP calibration |
| licence | लाइसेंस | KEEP licence |
| NOC | अनापत्ति प्रमाणपत्र (NOC) | KEEP NOC |
| renewal | रिन्युअल | ನವೀಕರಣ |
| validity / valid | वैध | ಮಾನ್ಯತಾ ಅವಧಿ / ಮಾನ್ಯ |
| expires | ख़त्म | ಅವಧಿ ಮುಗಿಯುತ್ತದೆ |
| deadline | आख़िरी तारीख़ | ಗಡುವು |
| due date | तय तारीख़ | ಕೊನೆಯ ದಿನಾಂಕ |
| reminder | रिमाइंडर | KEEP reminder |
| penalty / fine | पेनल्टी / जुर्माना | ದಂಡ |
| default | — | ಲೋಪ (default on payment = ಪಾವತಿ ಬಾಕಿ) |
| notice | नोटिस | KEEP notice |
| Legal Metrology / Weights & measures | Weights & measures | KEEP |
| pollution consent | — | ಮಾಲಿನ್ಯ ನಿಯಂತ್ರಣ ಒಪ್ಪಿಗೆ |
| fire safety | Fire NOC | ಅಗ್ನಿ ಸುರಕ್ಷತೆ (Fire NOC stays KEEP) |
| work permit | वर्क परमिट | KEEP work permit |
| mock drill | Mock drill | KEEP mock drill |
| subsidy / subsidy claim | सब्सिडी / — | KEEP |
| sales officer | — | KEEP sales officer |
| oil company / OMC | तेल कंपनी / OMC | ತೈಲ ಕಂಪನಿ / KEEP OMC |
| DSR, SDMS, IRAS, DOD | DSR, SDMS | KEEP |
| credit and DOD | — | KEEP credit and DOD |
| tanker / load plan / water ingress | टैंकर / — / — | KEEP tanker / KEEP load plan / KEEP water ingress |
| monitoring | निगरानी | ನಿಗಾ (continuous = ನಿರಂತರ ನಿಗಾ) |
| reconciliation | मिलान | ಲೆಕ್ಕ ತಾಳೆ |
| filing | फ़ाइलिंग | ಸಲ್ಲಿಕೆ |
| follow up, chase | फ़ॉलो-अप, पीछा | KEEP follow up (follow up ಮಾಡಿ) |
| paperwork | काग़ज़ी काम | ಕಾಗದಪತ್ರದ ಕೆಲಸ |
| hassle / headache | झंझट | ತಲೆನೋವು (run-around = ಅಲೆದಾಟ) |
| documents / records | दस्तावेज़ / रिकॉर्ड | ದಾಖಲೆಪತ್ರಗಳು / ದಾಖಲೆ |
| report / daily report | रिपोर्ट / रोज़ की रिपोर्ट | KEEP report / ದಿನದ report |
| report a problem (verb) | बताइए | ತಿಳಿಸಿ (raise a complaint = ದೂರು ದಾಖಲಿಸಿ) |
| figures | आँकड़े | ಅಂಕಿಅಂಶಗಳು |
| cycle (repeat) | चक्र | ಚಕ್ರ |
| maintenance | — | ನಿರ್ವಹಣೆ |
| safety / quick response | सुरक्षा / तुरंत मदद | ಸುರಕ್ಷತೆ / ತ್ವರಿತ ಸ್ಪಂದನೆ |
| monthly wages | महीने की मज़दूरी | ತಿಂಗಳ ಸಂಬಳ |
| not working / down | बंद | ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ |
| cut-off (time) | कट-ऑफ़ | ಕೊನೆಯ ಸಮಯ |
| hour / minute / day / week / month / year | घंटे / मिनट / दिन / हफ़्ता / महीना / साल | ಗಂಟೆ / ನಿಮಿಷ / ದಿನ / ವಾರ / ತಿಂಗಳು / ವರ್ಷ (year-round = ವರ್ಷವಿಡೀ) |
| **Pump and trade (all KEEP)** | | |
| dealer, dealership, outlet, pump | डीलर, डीलरशिप, आउटलेट, पंप | KEEP all four |
| tank, tanker, nozzle, dispenser | टैंक, टैंकर, नोज़ल, डिस्पेंसर | KEEP all four |
| stock, density, sample | स्टॉक, डेंसिटी, सैंपल | KEEP all three (dip, seal: KEEP) |
| app, chat, report, button, photo | ऐप, चैट, रिपोर्ट, बटन, फ़ोटो | KEEP all five |
| **Billing, payment, legal** | | |
| subscription | सब्सक्रिप्शन | ಚಂದಾದಾರಿಕೆ |
| plan | प्लान | ಯೋಜನೆ |
| autopay | ऑटोपे | KEEP autopay |
| payment / pay / paid | भुगतान | ಪಾವತಿ / ಪಾವತಿಸಿ / ಪಾವತಿಸಿದ |
| price / rate / amount | क़ीमत / रेट / रक़म | ಬೆಲೆ / ದರ / ಮೊತ್ತ |
| a month / monthly | महीना / महीने का | ತಿಂಗಳಿಗೆ / ತಿಂಗಳ |
| plus GST / in all | GST अलग / कुल | ಜೊತೆಗೆ GST / ಒಟ್ಟು |
| free / free while it is new | मुफ़्त / — | ಉಚಿತ / ಹೊಸದಾಗಿರುವವರೆಗೆ ಉಚಿತ |
| first month money-back | पहले महीने का पैसा वापस | ಮೊದಲ ತಿಂಗಳ ಹಣ ವಾಪಸ್ (promise = ಭರವಸೆ) |
| refund | रिफ़ंड | ಮರುಪಾವತಿ |
| cancel / cancellation | रद्द / कैंसिलेशन | ರದ್ದು ಮಾಡಿ / ರದ್ದತಿ |
| pause (not stop) | रुका रहता है | ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗುತ್ತದೆ |
| stop / closed (a bill) | बंद | ನಿಲ್ಲಿಸು / ಮುಚ್ಚಲಾಗುತ್ತದೆ |
| bill / invoice | बिल / इनवॉइस | KEEP bill / invoice |
| receipt | रसीद | ರಸೀದಿ |
| due (balance owed) | बाकी | ಬಾಕಿ |
| interest (18% a year) | ब्याज | ಬಡ್ಡಿ (a year = ವರ್ಷಕ್ಕೆ) |
| fee / charge | फ़ीस / शुल्क | ಶುಲ್ಕ (no surprise fees = ಹೇಳದೆ ಬರುವ ಶುಲ್ಕ ಇಲ್ಲ) |
| card / wallet / netbanking | कार्ड / वॉलेट / नेटबैंकिंग | KEEP |
| secure page | सुरक्षित पेज | ಸುರಕ್ಷಿತ ಪುಟ |
| in writing / written | लिखित में | ಬರವಣಿಗೆಯಲ್ಲಿ / ಲಿಖಿತ |
| price locked / fixed | तय | ನಿಗದಿ / ನಿಗದಿತ ಬೆಲೆ |
| terms and conditions | नियम व शर्तें | ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು |
| agreement / clause | समझौता / शर्त | ಒಪ್ಪಂದ / ಷರತ್ತು |
| party / Service Provider | पक्ष / सेवा प्रदाता | ಪಕ್ಷ / ಸೇವೆ ಒದಗಿಸುವವರು (Service Provider) |
| agree | सहमत | ಒಪ್ಪುತ್ತೇನೆ (I have read and agree = ನಾನು ಓದಿ ಒಪ್ಪಿದ್ದೇನೆ) |
| liability / responsible | ज़िम्मेदारी | ಹೊಣೆಗಾರಿಕೆ / ಹೊಣೆ |
| defend and indemnify | बचाव करेगा / नुक़सान भरेगा | ರಕ್ಷಿಸಿ ನಷ್ಟ ಭರಿಸುವುದು (defend and indemnify) |
| independent consultant / on behalf of | स्वतंत्र सलाहकार / की ओर से | ಸ್ವತಂತ್ರ ಸಲಹೆಗಾರ (independent Consultant) / ಪರವಾಗಿ |
| force majeure | हमारे बस के बाहर | ನಮ್ಮ ನಿಯಂತ್ರಣ ಮೀರಿದ ಕಾರಣ |
| jurisdiction | अधिकार क्षेत्र | ನ್ಯಾಯವ್ಯಾಪ್ತಿ (exclusive: "X ನ್ಯಾಯಾಲಯಗಳಿಗೆ ಮಾತ್ರ ನ್ಯಾಯವ್ಯಾಪ್ತಿ ಇದೆ", never ವಿಶೇಷ alone) |
| court / dispute / law | अदालत / विवाद / क़ानून | ನ್ಯಾಯಾಲಯ / ವಿವಾದ / ಕಾನೂನು |
| grievance / complaint | शिकायत | ದೂರು |
| grievance number | शिकायत नंबर | ದೂರು ಸಂಖ್ಯೆ |
| acknowledgement | — | ಸ್ವೀಕೃತಿ |
| legal advice | क़ानूनी सलाह | ಕಾನೂನು ಸಲಹೆ |
| registered office / address | — | ನೋಂದಾಯಿತ ಕಚೇರಿ / ವಿಳಾಸ |
| **Khata Kavach** | | |
| credit / credit limit | उधार / उधार की सीमा | KEEP credit / credit ಮಿತಿ |
| lend (never lends) | — | ಸಾಲ ನೀಡು |
| fill | फ़िल | KEEP fill |
| request (transporter's) | रिक्वेस्ट | ವಿನಂತಿ |
| paper coupon / slip | कच्ची पर्ची | ಕಾಗದದ ಚೀಟಿ / ಚೀಟಿ |
| light (green, amber, red) | लाइट (हरी, पीली, लाल) | ದೀಪ (ಹಸಿರು, ಹಳದಿ, ಕೆಂಪು) |
| truck / vehicle | गाड़ी | ಲಾರಿ / ವಾಹನ |
| truck number | गाड़ी का नंबर | ಲಾರಿ ಸಂಖ್ಯೆ |
| nozzle man | नोज़ल मैन | nozzle ಸಿಬ್ಬಂದಿ |
| owner / pump owner | मालिक | ಮಾಲೀಕರು / pump ಮಾಲೀಕರು |
| manager (munshi) | मैनेजर (मुंशी) | KEEP manager (munshi) |
| staff / driver | स्टाफ़ / ड्राइवर | ಸಿಬ್ಬಂದಿ / ಚಾಲಕರು |
| transporter | ट्रांसपोर्टर | KEEP transporter |
| shared account book | साझा खाता | ಇಬ್ಬರೂ ನೋಡುವ ಲೆಕ್ಕದ ಪುಸ್ತಕ |
| line (one entry) | लाइन | ಸಾಲು |
| fuel | तेल | ಇಂಧನ |
| **Kavach Shuruaat (opening a pump)** | | |
| dealer selection | डीलर का चयन | dealer ಆಯ್ಕೆ |
| draw of lots / bidding | ड्रॉ / बोली | KEEP draw / bidding |
| application / apply / applicant | आवेदन / आवेदक | ಅರ್ಜಿ / ಅರ್ಜಿ ಸಲ್ಲಿಸಿ / ಅರ್ಜಿದಾರರು |
| eligible | योग्य | ಅರ್ಹ |
| age / citizen / women / ex-servicemen | — / — / महिलाएँ / पूर्व सैनिकों | ವಯಸ್ಸು / ನಾಗರಿಕ / ಮಹಿಳೆಯರು / ಮಾಜಿ ಸೈನಿಕರು |
| land / plot | ज़मीन / प्लॉट | ಜಮೀನು / ನಿವೇಶನ (a site = ಜಾಗ) |
| agricultural land / conversion | खेती की ज़मीन / ग़ैर-कृषि उपयोग | ಕೃಷಿ ಭೂಮಿ / ಭೂ ಪರಿವರ್ತನೆ |
| lease | लीज़ | ಗುತ್ತಿಗೆ |
| highway / National Highway | हाईवे / नेशनल हाईवे | ಹೆದ್ದಾರಿ / ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿ |
| authority / officer / office | अथॉरिटी / अधिकारी / दफ़्तर | ಪ್ರಾಧಿಕಾರ / ಅಧಿಕಾರಿ / ಕಚೇರಿ (District Authority = ಜಿಲ್ಲಾ ಪ್ರಾಧಿಕಾರ) |
| approval / permission / consent | मंज़ूरी / — / — | ಅನುಮೋದನೆ / ಅನುಮತಿ / ಒಪ್ಪಿಗೆ |
| security deposit | सिक्योरिटी डिपॉज़िट | ಭದ್ರತಾ ಠೇವಣಿ |
| reserved category | आरक्षित वर्ग | ಮೀಸಲು ವರ್ಗ |
| advertisement | विज्ञापन | ಜಾಹೀರಾತು |
| rules / guidelines / rule books | नियम / गाइडलाइन | ನಿಯಮಗಳು / ಮಾರ್ಗಸೂಚಿಗಳು / ನಿಯಮ ಪುಸ್ತಕಗಳು |
| official (only where English says it) | — | ಅಧಿಕೃತ |
| general guidance | सामान्य जानकारी | ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ |
| source | स्रोत | ಮೂಲ |
| department / government / state | विभाग / सरकार / राज्य | ಇಲಾಖೆ / ಸರ್ಕಾರ / ರಾಜ್ಯ |
| shortly | जल्द | ಶೀಘ್ರದಲ್ಲೇ |
| every day / seven days a week | हर दिन | ಪ್ರತಿದಿನ / ವಾರದ ಎಲ್ಲ ದಿನ |
| working days | कार्य दिवस | ಕೆಲಸದ ದಿನಗಳು |

## 5. Words to avoid

- **Titles and relations for the reader:** ಸರ್, ಸಾರ್, ಮೇಡಂ, ಸಾಹೇಬರೇ, ಅಣ್ಣ, ಅಕ್ಕ, ಸ್ವಾಮಿ, ಶ್ರೀ, ಶ್ರೀಮತಿ, ಮಾನ್ಯ, ಬಾಸ್ (the checker flags ಸರ್).
- **Gender traps:** ಅವನು, ಅವಳು, ಅವನ, ಅವಳ, ಮಾಲೀಕ, ಮಾಲಕಿ, ಚಾಲಕ, ಚಾಲಕಿ, ತನ್ನ for a person, a verb in ಮಾಡುತ್ತಾನೆ / ಮಾಡುತ್ತಾಳೆ. Use ಅವರು, ಮಾಲೀಕರು, ಚಾಲಕರು, ಮಾಡುತ್ತಾರೆ.
- **Heavy official words nobody says to a dealer:** ದೂರವಾಣಿ, ಚರವಾಣಿ, ಅಂತರ್ಜಾಲ, ತಂತ್ರಾಂಶ, ಗಣಕಯಂತ್ರ, ಜಾಲತಾಣ, ದತ್ತಾಂಶ, ಸಂಕೇತಪದ, ಸಂವಹನ, ವಿಳಂಬ, ಅನುಷ್ಠಾನ, ಕಾರ್ಯಾಚರಣೆ. Use phone, internet, software, computer, website, data, password (all KEEP), ಮಾತು / ಸಂಪರ್ಕ, ತಡ, ಕೆಲಸ.
- **Urdu-Hindi words Kannada does not use:** ಹಿಸಾಬ್ (use ಲೆಕ್ಕ), ಜರೂರ್ (ಅಗತ್ಯ), ಗಲತ್ (ತಪ್ಪು), ಉಧಾರ್ / ಉಧಾರಿ (credit), ಪರ್ಚಿ (ಚೀಟಿ), ನಿಶುಲ್ಕ (ಉಚಿತ), ಸೇವಾ ಪ್ರದಾತ (ಸೇವೆ ಒದಗಿಸುವವರು), ಕಾರ್ಯ ದಿವಸ (ಕೆಲಸದ ದಿನ). ಪುಕ್ಕಟೆ is slang for "free" and sounds cheap: ಉಚಿತ.
- **False friends:** ಬಂದ್ is a strike or shutdown in Karnataka, not "closed": close = ಮುಚ್ಚು, stop = ನಿಲ್ಲಿಸು. ಸಾಲ is a loan or debt, not Hindi साल "year": year = ವರ್ಷ. ಪಾಠ is a lesson, not Hindi पाठ "text": text = ಪಠ್ಯ. ತಪ್ಪಿಸು means to dodge: "never miss a deadline" = ಗಡುವು ತಪ್ಪದು. ಅನುಸರಣೆ means compliance, not "follow-up". ಹಿಂಬಾಲಿಸು sounds like trailing someone, not a follow-up. "By mistake" is ತಪ್ಪಾಗಿ, never ಮೋಸದಿಂದ (deceit). Money taken is ಕಡಿತ, never ವಸೂಲಿ (forced recovery). ಖಾತಾ in Karnataka is the property record, so the account is ಖಾತೆ and the brand stays Latin.
- **Words that sound like a promise:** ಖಾತರಿ, ಗ್ಯಾರಂಟಿ, ಖಂಡಿತ, ಖಚಿತವಾಗಿ, ತಪ್ಪದೆ, ಅತ್ಯುತ್ತಮ, ಶ್ರೇಷ್ಠ, ನಂ. 1, 100%, "ಯಾವುದೇ ತೊಂದರೆ ಇಲ್ಲ", ಅಧಿಕೃತ / ಮಾನ್ಯತೆ ಪಡೆದ (unless English says official). Never ಉಚಿತ ತಿಂಗಳು or ಉಚಿತ ಪ್ರಯೋಗ (the first month is paid). "Shortly" is ಶೀಘ್ರದಲ್ಲೇ, never ತಕ್ಷಣ (immediately). Nothing that says a dealership, licence or approval will be got.
- **Do not copy the Hindi where it departs from English.** Hindi turns "A person, not a menu" into "a person, not a machine" (मशीन नहीं). Write ವ್ಯಕ್ತಿ, menu ಅಲ್ಲ; never ಯಂತ್ರ or ರೋಬೋಟ್. Every action is done by ನಮ್ಮ ತಂಡ.
- **Script:** Kannada digits ೦-೯, the danda "।", letters of another script (the कवच mark excepted), Hindi spellings in Kannada letters, and any KEEP word spelled in Kannada letters.
- **Language list:** do not add ಕನ್ನಡ to "Hindi, Hinglish and English" where English lists the app's, chat's or help desk's languages.

## 6. Notes for a native reviewer

1. **petrol pump.** Kept as Latin `petrol pump` because the English and the checker use it. In Karnataka speech and print the word is ಪೆಟ್ರೋಲ್ ಬಂಕ್. I used it only in search fields, with no search data to back it. Decide if the body should say ಬಂಕ್ too.
2. **Ending after a Latin word.** A space and consonant endings only (`app ನಲ್ಲಿ`). A hyphen is the other common style, but the checker misreads it. The narrator test read `UPI ಯಿಂದ` correctly too, so ಯ forms after a vowel-ending acronym may be fine in print.
3. **credit.** Kept as Latin because ಸಾಲ means a loan, and Khata Kavach never lends. ಉದ್ರಿ is the street word; unsure how far it travels beyond old Karnataka. "credit ಮೇಲೆ ಇಂಧನ" is my wording for "credit fuel".
4. **ನಮಗೆ ಬಿಡಿ** for "handled" (Hindi says "our responsibility"). Chosen so the tagline does not read as a legal duty. Check it sounds warm, not curt.
5. **ಯೋಜನೆ** (plan) is standard but also means a government scheme. ಚಂದಾದಾರಿಕೆ (subscription) is standard but formal. KEEP plan and subscription is the fallback.
6. **ಮರುಪಾವತಿ** (refund) versus **ಹಣ ವಾಪಸ್** (money back). Two words because English has two ideas. A dealer may say "refund" aloud.
7. **ದೂರು** covers both "grievance" and "complaint" (Hindi does the same). A formal page may prefer ಕುಂದುಕೊರತೆ for grievance.
8. **ತಪಾಸಣೆ** for inspection and **ನಿಯಮ ಪಾಲನೆ** for compliance: Hindi keeps the English words. Both are plain, but dealers may say "inspection" aloud.
9. **ಲಾರಿ** for truck, **nozzle ಸಿಬ್ಬಂದಿ** for "nozzle man" (the English noun names a man), and ಮುನ್ಷಿ is not common in Karnataka, so "(munshi)" stays Latin.
10. **Legal words** (ನ್ಯಾಯವ್ಯಾಪ್ತಿ, ಹೊಣೆಗಾರಿಕೆ, ಷರತ್ತು) are formal because no everyday word exists. Put the English term in brackets after, as the Hindi register page does, where the Kannada alone could be read two ways.
11. **ಸಹಾಯವಾಣಿ** for "our line" and **ಸಹಾಯ ಕೇಂದ್ರ** for "the desk": two words because the English has two ideas. **ಸಂಬಳ** (not ವೇತನ) for wages and **ತಲೆನೋವು** for "headache" are everyday picks; confirm they are not too casual.
12. **follow up** is kept in English because ಅನುಸರಣೆ means compliance and ಹಿಂಬಾಲಿಸು sounds like stalking. A native word you prefer is welcome.
13. **ಅನುಮೋದನೆ** (approval), **ಅನುಮತಿ** (permission), **ಒಪ್ಪಿಗೆ** (consent): three words for three English ones. ಮಂಜೂರಾತಿ is the other common word for approval.
14. **Khata** is the Kannada word for a property record (A-khata, B-khata) as well as a ledger. The brand stays Latin, but a Karnataka reader may pause on "Khata Kavach"; the page explains it as an account book.
15. **ಬೆಳಿಗ್ಗೆ** (not ಬೆಳಗ್ಗೆ), **ಬೆಲೆ** for price and **ದರ** for rate, **ಭೂ ಪರಿವರ್ತನೆ** for land conversion: spelling and word picks to confirm.
16. **Example names** in form boxes (Ramesh Kumar, Aligarh) are kept as English has them, in Kannada letters. The owner may prefer a Karnataka example.

## 7. Added while writing

(Translators append a term here: English | Kannada | file where it first came up.)
