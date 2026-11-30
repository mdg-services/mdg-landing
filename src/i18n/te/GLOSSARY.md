# Telugu glossary — mdgservices.in

The terms every translator of the Telugu site uses, so one word means one thing everywhere. Readers: petrol pump dealers (owners and managers) in Telangana and Andhra Pradesh. "Hindi site word" is how `src/i18n/hi/` words the same thing; "—" means the Hindi site has no counterpart (it does not carry the term, or it keeps the English word in Latin letters). No Telugu search-word file exists, so none of this is checked against real Telugu searches (see the reviewer notes).

## 1. Style

- **Register.** Modern spoken-written Telugu (వ్యావహారికం), the way a bank app or a newspaper's plain column writes it. Neutral between Telangana and coastal Andhra: no word that only one side uses. Short sentences, one idea each. Keep Telugu grammar words around the Latin nouns so every sentence still reads as Telugu.
- **"You".** Always మీరు / మీ / మీకు / మీతో, never నువ్వు / నీ. Commands end in "-ండి": చేయండి, చూడండి, చెప్పండి, పంపండి, నొక్కండి, ఎంచుకోండి, రాయండి, అడగండి. This holds on screens that talk to a nozzle man too ("200 L నింపండి", not "నింపు"). A statement about the reader uses the plural: "మీరు చేస్తారు". "Can" is "-వచ్చు": చేయవచ్చు.
- **"We".** మేము / మా. Every MDG action is done by "మా team": the team itself takes a singular verb (మా team చూసుకుంటుంది), people from it take the plural (మా team సభ్యులు call చేస్తారు).
- **No title for the reader.** Never సార్, మేడమ్, అయ్యా, అమ్మా, అన్నా, అక్కా, and not "గారు" after a name either. Say మీరు or say nothing. The site's checker flags "సార్".
- **Reader's gender.** Telugu verbs for I, we and you carry no gender. The trap is the third person. Never అతను, అతడు, ఆమె, ఆయన, ఆవిడ, వాడు; never a verb ending "-డు" (చేశాడు, వచ్చాడు); never a noun ending "-డు" (సభ్యుడు, దరఖాస్తుదారుడు, పౌరుడు). Use తన (his or her own), వారు / వారి with a plural verb (చేశారు), plural nouns (సభ్యులు, పౌరులు), or say the noun again. English "he / his" for a transporter or nozzle man becomes "తన phone", "వారు". In the agreements: "Dealer అంగీకరిస్తారు".
- **Everyday forms.** ఉంది (not ఉన్నది), కోసం (not కొరకు), లో (not యందు), కాబట్టి (not కావున). Active voice; no "-బడును". No zero-width joiner characters (U+200C, U+200D). That is why a language name is ఇంగ్లీషు: it takes "లో" cleanly (ఇంగ్లీషులో), where ఇంగ్లీష్ would need a joiner.
- **Sentence end.** Full stop "." (not "।"). Comma ",", question mark "?", colon ":", "…" and the curly quotes “ ” as in English.
- **A Latin word with a grammar ending.** Write the Latin word, one plain space, then the ending as its own word: app లో, WhatsApp లో, MDG Services కు, OTP తో, SMS ద్వారా, Play Store నుంచి. No hyphen: the site's checker reads "app-" as a different word, and a hyphen breaks badly at a line end. Never add Telugu plural "-లు" to a Latin word: use the English plural (reports, apps) or a quantity word (అన్ని report). A Latin noun plus చేయండి makes a verb: register చేయండి, download చేయండి, sign in చేయండి. The object ending "-ను" stays for a person (manager ను పిలవండి) and is dropped for a thing (report చూడండి). Avoid "యొక్క": make a compound or reorder (Dealer's Kavach app, MDG Services brand).
- **Spelling of a kept word.** Exactly as the English sentence spells it: licence (not license), set up, follow-up, tanker.
- **Numbers.** Digits are always Latin. Money: ₹3,000 (₹ first, no space, English grouping). "₹2 lakh to ₹5 lakh" is "₹2 లక్షల నుంచి ₹5 లక్షల వరకు"; crore is కోటి / కోట్లు. Percent: 18%. Where English writes a number in words (nine, seven days, twenty-six) write it in Telugu words, because the checker compares digits: ఒకటి (ఒక), రెండు, మూడు, నాలుగు, ఐదు, ఆరు, ఏడు, ఎనిమిది, తొమ్మిది, పది, ఇరవై, ఇరవై ఆరు. Where English has digits, keep digits (7 రోజులు, 9 portals). Ordinals: మొదటి, రెండవ, మూడవ, నాలుగవ, ఐదవ, ఆరవ, ఏడవ. "Day 2 to 3" is "రోజు 2 నుంచి 3". "Within 7 days" is "7 రోజుల్లో".
- **Time and dates.** "9am to 9pm, every day" is "ఉదయం 9 నుంచి రాత్రి 9 వరకు, ప్రతిరోజూ" (ఉదయం morning, మధ్యాహ్నం noon, సాయంత్రం evening, రాత్రి night). Dates: day, month, year: "26 నవంబర్ 2026". Months, as in `languages.ts`: జనవరి, ఫిబ్రవరి, మార్చి, ఏప్రిల్, మే, జూన్, జూలై, ఆగస్టు, సెప్టెంబర్, అక్టోబర్, నవంబర్, డిసెంబర్. Units L, KL, m, km, kg stay Latin; the word "litres" is లీటర్లు.

