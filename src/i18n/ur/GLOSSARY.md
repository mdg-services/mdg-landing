# Urdu glossary — mdgservices.in

Every file in `src/i18n/ur/` uses these words, so one word means one thing everywhere. Built from the English dictionaries, the Hindi site and the Odia glossary. No native speaker has read it yet (see section 6). The search-word file `seo-ur.json` was not there (its `inventory/` folder is empty), so no search data was used. In the tables, KEEP means: the word stays in Latin letters, spelled as in the English sentence, with Urdu grammar around it.

## 1. Style

- **Register.** Plain spoken-register written Urdu, the way an educated shopkeeper in Hyderabad, Lucknow or Delhi talks: short sentences, everyday words, one idea each. Real Urdu, not Hindi in Arabic letters (شکریہ, not دھنیواد), and not Persianised book words (رقم, not مبلغ).
- **"You".** آپ، آپ کا / کی / کے, always; never تم or تو. Polite commands in the "-یے" form, one spelling: کیجیے، دیجیے، لیجیے، بتائیے، پوچھیے، چنیے، آئیے (never کیجئے). "Please" only where the English has it: براہِ کرم.
- **No title for the reader.** Never جناب، محترم، محترمہ، بھائی، صاحب، سر. The owner is مالک. The checker rejects any word that contains صاحب (even صاحبان) and a lone سر.
- **Reader's gender.** Prefer forms with no gender: commands (-یے), noun phrases, "کیا جا سکتا ہے", "اجازت ہے", "آپ کو ... ہوگا". The masculine plural honorific (سکتے ہیں، رہے ہیں) is the written default for a reader we cannot see, so it is allowed when nothing neater exists. Never the singular (سکتا / سکتی) and never a feminine form. For "he / his" in the English (transporter, nozzle man) follow the English; وہ is neutral.
- **Our team.** Every MDG action is done by ہماری ٹیم. "A team member" is ہماری ٹیم کا کوئی فرد. Never write as if a machine does the work.
- **Sentence marks.** Full stop ۔ (U+06D4), comma ، (U+060C), question mark ؟ (U+061F), semicolon ؛ (U+061B). Colon, “ ” quotes, … and · as in the English. A sentence that ends in a Latin word or a number still ends in ۔. No direction marks (LRM / RLM): the page is right-to-left.
- **Letters.** Urdu forms only: ی (U+06CC), ک (U+06A9), ہ (U+06C1), ھ (U+06BE), ے (U+06D2); never the Arabic-keyboard U+064A, U+0643, U+0647. Write "ہو گیا", "کر دیا" as two words.
- **A Latin word and its grammar.** Urdu endings are separate words, so a Latin word takes a space, never a hyphen: "DSR کی report", "WhatsApp پر", "app میں". Never glue Urdu letters onto Latin ones. After a number or "کئی" the word stays singular: "دو app". A verb is the Latin word plus کرنا / ہونا / دینا: "entry file کی جاتی ہے", "Fire NOC renew ہو گیا", "app میں sign in کیجیے". A Latin name of two or more words (stock variation, Dealer Kavach, Play Store) stays in one piece: Urdu words go before or after it, never inside.
- **Numbers.** Latin digits 0-9 only (never ٠١٢ or ۰۱۲), with the English separators ("1,400+", "4,700", "22.50"). Where the English spells a number as a word, write the Urdu word (نو، چھبیس، دو، تین، سات); where it uses digits, keep digits.
- **Money, percent, units.** "₹3,000" unchanged, in one piece. "Rs 17,524" → "17,524 روپے". "₹2 lakh to ₹5 lakh" → "₹2 لاکھ سے ₹5 لاکھ". "18%" → "18 فیصد"; the placeholder stays as is: "{gstPercent} GST". Units stay Latin: L, KL, m, kg/m³, 15°C, MB, 2G.
- **Dates and times.** "26 November 2026" → "26 نومبر 2026". Months (languages.ts): جنوری، فروری، مارچ، اپریل، مئی، جون، جولائی، اگست، ستمبر، اکتوبر، نومبر، دسمبر. "9am to 9pm, every day" → "صبح 9 بجے سے رات 9 بجے تک، ہر روز". "6 a.m." → "صبح 6 بجے". "Day 2 to 3" → "دن 2 سے 3". "within the hour" → "ایک گھنٹے کے اندر".
- **Languages.** Where the English lists the languages of the app, chat or help desk ("Hindi, Hinglish and English"), write ہندی، Hinglish اور انگریزی, the same list. Never add اردو. Films stay "in Hindi" (ہندی میں).

## 2. Names and taglines

Always Latin, in every sentence: MDG Services, MDG, VRUOOM PRIVATE LIMITED, CIN, Dealer Kavach / Dealer's Kavach (as the English file spells it), Khata Kavach (also Khata Kavach Pump / Khata Kavach Transporter), Kavach Shuruaat. Never ڈیلر کوچ, کھاتا کوچ or کَوَچ. Where the English file itself holds the Devanagari mark कवच (meta.ts, problem.ts) keep it exactly. Grammar after a name is a separate word: "MDG Services کا", "Khata Kavach کی", "Kavach Shuruaat میں پوچھیے". "Fueling Success" and the four E's (Empower, Enhance, Enable, Engage) stay English, as in the Hindi site.

