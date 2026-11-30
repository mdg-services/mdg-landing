# Bengali glossary — mdgservices.in

Readers: petrol pump owners and managers in West Bengal (Kolkata, Howrah, Siliguri, Durgapur, Asansol), Tripura and the Barak valley. Written Bengali of West Bengal (Kolkata standard), read on a phone. Every translator uses these words so one word means one thing in every file. The Hindi column is the word the Hindi site uses (`src/i18n/hi`); "—" means the Hindi dictionaries have no word for it.

## 1. Style

- **Register:** চলিত ভাষা (everyday written Bengali), the plain voice of a bank SMS or a newspaper service page. Never সাধু ভাষা: no করিবেন, হইবে, নিম্নলিখিত, উক্ত. Verbs end like করছি, হবে, পাবেন.
- **"You":** আপনি / আপনার / আপনাকে / আপনাদের. Commands take the polite "-ন": করুন, দিন, লিখুন, চাপুন, খুলুন, জানান, বলুন, দেখুন, পড়ুন, নিন. Never তুমি / তোমার / তুই, not even to the nozzle man on the Khata Kavach screens (Hindi uses "tum" there; Bengali stays with আপনি: "ভরতে পারেন", "200 L ভরুন").
- **No title for the reader:** never স্যার, ম্যাডাম, মহাশয়, মহোদয়, মহোদয়া, বাবু, দাদা, দিদি, ভাই. The lead's checker rejects "স্যার". Use "আপনি", the name, or no pronoun.
- **Gender:** Bengali verbs and pronouns carry no gender, so verbs are safe. The traps are the address words above. For "he / his" in the Khata Kavach texts (transporter) write তিনি / তাঁর, or repeat the noun; never "ছেলে". "nozzle man" stays as the English file has it.
- **Our team:** every MDG action is done by "আমাদের টিম" ("a person from our team" = "আমাদের টিমের একজন"). Never "দল" (it means a political party).
- **Sentence end:** the danda "।" (U+0964) straight after the last word, no space before it: "আপনার account তৈরি হয়েছে।". Question mark "?", comma ",", colon ":", ellipsis "…", quotes “ ” as English. A headline that ends in "." in English ends in "।".
- **Latin word + grammar ending:** a hyphen, no space: "app-এ", "WhatsApp-এ", "report-এর", "invoice-কে", "SDMS-এ". After a vowel sound "-তে / -র": "Dhruva-তে", "PESO-র". Plural of people "-রা / -দের" (dealer-রা, dealer-দের); of things "-গুলো" (report-গুলো, licence-গুলো); never add an English "s". With no ending, one normal space: "pump আপনি চালান।". When unsure use "-এ / -এর / -কে". Never write the English word in Bengali letters (not অ্যাপ, রিপোর্ট, স্টক): see section 3.
- **Numbers:** Latin digits 0-9 always, never ০-৯. "₹3,000", "₹2 লাখ থেকে ₹5 লাখ" (লাখ, কোটি), "18%", "18% GST", "7 দিন", "30 দিন", "12 মাস", "6 অঙ্কের PIN", "10 অঙ্কের মোবাইল নম্বর", "8 অক্ষর". Counting word: "3টি ধাপ", clock "9টা", person "একজন". A number the English spells out becomes a Bengali number word: এক, দুই, তিন, চার, পাঁচ, ছয়, সাত, আট, নয়, দশ, বিশ, ছাব্বিশ ("নয়টি portal", "ছাব্বিশটি ছোট video", "দুই বছর").
- **Dates and times:** "26 নভেম্বর 2026". Months exactly as `languages.ts`: জানুয়ারি, ফেব্রুয়ারি, মার্চ, এপ্রিল, মে, জুন, জুলাই, আগস্ট, সেপ্টেম্বর, অক্টোবর, নভেম্বর, ডিসেম্বর. "9am to 9pm, every day" = "সকাল 9টা থেকে রাত 9টা, প্রতিদিন"; "11am" = "সকাল 11টা".
- **Spelling:** দেওয়া, নেওয়া, যাওয়া, পাওয়া (not দেয়া); কীভাবে (not কিভাবে); "কী" = what, "কি" = yes/no. "ও" joins nouns ("app ও chat"), "আর" or "এবং" joins sentences. West Bengal words, not Bangladeshi: জল, নম্বর, পরিষেবা, হিসেব.
- **Honest about languages:** where English lists what the app, chat or help desk answers in ("Hindi, Hinglish or English"), write হিন্দি, Hinglish ও ইংরেজি and never add বাংলা. Where it names the page's own language ("Learn it in Hindi", "two films in Hindi"), the films and videos are Hindi/English, so the Bengali page says "হিন্দিতে".
- **Fields typed `string | undefined` (…Deva, labelLatin):** `undefined`. Typed `string`: contact.tollFreeDeva = "বিনামূল্যে"; services.labelDeva = "পরিষেবা" (labelLatin `undefined`). `switchToEnglish` and `switchToHindi` stay exactly as in the English file.

