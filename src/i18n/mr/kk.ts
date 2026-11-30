import type { kk as EN } from "../en/kk";

/* Khata Kavach, the page at /khata-kavach, in Marathi. Outcomes only: the
   product is the subject of every sentence. The name stays "Khata Kavach" in
   Latin letters and Dealer Kavach stays "Dealer's Kavach". The made-up trucks,
   plates and companies in the demo are the same as on the English page. */
export const kk: typeof EN = {
  /* ── the head of the page ── */
  meta: {
    /** At most 50 characters (the site's rule for a search title). */
    title: "Khata Kavach: उधारीवर इंधन, कच्च्या पावत्यांशिवाय",
    description:
      "MDG Services चे Khata Kavach म्हणजे petrol pump आणि त्यांचे transporter यांच्यासाठीची सामायिक खातेवही. मर्यादा ठरवा, प्रत्येक वेळी भरलेले इंधन पाहा, photo जोडा, क्रमांक असलेली बिले पाठवा.",
    ogTitle: "Khata Kavach · MDG Services",
    appDescription:
      "petrol pump आणि त्याचे transporter यांच्यातील सामायिक खातेवही. उधारीची प्रत्येक मर्यादा pump ठरवतो, transporter प्रत्येक गाडीसाठी विनंती पाठवतो, आणि दोघांना प्रत्येक वेळी भरलेले इंधन दिसते. क्रमांक असलेली बिले WhatsApp वर PDF म्हणून जातात.",
  },
  name: "Khata Kavach",
  navItems: { how: "हे कसे चालते", pump: "pump मालक", transporter: "transporter", faq: "प्रश्न" },
  lockupAlt: "Khata Kavach",

  /* ── the first screen ── */
  hero: {
    by: "MDG Services तर्फे",
    headlineLine1: "प्रत्येक लिटरची नोंद एकदाच.",
    headlineLine2: "ती दोघांनाही दिसते.",
    sub: "Khata Kavach म्हणजे petrol pump आणि त्याचे transporter यांच्यातील सामायिक खातेवही. कच्च्या पावत्या नाहीत.",
    ctaPump: "माझा pump सुरू करा",
    ctaTransporter: "मी transporter आहे",
    assurances: [
      "आधी हिंदी, इंग्रजी एका टॅपवर",
      "pump वर सिग्नल नसतानाही चालते",
      "आपले पैसे कधीही उधार देत नाही आणि स्वतःकडे ठेवत नाही",
    ],
    phoneAlt:
      "demo pump वरील Khata Kavach Pump, Sharma Roadlines च्या UP00 SH 1001 या गाडीसाठीची इंधन भरण्याची स्क्रीन: ‘इंधन भरता येईल’, 200 L diesel आणि टाइप केलेले Rs 17,524, आणि गाडीचा जोडलेला photo. photo त्या नोंदीसोबत जातो.",
    card: {
      heading: "तीच नोंद",
      plate: "UP00 SH 1001",
      detail: "200 L diesel · सकाळी 6:31",
      pump: "pump ने पाहिले",
      transporter: "transporter ने पाहिले",
    },
  },

  /* ── the paper coupon ── */
  problem: {
    heading: "कच्च्या पावत्यांमुळे वाद सुरू होतात.",
    coupons: [
      "pump म्हणतो 200 लिटर. चालक म्हणतो 180.",
      "कच्ची पावती हरवते, फाटते किंवा दोनदा लिहिली जाते.",
      "महिन्याच्या शेवटी कोणाकडे किती बाकी आहे, हे कोणीच सांगू शकत नाही.",
    ],
    close: "Khata Kavach कच्च्या पावतीच्या जागी सामायिक खातेवहीतील एक नोंद आणते.",
  },

  /* ── one day, one shared line ── */
  flow: {
    heading: "एक दिवस, एक सामायिक नोंद.",
    railLabel: "सामायिक नोंद",
    who: { transporter: "transporter", pump: "pump", both: "दोघेही" },
    steps: [
      {
        who: "transporter",
        text: "त्याच्या फोनवरून प्रत्येक गाडीसाठी विनंती पाठवतो: लिटर, रुपये किंवा पूर्ण tank.",
      },
      {
        who: "pump",
        text: "nozzle वर, nozzle man गाडीच्या क्रमांकाचे शेवटचे 4 अंक टाइप करतो. स्क्रीनवर एक दिवा आणि उधारी किती शिल्लक आहे ते दिसते.",
      },
      {
        who: "pump",
        text: "तो इंधन भरतो, dispenser वरील रुपये टाइप करतो (लिटर आजच्या दराने आपोआप भरले जातात), हवे असल्यास photo जोडतो, आणि Done वर टॅप करतो.",
      },
      {
        who: "both",
        text: "तीच नोंद दोन्ही फोनवर दिसते, फोन ऑनलाइन होताच.",
      },
    ],
  },

  /* ── for the pump owner ── */
  pump: {
    heading: "प्रत्येक transporter कडे किती बाकी आहे आणि त्याने किती भरले आहे, ते पाहा.",
    rows: [
      "प्रत्येक transporter साठी उधारीची मर्यादा ठरवा.",
      "आपण निवडलेल्या transporter साठी, manager चा PIN विनंतीशिवाय इंधन भरण्याची परवानगी देऊ शकतो.",
      "आजची उधारी, या महिन्याची उधारी, मिळालेले पैसे आणि बिलांवर बाकी असलेली रक्कम पाहा.",
      "मर्यादेच्या जवळ आलेला transporter दिसतो, आणि एका टॅपमध्ये WhatsApp वर पैसे मागता येतात.",
      "रोज सकाळी 6 पासून, प्रत्येक इंधनाचा आजचा दर एकदा टाइप केला जातो, किंवा एका टॅपमध्ये कालचा दर घेतला जातो.",
      "pump वरील प्रत्येकजण स्वतःच्या 6 अंकी PIN ने login करतो. नवीन फोन फक्त मालकाच्या WhatsApp वर आलेल्या code ने जोडला जातो, आणि आपण कोणताही फोन बंद करू शकता. manager चा PIN मर्यादा ओलांडून एकदा इंधन भरण्याची परवानगी देतो.",
      "कोणत्याही इंधन भरण्याच्या नोंदीला गाडीचा किंवा चिठ्ठीचा photo जोडा.",
      "एका टॅपमध्ये क्रमांक असलेले बिल बनवा: आपल्या लेटरहेडवर PDF, आपल्या स्वतःच्या नंबरवरून WhatsApp वर पाठवण्यासाठी तयार.",
      "बिलापोटी पैसे मिळाल्यावर ते बिल भरलेले म्हणून नोंदले जाते, आणि तितकी उधारी पुन्हा खुली होते.",
    ],
    cta: "app मध्ये माझा pump सुरू करा",
    appLink: "Pump app उघडा (web)",
    alts: [
      "demo pump वरील Khata Kavach Pump, आजची स्क्रीन: आज दिलेली उधारी, बिलांवर बाकी असलेली रक्कम आणि या महिन्याची उधारी.",
      "demo pump वरील Khata Kavach Pump, एका transporter चे पान (Sharma Roadlines): मर्यादेच्या तुलनेत त्याच्याकडे किती बाकी आहे, Record a payment button आणि त्याची बिले.",
    ],
  },

  /* ── for the transporter ── */
  transporter: {
    heading: "दिवसाच्या विनंत्या आपल्या फोनवरून पाठवा. प्रत्येक वेळी भरलेले इंधन आणि प्रत्येक बिल पाहा.",
    rows: [
      "गाड्या निवडा, प्रत्येकीसाठी किती हवे ते सांगा (लिटर, रुपये किंवा पूर्ण tank, diesel किंवा petrol) आणि काही टॅपमध्ये पाठवा.",
      "इंधन भरल्याबरोबर ते लगेच दिसते: गाडी, लिटर आणि रक्कम, आणि nozzle man ने photo घेतला असल्यास तोही.",
      "प्रत्येक pump साठी आपली मर्यादा, आपल्याकडे किती बाकी आहे आणि आपण किती भरले आहे.",
      "प्रत्येक pump चे प्रत्येक बिल एकाच ठिकाणी, किती बाकी आहे ते आणि उघडण्यासाठी PDF सह.",
      "बिल UPI ने भरा. आपले UPI app रक्कम आधीच भरलेले उघडते, आणि पैसे थेट pump कडे जातात.",
      "चुकून पाठवली गेली? इंधन भरले जाण्यापूर्वी विनंती परत घ्या.",
      "manager (मुनीम) जोडा, जो स्वतःच्या फोनवरून, स्वतःच्या 6 अंकी PIN ने विनंत्या पाठवतो.",
      "स्वतःच्या mobile number ने स्वतः नोंदणी करा: WhatsApp वर code येतो आणि आपण 6 अंकी PIN बनवता. आपल्या pump ने आपला नंबर जोडला की तो pump app मध्ये दिसतो आणि आपण त्याच्या अटींना सहमत होता. आपला pump आपल्याला WhatsApp वर link देखील पाठवू शकतो.",
    ],
    appLink: "Transporter app उघडा (web)",
    alts: [
      "Khata Kavach Transporter, विनंतीची स्क्रीन: लिटर, रुपये किंवा पूर्ण tank, diesel किंवा petrol, आणि लिटरची झटपट रक्कम.",
      "Khata Kavach Transporter, बिले टॅब: बिलांवर किती बाकी आहे, आणि एक न भरलेले बिल असलेली यादी.",
    ],
  },

  /* ── at the nozzle: the demo ── */
  nozzle: {
    heading: "गाडीचा क्रमांक टाइप करा. दिवा पाहा.",
    intro: "nozzle man ला तीन दिव्यांपैकी एक दिसतो, कारण आणि पुढे काय करायचे यासह.",
    label: "काल्पनिक गाड्यांवर करून पाहा",
    caption: "काल्पनिक गाड्या आणि रकमा.",
    /** Each light says a word and the next step, so colour is never the only signal. */
    states: {
      go: { word: "इंधन भरता येईल", line: "200 L भरा", sub: "Diesel", name: "Sharma Roadlines" },
      wait: { word: "manager ला बोलवा", line: "उधारीची मर्यादा ओलांडली आहे.", sub: "", name: "Gupta Transport" },
      stop: {
        word: "उधारी नाही",
        line: "या गाडीसाठी आज विनंती नाही.",
        sub: "रोख पैशांत भरता येईल.",
        name: "Sharma Roadlines",
      },
    },
    lightLabels: { go: "हिरवा दिवा", wait: "पिवळा दिवा", stop: "लाल दिवा" },
  },

  /* ── trust ── */
  trust: {
    heading: "आम्ही उधार देत नाही. आम्ही हिशोब ठेवतो.",
    blocks: [
      {
        lead: "Khata Kavach कधीही उधार देत नाही आणि आपले पैसे कधीही स्वतःकडे ठेवत नाही.",
        rest: "transporter थेट pump ला पैसे देतात, आणि pump ला जे मिळते ते तो नोंदवतो.",
      },
      {
        lead: "काहीही बदलले जात नाही.",
        rest: "दुरुस्ती ही नवी नोंद असते, म्हणून इतिहास पूर्ण राहतो.",
      },
      {
        lead: "pump वर सिग्नल नाही?",
        rest: "इंधन भरल्याची नोंद फोनवर साठवली जाते आणि नंतर पाठवली जाते. त्याचा photo मागून येतो.",
      },
      {
        lead: "प्रत्येक बाजूला फक्त आपले स्वतःचे खाते दिसते.",
        rest: "transporter ला त्याचे खाते दिसते, pump ला त्याचे transporter दिसतात. nozzle man ला transporter चा फोन नंबर कधीही दिसत नाही.",
      },
      {
        lead: "MDG Services मधील एक माणूस फोन उचलतो,",
        rest: "सकाळी 9 ते रात्री 9, दररोज.",
      },
    ],
  },

  /* ── questions ── */
  faq: {
    sectionAria: "Khata Kavach बद्दल नेहमी विचारले जाणारे प्रश्न",
    heading: "प्रश्न, साध्या शब्दांत उत्तरे.",
    items: [
      {
        q: "हे कोणासाठी आहे?",
        a: "जे petrol pump आपल्या स्वतःच्या ट्रक आणि वाहनांतून येणाऱ्या transporter, fleet owner आणि इतर नियमित ग्राहकांना उधारीवर diesel आणि petrol देतात, आणि त्यांच्याकडून खरेदी करणारे transporter आणि fleet owner. हे कोणत्याही तेल कंपनीच्या pump साठी आहे. MDG Services चा कोणत्याही तेल कंपनीशी संबंध नाही.",
      },
      {
        q: "यात कोणती इंधने येतात?",
        a: "pump विकतो ती चार इंधने: diesel, petrol, premium diesel आणि premium petrol, लिटरनुसार.",
      },
      {
        q: "transporter ने विनंती पाठवली नसेल तर?",
        a: "दिवा लाल असतो, “उधारी नाही”, आणि nozzle man रोख पैशांत इंधन भरू शकतो. आपण निवडलेल्या transporter साठी, manager चा PIN विनंतीशिवाय इंधन भरण्याची परवानगी देऊ शकेल, असे आपण ठरवू शकता.",
      },
      {
        q: "बिले कशी चालतात?",
        a: "pump, ज्यांचे बिल अजून झालेले नाही अशा इंधन नोंदींवरून transporter साठी क्रमांक असलेले बिल बनवतो. ते pump च्या लेटरहेडवरील PDF असते, त्यात एकूण रक्कम अंकांत आणि शब्दांत, बँकेचे तपशील आणि UPI QR असतात. pump ते स्वतःच्या WhatsApp वरून पाठवतो. transporter UPI ने भरू शकतो, आणि pump ते भरलेले म्हणून नोंदवतो. हे क्रमांक असलेले बिल आहे, GST tax invoice नाही.",
      },
      {
        q: "ते पैसे उधार देते किंवा भरणा स्वतःकडे ठेवते का?",
        a: "नाही. ते कधीही उधार देत नाही आणि पैसे स्वतःकडे ठेवत नाही. भरणा थेट pump कडे जातो, आणि pump त्याची नोंद करतो.",
      },
      {
        q: "pump वर सिग्नल नसेल तर?",
        a: "nozzle man तरीही इंधन भरू शकतो आणि photo सह नोंद करू शकतो. फोन ऑनलाइन होताच दोन्ही बाजूंना ती नोंद दिसते.",
      },
      {
        q: "transporter स्वतः नोंदणी करू शकतो का?",
        a: "होय. तो Transporter app उघडतो, स्वतःचा mobile number टाइप करतो, WhatsApp वर आलेला code टाइप करतो, आपले नाव देतो आणि 6 अंकी PIN बनवतो. pump ने त्याचा नंबर जोडल्यावर आणि त्याने त्या pump च्या अटींना सहमती दिल्यावरच उधारी सुरू होते. pump त्याला WhatsApp वर link देखील पाठवू शकतो. pump मालक आपला स्वतःचा pump Pump app मध्ये सुमारे एका मिनिटात सुरू करतो.",
      },
      {
        q: "माझ्या nozzle man ना प्रशिक्षण लागते का?",
        a: "स्क्रीनच त्यांना काय करायचे ते सांगते: गाडीच्या क्रमांकाचे शेवटचे 4 अंक, दिवा, लिटर आणि रुपये, Done. आम्ही आपल्या टीमला कसे करायचे ते दाखवतो.",
      },
      {
        q: "Android app आहे का?",
        a: "सध्या दोन्ही app फोनच्या browser मध्ये उघडतात. Android app Google Play वर येत आहेत.",
      },
      {
        q: "याची किंमत किती?",
        a: "Khata Kavach नवीन असताना काहीही खर्च नाही. हे कधी बदलले, तर काहीही आकारण्याच्या खूप आधी आम्ही आपल्याला कळवू.",
      },
      {
        q: "मला अजूनही Dealer's Kavach लागते का?",
        a: "हे वेगळे app आहेत. Dealer's Kavach petrol pump dealer ची कागदपत्रांची कामे सांभाळते. Khata Kavach transporter ना दिल्या जाणाऱ्या उधारीवरील इंधनाचे काम सांभाळते. दोन्हीपैकी एक वापरा किंवा दोन्ही.",
      },
    ],
  },

  /* ── the guides: a few live pages on giving fuel on credit ── */
  guides: {
    sectionAria: "उधारीवर इंधन देण्याबद्दलचे guide",
    heading: "उधारीवर इंधन, साध्या शब्दांत.",
    intro: "उधारीची मर्यादा, पैसे वसूल करणे, बिले आणि Khata Kavach इतरांच्या तुलनेत कसे आहे, यांवरची छोटी पाने, हिंदी आणि इंग्रजीमध्ये.",
    all: "सर्व guide पाहा",
  },

  /* ── the way in ── */
  cta: {
    heading: "कच्च्या पावतीला निवृत्ती द्या.",
    sub: "Pump app मध्ये सुमारे एका मिनिटात आपला pump सुरू करा, मग WhatsApp वर आपले transporter जोडा. आधी बोलायचे आहे का? आम्हाला कॉल करा, किंवा आपला नंबर द्या.",
    startLabel: "app मध्ये माझा pump सुरू करा",
    callLabel: "आम्हाला कॉल करा",
    formTitle: "आपला नंबर द्या",
    roleLabel: "मी आहे",
    rolePump: "pump मालक",
    roleTransporter: "transporter",
    roleTagPump: "pump मालक",
    roleTagTransporter: "transporter",
    fieldName: "आपले नाव",
    fieldPhone: "फोन",
    fieldOutlet: "Pump किंवा कंपनी (ऐच्छिक)",
    submit: "परत कॉल मागवा",
    alreadyLabel: "आधीच सुरू केले आहे का?",
    openPump: "Pump app उघडा",
    openTransporter: "Transporter app उघडा",
  },
};