A tagline keeps the English rhythm: the same number of short sentences, the same split into lines, no added adjective, no promise the English does not make. Where a line is split in two keys (headingLead / headingAccent), cut the Urdu at the natural pause.

| English line | Urdu |
|---|---|
| Paperwork, handled. / You run the pump. (hero) | کاغذی کام، ہمارے ذمے۔ / پمپ آپ چلائیے۔ |
| The app for petrol pump dealers | پیٹرول پمپ ڈیلروں کے لیے app |
| Dealer's कवच · MDG Services: petrol pump paperwork, handled (meta title) | Dealer's कवच · MDG Services: پمپ کا کاغذی کام، ہمارے ذمے |
| Nine portals. Dozens of deadlines. One of you. | نو portal۔ درجنوں تاریخیں۔ اور آپ اکیلے۔ |
| Numbers you can ask us to prove. | ایسے اعداد، جن کا ثبوت آپ ہم سے مانگ سکتے ہیں۔ |
| Maximize profit. Minimize loss. Never a missed deadline. | منافع زیادہ۔ نقصان کم۔ کوئی تاریخ کبھی نہ چوکے۔ |
| Your satisfaction fuels our energy. | آپ کا اطمینان ہی ہماری توانائی ہے۔ |
| Every litre written once. Seen by both. | ہر لیٹر ایک بار لکھا۔ دونوں نے دیکھا۔ |
| Credit fuel, no paper coupons. / Retire the paper coupon. | بغیر کچی پرچی کے ادھار تیل۔ / کچی پرچی کو الوداع کہیے۔ |
| We don't lend. We keep the account. | ہم قرض نہیں دیتے۔ ہم حساب رکھتے ہیں۔ |
| Made for India's fuel station dealers | ہندوستان کے پیٹرول پمپ ڈیلروں کے لیے بنایا گیا۔ |

## 3. Kept in English letters (KEEP)

- **Names, codes, units (always Latin):** MDG 2024, Marketing Discipline Guidelines, OMC, IndianOil, BPCL, HPCL, SDMS, IRAS, Dhruva, AAC, QRC, MDT, DAR, DOD, DSR, XTRA / XTRA Rewards, ATR, SAP, PESO, NOC / Fire NOC, GST, GSTIN, UPI, PAN, PDF, QR, OTP, PIN, SMS, WhatsApp, Google Play / Play Store, App Store, Google, Chrome, iPhone, Android, Razorpay, Type A / Type B, Annexure, Safety & Swachhta, Weights & measures, Mobile lab, DO team, Prepare Pro Manager, Hinglish, FAQ, L, KL, MB.
- **The owner's list:** app(s), chat, report(s), button, tanker.
- **Industry words a dealer reads in English on portals, papers and meters (KEEP):** stock, stock variation, density, dip / dip reading, nozzle / nozzle man, dispenser, tank / full tank, pipeline, invoice, licence, renewal / renew, inspection, compliance, declaration, calibration, subsidy / subsidy claim, work permit, mock drill, sales officer, sample, log, entry, filing / file, portal, automation, vendor, outlet, water ingress, load plan, toll-free.
- **Money and sign-in words shown in English by Razorpay, UPI apps and banks (KEEP):** subscription, autopay, refund, sign in, login, password, email, alert.
- **Rule.** A KEEP word is written only where the English sentence has it, spelled as the English does (licence). Never add a Latin word the source lacks (the checker flags them).
- **The brief's list, decided:** stock, report, invoice, licence, nozzle, dispenser, tank, dip, density, outlet, login, password, app, chat, button, alert are KEEP. Pump and dealer are Urdu letters (پمپ، ڈیلر); "Dealer" is Latin only inside the name Dealer Kavach. Photo is the Urdu word تصویر.
- **Urdu letters, not KEEP.** Everyday words that are already ordinary in Urdu print; Latin would look odd: پمپ، پیٹرول پمپ، پیٹرول، ڈیزل، ڈیلر، ڈیلرشپ، ٹرانسپورٹر، منیجر، ٹرک، ڈرائیور، ٹیم، فون، موبائل، نمبر، بل، کارڈ، نوٹس، پلان، پالیسی، ڈیٹا، ریکارڈ، اکاؤنٹ، ماڈیول، اسٹینڈرڈ، پریمیم، ریٹ، فیس، براؤزر، مینو، لنک، مائیک، ویڈیو، گائیڈ، اسسٹنٹ، ٹریننگ، آن لائن، سافٹ ویئر.
- **A word in no list:** the everyday Urdu word if there is one; else the usual Urdu spelling; never a coined Persianised or Sanskritised word. Add it under "Added while writing".

## 4. Recurring terms

