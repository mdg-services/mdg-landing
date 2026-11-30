# Malayalam glossary — mdgservices.in

Reader: a petrol pump owner or manager in Kerala (Kochi, Thiruvananthapuram, Kozhikode, Thrissur, Kannur), on a phone. The Hindi site is the model for what a term means; the Odia glossary is the model for this layout. Where this file and a Hindi habit disagree, this file wins: Hindi writes English words in Devanagari, Malayalam writes them in Latin letters. No Malayalam search-word file or voice file existed when this was written (no seo-ml.json, no voices/ml.json), so every choice rests on the Hindi site and ordinary usage; section 6 says where a native reader must confirm.

## 1. Style

- **Register.** Plain written Malayalam, the kind a phone app or a bank SMS uses. Standard (news) dialect: no Kochi or Kozhikode slang, no literary "ആകുന്നു" style. Words are long, so keep sentences short, one idea each. Write a noun phrase as two words with the genitive (രേഖകളുടെ ജോലി), not as one long compound.
- **"You".** നിങ്ങൾ (നിങ്ങളുടെ, നിങ്ങൾക്ക്, നിങ്ങളെ): the Malayalam of "आप". Not താങ്കൾ (letter style), never നീ. Malayalam verbs show no person, so drop the pronoun when the sentence is clear without it.
- **"We".** ഞങ്ങൾ, ഞങ്ങളുടെ (never നമ്മൾ: it includes the reader). Every MDG action is done by "ഞങ്ങളുടെ team" (ഞങ്ങളുടെ team തിരികെ വിളിക്കും).
- **No title for the reader.** Never സർ, സാർ, മാഡം, ചേട്ടാ, ചേച്ചി, ശ്രീ, ശ്രീമതി, ജി, "പ്രിയ ഡീലർ". Owners can be women.
- **Gender.** Malayalam verbs carry no gender, so the traps are nouns and pronouns (section 5). Say ഉടമ, അപേക്ഷകർ, ജീവനക്കാർ. For "he/his" in the Khata Kavach steps repeat the noun ("transporter-ന്റെ phone") or drop the subject. Never അയാൾ, അവൻ, അവൾ, അദ്ദേഹം.
- **Commands.** Buttons, labels, steps, errors: -ുക (അയയ്ക്കുക, തിരഞ്ഞെടുക്കുക). The friendlier -ൂ only in a one-line invitation (വിളിക്കൂ). "Must": -ണം. "Must not": -രുത്. Never -ടാ or -ഡോ. "Please": ദയവായി, only where English says Please, once per sentence.
- **Tense.** Facts: -ുന്നു. What our team will do: -ും (ഞങ്ങൾ വിളിക്കും). Never a stronger promise than the English makes.
- **Sentence end.** Full stop ".", comma ",", "?", quotes “ ”, "…". No danda.
- **Latin word + Malayalam ending.** Hyphen, no space: app-ൽ (in the app), app-ന്റെ, app-ന്, app-ഉം, app-ലേക്ക്, app-കൾ (apps), dealer-മാർ (dealers). After a word spoken with a vowel last (OTP, GST, UPI, OMC, NOC, MDG) use -യിൽ, -യുടെ, -ക്ക്, -യും: OTP-യിൽ, GST-യുടെ. A separate word just takes a space (app ഉപയോഗിച്ച്). An English verb takes ചെയ്യുക (register ചെയ്യുക, download ചെയ്യുക); if a Malayalam verb exists, use it (വിളിക്കുക, അയയ്ക്കുക). Checker note: lang:check reads "app-" as a word the English lacks and complains only at three or more per sentence; if it does, reword the sentence, do not drop the hyphen.
- **Numbers.** Digits are always Latin 0-9, never ൧൨൩. ₹3,000 stays (Indian commas, never "Rs" unless the English has it). 18% stays. lakh = ലക്ഷം, crore = കോടി (₹2 ലക്ഷം, ₹250 കോടി). After a digit the noun is singular: 7 ദിവസം, 9 portal (the home-page chips: 1,400+ pump, 14 സംസ്ഥാനം, 9 portal). Where English spells a number in words, spell it (the checker compares digits): ഏഴ് (seven), ഒമ്പത് (nine), ഇരുപത്തിയാറ് (twenty-six). Symbols the English uses (L, KL, kg, km, m, sec, min, MB) stay Latin; where English has the word: ലിറ്റർ, മിനിറ്റ്, സെക്കൻഡ്, മീറ്റർ.
- **Time and dates.** "9am to 9pm, every day" = രാവിലെ 9 മുതൽ രാത്രി 9 വരെ, എല്ലാ ദിവസവും. Dates: 26 നവംബർ 2026 (day, month, year). Months as in languages.ts: ജനുവരി, ഫെബ്രുവരി, മാർച്ച്, ഏപ്രിൽ, മേയ്, ജൂൺ, ജൂലൈ, ഓഗസ്റ്റ്, സെപ്റ്റംബർ, ഒക്ടോബർ, നവംബർ, ഡിസംബർ.
- **Languages.** Where English lists the languages of the app, chat, help desk or films ("Hindi, Hinglish or English") keep that list: ഹിന്ദി, Hinglish, ഇംഗ്ലീഷ്. Never add മലയാളം to it. The page's own language is മലയാളം.
- **Script.** Atomic chillu letters (ൻ ർ ൽ ൾ ൺ), never the old ൻ + ് + joiner sequence. Write ന്റെ, not ൻറെ. Devanagari appears only in the कवच mark.