## 2. Names and taglines

- **Always Latin, never Telugu script:** MDG Services, Dealer Kavach / Dealer's Kavach (spelled as the English file spells it each time), Khata Kavach, Kavach Shuruaat, VRUOOM PRIVATE LIMITED. The कवच mark stays Devanagari exactly where the English file has it. Demo names on a screen (Sharma Roadlines, Gupta Transport, UP00 SH 1001) stay Latin.
- **Endings:** Dealer's Kavach లో, Khata Kavach కు, Kavach Shuruaat లో. The words around a name are Telugu: "Dealer's Kavach app", "Khata Kavach pump యజమానుల కోసం".
- **Company line:** "MDG Services అనేది VRUOOM PRIVATE LIMITED నిర్వహించే brand" (no "యొక్క"). "Fueling Success" stays English: it arrives as `{tagline}`.
- **Taglines (hero.ts, meta.ts, products, kk):** render the meaning in short spoken Telugu, never word by word; keep the English line breaks (hero: three lines). The brand part of a title stays exactly as in English, then ":" and the Telugu. Keep titles short: Telugu letters are wide.
  - Paperwork, handled. → "paperwork, మేము చూసుకుంటాం." · You run the pump. → "pump మీరు నడపండి."
  - Credit fuel, no paper coupons. → "credit మీద ఇంధనం, paper coupons లేవు."
  - Every litre written once. Seen by both. → "ప్రతి లీటరు ఒక్కసారే నమోదు. ఇద్దరికీ కనిపిస్తుంది."
  - Maximize profit. Minimize loss. Never a missed deadline. → "లాభం ఎక్కువ. నష్టం తక్కువ. ఏ గడువూ దాటిపోదు."

## 3. Kept in English letters (the owner's rule)

A word is **KEEP** (Latin letters) when it is a name or code, a word on a phone screen, or the dealer's own work word and the Telugu would be a coined or bookish word nobody says at the pump. A word is Telugu when plain Telugu is what people say. Never write a KEEP word in Telugu script, and never keep a word the English sentence does not have.

- **KEEP names, portals, codes:** MDG, MDG Services, Dealer Kavach, Dealer's Kavach, Khata Kavach, Kavach Shuruaat, VRUOOM PRIVATE LIMITED, SDMS, Dhruva, MDT, QRC, AAC, DAR, DSR, DOD, XTRA (Rewards), IRAS, SAP, OMC, IndianOil, BPCL, HPCL, PESO, NOC, Fire NOC, GST, GSTIN, CIN, PAN, UPI, OTP, PIN, SMS, PDF, QR, URL, WhatsApp, Google, Google Play, App Store, Android, iPhone, Chrome, Razorpay, MoRTH, NHAI, PPAC, LOI, CC1, SC/ST, RoC, ATR, Type A / Type B, Annexure I, CCTV, ID, KL, L, m, km, kg.
- **KEEP screen words:** app, chat, button, menu, login, sign in, sign up, password, link, photo, video, email, phone, mobile, mobile number, number, call, call back, microphone (mic), mute, unmute, browser, website, web, online, internet, connection, computer, screen, signal, update, download, register, set up, spam, demo, extension, Talk live, on / off, access, busy, recording, hands free, software, product, brand, company, business.
- **KEEP work words:** petrol pump, pump, dealer, dealership, outlet, transporter, tanker, tank, truck, driver, nozzle, nozzle man, dispenser, stock, stock variation, density, dip, dip reading, hydrometer, thermometer, sample, seal, inspection, audit, log, record, invoice, bill, letterhead, rate, credit, credit limit, paper coupon, fill (noun), request, cash, loan, customer, fleet owner, manager, munshi, staff, team, support, help desk, assistant, sales officer, oil company, compliance, declaration, calibration, licence, permit, work permit, renewal, filing, entry, portal, automation, vendor, module, onboarding, follow-up, reminder, notice, show-cause notice, appeal, mock drill, subsidy, claim (subsidy), subscription, plan, autopay, netbanking, wallet, card, refund, fee, charge, guide, tool, film, assessment, campaign, category, monitoring, paperwork, toilet.
- **KEEP legal and new-pump words:** Legal Metrology, Weights & measures, Marketing Discipline Guidelines, guidelines, brochure, affidavit, security deposit, commission, lease, draw, bidding, highway, National Highway, District Authority, junction, median, frontage, location, site, water ingress, Service Provider (in brackets, first use).
- **Telugu on purpose (not KEEP):** గడువు, జరిమానా, ఫిర్యాదు, ఖాతా, రసీదు, చెల్లింపు, ధర, ఖర్చు, ప్రశ్న, సమాధానం, సమాచారం, వివరాలు, యజమాని, శిక్షణ, సహాయం, రద్దు, బాకీ, అప్పు, ఒప్పందం, బాధ్యత, నష్టం, ఎంపిక, దరఖాస్తు, స్థలం, లాభం, న్యాయస్థానం, పత్రాలు. **Telugu script by exception (naturalised, short list):** పేజీ (the language menu already uses it), లీటర్లు, రూపాయలు, the language names హిందీ, హింగ్లీషు, ఇంగ్లీషు, and the names of people and places (రమేష్ కుమార్, గురుగ్రామ్, హర్యానా, ఢిల్లీ).

