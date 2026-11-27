/**
 * Every fixed word on a guide page, in Marathi: the chrome around the content,
 * the notice, the disclaimer, the topic cards, the Petrol pump guide box and the
 * video card titles.
 *
 * It says exactly what the English says (see copy.ts); the legal points are not
 * softened or added to. The Dealer Kavach app works in Hindi and English only
 * today, so the box says that and does not claim Marathi.
 */
import type { MdgCopy } from "./copy-types.ts";
import { CIN, COMPANY, EMAIL, TOLL_FREE } from "./copy.js";

const ui: Record<string, string> = {
  locale: "mr_IN",
  brand: "MDG Services",
  guide: "मार्गदर्शिका",
  home: "मुख्यपृष्ठ",
  register: "Dealer Kavach app मिळवा",
  call: `कॉल करा ${TOLL_FREE.display}`,
  other: "इंग्रजीत वाचा",
  shortAnswer: "थोडक्यात",
  inSection: "या विभागातील पाने",
  related: "संबंधित पाने",
  faq: "dealer-ना पडणारे प्रश्न",
  watch: "एका मिनिटाचा व्हिडिओ पहा",
  video: "व्हिडिओ",
  topics: "विषय",
  tools: "साधने",
  toolsAndReference: "साधने आणि संदर्भ",
  pages: "पाने",
  page: "पान",
  checked: "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 पासून लागू) या कागदपत्राशी पडताळून पाहिल्याची तारीख:",
  published: "प्रकाशक: MDG Services. प्रकाशनाची तारीख:",
  officialTitle: "अधिकृत मजकूर वाचा",
  officialBpcl: "Marketing Discipline Guidelines 2024 (Bharat Petroleum-च्या वेबसाइटवरील PDF)",
  officialAlso: "हे iocl.com वरही प्रकाशित आहे",
  ctaTitle: "Dealer Kavach बद्दल (जाहिरात)",
  cta: "Dealer Kavach हे MDG Services-चे app आहे. ते तुमच्या outlet-शी संबंधित कागदपत्रे दाखल करणे, नूतनीकरण, तपासणी आणि रोजचे report यांचा हिशेब ठेवते आणि अंतिम मुदतीआधी आठवण करून देते, हिंदी आणि इंग्रजीत.",
  disclaimerLink: "संपूर्ण अस्वीकरण",
  privacy: "गोपनीयता (इंग्रजीत)",
  updates: "अपडेट आणि अधिकृत PDF",
  company: `MDG Services हा ${COMPANY}-चा ब्रँड आहे, जी भारतात नोंदणीकृत कंपनी आहे (CIN ${CIN}).`,
  report: "चूक कळवा किंवा कायदेशीर नोटीस पाठवा",
  english: "इंग्रजी",
};

/** The notice at the top of every page. */
const notice =
  "Marketing Discipline Guidelines 2024 (MDG 2024) हे तेल कंपन्यांचे त्यांच्या dealer-साठीचे नियम आहेत, आणि dealership करारामुळे ते dealer-ना बंधनकारक होतात. हे पान MDG Services (VRUOOM Private Limited-चा ब्रँड) यांनी सोप्या भाषेत दिलेले स्पष्टीकरण आहे. हा अधिकृत मजकूर नाही, आणि IndianOil, BPCL, HPCL किंवा कोणत्याही सरकारी संस्थेशी याचा संबंध नाही, तसेच त्यांनी याला मान्यता दिलेली नाही; त्यामुळे कोणतेही पाऊल उचलण्यापूर्वी तेल कंपन्यांच्या स्वतःच्या वेबसाइटवर ताजी मार्गदर्शक तत्त्वे आणि परिपत्रके पहा आणि तुमच्या तेल कंपनीच्या अधिकाऱ्याला विचारा.";