## 2. Names and taglines

Latin letters, exactly as the English file has them: MDG Services, Dealer Kavach / Dealer's Kavach, Khata Kavach, Kavach Shuruaat, VRUOOM PRIVATE LIMITED, Razorpay, WhatsApp, Google Play, App Store, and every portal and code name. Where the English file has the mark ("Dealer's कवच" in meta, hero, problem, mission), keep it character for character. Hindi writes खाता कवच and कवच शुरुआत in Devanagari: Malayalam does not. Never write കവചം, ഖാതാ or ഡീലർ കവച്. Endings follow section 1: Khata Kavach-ൽ, MDG Services-ന്റെ. Next to the inline mark put the ending in the "After" half (problem.withLabelBefore "With Dealer's ", withLabelAfter " ഉപയോഗിക്കുമ്പോൾ"). The four E's (Empower, Enhance, Enable, Engage) and `{tagline}` ("Fueling Success") stay English. Fields named `...Deva`: `undefined` where the English type allows it, otherwise your own script (contact.tollFreeDeva "സൗജന്യം"; services.labelDeva "സേവനങ്ങൾ" with labelLatin `undefined`; numbers `hi` `undefined`). contact.tollFree stays "Free call", as in Hindi.

A tagline is translated for its meaning, short, with no word the English does not have ("best", "No. 1", "guaranteed", "free month").

| English line | Malayalam |
|---|---|
| Paperwork, / handled. / You run the pump. (hero) | രേഖകളുടെ ജോലി, / ഞങ്ങൾ നോക്കും. / pump നിങ്ങൾ നടത്തൂ. |
| Paperwork, handled. (Dealer's Kavach) | രേഖകളുടെ ജോലി, ഞങ്ങൾ നോക്കും. |
| Credit fuel, no paper coupons. | കടമായി ഇന്ധനം, കടലാസ് ചീട്ടില്ലാതെ. |
| Every litre written once. Seen by both. | ഓരോ ലിറ്ററും ഒരു തവണ മാത്രം എഴുതി. രണ്ടു പേരും കണ്ടു. |
| Retire the paper coupon. | കടലാസ് ചീട്ടിന് വിട. |
| Nine portals. Dozens of deadlines. One of you. | ഒമ്പത് portal. ഒട്ടേറെ അവസാന തീയതികൾ. ഒരേയൊരാൾ, നിങ്ങൾ. |
| Maximize profit. Minimize loss. Never a missed deadline. | ലാഭം കൂട്ടുക. നഷ്ടം കുറയ്ക്കുക. ഒരു അവസാന തീയതിയും മുടങ്ങില്ല. |
| Pay only for what your pump needs. | pump-ന് വേണ്ടതിനുള്ള പണം മാത്രം അടച്ചാൽ മതി. |
| The simplest way / is to call. (two keys) | ഏറ്റവും എളുപ്പമുള്ള വഴി: / ഒരു വിളി. |
| Numbers you can / ask us to prove. (two keys) | തെളിവ് ചോദിക്കാവുന്ന / കണക്കുകൾ. |
| A person, not a menu. | menu അല്ല, ഒരാൾ ഉത്തരം പറയും. |
| The app for petrol pump dealers (hero eyebrow) | petrol pump dealer-മാർക്കുള്ള app |
| Made for India's fuel station dealers | ഇന്ത്യയിലെ pump dealer-മാർക്കായി നിർമിച്ചത്. |
| Apps for petrol pump dealers and the transporters who buy from them. | petrol pump dealer-മാർക്കും അവരിൽ നിന്ന് വാങ്ങുന്ന transporter-മാർക്കുമുള്ള app-കൾ. |
| meta title: …: petrol pump paperwork, handled | Dealer's कवच · MDG Services: petrol pump രേഖകൾ, ഞങ്ങൾ നോക്കും |
| ogDescription: Compliance software for India's petrol pump dealers… in Hindi and English. | ഇന്ത്യയിലെ petrol pump dealer-മാർക്കുള്ള compliance software… ഹിന്ദിയിലും ഇംഗ്ലീഷിലും. |
| 536 of 557 figures matched dealers' own handwritten books. | 557 കണക്കുകളിൽ 536 എണ്ണം dealer-മാരുടെ സ്വന്തം കൈയെഴുത്ത് പുസ്തകങ്ങളുമായി ഒത്തുവന്നു. |
| Your satisfaction fuels our energy. | നിങ്ങളുടെ സംതൃപ്തിയാണ് ഞങ്ങളുടെ ഊർജം. |

## 3. Kept in English letters (the owner's rule)

An English word goes in Latin letters, never in Malayalam script, when it is on the owner's list, is a name or code, or is a word a dealer says in English. Everything else gets a Malayalam word (section 4). Script is right only for: language names (ഹിന്ദി, ഇംഗ്ലീഷ്), place names (ഗുരുഗ്രാം, ഹരിയാന, ഡൽഹി, ഇന്ത്യ), unit words (ലിറ്റർ, മിനിറ്റ്, സെക്കൻഡ്, മീറ്റർ), months, and കമ്പനി (company, oil company: an old naturalised word, not a dealer's English).