| English | Hindi site | Urdu |
|---|---|---|
| compliance | कंप्लायंस / काम | KEEP compliance |
| regulatory compliance (a value) | नियम-क़ायदों का पालन | قاعدے قانون کی پابندی |
| declaration | डिक्लेरेशन | KEEP declaration |
| inspection; inspection-ready | इंस्पेक्शन | KEEP inspection; inspection کے لیے تیار |
| stock variation | स्टॉक वेरिएशन | KEEP stock variation |
| stock; stock monitoring | स्टॉक; स्टॉक पर नज़र | KEEP stock; stock پر نظر |
| density; density check | डेंसिटी; डेंसिटी जाँच | KEEP density; density کی جانچ |
| dip, dip reading | डिप | KEEP dip, dip reading |
| nozzle; nozzle man | नोज़ल; नोज़ल मैन | KEEP nozzle, nozzle man |
| dispenser | डिस्पेंसर | KEEP dispenser |
| tank; full tank; pipeline | टैंक; फुल टैंक; पाइपलाइन | KEEP tank, full tank, pipeline |
| tanker; decant a tanker | टैंकर; उतारना | KEEP tanker; tanker اتارنا |
| invoice; GST invoice | इनवॉइस | KEEP invoice, GST invoice |
| calibration | कैलिब्रेशन | KEEP calibration |
| licence | लाइसेंस | KEEP licence |
| NOC; Fire NOC | NOC | KEEP NOC, Fire NOC |
| renewal; renew | रिन्युअल; रिन्यू | KEEP renewal; renew کرنا / renew ہونا |
| validity; expires | —; ख़त्म होना | میعاد; میعاد ختم ہونا |
| deadline | आख़िरी तारीख़ | آخری تاریخ |
| due date | तय तारीख़ | مقررہ تاریخ |
| fine; penalty | जुर्माना; पेनल्टी | جرمانہ (both); "fine, penalty or action" → جرمانہ، سزا یا کارروائی |
| default (non-payment) | — | not in the dictionaries; if it appears: ادائیگی نہ ہونا |
| notice (from an authority) | नोटिस | نوٹس |
| legal metrology; Weights & measures | नापतौल विभाग | ناپ تول کا محکمہ; the chip Weights & measures is KEEP |
| pollution consent | — | آلودگی کنٹرول کی منظوری |
| fire safety | — | آگ سے حفاظت |
| safety; security | सुरक्षा | حفاظت; سیکیورٹی (cyber security → سائبر سیکیورٹی) |
| work permit; permit | वर्क परमिट | KEEP work permit, permit |
| mock drill | मॉक ड्रिल | KEEP mock drill |
| subsidy; subsidy claim | सब्सिडी; सब्सिडी क्लेम | KEEP subsidy, subsidy claim |
| sales officer | सेल्स ऑफ़िसर | KEEP sales officer |
| oil company; OMC | तेल कंपनी; OMC | تیل کمپنی; OMC KEEP |
| DSR; the daily report | DSR; रोज़ की रिपोर्ट | KEEP DSR; روزانہ کی report |
| report | रिपोर्ट | KEEP report |
| credit (fuel on credit) | उधार | ادھار |
| credit limit | उधार की सीमा | ادھار کی حد |
| DOD; DOD facility | DOD | KEEP DOD; DOD کی سہولت |
| load plan | — | KEEP load plan (not in the dictionaries) |
| water ingress | वॉटर इनग्रेस | KEEP water ingress |
| automation; vendor | ऑटोमेशन; वेंडर | KEEP automation, vendor |
| portal | पोर्टल | KEEP portal |
| filing; file; entry; log | फ़ाइलिंग; एंट्री; लॉग | KEEP filing, entry, log; "file کرنا" |
| record; register (book) | रिकॉर्ड; रजिस्टर | ریکارڈ; رجسٹر |
| reminder | रिमाइंडर | یاد دہانی (verb: یاد دلانا) |
| monitoring; keep watch | निगरानी; नज़र | نگرانی; نظر رکھنا |
| reconciliation; matched | मिलान; मिले | ملان; ملے |
| cycle (repeat cycle) | चक्र | چکر |
| sample; Mobile lab | सैंपल; Mobile lab | KEEP sample, Mobile lab |
| campaign; promotion; target | कैंपेन; प्रमोशन; टारगेट | مہم; پروموشن; ٹارگٹ |
| enrolment (of customers) | एनरोलमेंट | اندراج |
| toilet upkeep | टॉयलेट की सफ़ाई | ٹوائلٹ کی دیکھ بھال |
| incident; fault | हादसा; ख़राबी | حادثہ; خرابی |
| complaint registering (chip) | शिकायत दर्ज करना | شکایت درج کرنا |
| land; highway | ज़मीन; हाईवे | زمین; ہائی وے |
| application; applicant; apply | आवेदन; आवेदक | درخواست; درخواست گزار; درخواست دینا |
| selection of a dealer | चयन | انتخاب |
| draw of lots; bidding | ड्रॉ; बोली | قرعہ اندازی; بولی |
| brochure; advertisement | ब्रोशर; विज्ञापन | بروشر; اشتہار |
| application fee; security deposit | आवेदन फ़ीस; सिक्योरिटी डिपॉज़िट | درخواست فیس; سیکیورٹی ڈپازٹ |
| planning a pump | योजना | پمپ کھولنے کا ارادہ / منصوبہ |
| official rule books; official documents | आधिकारिक नियम-पुस्तकें | باضابطہ قواعد کی کتابیں; باضابطہ دستاویزات |
| subscription | सब्सक्रिप्शन | KEEP subscription |
| plan (subscription) | प्लान | پلان |
| standard / premium services | स्टैंडर्ड / प्रीमियम सेवाएँ | اسٹینڈرڈ / پریمیم خدمات |
| module; switch on / off | मॉड्यूल; चालू / बंद | ماڈیول; چالو / بند کیجیے |
| price; pricing | क़ीमत | قیمت |
| rate (today's fuel rate) | रेट | ریٹ |
| fee; amount | फ़ीस; रक़म | فیس; رقم |
| payment; to pay | भुगतान | ادائیگی; ادا کرنا |
| paid (a bill marked paid) | चुकता | ادا |
| due, what is owed on bills | बाकी | بقایا |
| money received | मिला पैसा | وصول ہونے والی رقم |
| bill; numbered bill | बिल; नंबर वाला बिल | بل; نمبر والا بل |
| receipt | रसीद | رسید |
| autopay | ऑटोपे | KEEP autopay |
| a month (after a price) | महीना | ماہانہ; "month" alone: مہینہ |
| plus GST | GST अलग | GST الگ ("{standard} ماہانہ، اور {gstPercent} GST الگ") |
| first month's money back | पहले महीने का पैसा वापस | پہلے مہینے کی رقم واپس |
| money-back promise | पैसा-वापसी का वादा | رقم واپسی کا وعدہ |
| refund (policy name) | रिफ़ंड | KEEP refund |
| to refund; refund request | लौटाना | رقم واپس کرنا; refund کی درخواست |
| cancel; cancellation | रद्द; कैंसिलेशन | منسوخ کرنا; منسوخی |
| stop (autopay, access) | बंद करना | بند کرنا |
| free | मुफ़्त | مفت (only where the English says free) |
| lend; never lends | उधार देना | قرض دینا; قرض نہیں دیتا |
| interest (register clause 7) | ब्याज | سود |
| working days; within | कार्य दिवस; के भीतर | کام کے دن; کے اندر |
| in writing | लिखित में | تحریری / لکھ کر |
| terms and conditions | नियम व शर्तें | شرائط و ضوابط |
| policy | नीति / पॉलिसी | پالیسی |
| agreement; clause | समझौता; खंड | معاہدہ; شق |
| liability; responsible | ज़िम्मेदारी | ذمہ داری; ذمہ دار |
| jurisdiction; governing law | —; लागू क़ानून | دائرۂ اختیار; لاگو قانون |
| court; dispute | अदालत; विवाद | عدالت; تنازع |
| party / parties; Service Provider | पक्ष; Service Provider | فریق / فریقین; خدمت فراہم کنندہ (the Dealer: ڈیلر) |
| force majeure; indemnify | FORCE MAJEURE | قدرتی یا ناگہانی آفات (force majeure); نقصان کی تلافی (indemnify) |
| confidential; confidentiality | गोपनीय; गोपनीयता | رازدارانہ; رازداری |
| privacy | प्राइवेसी | پرائیویسی |
| data; information; details | डेटा; जानकारी | ڈیٹا; معلومات |
| approval; permission | मंज़ूरी; इजाज़त | منظوری; اجازت |
| the English text is binding | अंग्रेज़ी वाला पाठ ही मान्य | قانونی طور پر انگریزی متن ہی مانا جائے گا |
| grievance; complaint | शिकायत | شکایت (both); شکایت کا نمبر |
| confirm; acknowledgement | पुष्टि | تصدیق; وصولی کی تصدیق |
| received (badge) | मिल गया | مل گیا |
| suspend; end | रोकना; ख़त्म करना | روکنا; ختم کرنا |
| service(s); "the service" in the terms | सेवा | خدمت / خدمات |
| account (sign-in); accounts (books) | अकाउंट; अकाउंट्स | اکاؤنٹ; اکاؤنٹس |
| account book (khata); keep the account | खाता; हिसाब रखना | کھاتہ; حساب رکھنا |
| register / sign up; registration | रजिस्टर; रजिस्ट्रेशन | رجسٹر کیجیے; رجسٹریشن |
| enrolment (the form) | नामांकन | اندراج |
| sign in; login; password | साइन इन; लॉगिन; पासवर्ड | KEEP sign in, login, password |
| OTP; code | OTP; कोड | KEEP OTP; کوڈ |
| mobile number; digit | मोबाइल नंबर; अंक | موبائل نمبر; ہندسہ |
| email | ईमेल | KEEP email |
| pump name; SAP code; site type | पंप का नाम; SAP कोड; साइट का प्रकार | پمپ کا نام; SAP کوڈ; سائٹ کی قسم |
| required field | ज़रूरी; ख़ाना | ضروری; خانہ |
| show / hide | दिखाइए / छिपाइए | دکھائیے / چھپائیے |
| talk to us | बात कीजिए | ہم سے بات کیجیے |
| call us; call now | कॉल कीजिए | ہمیں فون کیجیے; ابھی فون کیجیے |
| toll-free | टोल-फ़्री | KEEP toll-free |
| call back | कॉलबैक | واپس فون |
| Talk live (button) | Talk live | براہِ راست بات (same words wherever the hint names the button) |
| get in touch; contact us | संपर्क कीजिए | رابطہ کیجیے; ہم سے رابطہ |
| about us | हमारे बारे में | ہمارے بارے میں |
| our team; a team member | हमारी टीम; टीम से कोई | ہماری ٹیم; ہماری ٹیم کا کوئی فرد |
| support; help | सपोर्ट; मदद | مدد |
| the desk; assistant | डेस्क; असिस्टेंट | ڈیسک; اسسٹنٹ |
| guide; tool | गाइड; — | گائیڈ; ٹول |
| question; answer; FAQ | सवाल; जवाब | سوال; جواب; FAQ KEEP |
| the app; get the app; download | ऐप; ऐप लीजिए | KEEP app; app لیجیے; ڈاؤن لوڈ کیجیے |
| chat; button | चैट; बटन | KEEP chat, button |
| menu; open / close | मेन्यू; खोलिए / बंद कीजिए | مینو; کھولیے / بند کیجیے |
| back to home | होम पर वापस | ہوم پر واپس |
| page; on this page | पेज; इस पेज पर | صفحہ; اس صفحے پر |
| last updated | आख़िरी बदलाव | آخری تبدیلی |
| send; submit | भेजिए | بھیجیے |
| tap; hold to talk | दबाइए; दबाए रखिए | دبائیے; دبائے رکھیے |
| microphone; listening | माइक; सुन रहे हैं | مائیک; سن رہے ہیں |
| browser; link; website; online | ब्राउज़र; लिंक; वेबसाइट | براؤزر; لنک; ویب سائٹ; آن لائن |
| photo | फ़ोटो | تصویر |
| message; alert | संदेश; — | پیغام; KEEP alert |
| phone; mobile | फ़ोन; मोबाइल | فون; موبائل |
| language; Hindi; English | भाषा | زبان; ہندی; انگریزی |
| film; video; chapter; subtitles | फ़िल्म; वीडियो; चैप्टर | فلم; ویڈیو; باب; سب ٹائٹل |
| training; learn | ट्रेनिंग; सीखिए | ٹریننگ; سیکھیے |
| thank you; please | धन्यवाद; कृपया | شکریہ; براہِ کرم |
| try again; something went wrong | दोबारा कोशिश; कुछ गड़बड़ | دوبارہ کوشش کیجیے; کچھ گڑبڑ ہو گئی |
| every day; daily | हर दिन; रोज़ | ہر روز; روزانہ (a daily check) |
| paperwork; handled by us | काग़ज़ी काम; हमारे ज़िम्मे | کاغذی کام; ہمارے ذمے |
| dealer; dealership | डीलर; डीलरशिप | ڈیلر; ڈیلرشپ |
| petrol pump; pump | पेट्रोल पंप; पंप | پیٹرول پمپ; پمپ |
| petrol; diesel; fuel | पेट्रोल; डीज़ल; तेल | پیٹرول; ڈیزل; تیل |
| outlet | आउटलेट | KEEP outlet |
| owner; pump owner | मालिक; पंप मालिक | مالک; پمپ مالک |
| manager; munshi | मैनेजर; मुंशी | منیجر; منشی |
| staff | स्टाफ़ | عملہ |
| transporter; driver; truck | ट्रांसपोर्टर; ड्राइवर; गाड़ी | ٹرانسپورٹر; ڈرائیور; ٹرک (گاڑی for a vehicle) |
| customer | ग्राहक | گاہک |
| fill (fuel); litre | फ़िल; लीटर | بھرائی; لیٹر |
| paper coupon | कच्ची पर्ची | کچی پرچی |
| request (a transporter's) | रिक्वेस्ट | درخواست |
| light (green / amber / red) | हरी / पीली / लाल लाइट | ہری / پیلی / لال لائٹ |
| India; Indian; rupees; lakh | भारत; भारतीय; रुपये; लाख | ہندوستان; ہندوستانی; روپے; لاکھ |
| independent; endorse | स्वतंत्र; समर्थन | آزاد; تائید کرنا |
| brand; company; registered office | ब्रांड; कंपनी; रजिस्टर्ड ऑफ़िस | برانڈ; کمپنی; رجسٹرڈ آفس |
| Gurugram, Haryana, Delhi, Aligarh | गुरुग्राम, हरियाणा, दिल्ली, अलीगढ़ | گروگرام، ہریانہ، دہلی، علی گڑھ |

## 5. Words to avoid

- **Persianised or bookish, nobody says them:** مبلغ → رقم; بذریعہ → سے / کے ذریعے; مذکورہ، ہذا → یہ / اوپر کہا ہوا; تعمیل → compliance; تجدید → renewal; استرداد → رقم واپسی; ایفا → پورا کرنا; ازالہ → ٹھیک کرنا; حسبِ ذیل → یہ; ایندھن → تیل; فیول اسٹیشن → پیٹرول پمپ.
- **Hindi, not Urdu, in Arabic letters:** دھنیواد → شکریہ; سیوا → خدمت; سہایتا → مدد; بھگتان → ادائیگی; شلک → فیس; سمپرک → رابطہ; پرکریا → طریقہ; ادھیکار → حق / اختیار; انوواد → ترجمہ; کرپیا → براہِ کرم.
- **Credit is never a loan.** Fuel on credit is ادھار. Never قرض, لون or "کریڈٹ" for it: Khata Kavach does not lend, and the app says so. قرض appears only in "does not lend".
- **No free month.** Never "پہلا مہینہ مفت" or "مفت مہینہ": the first month is paid, with its money back. مفت only for the toll-free call, the app download and Khata Kavach while it is new.
- **Sounds like a promise.** Never ضمانت، گارنٹی (English says promise: وعدہ); never بہترین، نمبر ایک، یقینی، 100 فیصد, and never "مل جائے گا" about a dealership, licence or approval. Say it does not get them.
- **False friends.** "claim" (subsidy claim) is never دعویٰ, which is a court claim. "Receipt" رسید is not "access" رسائی; "access" to use the service is استعمال. "Notice" نوٹس is not "reminder" یاد دہانی. "Complaint" is شکایت, never مقدمہ or کیس. "The company" alone is unclear: an oil company is تیل کمپنی; MDG is "ہم". "Dealership" is ڈیلرشپ, never ایجنسی (MDG is not an agency). "Tank" and "tanker" stay two Latin words. سود only for "interest", never for "premium".
- **Titles and address:** جناب، محترم، محترمہ، بھائی، صاحب (any word that contains it), a lone سر, تم, تو.
- **Reader-gender traps in verbs:** "بھول گئے؟" (use "password یاد نہیں؟"); "آپ آئے / آئی"; "آپ نہیں آئے"; singular سکتا / سکتی. Fix with a command (-یے), "اجازت ہے" (not "بھر سکتے ہیں" for "You can fill"), "کیا جا سکتا ہے", "آپ کو ... ہوگا".
- **Spelling and signs:** کیجئے (use کیجیے); "ہوگیا" (use "ہو گیا"); Arabic-Indic or Extended digits; Latin . , ? in an Urdu sentence; a hyphen between Latin and Urdu; the word "اردو" in a list of the app's, chat's or help desk's languages.

## 6. Notes for a native reviewer

1. **Latin or Urdu letters (the biggest call).** The owner's rule is English words in English letters, as dealers write them. I kept the technical, portal-and-paper words in Latin, but wrote about 40 everyday loanwords (پمپ، ڈیلر، بل، فون، ٹیم، منیجر ...) in Urdu letters, because Latin would sit in nearly every sentence. Please judge pump, dealer, bill, team and manager first; moving a word to KEEP means changing one table row.
2. **Industry words in Latin** (stock, invoice, licence, nozzle, inspection, compliance, declaration ...): chosen because dealers see them in English on SDMS, IRAS and OMC papers. Check that Urdu-reading dealers in your states say them in English too.
3. **Payment words in Latin** (subscription, autopay, refund) on the legal pages: chosen for exactness, since these are the words on the Razorpay page and the bank. Pure Urdu (رکنیت، واپسی) would read nicer but could shift a legal or payment meaning.
4. **India: ہندوستان or بھارت.** I chose ہندوستان, the usual word in Hyderabad and Lucknow. Official writing and some J&K readers may prefer بھارت.
5. **سود for "interest" in the register clause 7** (18% per annum). It is the faithful word, but many Muslim readers avoid it. Do not soften it unless the owner agrees: it is a legal clause.
6. **ادھار for credit fuel**, including in the Khata Kavach tagline. It is what dealers say; check it does not read as "a loan from us".
7. **خدمت / خدمات for "service(s)", and "the service" in the terms.** Dealers say "service" (سروس); I chose the Urdu word to match the Hindi site's सेवा.
8. **رازداری (confidentiality) and پرائیویسی (privacy)** are two words for two English words. Check the split.
9. **Masculine plural honorific** (سکتے ہیں) as a gender-neutral polite form: fine for women owners in formal writing, but a reader may disagree.
10. **درخواست for a transporter's "request"** (the Hindi site keeps रिक्वेस्ट). It also means "application", so the page must read clearly.
11. **ناپ تول کا محکمہ for Legal Metrology**; some dealers say "Legal Metrology" in English.
12. **The video figures** ("twenty minutes", "in Hindi and in English"): Urdu has no videos of its own; the Hindi file counts the Hindi cut (22 minutes), the English one the English cut (20). Ask the lead which figure Urdu uses; I did not decide.
13. **Display:** the site sets Naskh. Hyderabad and Lucknow readers often prefer Nastaliq; that is a font question, not a wording one.

## Added while writing

(Translators append here: English | Hindi site | Urdu.)

| English | Hindi site | Urdu |
|---|---|---|
| debit or credit card; netbanking; wallet (Razorpay's options) | डेबिट या क्रेडिट कार्ड; नेटबैंकिंग; वॉलेट | ڈیبٹ یا کریڈٹ کارڈ، نیٹ بینکنگ، والیٹ (Urdu letters; "کریڈٹ" here is the card, never fuel credit) |
| card number; bank login | कार्ड नंबर; बैंक लॉगिन | کارڈ نمبر; بینک login |
| set up (an outlet, a pump); set-up | सेट अप | سیٹ اپ |
| shipping; delivery; courier; handling (charge) | शिपिंग; डिलीवरी | شپنگ; ڈیلیوری; کوریئر; ہینڈلنگ |
| billing month | — | بل والا مہینہ |
| subscribe (verb); subscribers | सब्सक्राइब | subscribe کرنا; "subscription لینے والے" |
| I agree (a tick box, a clause) | हामी | "میں ... سے متفق ہوں" / "ڈیلر کو ... منظور ہے" (no gender in the verb) |
| Service Provider (the clauses) | सेवा प्रदाता | خدمت فراہم کنندہ (Service Provider in brackets the first time) |
| Confidential Information; Disclosing Party | गोपनीय जानकारी | رازدارانہ معلومات; معلومات دینے والا فریق (English in brackets) |
| prior written consent / notice | पहले से ली गई लिखित मंज़ूरी | پیشگی تحریری منظوری / نوٹس |
| claim (a legal claim against MDG, terms clause 11) | दावा | دعویٰ (a court claim: here it is the right word; a subsidy claim is still never دعویٰ) |
| suit(s), action(s) (terms clause 8) | मुक़दमे, कार्रवाइयाँ | مقدمات، کارروائیاں |
| exclusive jurisdiction | विशेष अधिकार-क्षेत्र | خصوصی دائرۂ اختیار (English in brackets in the register clause) |
| reverse-engineer; spam | रिवर्स-इंजीनियर; स्पैम | "اس کا اندرونی ڈھانچہ کھول کر سمجھنا (reverse-engineer)"; "فضول پیغامات (spam)" |
| "Forgot your password?" (the app's button) | पासवर्ड भूल गए? | kept as the app shows it: “Forgot your password?”; the question in prose: "password یاد نہیں؟" |
| computer; store (phone's app store); logo | कंप्यूटर; स्टोर; लोगो | کمپیوٹر; اسٹور; لوگو |
| manpower | आदमी | عملہ |

Pump-planning pages, Khata Kavach page, grievance and films (newPumpQuestions, newPump, kk, shuruaat, grievance, films):

| English | Hindi site | Urdu |
|---|---|---|
| Source: (under an answer) | स्रोत | ماخذ |
| the June 2023 selection brochure | जून 2023 का चयन ब्रोशर | جون 2023 کا ڈیلر انتخاب بروشر |
| category; reserved; reservation | श्रेणी; आरक्षित; आरक्षण | زمرہ; ریزرو; ریزرویشن (Open, SC/ST, OBC, CC1, CC2, Group 1/2/3, Corpus Fund: KEEP) |
| allot; allotment | आवंटन | الاٹ کرنا; الاٹمنٹ ("نہ بیچتی ہے، نہ الاٹ کرتی ہے، نہ ان کا بندوبست کراتی ہے") |
| it does not get you a dealership | — | یہ ڈیلرشپ نہیں دلاتی |
| letter of appointment; Letter of Intent (LOI); No Objection Certificate; area sales office | — | KEEP, one Latin piece each |
| lease; sub-lease | लीज़ | پٹہ; "پٹے پر"; آگے پٹے پر دینا |
| affidavit; notarised | हलफ़नामा; नोटरी | حلف نامہ; نوٹری سے تصدیق شدہ |
| firm offer (for land) | पक्का प्रस्ताव | پکی پیشکش |
| agricultural land; non-agricultural use | खेती की ज़मीन | زرعی زمین; غیر زرعی استعمال |
| net worth | नेटवर्थ | خالص مالیت |
| retail; fuel retailer | रिटेल | ریٹیل; تیل ریٹیلر |
| working capital | वर्किंग कैपिटल | ورکنگ کیپیٹل |
| refundable (deposit) | वापसी योग्य | واپس ملنے والا |
| loan (a real bank or government loan) | लोन | قرض (only for a real loan; fuel credit is still ادھار, never قرض) |
| field verification (FVC) | — | موقع پر تصدیق (FVC) |
| freedom fighters; ex-servicemen; disabled applicants | स्वतंत्रता सेनानी; पूर्व सैनिक | مجاہدینِ آزادی; سابق فوجی; معذور درخواست گزار |
| National Highway; highway ministry's norms | नेशनल हाईवे | نیشنل ہائی وے; ہائی وے کی وزارت کے ضابطے |
| Petroleum Rules; Gas Cylinders Rules | पेट्रोलियम नियम | پیٹرولیم قواعد; گیس سلنڈر قواعد |
| the table (a commission table) | तालिका | ٹیبل |
| fleet; fleet owner | फ़्लीट | فلیٹ; فلیٹ مالکان |
| letterhead | लेटरहेड | لیٹر ہیڈ |
| demo pump; made-up (trucks) | डेमो पंप; नक़ली | ڈیمو پمپ; فرضی |
| "You can fill" / "Fill 200 L" / "Call the manager" / "No credit" (the lights) | भर सकते हो / भरो / मैनेजर को बुलाओ / उधार नहीं | بھرائی کی اجازت ہے / 200 L بھریے / منیجر کو بلائیے / ادھار نہیں |
| Done (the nozzle button) | हो गया | “ہو گیا” |
| Kavach Shuruaat (grammar) | कवच शुरुआत (feminine) | Latin name, feminine verbs: "جواب دیتی ہے". Khata Kavach and Dealer Kavach take the masculine |
| the page's own address on a phone | /hi/new-pump | mdgservices.in/ur/new-pump |

Home page, shared words and the assistant (meta, ui, nav, hero, marquee, numbers, problem, services, extras, why, mission, process, training, membership, contact, faq, guides, footer, products, docs, assist):

| English | Hindi site | Urdu |
|---|---|---|
| audit | ऑडिट | آڈٹ |
| onboarding | ऑनबोर्डिंग | شروعات ("سات دن کے اندر شروعات مکمل"); the word onboarding is not used |
| update (a record) | अपडेट | اپ ڈیٹ |
| follow-up | फ़ॉलो-अप | فالو اپ; "chased" for a complaint or entry: پیچھا کرنا |
| cut-off (time of day) | कट-ऑफ़ | آخری وقت |
| product | प्रोडक्ट | پروڈکٹ |
| screen | स्क्रीन | اسکرین |
| statement (bank, account) | स्टेटमेंट | اسٹیٹمنٹ |
| call (noun, the browser call) | कॉल | کال; the callback itself stays واپس فون |
| mute; unmute | म्यूट | خاموش; آواز چالو |
| hands free | हैंड्स-फ़्री | ہینڈز فری |
| extension (Chrome) | एक्सटेंशन | ایکسٹینشن |
| device | डिवाइस | ڈیوائس |
| web page; site settings; window | वेब पेज; साइट सेटिंग; विंडो | ویب پیج; سائٹ سیٹنگز; ونڈو |
| connection (phone network); internet | नेटवर्क; इंटरनेट | نیٹ ورک; انٹرنیٹ |
| library; version | लाइब्रेरी; वर्ज़न | لائبریری; ورژن |
| deposit (the three-day clock) | डिपॉज़िट | ڈپازٹ |
| marketing guidelines (generic, not the MDG 2024 name) | — | مارکیٹنگ گائیڈ لائنز |
| monthly wages | महीने की मज़दूरी | ماہانہ مزدوری |
| explosives (licence) | विस्फोटक | دھماکہ خیز مواد |
| leadership; management; decision-making | लीडरशिप; मैनेजमेंट; फ़ैसले लेना | لیڈرشپ; انتظام; فیصلے لینا |
| cooperative-grade outlet | — | کوآپریٹو درجے کے outlet |
| business account (WhatsApp) | बिज़नेस अकाउंट | بزنس اکاؤنٹ |
| "Free call" (the toll-free card) and its gloss | Free call / नि:शुल्क | tollFree "Free call" (Latin, as on the Hindi page); tollFreeDeva "مفت" |
| our apps; two Kavach apps | हमारे ऐप | ہمارے app; دو Kavach app (no -s on a Latin word) |
| guide / guides | गाइड | گائیڈ (no plural -s) |
| subscription (grammar) | सब्सक्रिप्शन | feminine: "آپ کی subscription"; where a verb would have to agree with "app", the sentence is turned so that it does not |
| the privacy page link | प्राइवेसी पॉलिसी (अंग्रेज़ी में) | پرائیویسی پالیسی (انگریزی میں), because that page is English only |
| the assistant: "Thinking", "Speaking" | — | سوچ رہے ہیں; بول رہے ہیں (the plural honorific, as for "سن رہے ہیں") |
| the 20-minute figure in the video band | 22 मिनट | 20 منٹ and "بیس منٹ": the English cut's number is used, because the brief keeps every number as in English. The lead may switch Urdu to the Hindi cut's 22 |