## 4. Recurring terms

A Latin word in the Telugu column is a KEEP word (section 3): write it exactly so. Rows for calibration, water ingress, dip, seal and assessment are for the guides and the app: the dictionary files do not carry those words.

| English | Hindi site word | Telugu |
|---|---|---|
| **Screens, menu, footer, contact** | | |
| talk to us | बात कीजिए | మాతో మాట్లాడండి |
| call us | कॉल कीजिए | మాకు call చేయండి |
| call toll-free | टोल-फ़्री नंबर पर कॉल करें | toll-free number కు call చేయండి |
| talk on this page | इसी पेज से बात करें | ఈ పేజీ నుంచే మాట్లాడండి |
| talk to us now | अभी बात करें | ఇప్పుడే మాట్లాడండి |
| call back; ask for a call back | कॉलबैक माँगिए | call back; call back కోసం అడగండి |
| Free call (card label); free, toll-free or from this page | Free call; मुफ़्त, टोल-फ़्री या इसी पेज से | Free call (label stays), its gloss line "ఉచితం"; ఉచితం, toll-free లేదా ఈ పేజీ నుంచే |
| two ways, both free | दो तरीके, दोनों मुफ़्त | రెండు మార్గాలు, రెండూ ఉచితం |
| reaches our team | हमारी टीम से बात | మా team తో మాట్లాడవచ్చు |
| speak to our assistant in the browser | ब्राउज़र में हमारे सहायक से बोलकर बात करें | browser లో మా assistant తో మాట్లాడండి |
| 9am to 9pm, every day | सुबह 9 से रात 9, हर दिन | ఉదయం 9 నుంచి రాత్రి 9 వరకు, ప్రతిరోజూ |
| seven days a week, including Sunday | हफ़्ते के सातों दिन, रविवार को भी | వారంలో ఏడు రోజులూ, ఆదివారం కూడా |
| get the app | ऐप डाउनलोड करें / ऐप लीजिए | app download చేయండి |
| open / close (menu, sheet) | मेन्यू खोलें / बंद करें | menu తెరవండి / మూసివేయండి |
| language; other languages | भाषा; अन्य भाषाएँ | భాష; ఇతర భాషలు |
| enter a 10-digit mobile number | 10 अंकों का मोबाइल नंबर लिखिए | 10 అంకెల mobile number రాయండి |
| tap, press; hold (a button) | टैप / दबाइए; दबाए रखिए | నొక్కండి; నొక్కి ఉంచండి |
| the app; why us; how it works (menu) | ऐप; हम क्यों; कैसे चलता है | app; మమ్మల్నే ఎందుకు; ఎలా పనిచేస్తుంది |
| pricing | क़ीमत | ధరలు |
| guides; film; process; watch the film; guides for dealers | गाइड; फ़िल्म; प्रोसेस; फ़िल्म देखिए; डीलरों के लिए गाइड | guides; film; process; film చూడండి; dealers కోసం guides |
| products; our apps | हमारे ऐप | మా apps |
| explore, see more | और देखिए | మరిన్ని చూడండి |
| about us | हमारे बारे में | మా గురించి |
| get in touch, contact us | संपर्क कीजिए | సంప్రదించండి / మమ్మల్ని సంప్రదించండి |
| reach us (footer heading) | हमसे संपर्क | సంప్రదింపు వివరాలు |
| company; policies | कंपनी; नीतियाँ | company; విధానాలు |
| terms and conditions | नियम व शर्तें | నియమాలు, షరతులు |
| refund and cancellation | रिफ़ंड और कैंसिलेशन | refund, రద్దు (policy: విధానం) |
| shipping and delivery | शिपिंग और डिलीवरी | shipping, delivery |
| privacy policy (the page is English only) | प्राइवेसी पॉलिसी (अंग्रेज़ी में) | గోప్యతా విధానం (ఇంగ్లీషులో) |
| all rights reserved | सभी अधिकार सुरक्षित | అన్ని హక్కులు ప్రత్యేకించబడ్డాయి |
| made for India's fuel station dealers | भारत के पेट्रोल पंप डीलरों के लिए बनाया गया | భారతదేశంలోని petrol pump dealers కోసం తయారైంది |
| for your computer · Chrome extension | कंप्यूटर के लिए · Chrome एक्सटेंशन | computer కోసం · Chrome extension |
| coming to Google Play | जल्द Google Play पर | త్వరలో Google Play లో |
| home; back to home; primary (menu label) | होम; होम पर वापस; मुख्य | home; home కు తిరిగి; ప్రధాన |
| page; table; on this page | पेज; तालिका; इस पेज पर | పేజీ; పట్టిక; ఈ పేజీలో |
| last updated | आख़िरी बदलाव | చివరి మార్పు |
| ready to start? | शुरू करने के लिए तैयार? | ప్రారంభించడానికి సిద్ధమా? |
| thank you; we'll be in touch shortly | धन्यवाद; हम जल्द ही आपसे बात करेंगे | ధన్యవాదాలు; త్వరలోనే మేము మీతో మాట్లాడతాం |
| a team member calls within the hour | एक घंटे के भीतर हमारी टीम कॉल कर लेती है | గంటలోపు మా team సభ్యులు call చేస్తారు |
| we will never share your number | आपका नंबर हम किसी के साथ साझा नहीं करेंगे | మీ number మేము ఎవరికీ ఇవ్వం |
| a real person | असली इंसान | నిజమైన మనిషి |
| **Forms and sign-in** | | |
| your name; your place | आपका नाम; आपकी जगह | మీ పేరు; మీ ఊరు |
| mobile number; email | मोबाइल नंबर; ईमेल | mobile number; email |
| password; show / hide | पासवर्ड; दिखाइए / छिपाइए | password; చూపండి / దాచండి |
| at least 8 characters | कम से कम 8 अक्षर | కనీసం 8 అక్షరాలు |
| forgot password | पासवर्ड भूल गए | password మర్చిపోయారా |
| sign in; sign-in details | साइन इन | sign in; sign in వివరాలు |
| log in; login (of a dealership) | लॉगिन | login |
| sign up | साइन अप | sign up చేయండి |
| register (in the app) | रजिस्टर कीजिए | register చేయండి |
| registration; enrolment | रजिस्ट्रेशन; नामांकन | registration; నమోదు |
| record, enter (a grievance, an entry) | दर्ज कीजिए | నమోదు చేయండి |
| account (login account) | अकाउंट | account |
| account book, ledger | खाता | ఖాతా |
| OTP, PIN, code | PIN, कोड | OTP, PIN, code |
| required; optional; box (form field) | ज़रूरी; ज़रूरी नहीं; ख़ाना | తప్పనిసరి; తప్పనిసరి కాదు; గడి |
| I agree; agree and continue | मुझे मंज़ूर हैं; मंज़ूर है, आगे बढ़िए | అంగీకరిస్తున్నాను; అంగీకరించి కొనసాగండి |
| submit, send; sending… | भेजिए; भेजा जा रहा है… | పంపండి; పంపుతున్నాం… |
| please | कृपया | దయచేసి |
| try again; something went wrong | दोबारा कोशिश कीजिए; कुछ गड़बड़ हो गई | మళ్ళీ ప్రయత్నించండి; ఏదో తప్పు జరిగింది |
| not now; received | अभी नहीं; मिल गया | ఇప్పుడు వద్దు; అందింది |
| **The assistant box** | | |
| ask us anything; type it, speak it | कुछ भी पूछिए; लिखकर पूछिए, बोलकर पूछिए | ఏదైనా అడగండి; రాయండి, మాట్లాడండి |
| listening / speaking / thinking / connecting | सुन रहे हैं / बोल रहे हैं / सोच रहे हैं / जोड़ रहे हैं | వింటున్నాం / మాట్లాడుతున్నాం / ఆలోచిస్తున్నాం / కలుపుతున్నాం |
| ready | तैयार है | సిద్ధంగా ఉంది |
| the spoken answer; answer language | बोला हुआ जवाब; जवाब की भाषा | మాటల్లో సమాధానం; సమాధానం భాష |
| hold to talk; let go | दबाए रखिए; छोड़ दीजिए | నొక్కి ఉంచి మాట్లాడండి; వదిలేయండి |
| end call; the call has ended | कॉल बंद कीजिए; कॉल पूरी हो गई | call ముగించండి; call ముగిసింది |
| all our lines are busy | सारी लाइनें व्यस्त हैं | మా lines అన్నీ ఇప్పుడు busy గా ఉన్నాయి |
| the connection dropped | कनेक्शन टूट गया | connection తెగిపోయింది |
| conversation; characters left | बातचीत; बचे | సంభాషణ; మిగిలిన అక్షరాలు |
| **Dealer Kavach: the work** | | |
| compliance | कम्प्लायंस | compliance |
| following the rules (a value, not a module) | नियम-क़ायदों का पालन | నియమాలు పాటించడం |
| declaration | डिक्लेरेशन | declaration |
| inspection; audit | इंस्पेक्शन; ऑडिट | inspection; audit |
| stock; stock variation | स्टॉक; स्टॉक वेरिएशन | stock; stock variation |
| density; dip, dip reading | डेंसिटी; डिप | density; dip, dip reading |
| nozzle, dispenser, tank, tanker | नोज़ल, डिस्पेंसर, टैंक, टैंकर | nozzle, dispenser, tank, tanker |
| decanting a tanker | टैंकर उतारना | tanker దింపడం |
| sample; seal | सैंपल; सील | sample; seal |
| calibration | — | calibration |
| licence; permit; work permit | लाइसेंस; परमिट; वर्क परमिट | licence; permit; work permit |
| NOC; Fire NOC | NOC; Fire NOC | NOC; Fire NOC |
| fire safety (approval) | फ़ायर की मंज़ूरी | అగ్ని భద్రత (అగ్నిమాపక ఆమోదం) |
| explosives licence | विस्फोटक लाइसेंस | పేలుడు పదార్థాల licence |
| pollution consent | प्रदूषण की सहमति | కాలుష్య నియంత్రణ అనుమతి |
| legal metrology; weights and measures | — | Legal Metrology; Weights & measures |
| renewal; renew | रिन्युअल; रिन्यू | renewal; renew చేయడం |
| valid; validity | वैध | చెల్లుబాటు అయ్యే; చెల్లుబాటు |
| deadline; due date; last date | तारीख़; आख़िरी तारीख़ | గడువు; గడువు తేదీ; చివరి తేదీ |
| expires | ख़त्म | గడువు ముగుస్తుంది |
| reminder; to remind | रिमाइंडर; याद दिलाते | reminder; గుర్తు చేయడం |
| filing; entry | फ़ाइलिंग; एंट्री | filing; entry |
| follow-up; chase | फ़ॉलो-अप; पीछा | follow-up |
| monitoring; continuous monitoring | निगरानी; लगातार निगरानी | monitoring; నిరంతర monitoring |
| watch (keep an eye on) | नज़र | కనిపెట్టి ఉండడం |
| caught early; flagged | पकड़ में | ముందే గుర్తిస్తాం |
| portal; vendor; automation; module | पोर्टल; वेंडर; ऑटोमेशन; मॉड्यूल | portal; vendor; automation; module |
| onboarding; set up | ऑनबोर्डिंग; सेट | onboarding; set up |
| switch on / off (a module) | चालू / बंद | on చేయండి / off లో ఉంచండి |
| subsidy; subsidy claim | सब्सिडी; — | subsidy; subsidy claim |
| mock drill | — | mock drill |
| penalty, fine | जुर्माना, पेनल्टी | జరిమానా |
| notice; show-cause notice | नोटिस; — | notice; show-cause notice |
| default (not paying) | — | చెల్లించకపోవడం |
| water ingress (testing) | — | water ingress (plain gloss: tank లోకి నీరు చేరడం) |
| sales officer; oil company | —; तेल कंपनी | sales officer; oil company |
| DSR; DOD; credit and DOD | DSR; DOD | DSR; DOD; credit, DOD |
| load plan | — | load plan |
| assessment; campaign | —; कैंपेन | assessment; campaign |
| reconciliation (matching two records) | मिलान | సరిపోల్చడం |
| documents; paperwork; record, log | दस्तावेज़; काग़ज़ी काम; रिकॉर्ड, लॉग | పత్రాలు; paperwork; record, log |
| team; our team | टीम; हमारी टीम | team; మా team |
| support; help desk; assistant | सपोर्ट; डेस्क; असिस्टेंट | support; help desk; assistant |
| help | मदद | సహాయం |
| guide; tool; film; video | गाइड; —; फ़िल्म; वीडियो | guide; tool; film; video |
| training | ट्रेनिंग | శిక్షణ |
| question; answer | सवाल; जवाब | ప్రశ్న; సమాధానం |
| in plain words | आसान भाषा में | సూటిగా, సులభమైన మాటల్లో |
| mission; values | मक़सद; उसूल | లక్ష్యం; విలువలు |
| profit; loss | मुनाफ़ा; नुक़सान | లాభం; నష్టం |
| service(s); standard / premium | सेवा; स्टैंडर्ड / प्रीमियम | సేవ / సేవలు; standard / premium సేవలు |
| choose; live (starts running) | चुनिए; चालू | ఎంచుకోండి; ప్రారంభం |
| handled, looked after | हमारे ज़िम्मे | మేము చూసుకుంటాం |
| **Money** | | |
| subscription; plan | सब्सक्रिप्शन; प्लान | subscription; plan |
| monthly; a month; first month | महीने का; महीना; पहला महीना | నెలవారీ; నెలకు; మొదటి నెల |
| first-month money-back (promise); refund | पैसा वापस; — | మొదటి నెల డబ్బు తిరిగి ఇచ్చే హామీ; refund |
| cancel; cancellation; stop (autopay) | रद्द; रोक | రద్దు చేయడం; రద్దు; ఆపండి |
| pause; paused (a plan) | रुका | ఆపి ఉంచడం; ఆగి ఉంటుంది |
| bill; invoice; receipt | बिल; इनवॉइस; रसीद | bill; invoice; రసీదు |
| payment; pay; paid | भुगतान | చెల్లింపు; చెల్లించండి; చెల్లించిన |
| due, owed, outstanding | बाकी, बकाया | బాకీ |
| amount; total | रक़म; कुल | మొత్తం |
| price; cost | क़ीमत; ख़र्च | ధర; ఖర్చు |
| fee; charge | फ़ीस; चार्ज | fee; charge |
| GST extra | GST अलग | GST అదనం |
| autopay; payment link | ऑटोपे; पेमेंट लिंक | autopay; చెల్లింపు link |
| UPI, card, netbanking, wallet | UPI, कार्ड, नेटबैंकिंग, वॉलेट | UPI, card, netbanking, wallet |
| in writing | लिखित में | రాతపూర్వకంగా |
| no surprise fees | — | అనుకోని fees ఏమీ ఉండవు |
| working days | कार्य दिवस | పని దినాలు |
| billing month | बिलिंग महीना | billing నెల |
| rupees; litres; lakh; crore | रुपये; लीटर; लाख; करोड़ | రూపాయలు; లీటర్లు; లక్ష; కోటి |
| **Khata Kavach** | | |
| fuel; diesel, petrol | तेल; डीज़ल, पेट्रोल | ఇంధనం; diesel, petrol |
| credit (fuel on credit); credit limit | उधार; उधार की सीमा | credit (credit మీద ఇంధనం); credit limit |
| to lend; loan | उधार देता; लोन | అప్పు ఇవ్వడం; loan |
| fill (noun); to fill | फ़िल; भरना | fill; నింపడం |
| paper coupon | कच्ची पर्ची | paper coupon |
| shared account book | साझा खाता | ఉమ్మడి ఖాతా పుస్తకం |
| numbered bill | नंबर वाला बिल | number ఉన్న bill |
| transporter, truck, driver | ट्रांसपोर्टर, गाड़ी, ड्राइवर | transporter, truck, driver |
| nozzle man; pump owner; munshi | नोज़ल मैन; पंप मालिक; मुंशी | nozzle man; pump యజమాని; munshi |
| request; cash | रिक्वेस्ट; नकद | request; cash |
| green / amber / red light | हरी / पीली / लाल लाइट | ఆకుపచ్చ / పసుపు / ఎరుపు light |
| call (a person over) | बुलाओ | పిలవండి |
| no signal; online | सिग्नल; ऑनलाइन | signal; online |
| letterhead; rate (the day's) | लेटरहेड; रेट | letterhead; rate |
| manager; staff; customer | मैनेजर; स्टाफ़; ग्राहक | manager; staff; customer |
| **Legal pages and grievance** | | |
| grievance, complaint; grievance number | शिकायत; शिकायत नंबर | ఫిర్యాదు; ఫిర్యాదు number |
| acknowledgement (in a service name); acknowledged and confirmed | —; मानता है और पुष्टि करता है | acknowledgement (stays Latin in a name); అంగీకరిస్తున్నారు, నిర్ధారిస్తున్నారు |
| receipt (of money, of a complaint) | रसीद | రసీదు |
| privacy; confidential | प्राइवेसी; गोपनीय | గోప్యత |
| data; information; details | डेटा; जानकारी; ब्योरा | data; సమాచారం; వివరాలు |
| agreement; parties | समझौता; पक्ष | ఒప్పందం; ఇరు పక్షాలు |
| Service Provider | सेवा प्रदाता (Service Provider) | సేవా ప్రదాత (Service Provider) |
| liability; not liable | ज़िम्मेदारी; ज़िम्मेदार नहीं | బాధ్యత; బాధ్యులం కాము |
| loss; indirect loss | —; अप्रत्यक्ष | నష్టం; పరోక్ష నష్టం |
| claim (legal); suit | दावे; मुक़दमे | దావా |
| defend and indemnify | बचाव करेगा और उसका पूरा नुक़सान भरेगा | కాపాడి, నష్టపరిహారం చెల్లించడం (defend and indemnify) |
| force majeure; act of God | दैवी आपदा (FORCE MAJEURE) | అనివార్య పరిస్థితులు (FORCE MAJEURE); ప్రకృతి విపత్తు |
| dispute; court; jurisdiction | विवाद; अदालत; अधिकार क्षेत्र | వివాదం; న్యాయస్థానం; న్యాయపరిధి |
| governing law | क़ानून | చట్టం (ఈ నియమాలకు భారత చట్టం వర్తిస్తుంది) |
| suspend or end access | रोक या ख़त्म | access నిలిపివేయడం లేదా ముగించడం |
| binding notice (docs.bindingNotice) | यह हिंदी अनुवाद सिर्फ़ आपकी सुविधा के लिए है। | ఈ తెలుగు అనువాదం మీ సౌలభ్యం కోసం మాత్రమే. చట్టపరంగా ఇంగ్లీషు పాఠమే చెల్లుతుంది. |
| read the English original; back to the page's language | अंग्रेज़ी मूल पढ़िए; हिंदी में पढ़िए | ఇంగ్లీషు మూలం చదవండి; తెలుగులో చదవండి |
| **Kavach Shuruaat and the new-pump pages** | | |
| open a pump (start the business) | पंप खोलना | pump ప్రారంభించడం (planning: ప్రారంభించాలనుకునేవారు) |
| apply; application; applicant | आवेदन; आवेदक | దరఖాస్తు; దరఖాస్తుదారులు |
| eligible; selection | योग्य; चयन | అర్హులైన; ఎంపిక |
| draw; bidding; reserved category | ड्रॉ; बोली; आरक्षित | draw; bidding; reserved category |
| land, plot; agricultural land | ज़मीन | స్థలం; వ్యవసాయ భూమి |
| lease; affidavit; security deposit | लीज़; हलफ़नामा; सिक्योरिटी डिपॉज़िट | lease; affidavit; security deposit |
| advertisement (label on a sales block; a location's ad) | विज्ञापन | ప్రకటన |
| source (of a fact); official rule books | स्रोत | మూలం; అధికారిక నియమాల పుస్తకాలు |
| general guidance; legal advice | सामान्य जानकारी; क़ानूनी सलाह | సాధారణ సమాచారం; చట్టపరమైన సలహా |
| approval; permission | मंज़ूरी | ఆమోదం; అనుమతి |
| allot, arrange (a dealership) | आवंटित | కేటాయించడం; ఏర్పాటు చేయడం |
| ministry; authority, official | मंत्रालय; अधिकारी | మంత్రిత్వ శాఖ; అధికారులు |
| state (of India); rural; urban; hilly | राज्य; ग्रामीण; शहरी; पहाड़ी | రాష్ట్రం; గ్రామీణ; పట్టణ; కొండ ప్రాంతం |
| the languages the app answers in | हिंदी, हिंग्लिश या अंग्रेज़ी | హిందీ, హింగ్లీషు లేదా ఇంగ్లీషు (never add తెలుగు) |

## 5. Words to avoid

| Do not write | Why | Write |
|---|---|---|
| సార్, మేడమ్, అయ్యా, అమ్మా, అన్నా, అక్కా, గారు | a title for the reader; owners can be women | మీరు, or nothing |
| అతను, అతడు, ఆమె, ఆయన, ఆవిడ, వాడు; సభ్యుడు, దరఖాస్తుదారుడు, పౌరుడు | marks gender | తన, వారు; సభ్యులు, దరఖాస్తుదారు(లు), పౌరులు |
| చేశాడు, వచ్చాడు, చెప్పాడు (a verb for "he") | marks gender | చేశారు, వచ్చారు, చెప్పారు |
| నువ్వు, నీ; bare imperatives చేయి, చూడు, పంపు, చెల్లించు | rude to a dealer | మీరు; "-ండి" forms |
| కొఱకు, నిమిత్తం, కావున, అందువలన, యందు, నందు, కలదు, గలదు, చేయవలెను, తమరు | literary or servile | కోసం, కాబట్టి, లో, ఉంది, చేయాలి, మీరు |
| మరియు | reads as a translation; use a comma, "ఇంకా" or "తో" | see reviewer note 10 |
| అనువర్తనం, దూరవాణి, చరవాణి, అంతర్జాలం, నివేదిక | coined or government words nobody says on a phone | app, phone, mobile, internet, report |
| పునరుద్ధరణ, అనుమతిపత్రం, అపరాధ రుసుము, దాఖలు, వ్యయం, పర్యవేక్షణ | bookish | renewal, permit, జరిమానా, filing, ఖర్చు, monitoring |
| నిఘా | means police or secret watch (నిఘా కెమెరా is a CCTV): a dealer hears "spying" | monitoring; కనిపెట్టి ఉండడం |
| బిల్లు, ఫోన్, రిపోర్ట్, ఇన్వాయిస్, ఆప్, చాట్, నోజిల్, కోర్టు, ఈమెయిల్ (English words in Telugu script) | the owner's rule: Latin letters | bill, phone, report, invoice, app, chat, nozzle, న్యాయస్థానం, email |
| విజ్ఞాపన | means a petition, not an advertisement | ప్రకటన |
| ఏ గడువూ తప్పదు | "తప్పదు" also means "cannot be avoided" | ఏ గడువూ దాటిపోదు |
| పంపు (as the word for a pump) | water pump, or "send!" | pump (Latin) |
| తనిఖీ for a routine check | sounds like a raid | సరిచూడండి; inspection stays Latin |
| చీటీ for a coupon | a chit fund | paper coupon |
| అప్పు for "credit fuel" or "credit limit" | means a debt or loan; Khata Kavach never lends | credit; అప్పు only for lend or owe |
| మాసం, వారము | bookish | నెల, వారం |
| ఉచితం for the first month or for Kavach Shuruaat | there is no free month | say what English says: first month paid, money back |
| గ్యారంటీ, ఖచ్చితంగా, తప్పకుండా, 100%, అత్యుత్తమ, నంబర్ 1, తక్షణం | a promise English does not make | వెంటనే; nothing stronger than English (హామీ only for "money-back promise") |
| "dealership ఇప్పిస్తాం", "అనుమతి ఇప్పిస్తాం" | promises a dealership, licence or approval | MDG never gets or arranges one; say the oil company decides |
| ఖాతా for the login account | clashes with the ledger sense | account |

## 6. Notes for a native reviewer

These are judgement calls, not facts. No Telugu search data or dealer interviews were available, so nothing here was checked against what dealers actually type or say.

1. **"pump" or "bunk".** In Telangana and Andhra a petrol pump is most often "petrol bunk" (పెట్రోల్ బంక్). The video team's Telugu voice test line already says "బంకులో". The glossary keeps "pump" / "petrol pump" in Latin because the English source says pump, the owner's rule keeps dealer words in Latin, and the brief forbids adding an English word the source does not have. If dealers say "bunk", this is the single biggest word to change.
2. **How much Latin.** Keeping every dealer word in Latin makes sentences code-mixed (Telugu grammar, English nouns). It is what the owner asked for, but please read three pages aloud and tell us where it stops sounding like Telugu.
3. **monitoring is Latin; నిఘా is avoided.** Hindi uses निगरानी, but నిఘా in Telugu leans to police or secret watch. If you find నిఘా or నిరంతర పర్యవేక్షణ reads fine to a dealer, say so.
4. **paperwork** is kept Latin; "కాగితం పని" is plain but sounds literal. Hindi uses its own word (काग़ज़ी काम).
5. **జరిమానా** is Persian in origin but is the everyday word for a fine; the alternative is "penalty" in Latin.
6. **బాకీ (not బకాయి)** for what is owed: spoken and short; బకాయి is the newspaper form.
7. **నియమాలు, షరతులు** for terms and conditions; the formal alternative is "నియమ నిబంధనలు". Pick one for all legal pages.
8. **cancel is రద్దు, refund and register are Latin.** A cancellation changes a legal and payment meaning, so it gets a full Telugu word. Recording a complaint or an enrolment is నమోదు.
9. **credit stays Latin;** అప్పు is used only for lending or owing. In Telangana, "ఉద్దెర" is the everyday word for buying on credit and "అరువు" is also used: check with a transporter.
10. **"మరియు" is avoided** everywhere. In the terms and the agreement a long clause may need it to stay unambiguous: if so, use it there and tell us.
11. **"truck"** is in the source, but in these states people say "lorry" (లారీ). "lorry" is not a source word, so it is not used.
12. **Legal phrases** need a lawyer's eye: అనివార్య పరిస్థితులు (force majeure), ప్రకృతి విపత్తు (act of God), న్యాయపరిధి, నష్టపరిహారం చెల్లించడం (indemnify), the "all rights reserved" line (kept in the formal passive on purpose). "కోర్టు" is what people say; న్యాయస్థానం is used because the owner's rule bars an English word in Telugu script.
13. **Naturalised words in Telugu script:** లీటర్లు, రూపాయలు, పేజీ, and the language names ఇంగ్లీషు, హిందీ, హింగ్లీషు. They break the "English in Latin letters" rule on purpose, as the Hindi site does; say if you want "litres" in Latin.
14. **Place and people names** (Ramesh Kumar, Aligarh, Gurugram) are written in Telugu script as the same names. Swapping them for local examples (a Guntur pump) is a design call.
15. **No hyphen before an ending** (app లో) is a typing choice made for the checker; read it on a phone to see that a loose ending does not look odd at a line break. "గడి" for a form box and "సేవా ప్రదాత" for Service Provider are also plain-versus-formal calls.
16. **The Hindi column** was checked against the Hindi files. Where it says "—", the Hindi site has no word for it or keeps the English word in Latin letters (for example Mock drill, Weights & measures).
17. `languages.ts` gives Telugu a length factor of 1.0, but Telugu text normally runs 20 to 30 percent longer than English by characters; if a title or a chip overflows, shorten the Telugu, or raise the factor.
18. The video team's Telugu voice text writes "Kavach" as కవచ్ so the voice says it right. That is a rule for spoken scripts only; on the site the brand stays in Latin letters.

## 7. Added while writing

(Translators append a term here only if it recurs and the sections above do not have it: English | Hindi site word | Telugu.)