- **KEEP (owner's list):** app · chat · report · button · tanker · DSR · KL · OTP · GST · PESO · WhatsApp · SMS · Play Store · App Store · Google · MDG · SDMS · IRAS · SAP · UPI · PAN · PDF · QR.
- **KEEP (names, portals, codes):** Dhruva · MDT · QRC · AAC · DAR · XTRA · OMC · IndianOil · BPCL · HPCL · Indian Oil · Bharat Petroleum · Hindustan Petroleum · NOC · CIN · LOI · MoRTH · NHAI · PPAC · PNGRB · Razorpay · Chrome · Annexure-I · Type A / Type B · Group 1 / 2 / 3 · SC/ST · OBC · Open · CC1 / CC2 · Corpus Fund · Form XIV · Fire NOC · Safety & Swachhta · Prepare Pro Manager · Talk live · Hinglish.
- **KEEP (the trade):** pump · petrol pump · dealer · dealership · outlet · manager · transporter · nozzle man · driver · customer · team · sales officer · stock · stock variation · density · dip · dip reading · log · sample · inspection · inspector · compliance · declaration · calibration · licence · notice · show-cause notice · work permit · mock drill · subsidy · subsidy claim · water ingress · load plan · portal · filing · entry · automation · vendor · nozzle · dispenser · tank · pipeline · diesel · petrol · cash · request · light · letterhead · advocate · authority · office · registered office · commission · security deposit · Legal Metrology · Weights & measures · brochure · highway · National Highway · frontage · median · working capital · letter of appointment · partnership firm · trust · society · certificate · registration · mic · microphone.
- **KEEP (money and app):** bill · invoice · statement · plan · standard · premium · module · subscription · autopay · payment · fee · card · netbanking · wallet · account · login · sign in · sign up · register · password · PIN · code · mobile number · phone · email · link · page · website · menu · online · software · download · onboarding · support · help desk · guide · tool · video · film · chapter · subtitles · browser · photo · alert · shipping and delivery · toll-free · recording.

## 4. Recurring terms

† = the Hindi word is from the Hindi guide pages (as in the Odia glossary), not from these dictionaries. — = the Hindi site has no word for it. KEEP = Latin letters (section 3).

| English | Hindi site word | Malayalam word |
|---|---|---|
| **People and business** | | |
| dealer; dealership | डीलर; डीलरशिप | KEEP dealer (dealer-മാർ); KEEP dealership |
| petrol pump, pump; outlet | पेट्रोल पंप, पंप; आउटलेट | KEEP petrol pump, pump; KEEP outlet |
| owner | मालिक | ഉടമ |
| manager (munshi) | मैनेजर (मुंशी) | KEEP manager (munshi) |
| staff | स्टाफ़ | ജീവനക്കാർ |
| transporter; nozzle man; driver; customer | ट्रांसपोर्टर; नोज़ल मैन; ड्राइवर; ग्राहक | KEEP all four (transporter-മാർ) |
| our team | हमारी टीम | ഞങ്ങളുടെ team |
| sales officer | सेल्स ऑफ़िसर† | KEEP sales officer |
| oil company; company | तेल कंपनी; कंपनी | എണ്ണക്കമ്പനി; കമ്പനി |
| OMC; IndianOil, BPCL, HPCL | OMC; IndianOil, BPCL, HPCL | KEEP |
| **Rules and paperwork** | | |
| paperwork | काग़ज़ी काम | രേഖകളുടെ ജോലി |
| documents, records | काग़ज़ात, रिकॉर्ड | രേഖകൾ |
| compliance; declaration; inspection; inspector | कम्प्लायंस; डिक्लेरेशन; इंस्पेक्शन; इंस्पेक्टर† | KEEP all four |
| check (a density check) | जाँच | പരിശോധന |
| sample; stock; stock variation (plus / minus) | सैंपल; स्टॉक; स्टॉक वेरिएशन (प्लस / माइनस) | KEEP all three |
| density; dip, dip reading; log | डेंसिटी; डिप, रीडिंग†; लॉग | KEEP all |
| calibration; licence; NOC | कैलिब्रेशन†; लाइसेंस; NOC | KEEP all three |
| renewal, to renew | रिन्युअल, रिन्यू | പുതുക്കൽ, പുതുക്കുക |
| validity; it expires | वैलिडिटी†; ख़त्म होना | കാലാവധി; കാലാവധി തീരും |
| deadline, filing window | आख़िरी तारीख़ | അവസാന തീയതി |
| reminder | रिमाइंडर | ഓർമ്മപ്പെടുത്തൽ |
| penalty, fine | पेनल्टी, जुर्माना | പിഴ |
| default (failing to pay or comply) | डिफ़ॉल्ट† | വീഴ്ച |
| notice; show-cause notice | नोटिस; शो-कॉज़ नोटिस† | KEEP both |
| Legal Metrology; Weights & measures | नापतौल विभाग† | KEEP both |
| pollution consent | प्रदूषण की सहमति | മലിനീകരണ നിയന്ത്രണ അനുമതി |
| fire safety approval | फ़ायर की मंज़ूरी | അഗ്നിരക്ഷാ അനുമതി (Fire NOC: KEEP) |
| work permit; mock drill | वर्क परमिट; मॉक ड्रिल | KEEP both |
| subsidy; subsidy claim | सब्सिडी; सब्सिडी क्लेम† | KEEP both |
| water ingress (testing) | वॉटर इनग्रेस टेस्टिंग† | KEEP water ingress |
| DSR; DOD | DSR; DOD | KEEP both |
| load plan; portal; filing; entry | —; पोर्टल; फ़ाइलिंग; एंट्री | KEEP all four (to file: file ചെയ്യുക) |
| automation; vendor | ऑटोमेशन; वेंडर | KEEP both |
| monitoring, watching, tracking | निगरानी, नज़र | നിരീക്ഷണം, നിരീക്ഷിക്കുക |
| follow-up | फ़ॉलो-अप | തുടർനടപടി |
| monthly wages | महीने की मज़दूरी | പ്രതിമാസ വേതനം |
| official rule books, documents | आधिकारिक नियम-पुस्तकें | ഔദ്യോഗിക നിയമപുസ്തകങ്ങൾ, ഔദ്യോഗിക രേഖകൾ |
| application; to apply | आवेदन | അപേക്ഷ; അപേക്ഷിക്കുക |
| affidavit | हलफ़नामा | സത്യവാങ്മൂലം |
| **Kavach Shuruaat (planning a pump)** | | |
| land, plot; lease | ज़मीन; लीज़ | ഭൂമി; പാട്ടം |
| location, site | जगह | സ്ഥലം |
| district; state | ज़िला; राज्य | ജില്ല; സംസ്ഥാനം |
| advertisement (advertised location) | विज्ञापन (विज्ञापित जगह) | പരസ്യം (പരസ്യം ചെയ്ത സ്ഥലം) |
| dealer selection; selection brochure | डीलर का चयन; चयन ब्रोशर | dealer തിരഞ്ഞെടുപ്പ്; KEEP brochure |
| draw of lots; bidding; provisional selection | ड्रॉ; बोली; अस्थायी चयन | നറുക്കെടുപ്പ്; ലേലം; താൽക്കാലിക തിരഞ്ഞെടുപ്പ് |
| applicant(s) | आवेदक | അപേക്ഷകർ (not അപേക്ഷകൻ) |
| Indian citizen; resident | भारत के नागरिक; निवासी | ഇന്ത്യൻ പൗരത്വമുള്ളവർ; താമസക്കാർ |
| category (SC/ST, OBC, Open) | वर्ग; कैटेगरी | വിഭാഗം (codes KEEP) |
| application fee; refundable | आवेदन फ़ीस; वापस मिलने वाली | അപേക്ഷയുടെ fee; തിരികെ ലഭിക്കുന്ന |
| security deposit; working capital | सिक्योरिटी डिपॉज़िट; वर्किंग कैपिटल | KEEP both |
| letter of appointment; LOI | लेटर ऑफ़ अपॉइंटमेंट; LOI | KEEP both |
| certificate; notarised | प्रमाणपत्र; नोटरी से प्रमाणित | KEEP certificate; notary സാക്ഷ്യപ്പെടുത്തിയ |
| partnership firm; trust; society | पार्टनरशिप फ़र्म; ट्रस्ट; सोसाइटी | KEEP all three |
| ex-servicemen; defence personnel | पूर्व सैनिक; रक्षा कर्मी | സൈന്യത്തിൽ നിന്ന് വിരമിച്ചവർ; പ്രതിരോധ ജീവനക്കാർ |
| highway; National Highway | हाईवे; नेशनल हाईवे | KEEP both |
| highway authority; district authority | हाईवे अथॉरिटी; डिस्ट्रिक्ट अथॉरिटी | KEEP both |
| intersection; median gap | चौराहा; डिवाइडर के कट | കവല; median-ലെ വിടവ് |
| rural; urban; hilly (stretch) | ग्रामीण; शहरी; पहाड़ी (हिस्सा) | ഗ്രാമീണ; നഗര; മലയോര (ഭാഗം) |
| frontage | फ़्रंटेज | KEEP frontage |
| government; ministry | सरकार; मंत्रालय | സർക്കാർ; മന്ത്രാലയം |
| Marketing Discipline Guidelines | Marketing Discipline Guidelines (Latin) | KEEP in Latin (MDG) |
| **Fuel and Khata Kavach** | | |
| fuel | तेल | ഇന്ധനം |
| diesel, petrol, premium diesel | डीज़ल, पेट्रोल, प्रीमियम डीज़ल | KEEP all |
| tank; tanker; full tank | टैंक; टैंकर; फुल टैंक | KEEP all |
| nozzle; dispenser; pipeline | नोज़ल; डिस्पेंसर; पाइपलाइन | KEEP all three |
| litre | लीटर | ലിറ്റർ (symbol L stays) |
| a fill (fuel filled) | फ़िल | നിറയ്ക്കൽ (to fill: നിറയ്ക്കുക) |
| truck, vehicle | गाड़ी | വണ്ടി |
| credit (fuel on credit) | उधार | കടം |
| credit limit; limit | उधार की सीमा; सीमा | കടത്തിന്റെ പരിധി; പരിധി |
| to lend money, a loan | उधार देना | വായ്പ നൽകുക, വായ്പ |
| paper coupon | कच्ची पर्ची | കടലാസ് ചീട്ട് |
| account book (khata); shared | खाता; साझा | കണക്ക് പുസ്തകം; പങ്കിടുന്ന |
| request; cash; letterhead | रिक्वेस्ट; नकद; लेटरहेड | KEEP all three |
| green / amber / red light | हरी / पीली / लाल लाइट | പച്ച / മഞ്ഞ / ചുവപ്പ് light |
| numbered bill | नंबर वाला बिल | number ഉള്ള bill |
| owes; what is due; balance | बाकी | അടയ്ക്കാനുള്ളത്; ബാക്കി |
| money received | मिला पैसा | ലഭിച്ച തുക |
| **Money and plans** | | |
| subscription; autopay; module | सब्सक्रिप्शन; ऑटोपे; मॉड्यूल | KEEP all three |
| plan; standard; premium | प्लान; स्टैंडर्ड; प्रीमियम | KEEP all three |
| service(s) | सेवा | സേവനം, സേവനങ്ങൾ |
| price, pricing; rate; amount | क़ीमत; रेट; रक़म | വില; നിരക്ക്; തുക |
| payment; to pay | भुगतान, पेमेंट | KEEP payment; പണം അടയ്ക്കുക |
| bill; invoice; GST invoice | बिल; इनवॉइस | KEEP all |
| receipt | रसीद | രസീത് |
| due date | ड्यू डेट† | അടയ്ക്കേണ്ട തീയതി |
| overdue | — | അടയ്ക്കാൻ വൈകി |
| fee; to charge | शुल्क | KEEP fee; ഈടാക്കുക |
| UPI, card, netbanking, wallet | UPI, कार्ड, नेटबैंकिंग, वॉलेट | KEEP all |
| tax | कर | നികുതി |
| refund | रिफ़ंड | പണം തിരികെ നൽകൽ (to refund: തുക തിരികെ നൽകുക) |
| first month's money back | पहले महीने का पैसा वापस | ആദ്യ മാസത്തെ പണം തിരികെ |
| to cancel; cancellation | रद्द करना; कैंसिलेशन | റദ്ദാക്കുക; റദ്ദാക്കൽ |
| free of charge | मुफ़्त | സൗജന്യം |
| month; monthly, a month | महीना | മാസം; പ്രതിമാസം |
| working days (7 working days) | कार्य दिवस | പ്രവൃത്തി ദിവസം |
| lakh; crore; rupees | लाख; करोड़; रुपये | ലക്ഷം; കോടി; രൂപ |
| **Legal and contract** | | |
| terms and conditions | नियम व शर्तें | നിബന്ധനകളും വ്യവസ്ഥകളും |
| agreement; clause; policy | समझौता; —; नीति | കരാർ; വ്യവസ്ഥ; നയം |
| Service Provider; the Parties | सेवा प्रदाता; पक्ष | സേവനദാതാവ്; കക്ഷികൾ |
| privacy; confidential | प्राइवेसी, गोपनीयता; गोपनीय | സ്വകാര്യത; രഹസ്യമായി |
| information, details, data | जानकारी, डेटा | വിവരങ്ങൾ |
| liability; responsibility | ज़िम्मेदारी | ബാധ്യത; ഉത്തരവാദിത്തം |
| loss; profit | नुक़सान; मुनाफ़ा | നഷ്ടം; ലാഭം |
| indemnify; force majeure | —; — | നഷ്ടപരിഹാരം നൽകി സംരക്ഷിക്കുക; KEEP force majeure |
| dispute; jurisdiction; court | विवाद; अधिकार क्षेत्र; अदालत | തർക്കം; അധികാരപരിധി; കോടതി |
| law; legal advice; in writing | क़ानून; क़ानूनी सलाह; लिखित में | നിയമം; നിയമോപദേശം; രേഖാമൂലം |
| right(s); change(s); acceptable use | अधिकार; बदलाव; सही इस्तेमाल | അവകാശം; മാറ്റം; ശരിയായ ഉപയോഗം |
| access (to the app) | इस्तेमाल | ഉപയോഗം (access starts: ഉപയോഗം തുടങ്ങും; you keep access: ഉപയോഗം തുടരാം) |
| approval, permission, consent | मंज़ूरी, अनुमति | അനുമതി |
| endorse (it endorses us); binding | समर्थन; मान्य | അംഗീകരിക്കുക; ബാധകം |
| grievance, complaint | शिकायत | പരാതി |
| grievance number | शिकायत का नंबर | പരാതി number |
| acknowledgement | पावती† | കൈപ്പറ്റ് രസീത് |
| to confirm | पुष्टि | സ്ഥിരീകരിക്കുക |
| advance notice (30 days') | सूचना | മുൻകൂർ അറിയിപ്പ് |
| to pause; suspend; end | रोकना; ख़त्म | താൽക്കാലികമായി നിർത്തുക; നിർത്തിവയ്ക്കുക; അവസാനിപ്പിക്കുക |
| docs.bindingNotice (English side is empty) | यह हिंदी अनुवाद सिर्फ़ आपकी सुविधा के लिए है। क़ानूनी तौर पर अंग्रेज़ी वाला पाठ ही मान्य होगा। | ഈ മലയാളം പരിഭാഷ നിങ്ങളുടെ സൗകര്യത്തിന് മാത്രമാണ്. നിയമപരമായി ഇംഗ്ലീഷ് പാഠമാണ് ബാധകം. |
| docs.readEnglish; last updated; on this page | अंग्रेज़ी मूल पढ़िए; आख़िरी बदलाव; इस पेज पर | ഇംഗ്ലീഷ് മൂലം വായിക്കുക; അവസാനം പുതുക്കിയത്; ഈ page-ൽ |
| **Contact, help, account** | | |
| contact us, get in touch | संपर्क कीजिए | ഞങ്ങളെ ബന്ധപ്പെടുക |
| call us; call toll-free | कॉल कीजिए; टोल-फ़्री नंबर पर कॉल करें | ഞങ്ങളെ വിളിക്കൂ; toll-free number-ൽ വിളിക്കുക |
| call back (a call back) | कॉलबैक | തിരികെ വിളിക്കുക |
| talk to us; talk on this page | बात कीजिए; इसी पेज से बात करें | ഞങ്ങളോട് സംസാരിക്കൂ; ഈ page-ൽ തന്നെ സംസാരിക്കുക |
| reach us; tap to call | हमसे संपर्क; कॉल करने के लिए टैप कीजिए | ഞങ്ങളെ ബന്ധപ്പെടാൻ; വിളിക്കാൻ അമർത്തുക |
| toll-free; free call | टोल-फ़्री; Free call | KEEP toll-free; KEEP "Free call" (contact.tollFree) |
| support; help | सपोर्ट; मदद | KEEP support; സഹായം |
| help desk; assistant | सपोर्ट डेस्क; सहायक | KEEP help desk; സഹായി |
| guide; tool | गाइड; — | KEEP guide; KEEP tool |
| question; answer, reply | सवाल; जवाब | ചോദ്യം; ഉത്തരം, മറുപടി |
| account | अकाउंट | KEEP account |
| register, registration; sign up | रजिस्टर, रजिस्ट्रेशन; साइन अप | KEEP register ചെയ്യുക, registration; KEEP sign up ചെയ്യുക |
| enrol, enrolment (XTRA customers) | एनरोलमेंट | ചേർക്കുക, ചേർക്കൽ |
| sign in, log in; login | साइन इन; लॉगिन | KEEP sign in ചെയ്യുക; KEEP login |
| password; OTP; PIN; code | पासवर्ड; OTP; PIN; कोड | KEEP all four |
| mobile number; phone | मोबाइल नंबर; फ़ोन | KEEP both |
| 10-digit | 10 अंकों का | 10 അക്ക |
| email; address | ईमेल; पता | KEEP email; വിലാസം |
| message | मैसेज | സന്ദേശം |
| name; type | नाम; प्रकार | പേര്; തരം (site type: KEEP Site type) |
| link; page; website; menu | लिंक; पेज; वेबसाइट; मेन्यू | KEEP all four |
| chat; button; photo; alert | चैट; बटन; फ़ोटो; अलर्ट | KEEP all four |
| video; film; chapter | वीडियो; फ़िल्म; चैप्टर | KEEP all three |
| browser; mic, microphone | ब्राउज़र; माइक | KEEP both |
| download; online; software | डाउनलोड; ऑनलाइन; सॉफ़्टवेयर | KEEP all three |
| onboarding; set up (an outlet) | ऑनबोर्डिंग; सेट | KEEP onboarding; ഒരുക്കുക |
| shipping and delivery | शिपिंग और डिलीवरी | KEEP shipping and delivery |
| advertisement | विज्ञापन | പരസ്യം |
| Hindi; English; language | हिंदी; अंग्रेज़ी; भाषा | ഹിന്ദി; ഇംഗ്ലീഷ്; ഭാഷ |
| **Assistant widget** | | |
| Ask MDG; ask us anything | MDG से पूछिए; कुछ भी पूछिए | MDG-യോട് ചോദിക്കുക; എന്തും ചോദിക്കൂ |
| Talk live | Talk live | KEEP Talk live |
| Listening; speaking; thinking | सुन रहे हैं; बोल रहे हैं; सोच रहे हैं | കേൾക്കുന്നു; സംസാരിക്കുന്നു; ആലോചിക്കുന്നു |
| connecting; recording; ready | जोड़ रहे हैं; रिकॉर्डिंग; तैयार है | ബന്ധിപ്പിക്കുന്നു…; KEEP Recording; തയ്യാർ |
| Mute; Unmute; microphone off | माइक बंद; माइक चालू; माइक बंद है | mic നിർത്തുക; mic തുടങ്ങുക; mic നിർത്തി |
| hold to talk; end call | दबाए रखिए; कॉल बंद कीजिए | അമർത്തിപ്പിടിച്ച് സംസാരിക്കുക; call അവസാനിപ്പിക്കുക |
| **Nav, footer and UI words** | | |
| the app; why us; how it works; pricing | ऐप; हम क्यों; कैसे चलता है; क़ीमत | app; എന്തുകൊണ്ട് ഞങ്ങൾ; പ്രവർത്തന രീതി; വില |
| guides; film; products; our apps | गाइड; फ़िल्म; हमारे ऐप | KEEP guide-കൾ; KEEP film; ഉൽപ്പന്നങ്ങൾ; ഞങ്ങളുടെ app-കൾ |
| explore; services; process | और देखिए; सेवाएँ; प्रोसेस | കൂടുതൽ കാണുക; സേവനങ്ങൾ; പ്രവർത്തന രീതി |
| company; about us; policies | कंपनी; हमारे बारे में; नीतियाँ | കമ്പനി; ഞങ്ങളെക്കുറിച്ച്; നയങ്ങൾ |
| get the app | ऐप डाउनलोड करें; ऐप लीजिए | app download ചെയ്യുക |
| received | मिल गया | ലഭിച്ചു |
| open; close | खोलें; बंद करें | തുറക്കുക; അടയ്ക്കുക |
| show; hide | दिखाइए; छिपाइए | കാണിക്കുക; മറയ്ക്കുക |
| send, submit | भेजिए | അയയ്ക്കുക |
| tap, press | दबाइए | അമർത്തുക |
| write, type | लिखिए | എഴുതുക |
| read; watch | पढ़िए; देखिए | വായിക്കുക; കാണുക |
| ask; tell us; write to us | पूछिए; बताइए; हमें लिखिए | ചോദിക്കുക; ഞങ്ങളെ അറിയിക്കുക; ഞങ്ങൾക്ക് എഴുതുക |
| choose; add | चुनिए; जोड़िए | തിരഞ്ഞെടുക്കുക; ചേർക്കുക |
| agree; continue | सहमत; आगे बढ़िए | സമ്മതിക്കുക; തുടരുക |
| start; delete | शुरू; मिटाना | തുടങ്ങുക; ഇല്ലാതാക്കുക |
| back to home | होम पर वापस | home-ലേക്ക് മടങ്ങുക |
| not now | अभी नहीं | ഇപ്പോൾ വേണ്ട |
| required (a field) | ज़रूरी | നിർബന്ധം |
| try again; sending… | दोबारा कोशिश; भेजा जा रहा है | വീണ്ടും ശ്രമിക്കുക; അയയ്ക്കുന്നു… |
| thank you | धन्यवाद | നന്ദി |
| our team will look into it | हमारी टीम देखेगी | ഞങ്ങളുടെ team പരിശോധിച്ച് മറുപടി നൽകും |
| **The nine services and four extras** | | |
| SDMS Compliance; MDG Compliance | SDMS का सारा काम; MDG की रोज़ाना जाँच | SDMS compliance; MDG compliance |
| Inspection Compliance | इंस्पेक्शन की तैयारी | Inspection compliance |
| Document Reminders | काग़ज़ों के रिमाइंडर | രേഖകളുടെ ഓർമ്മപ്പെടുത്തൽ |
| Automation Support; Web Portal Support | ऑटोमेशन सपोर्ट; वेब पोर्टल सपोर्ट | Automation support; Web portal support |
| XTRA Campaign Support | XTRA कैंपेन सपोर्ट | XTRA campaign support |
| D.O.D & Stock Punctuality | DOD और समय पर स्टॉक | DOD, stock സമയനിഷ്ഠ |
| Prepare Pro Manager | Prepare Pro Manager | KEEP (the module's own name) |
| Digital Payment Reconciliation | डिजिटल पेमेंट का मिलान | digital payment കണക്ക് ഒത്തുനോക്കൽ |
| Quick Response for Safety | सुरक्षा के लिए तुरंत मदद | സുരക്ഷയ്ക്ക് ഉടനടി പ്രതികരണം |
| Account Support; Cyber Security | अकाउंट्स में मदद; साइबर सुरक्षा | കണക്കുകളിൽ സഹായം; cyber സുരക്ഷ |

## 5. Words to avoid

- **Titles and vocatives:** സർ, സാർ, മാഡം, ചേട്ടാ, ചേച്ചി, ചേട്ടൻ, സഹോദരാ, ശ്രീ, ശ്രീമതി, ജി, "പ്രിയ ഡീലർ". (lang:check flags any script word ending in "സർ", such as ഓഫീസർ, ഡിസ്പെൻസർ, സെൻസർ: another reason officer and dispenser stay Latin. സർക്കാർ is safe.)
- **Gender traps:** ഉടമസ്ഥൻ / ഉടമസ്ഥ (say ഉടമ), ജീവനക്കാരൻ (say ജീവനക്കാർ), അപേക്ഷകൻ (say അപേക്ഷകർ), പൗരൻ, വിമുക്തഭടൻ, ഇടപാടുകാരൻ / -കാരി (say customer), അഭിഭാഷകൻ (say advocate), മുതലാളി (old boss word), and the pronouns അയാൾ, അവൻ, അവൾ, അദ്ദേഹം for the reader, a transporter or a nozzle man.
- **Sounds like a promise:** ഗ്യാരണ്ടി, ഉറപ്പ്, ഉറപ്പായും, തീർച്ചയായും, 100%, ഏറ്റവും മികച്ച, ഒന്നാം നമ്പർ, "സൗജന്യ മാസം", "സൗജന്യ ട്രയൽ", "ഡീലർഷിപ്പ് നേടിത്തരും", "licence ശരിയാക്കിത്തരും", "ലാഭം ഉറപ്പ്". The first month is paid; it comes back only as the English says. "Locked in writing" is രേഖാമൂലം തീരുമാനിക്കും, not ഉറപ്പ്. സൗജന്യം is for what English calls free (the app download, the toll-free call, the guides), never for the first month.
- **False friend: കടം.** It means credit, debt and a loan. Use it only for fuel given on credit and what is owed. Never write "ഞങ്ങൾ കടം നൽകുന്നു" for Khata Kavach: "never lends" is വായ്പ നൽകില്ല.
- **False friend: അടയ്ക്കുക.** It means both "pay" and "close". For "pay" always give it an object: പണം അടയ്ക്കുക, bill അടയ്ക്കുക.
- **അംഗീകാരം** reads as recognition. For a licence, NOC or approval use അനുമതി. For "none of them endorses us" use അംഗീകരിക്കുന്നില്ല.
- **Bookish or Sanskritised:** ദൂരഭാഷിണി (phone), അഭ്യർത്ഥന (request: use request), സമർപ്പിക്കുക (use അയയ്ക്കുക), ഉപയോക്താവ് (user: say നിങ്ങൾ), അനുവർത്തനം (compliance), നിവാരണം, ഹർജി, പ്രവേശനം (access: use ഉപയോഗം). A Persianised word nobody says in Kerala: ദാഖല, സാഹിബ്.
- **English in Malayalam script:** ഡീലർ, ആപ്പ്, റിപ്പോർട്ട്, ലൈസൻസ്, ഇൻവോയ്സ്, ടാങ്കർ, പേയ്മെന്റ്, ഫോൺ, നമ്പർ, ഹൈവേ, ബ്രോഷർ and the like. Latin letters, or a real Malayalam word. Only the exceptions in section 3.
- **Do not translate the brand:** കവചം, ഖാതാ കവചം, "ഡീലേഴ്സ് കവച്".
- **Do not add to what English says:** no extra language in the "Hindi, Hinglish or English" list, no oil company the English does not name, no time promise for a call back that the English does not give.

## 6. Notes for a native reviewer

1. **Latin letters for English words** is the owner's rule, so register ചെയ്യുക, bill, phone, number, page stay Latin. Many Kerala writers would use script (ഫോൺ, ബിൽ). If the owner relaxes the rule, change this file once, not 34 files.
2. **നിങ്ങൾ vs താങ്കൾ.** നിങ്ങൾ is the everyday polite form in apps. താങ്കൾ is more respectful but sounds like a formal letter on a phone. Confirm for the legal pages too.
3. **Hyphen before the ending** (app-ൽ) is a judgement call. Some writers attach directly (appൽ), which the checker would also like better. The hyphen is clearer on a small screen.
4. **കടം for credit fuel.** Check that a Kerala pump owner reads കടം as "fuel on credit" and not as shame or debt. If dealers say "credit", switch to KEEP credit, and keep വായ്പ for "lend".
5. **രേഖകളുടെ ജോലി for "paperwork".** Many say "paper work" in English. The headline needs a Malayalam phrase; കടലാസ് ജോലി is the stiffer alternative.
6. **"ഞങ്ങൾ നോക്കും" for "handled".** It should sound like looking after it, not like a guarantee. ഞങ്ങൾ ഏറ്റെടുക്കും (we will take it on) is the closer match to Hindi "हमारे ज़िम्मे"; check which reads better.
7. **പുതുക്കൽ for renewal** (instead of Latin renewal) and **പിഴ for penalty**: both chosen because a dealer reads them faster than a Latin word with an ending.
8. **പരാതി for grievance and complaint.** One word for both, as the Hindi site does. Confirm "പരാതി number" reads fine.
9. **ഉടമ for owner** and keeping customer Latin avoid gendered singulars. Check ഉടമ sounds natural beside pump.
10. **Legal pages.** ബാധ്യത (liability), ഉത്തരവാദിത്തം (responsibility), അധികാരപരിധി (jurisdiction), രേഖാമൂലം (in writing), നിയമോപദേശം (legal advice), സേവനദാതാവ് (Service Provider) are the careful literal choices. Check the register clauses most closely.
11. **അനുമതി** covers approval, permission, consent and permit in one word, as मंज़ूरी does in Hindi. A lawyer may want approval and consent told apart.
12. **Example names in placeholders** (Ramesh Kumar, Aligarh) follow the Hindi site: രമേഷ് കുമാർ, അലിഗഢ്. A Kerala name and town would feel more local; the owner decides.
13. **പ്രവൃത്തി ദിവസം** for "working days" is the official term and slightly formal; ജോലിദിവസം is the plain alternative.
14. **Mute / Unmute** are written "mic നിർത്തുക / mic തുടങ്ങുക" (Hindi: माइक बंद / चालू) because a Malayalam word was easy; many users would expect "Mute". Confirm.
15. **"With Dealer's कवच"** ends " ഉപയോഗിക്കുമ്പോൾ" (while using) to answer "On your own". " ഉള്ളപ്പോൾ" (when you have it) is the alternative; both are a translator's guess at the mark's reading order.
16. **Shuruaat terms** (കവല, മലയോര, സൈന്യത്തിൽ നിന്ന് വിരമിച്ചവർ, താൽക്കാലിക തിരഞ്ഞെടുപ്പ്) are plain choices made to avoid gendered or Sanskritised words; a Kerala pump builder may say highway, junction and brochure in English only.
17. **languages.ts** (set by the lead, not a translator file) writes "പേജ്" and "നാവിഗേഷൻ" in script, which is the opposite of keeping page and navigation in Latin letters. Decide once and make the two agree.
18. **contact.tollFreeDeva** is "സൗജന്യം" in your own script, as the brief says; the Hindi and Odia files keep the Devanagari "नि:शुल्क". The lead should pick one rule for all nine.

## 7. Added while writing

(Translators append a recurring term here with its English, the Malayalam word chosen, and the file where it first appeared.)