## 2. Names and taglines

- **Latin letters, always, spelled as the English sentence spells them:** MDG, MDG Services, Dealer Kavach / Dealer's Kavach, Khata Kavach, Kavach Shuruaat, VRUOOM PRIVATE LIMITED. With endings: "Dealer's Kavach-এ", "Khata Kavach-এর". Never transliterate (no ডিলার কবচ, খাতা কবচ, কবচ শুরুয়াত). The Hindi site's "डीलर कवच" is not copied.
- **The mark कवच** stays Devanagari exactly where the English file has it ("Dealer's कवच", "The कवच absorbs…"). Bengali words around it: `problem.withLabelBefore` "Dealer's ", `withLabelAfter` "-এর সঙ্গে".
- **Taglines.** "Fueling Success" (BRAND.tagline) stays English, as on the Hindi page: "{tagline}. আপনার সন্তুষ্টিই আমাদের শক্তি।". hero.ts: eyebrow "petrol pump dealer-দের জন্য app"; line 1 "কাগজের কাজ," line 2 "আমাদের দায়িত্বে।" line 3 "pump আপনি চালান।". Bengali is verb-final like Hindi, so the Hindi sentence splits (subLead / subEmphasis / subTail) carry over: emphasis "OMC portal-এর সব ঝামেলা". Chips: "pump", "রাজ্য", "portal".
- **meta.ts:** title "Dealer's कवच · MDG Services: pump-এর কাগজের কাজ, আমাদের দায়িত্বে". Other taglines: "Paperwork, handled." = "কাগজের কাজ, আমাদের দায়িত্বে।"; "Credit fuel, no paper coupons." = "ধারে তেল, কাগজের coupon ছাড়া।"; "Never a missed deadline" = "কোনো শেষ তারিখ যেন কখনও না ফসকায়।" (a wish, not a promise); "Maximize profit. Minimize loss." = "লাভ বেশি। ক্ষতি কম।"; "Made for India's fuel station dealers" = "ভারতের petrol pump dealer-দের জন্য তৈরি". The four E's stay English. No "সেরা", no "এক নম্বর".

## 3. Kept in English letters (the owner's rule)

Test: if the word is printed in English letters on the dealer's own screens, papers, signboards or portals, it is **KEEP**. Money, law and plain human words are Bengali. The checker flags a sentence with 3 or more Latin words that the English sentence does not hold, so do not add KEEP words the source lacks.