/** The full disclaimer. [heading, text] pairs, in the same order as the English. */
const disclaimer: [string, string][] = [
  ["या पानाबद्दल", `हे पान MDG Services (${COMPANY}-चा एक ब्रँड; CIN: ${CIN}) यांनी सोप्या भाषेत प्रसिद्ध केलेले स्पष्टीकरण आहे. ही सर्वसाधारण माहिती आहे, जी आम्ही मोफत देतो. हा कोणत्याही नियमाचा अधिकृत मजकूर नाही.`],
  ["तेल कंपन्या किंवा सरकार यांच्याशी कोणताही संबंध नाही", `MDG Services ही खासगी कंपनी आहे. तिचा Indian Oil Corporation Limited (IndianOil), Bharat Petroleum Corporation Limited (BPCL), Hindustan Petroleum Corporation Limited (HPCL) किंवा कोणत्याही सरकारी संस्थेशी संबंध नाही. त्यांनी तिला मान्यता किंवा पाठिंबा दिलेला नाही, आणि ती त्यांच्या वतीने काम करत नाही. आमच्या नावातील "MDG" ही अक्षरे तीच आहेत जी तेल कंपन्या त्यांच्या Marketing Discipline Guidelines-साठी वापरतात, पण याचा अर्थ त्यांच्याशी कोणताही संबंध आहे असा होत नाही.`],
  ["नावे आणि चिन्हे", "IndianOil, BPCL, HPCL आणि त्यांच्या कागदपत्रांची नावे त्यांच्या त्यांच्या मालकांची आहेत. आम्ही कोणाचे नियम समजावून सांगत आहोत हे सांगण्यासाठीच ही नावे लिहितो."],
  ["अधिकृत स्रोत तपासा", "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 पासून लागू) आणि त्यांच्याशी संबंधित परिपत्रके तेल कंपन्या जारी करतात. नियम, रकमा आणि तारखा बदलू शकतात, आणि सुधारणा अनेकदा थेट dealer-ना पाठवल्या जातात, सार्वजनिक होत नाहीत. कोणतेही पाऊल उचलण्यापूर्वी तेल कंपन्यांच्या स्वतःच्या वेबसाइटवर (iocl.com, bharatpetroleum.in, hindustanpetroleum.com) ताजी कागदपत्रे वाचा आणि तुमच्या स्वतःच्या तेल कंपनीच्या अधिकाऱ्याला विचारा. हे पान आणि अधिकृत कागदपत्र यांत फरक असल्यास, अधिकृत कागदपत्र पाळा."],
  ["रकमांचा अर्थ", "मार्गदर्शक तत्त्वांमध्ये दिलेल्या रकमा म्हणजे किमान कारवाई. तेल कंपनी त्यापेक्षा जास्त कारवाई करू शकते, dealership रद्द करण्यापर्यंतही. त्यामुळे येथे दाखवलेली कोणतीही रक्कम म्हणजे तुमचा पूर्ण धोका आहे असे समजू नका."],
  ["न्यायालय आणि संसदेशी संबंधित बाबी", "जिथे आम्ही एखाद्या न्यायालयाच्या आदेशाचा किंवा संसदेत सांगितलेल्या गोष्टीचा उल्लेख केला आहे, तिथे दिलेल्या तारखेला काय सांगितले गेले होते तेवढेच आम्ही सांगतो. तो तुमच्या outlet-चा नियम नाही, आणि तेव्हापासून परिस्थिती बदललेली असू शकते. तुमचा dealership करार आणि तेल कंपनीची ताजी मार्गदर्शक तत्त्वे हेच निर्णायक ठरतात."],
  ["कायदेशीर सल्ला नाही", "ही सर्वसाधारण माहिती आहे, कायदेशीर सल्ला नाही. तुमची स्वतःची नोटीस, उत्तर किंवा अपील यासाठी वकिलाशी किंवा तुमच्या तेल कंपनीशी बोला. उदाहरणांतील outlet काल्पनिक आहेत."],
  ["पडताळणीची तारीख", `पानावर लिहिलेली "पडताळणीची तारीख" म्हणजे आम्ही हे पान अधिकृत कागदपत्रांशी शेवटचे ज्या दिवशी ताडून पाहिले तो दिवस. त्यानंतर काहीही बदललेले नाही अशी याची हमी नाही.`],
  ["चूक कळवा किंवा कायदेशीर नोटीस पाठवा", `तुम्हाला काही चूक दिसली, किंवा आम्हाला नोटीस पाठवायची असेल, तर ${EMAIL} वर लिहा. आम्ही प्रत्येक संदेश वाचतो, तपासतो, आणि पान दुरुस्त करतो किंवा काढून टाकतो.`],
  ["आमच्या जबाबदारीची मर्यादा", `आम्ही हे पान अचूक ठेवण्यासाठी योग्य ती काळजी घेतो. कायद्याने परवानगी दिली आहे तेवढ्या मर्यादेपर्यंत, अधिकृत कागदपत्रे न पाहता फक्त या पानावर भरवसा ठेवल्यामुळे झालेल्या नुकसानीला MDG Services आणि ${COMPANY} जबाबदार नाहीत. कायदा ज्या गोष्टी मर्यादित करू देत नाही त्या यामुळे मर्यादित होत नाहीत, ज्यात फसवणुकीची जबाबदारी, किंवा आम्हाला माहीत असलेली आणि आम्ही न सुधारलेली चूक यांचा समावेश आहे. तुमचे कायदेशीर हक्क जसे आहेत तसेच राहतात.`],
  ["जाहिरात", `"Dealer Kavach बद्दल" असे शीर्षक असलेली चौकट आणि Kavach Shuruaat बद्दल "जाहिरात" असे लिहिलेला भाग या MDG Services-च्या सशुल्क सेवांच्या जाहिराती आहेत. हे स्पष्टीकरण मोफत आहे, ते वाचण्यासाठी नोंदणी किंवा खरेदीची गरज नाही.`],
  ["मराठी पाने", "मराठी पाने सहज वाचता यावीत म्हणून लिहिली आहेत. मराठी पान आणि अधिकृत इंग्रजी कागदपत्र यांत फरक असल्यास, अधिकृत इंग्रजी कागदपत्र पाळा."],
];