- **KEEP, names, portals, codes:** MDG, MDG Services, Dealer Kavach, Khata Kavach, Kavach Shuruaat, VRUOOM PRIVATE LIMITED, CIN, WhatsApp, SMS, Google, Google Play, Play Store, App Store, Chrome, iPhone, Android, iOS, Razorpay, UPI, PAN, PIN, OTP, GST, QR, PDF, SAP, SDMS, IRAS, Dhruva, AAC, QRC, MDT, DAR, DOD, DSR, XTRA, XTRA Rewards, ATR, OMC, IndianOil, BPCL, HPCL, PESO, NOC, LOI, FVC, MoRTH, NHAI, PPAC, PNGRB, KL, L, km, Form XIV, Type A / Type B, Annexure-I, SC / ST / OBC, CC1, NDA, FORCE MAJEURE, Hinglish, Safety & Swachhta, Prepare Pro Manager, Weights & Measures, Legal Metrology, Mobile lab, DO team.
- **KEEP, the dealer's trade words:** app, chat, report, button, tanker, tank, nozzle, nozzle man, dispenser, pipeline, pump, petrol, diesel, dealer, dealership, outlet, stock, stock variation, density, dip, sample, inspection, inspector, compliance, declaration, audit, licence, renewal, filing, entry, record, log, notice, show-cause notice, default, calibration, work permit, mock drill, subsidy, pollution consent, fire safety, water ingress, load plan, portal, module, automation, vendor, follow-up, alert, reminder, cut-off, plan, subscription, autopay, bill, invoice, payment, rate, coupon, request, fill, manager, munshi, staff, driver, transporter, fleet owner, letterhead, account, register, login, sign in, password, code, link, message, email, download, online, website, browser, computer, internet, signal, network, video, film, chapter, guide, tool, assistant, support, help desk, brand, training, onboarding, premium, standard, official, commission, category, lease, bidding, toll-free, home, menu, debit card, credit card, netbanking, wallet.
- **Written in Bengali script because Bengali has long absorbed them (a closed list, add none):** ফোন, মোবাইল, নম্বর, টিম, কোম্পানি, অফিস, ব্যাংক, লিটার, পেজ, ফর্ম, ফি, লটারি. "পেজ" matches the switch label already in `languages.ts`.

## 4. Recurring terms

| English | Hindi site | Bengali |
|---|---|---|
| petrol pump / pump | पेट्रोल पंप / पंप | KEEP |
| petrol, diesel | पेट्रोल, डीज़ल | KEEP |
| dealer | डीलर | KEEP (dealer-রা, dealer-দের) |
| dealership | डीलरशिप | KEEP |
| outlet | आउटलेट | KEEP |
| owner (of a pump) | मालिक | মালিক |
| manager | मैनेजर | KEEP |
| munshi | मुंशी | KEEP |
| staff | स्टाफ़ | KEEP |
| nozzle man | नोज़ल मैन | KEEP |
| driver | ड्राइवर | KEEP |
| transporter, fleet owner | ट्रांसपोर्टर | KEEP |
| customer | ग्राहक | গ্রাহক |
| truck (the vehicle) | गाड़ी | গাড়ি |
| oil company | तेल कंपनी | তেল কোম্পানি |
| OMC | OMC | KEEP |
| Sales Officer | सेल्स ऑफ़िस | KEEP |
| our team | हमारी टीम | আমাদের টিম |
| a real person | असली इंसान | আসল মানুষ |
| vendor | वेंडर | KEEP |
| inspector | — | KEEP |
| nozzle, dispenser, tank, tanker, pipeline | नोज़ल, डिस्पेंसर, टैंक, टैंकर, पाइपलाइन | KEEP |
| litre | लीटर | লিটার ("200 L" stays "200 L") |
| stock | स्टॉक | KEEP |
| stock variation | स्टॉक वेरिएशन | KEEP |
| density | डेंसिटी | KEEP |
| dip, dip reading | — | KEEP |
| sample | सैंपल | KEEP |
| mobile lab | Mobile lab | KEEP |
| water ingress | — | KEEP |
| load plan | — | KEEP |
| automation | ऑटोमेशन | KEEP |
| compliance (a module's name) | कम्प्लायंस | KEEP |
| following the rules | नियम-क़ायदों का पालन | নিয়ম মেনে চলা |
| declaration | डिक्लेरेशन | KEEP |
| inspection | इंस्पेक्शन | KEEP |
| inspection-ready | इंस्पेक्शन के लिए तैयार | inspection-এর জন্য তৈরি |
| audit | ऑडिट | KEEP |
| DSR | DSR | KEEP |
| daily report | रोज़ की रिपोर्ट | প্রতিদিনের report |
| credit and DOD (report) | — | KEEP ("Credit ও DOD") |
| report | रिपोर्ट | KEEP |
| calibration | — | KEEP |
| licence | लाइसेंस | KEEP |
| NOC, Fire NOC | NOC, Fire NOC | KEEP |
| fire safety (fire approval) | फ़ायर की मंज़ूरी | KEEP |
| pollution consent | प्रदूषण की सहमति | KEEP |
| legal metrology / weights and measures | लीगल मेट्रोलॉजी / Weights & measures | KEEP |
| work permit | वर्क परमिट | KEEP |
| mock drill | Mock drill | KEEP |
| subsidy, subsidy claim | सब्सिडी | KEEP |
| renewal, to renew | रिन्युअल | KEEP ("Fire NOC renew করা হয়েছে") |
| validity, expiry | — | মেয়াদ, মেয়াদ শেষ |
| deadline | तारीख़ | শেষ তারিখ |
| due date | — | নির্ধারিত তারিখ |
| overdue | निकल गई | শেষ তারিখ পেরিয়ে গেছে |
| filing; to file | फ़ाइलिंग; भरना | KEEP (filing); জমা দেওয়া |
| reminder | रिमाइंडर | KEEP; verb "মনে করিয়ে দেওয়া" |
| notice, show-cause notice | नोटिस | KEEP |
| penalty, fine | जुर्माना | জরিমানা |
| default (a lapse) | — | KEEP |
| approval | मंज़ूरी | অনুমোদন |
| permission | इजाज़त | অনুমতি |
| consent | सहमति | সম্মতি |
| authority (the office) | अधिकारी, दफ़्तर | কর্তৃপক্ষ |
| rule, rule book | नियम | নিয়ম, নিয়মের বই |
| official | आधिकारिक | KEEP |
| follow-up | फ़ॉलो-अप | KEEP |
| monitoring | निगरानी | নজরদারি |
| to watch, to track | नज़र रखना | নজর রাখা, নজরে রাখা |
| resolved | हल | সমাধান হওয়া |
| alert, update | —, अपडेट | KEEP |
| portal | पोर्टल | KEEP |
| record, log, entry | रिकॉर्ड, लॉग, एंट्री | KEEP |
| cut-off | कट-ऑफ़ | KEEP |
| subscription | सब्सक्रिप्शन | KEEP |
| plan (a subscription) | प्लान | KEEP (the idea of planning: পরিকল্পনা) |
| module | मॉड्यूल | KEEP |
| standard, premium | स्टैंडर्ड, प्रीमियम | KEEP |
| services (what we do) | सेवाएँ | পরিষেবা |
| onboarding | ऑनबोर्डिंग | KEEP |
| autopay | ऑटोपे | KEEP |
| price | क़ीमत | দাম |
| locked in writing | लिखित में तय | লিখিতভাবে ঠিক করা |
| fee; charge | फ़ीस; चार्ज | ফি; খরচ |
| rupees | रुपये | টাকা |
| free | मुफ़्त | বিনামূল্যে |
| bill, numbered bill | बिल, नंबर वाला बिल | KEEP bill; "নম্বর দেওয়া bill" |
| invoice, GST invoice | इनवॉइस | KEEP |
| receipt | रसीद | রসিদ |
| payment | भुगतान, पेमेंट | KEEP |
| to pay a bill; paid | भरना; चुकता | bill মেটানো; মেটানো হয়েছে |
| money received | मिला पैसा | পাওয়া টাকা |
| charged (money taken) | पैसा कटा | টাকা কেটে নেওয়া হয়েছে |
| cash | नकद | নগদ |
| refund | रिफ़ंड | টাকা ফেরত |
| first-month money-back | पहले महीने का पैसा-वापसी | প্রথম মাসের টাকা ফেরত |
| cancel, cancellation | रद्द, कैंसिलेशन | বাতিল করা, বাতিল |
| pause (access) | रोकना | সাময়িকভাবে বন্ধ করা |
| working days | कार्य दिवस | কাজের দিন |
| debit card, credit card | डेबिट, क्रेडिट कार्ड | KEEP |
| netbanking, wallet | नेटबैंकिंग, वॉलेट | KEEP |
| bank | बैंक | ব্যাংক |
| payment link | पेमेंट लिंक | KEEP |
| credit (fuel on credit) | उधार | ধার (ধারে তেল) |
| credit limit | उधार की सीमा | ধারের সীমা |
| due, owed, balance | बाकी | বাকি |
| paper coupon | कच्ची पर्ची | কাগজের coupon |
| fill (one filling); to fill | फ़िल; भरना | KEEP (fill); ভরা |
| request | रिक्वेस्ट | KEEP |
| rate (the day's) | रेट | KEEP |
| light: green, amber, red | हरी, पीली, लाल लाइट | সবুজ, হলুদ, লাল আলো |
| photo | फ़ोटो | ছবি |
| shared account book | साझा खाता | যৌথ হিসেবের খাতা |
| letterhead | लेटरहेड | KEEP |
| signal, network, internet | सिग्नल, नेटवर्क | KEEP |
| account | खाता, अकाउंट | KEEP |
| register, registration | रजिस्टर, रजिस्ट्रेशन | KEEP |
| sign up (Khata Kavach) | जुड़िए | যুক্ত হওয়া |
| sign in; login | साइन इन; लॉगिन | sign in করা; KEEP (login) |
| password | पासवर्ड | KEEP |
| OTP, PIN, code | OTP, PIN, कोड | KEEP |
| mobile number | मोबाइल नंबर | মোবাইল নম্বর |
| phone | फ़ोन | ফোন |
| email, link, message | ईमेल, लिंक, संदेश | KEEP |
| online, website, browser, computer | ऑनलाइन, वेबसाइट, ब्राउज़र | KEEP |
| call us | कॉल कीजिए | ফোন করুন |
| talk to us | बात कीजिए | কথা বলুন |
| callback | कॉलबैक | ফিরতি ফোন |
| toll-free | टोल-फ़्री | KEEP |
| free call (card label) | Free call | Free call (as Hindi keeps it) |
| support, help desk | सपोर्ट | KEEP |
| assistant | असिस्टेंट | KEEP |
| guide, tool | गाइड, टूल | KEEP |
| question | सवाल | প্রশ্ন |
| answer | जवाब | উত্তর |
| to ask | पूछिए | জিজ্ঞেস করুন |
| get in touch, contact | संपर्क कीजिए | যোগাযোগ করুন |
| terms and conditions | नियम व शर्तें | নিয়ম ও শর্ত |
| policy | नीति | নীতি |
| agreement | समझौता | চুক্তি |
| to agree (a tick box) | मंज़ूर है | সম্মত |
| the English text binds | अंग्रेज़ी वाला पाठ ही मान्य | ইংরেজি লেখাটিই মান্য |
| binding notice, docs | (hi docs.bindingNotice) | "এই বাংলা অনুবাদ শুধু আপনার সুবিধার জন্য। আইনত ইংরেজি লেখাটিই মান্য হবে।" |
| binding notice, register | (hi register.bindingNotice) | "এই বাংলা অনুবাদ শুধু আপনার সুবিধার জন্য, যাতে আপনি বুঝতে পারেন কীসে সম্মতি দিচ্ছেন। আইনত ইংরেজি শর্তগুলোই মান্য হবে।" |
| read the English / read the translation | अंग्रेज़ी मूल पढ़िए / हिंदी में पढ़िए | ইংরেজি মূল পড়ুন / বাংলায় পড়ুন |
| liability | ज़िम्मेदारी | দায় |
| responsible (liable) | ज़िम्मेदार | দায়ী |
| duty, responsibility | कर्तव्य, ज़िम्मेदारी | দায়িত্ব |
| jurisdiction | विशेष अधिकार | এখতিয়ার |
| governing law | लागू क़ानून | প্রযোজ্য আইন |
| court; dispute | अदालत; विवाद | আদালত; বিরোধ |
| legal advice | क़ानूनी सलाह | আইনি পরামর্শ |
| privacy | प्राइवेसी, गोपनीयता | গোপনীয়তা ("Privacy Policy" page link stays Latin + "(ইংরেজিতে)") |
| confidential | गोपनीय | গোপনীয়, গোপন রাখা |
| data, information | डेटा, जानकारी | তথ্য |
| grievance, complaint | शिकायत | অভিযোগ (to raise: অভিযোগ জানানো) |
| grievance number | शिकायत नंबर | অভিযোগের নম্বর |
| acknowledgement | — | KEEP (the verb "acknowledge" in a clause: স্বীকার করা) |
| act of God | दैवी आपदा | দৈব দুর্বিপাক |
| party (in a contract) | पक्ष | পক্ষ (first use: "দুই পক্ষ (Parties)") |
| indemnify | — | ক্ষতিপূরণ দিয়ে রক্ষা করা |
| access (to the service) | इस्तेमाल | ব্যবহার করতে পারা |
| home, menu | होम, मेन्यू | KEEP |
| page | पेज | পেজ |
| open; close | खोलिए; बंद कीजिए | খুলুন; বন্ধ করুন |
| start, get started | शुरू कीजिए | শুরু করুন |
| get the app; download | ऐप लीजिए; डाउनलोड | app নিন; download করুন |
| tap, press, click | टैप, दबाइए | চাপুন |
| send; submit | भेजिए | পাঠান; জমা দিন |
| back (to home) | होम पर वापस | Home-এ ফিরে যান |
| try again | दोबारा कोशिश कीजिए | আবার চেষ্টা করুন |
| something went wrong | कुछ गड़बड़ हो गई | কিছু একটা সমস্যা হয়েছে |
| thank you | धन्यवाद | ধন্যবাদ |
| show; hide | दिखाइए; छिपाइए | দেখান; লুকান |
| required (a field) | ज़रूरी | অবশ্যই দিতে হবে |
| field, box | ख़ाना | ঘর |
| at least; digit; character | कम से कम; अंक; अक्षर | অন্তত; অঙ্ক; অক্ষর |
| language | भाषा | ভাষা |
| every day, daily | हर दिन | প্রতিদিন |
| monthly; a month | महीना | মাসিক; প্রতি মাসে |
| day, week, month, year | दिन, हफ़्ता, महीना, साल | দিন, সপ্তাহ, মাস, বছর |
| about us; pricing; why us | हमारे बारे में; क़ीमत; हम क्यों | আমাদের সম্পর্কে; দাম; কেন আমরা |
| how it works; process | कैसे चलता है; प्रोसेस | কীভাবে কাজ করে; পদ্ধতি |
| company; brand | कंपनी; ब्रांड | কোম্পানি; KEEP (brand) |
| registered office | रजिस्टर्ड ऑफ़िस | KEEP |
| all rights reserved | सभी अधिकार सुरक्षित | সর্বস্বত্ব সংরক্ষিত |
| shipping and delivery | शिपिंग और डिलीवरी | KEEP ("Shipping ও delivery") |
| film, video, chapter | फ़िल्म, वीडियो, चैप्टर | KEEP |
| training | ट्रेनिंग | KEEP |
| mission and values | मक़सद और उसूल | লক্ষ্য ও মূল্যবোধ |
| profit; loss | मुनाफ़ा; नुक़सान | লাভ; ক্ষতি |
| trust; transparency | भरोसा; साफ़ हिसाब | ভরসা; স্বচ্ছতা |
| hassle | झंझट | ঝামেলা |
| paperwork | काग़ज़ी काम | কাগজের কাজ |
| switch on / off | चालू / बंद | চালু করা / বন্ধ রাখা |
| set up; live (running) | सेट; चालू | চালু (করা / হওয়া) |
| land | ज़मीन | জমি |
| lease; bidding | लीज़; बोली | KEEP |
| draw of lots | ड्रॉ | লটারি |
| security deposit (refundable) | सिक्योरिटी डिपॉज़िट | ফেরতযোগ্য জামানত |
| application, to apply | आवेदन | আবেদন |
| selection | चयन | বাছাই |
| affidavit | हलफ़नामा | হলফনামা |
| advocate | वकील | উকিল |
| commission; category | कमीशन; कैटेगरी | KEEP |
| reserved (category) | आरक्षित | সংরক্ষিত |
| source (of a fact) | स्रोत | সূত্র |
| advertisement | विज्ञापन | বিজ্ঞাপন |
| Letter of Intent | — | KEEP (Letter of Intent (LOI)) |

## 5. Words to avoid

- **Too bookish, say the plain word:** প্রদান → দেওয়া; গ্রহণ → নেওয়া; অবগত করা → জানানো; পরিশোধ → মেটানো / টাকা দেওয়া; সত্বর → তাড়াতাড়ি; আবশ্যক → অবশ্যই / দরকার; নিম্নলিখিত, উক্ত → নীচে লেখা, ওই; তৎক্ষণাৎ → সঙ্গে সঙ্গে; সম্পাদন → করা; নথিভুক্ত → জানানো / লেখানো; প্রতিবেদন → report; বকেয়া → বাকি; কার্যদিবস → কাজের দিন.
- **Court-Persian nobody says in a service message:** মোতাবেক → অনুযায়ী; বরাবর; খেলাপি (use KEEP "default"); দস্তখত → সই; আদায় → নেওয়া; নালিশ → অভিযোগ; ফরিয়াদ; মুনাফা → লাভ; জবাব → উত্তর.
- **Bangladeshi, not West Bengal:** পানি → জল; সেবা → পরিষেবা; নাম্বার → নম্বর; নবায়ন → KEEP "renewal".
- **Never in Bengali letters:** অ্যাপ, রিপোর্ট, ট্যাঙ্কার, স্টক, ডেনসিটি, ইনভয়েস, লাইসেন্স, ডিলার, পাম্প, নোজল, ডিসপেনসার, লগইন, পাসওয়ার্ড (all KEEP in Latin).
- **False friends:** "কবচ" in Bengali is an amulet, so the product name is never written in Bengali letters. "ঋণ", "লোন", "ক্রেডিট" for credit fuel (Khata Kavach never lends: use ধার / বাকি; "ঋণ" only in "কখনও টাকা ঋণ দেয় না"). "দাবি" alone for "claim" (it is a political demand; KEEP "subsidy claim"). "কল" alone (it is also a tap; use ফোন করুন). "চার্জ" for a fee (it is also a battery; use খরচ). "ছবি" also means a film, which is why "film" stays Latin. "দল" for team. "ফ্রি" / "বিনামূল্যে" for the first month (it is paid).
- **Sounds like a promise the English does not make:** গ্যারান্টি, ওয়ারেন্টি (the English says "money-back promise": use "টাকা ফেরতের প্রতিশ্রুতি"), নিশ্চিত, অবশ্যই (as "we definitely will"), সেরা, এক নম্বর, সর্বোত্তম, 100% নিরাপদ, ঝামেলামুক্ত, "ভুল হবে না", "জরিমানা বাঁচবে", "লাভ হবেই", "প্রথম মাস ফ্রি", and for Kavach Shuruaat anything like "dealership / licence / অনুমোদন পাইয়ে দেওয়া, জুটিয়ে দেওয়া, ব্যবস্থা করে দেওয়া". Where English names no time ("shortly"), name none: "শিগগিরই যোগাযোগ করবেন", not "এক ঘণ্টার মধ্যে".
- **Reader-gender and address traps:** verbs are safe; avoid স্যার, ম্যাডাম, মহাশয়, ভদ্রমহোদয়গণ, ভাই, দাদা, দিদি, "মালিকবাবু", "ম্যানেজারবাবু", "কর্তা", "ছেলে". Use তিনি / তাঁর for a third person, never সে for a transporter or owner.

## 6. Notes for a native reviewer

1. **The Bengali-script list in section 3** (ফোন, মোবাইল, নম্বর, টিম, কোম্পানি, অফিস, ব্যাংক, লিটার, পেজ, ফর্ম, ফি, লটারি) bends the owner's rule on purpose: no Bengali reader sees these as English. Please say if any should be Latin, or if any KEEP word (message, fill, coupon, request, entry, download) should be Bengali.
2. **ধার / বাকি for credit.** "ধারে তেল" may sound like borrowing money; "বাকিতে তেল" is the shop word. I used ধার for credit given and বাকি for what is still owed, as Hindi splits उधार / बाकी. Swap if Kolkata dealers say বাকিতে for both.
3. **জরিমানা** for penalty and fine. Dealers may say "penalty" aloud, and Hindi keeps पेनल्टी in places. Plain word chosen because it is money and law.
4. **Legal words** on the terms and refund pages: এখতিয়ার, দায় / দায়ী, সম্মত, মান্য, বিরোধ, দৈব দুর্বিপাক, ক্ষতিপূরণ দিয়ে রক্ষা করা. A lawyer should read these; when unsure the translator goes more literal.
5. **কাজের দিন** (not কার্যদিবস) for "working days" in "within 7 working days": plain, but a bank-style notice would say কার্যদিবস.
6. **নিয়ম ও শর্ত** (not শর্তাবলি) for terms and conditions: shorter and plainer; both are correct.
7. **Spelled-out numbers** as words (নয়, ছাব্বিশ, বিশ) while digits stay Latin where the English has digits. "বিশ" over the colloquial "কুড়ি" for twenty.
8. **"Shipping ও delivery"** stays Latin because it is the page's recognisable policy name; a Bengali alternative would be "পাঠানো ও পৌঁছে দেওয়া".
9. **ছবি** for photo (not ফটো) and Latin "film"; **আলো** for the green / amber / red lights (not "বাতি" or "সংকেত").
10. **"-এর সঙ্গে" after the Devanagari mark** in `problem.withLabelAfter` puts a Bengali ending on a Devanagari word. Check it looks right on screen.
11. **Nozzle-man screens** use polite আপনি forms (Hindi uses "tum"). Staff may expect a plainer form; the owner's rule is no disrespect, so I kept it.
12. **West Bengal vs Tripura / Barak valley:** জল and নম্বর are West Bengal usage. A reviewer from Tripura or the Barak valley may prefer পানি. Water appears only in "water ingress" (KEEP), so little is at stake.
13. **Many Latin words with hyphen endings** make the text heavy. Please read three finished pages aloud on a phone and say if any hyphen form (Dhruva-তে vs Dhruva-এ) looks wrong.
14. **Sources:** the search-words file `seo-bn.json` and a Bengali voice file were not present when this was written, so dealer vocabulary comes from the English and Hindi dictionaries and general Bengali usage, not from real Bengali search data. Please check the KEEP list against how dealers in your state actually speak.

## Added while writing

(Append recurring terms that are missing above: English | Hindi site | Bengali.)

| English | Hindi site | Bengali |
|---|---|---|
| repeat cycle (a compliance cycle) | चक्र | চক্র ("ফিরে ফিরে আসা চক্র") |
| filing / renewal window | — | সময়সীমা |
| conversation (the assistant's chat or call) | — | কথোপকথন |
| mic, microphone | — | KEEP (Latin: "mic", "microphone") |
| call (the browser call, a noun) | — | KEEP "call"; the phone call we make to the dealer = ফোন, "ফিরতি ফোন" |
| desk (the team's desk) | — | KEEP |
| screen (an app screen) | स्क्रीन | KEEP; words shown on a video frame: "পর্দায়" |
| software, library, version, facility, delivery, enrolment, campaign | — | KEEP (Latin, as in the English sentence) |
| leadership; management | — | নেতৃত্ব; পরিচালনা (Prepare Pro Manager card) |
| help line / our line | — | লাইন (a phone line: "আমাদের লাইন খোলা থাকে") |
| "Your language" on the contact intro | — | The English says the call is in the reader's own language; the Bengali page names the languages that are true: "হিন্দি বা ইংরেজিতে" |
| courier, billing, spare parts, network, spam, onsite, reference (a payment reference on a receipt) | — | KEEP (Latin, as in the English sentence) |
| details (name, number, pump) | — | বিবরণ |
| documents, papers | काग़ज़ात | কাগজপত্র |
| business (a dealer's) | — | ব্যবসা |
| Service Provider (register clauses) | — | পরিষেবাদাতা; first use "পরিষেবাদাতা (Service Provider)". Other legal terms keep the English in brackets at first use: Parties, Confidential Information, Disclosing Party, FORCE MAJEURE, defend, indemnify, exclusive jurisdiction |
| subscribers | — | যাঁরা subscription নিয়েছেন |
| claim (a legal claim against us) | — | দাবি ("subsidy claim" stays KEEP) |
| the app sign-in screen's "Forgot your password?" | — | quoted in English, as the screen shows it |
| a pump opens (starts trading) | — | pump খোলা; "চালু" is for an outlet or service going live |
| a link label with a Bengali ending | — | the ending goes inside the label: "[অভিযোগের পেজে](route:/grievance)", so nothing sticks to the link's `)` |
| firm offer (to buy or lease land) | — | পাকা প্রস্তাব |
| provisional selection | — | সাময়িক বাছাই |
| dealer selection (the oil companies' process) | — | dealer বাছাই |
| working capital, brochure, highway, junction, intersection, median gap, fuel station | — | KEEP (Latin, as in the English sentence) |
| frontage, area, depth (of a plot) | — | রাস্তার দিকের মাপ, ক্ষেত্রফল, গভীরতা |
| net worth | — | নিট সম্পদ |
| in the app / "Ask in Kavach Shuruaat" (the app's own button) | — | the button the app prints is quoted in English with the Hindi beside it: “I want to open a petrol pump” (হিন্দিতে “मुझे पेट्रोल पंप खोलना है”) |