/** One short line for each topic's card on the guides hub. */
const blurb: Record<string, string> = {
  penalties: "अतिगंभीर, मोठ्या आणि किरकोळ अनियमितता, आणि विक्री थांबवण्याचे मुख्य मार्ग.",
  inspection: "पंपाची तपासणी कोण करू शकतो, भेटीत काय तपासले जाते, आणि एखादी बाब आढळल्यावर पुढे काय होते.",
  density: "15°C वरील density: ती केव्हा मोजायची, density register आणि density board.",
  stock: "tank stock-च्या 4% इतकी मर्यादा, इतर मुभा, आणि मर्यादेपलीकडील कारवाई.",
  quantity: "seal, nozzle-ची तपासणी, 5 litre-चे माप आणि इंधन देण्यापूर्वी शून्य.",
  tanker: "invoice जुळवण्यापासून density-ची नोंद करण्यापर्यंतच्या 14 पायऱ्या.",
  sampling: "तीन sample, प्रत्येक कोण काढतो आणि ठेवतो, आणि किती दिवस.",
  service: "हवा, शौचालय, फोन, प्रथमोपचार पेटी, पिण्याचे पाणी आणि तक्रार वही.",
  automation: "ऑटोमेशन असलेल्या outlet-वर बिघाड कळवणे आणि हाताने चालवण्यासाठी लेखी परवानगी.",
  company: "MDG 2024 तेल कंपनीकडून काय मागते: डेपोच्या तपासणीपासून प्रशिक्षणापर्यंत.",
  sko: "PDS रॉकेल (SKO) घाऊक dealer-च्या जबाबदाऱ्या, अनियमितता आणि दंडात्मक कारवाई.",
};

/** The name of each topic (pillar of guide/inventory.ts) in Marathi. */
const pillarNames: Record<string, string> = {
  hub: "मार्गदर्शिका",
  penalties: "दंडात्मक कारवाई",
  inspection: "तपासणी आणि नोटीस",
  density: "density आणि दर्जा",
  stock: "stock-मधील फरक",
  quantity: "meter आणि seal",
  tanker: "tanker-चा माल उतरवणे",
  sampling: "sample आणि lab",
  service: "ग्राहकांसाठी सुविधा",
  automation: "ऑटोमेशन असलेले outlet",
  company: "तेल कंपनीच्या जबाबदाऱ्या",
  sko: "रॉकेल dealer",
  tools: "साधने",
};

/** The block of links to the petrol pump guide, in Marathi (same four paths as PUMP_CROSS). */
const pumpCross = {
  heading: "MDG Services-कडून आणखी: पेट्रोल पंप मार्गदर्शिका",
  cards: [
    { path: "/petrol-pump/", title: "भारतातील पेट्रोल पंपाची मार्गदर्शिका", description: "पंप सुरू करणे, परवाने आणि तो चालवणे: नऊ विषय, प्रत्येक तथ्य त्याच्या अधिकृत स्रोतासह आणि तारखेसह." },
    { path: "/petrol-pump/dealership/", title: "भारतात पेट्रोल पंप कसा सुरू करावा", description: "तेल कंपन्यांमार्फत जाणारा मार्ग: कोण अर्ज करू शकतो आणि dealer कसा निवडला जातो." },
    { path: "/petrol-pump/licences/", title: "पेट्रोल पंपाला लागणारे परवाने आणि NOC", description: "PESO, प्रदूषण संमती, अग्निशमन आणि इतर, आणि प्रत्येक कोण देतो." },
    { path: "/petrol-pump/equipment/", title: "पेट्रोल पंप कसा काम करतो: tank आणि dispenser", description: "tank, dispenser, nozzle आणि बाष्प पुनर्प्राप्ती, आणि प्रत्येकाची तपासणी कशी होते." },
  ],
};

/** The title of each explainer video card (VIDEOS of guide/inventory.ts). */
const videos: Record<string, string> = {
  "gen-daily-books": "सकाळी 10 वाजेपर्यंत तीन वह्या",
  "gen-density-15": "invoice-वरील density",
  "gen-stock-variation": "एक नव्हे, दोन मुभा",
  "gen-plus-vs-minus": "stock-मधील वाढ आणि तूट",
  "gen-inspection-window": "मोजणी पुन्हा सुरू होते",
  "gen-cumulative-column": "या महिन्याची विक्री",
  "gen-tanker-day": "tanker कोणत्या दिवसाचा मानला जातो?",
  "gen-testing-litres": "चाचणीसाठीचे litre",
  "gen-du-seals": "seal आणि प्रमाणपत्र",
  "gen-prove-the-meter": "पावतीवरून खात्री करा",
  "gen-decantation": "tanker-चा माल नीट उतरवा",
  "gen-dip-settle": "tank स्थिर होऊ द्या",
  "gen-invoice-vs-decant": "invoice-चे litre, dip-चे litre",
  "gen-water-dip": "पाण्याचा dip",
  "gen-wall-papers": "वह्यांच्या आधी भिंत",
};

export const COPY_MDG: MdgCopy = { ui, notice, disclaimer, blurb, pillarNames, pumpCross, videos };
