import type { register as EN } from "../en/register";

/* The enrolment page and the Terms & Conditions behind its checkbox, in Marathi.

   Portal, document and product names (SDMS, SAP, Annexure-I, PESO, OMC, GST,
   UPI, Type A / Type B) stay in Latin script, as on the English page.

   The clauses below are a courtesy translation. The agreement a dealer signs is
   the English one, so the modal says so and offers the English original; where
   a legal term has no everyday Marathi word, the English term is kept in
   brackets after the Marathi. */
export const register: typeof EN = {
  pageTitle: "Dealer Kavach app मिळवा · MDG Services",

  backToHome: "मुख्य पानावर परत",

  eyebrow: "app मिळवा",
  eyebrowDeva: undefined,
  heading: "Dealer Kavach app मध्ये नोंदणी करा.",
  intro:
    "App Store किंवा Google Play वरून app download करा आणि त्यातच आपल्या mobile number ने नोंदणी करा. नोंदणी पूर्ण होताच आपले login होते, आणि आपण आपल्या सेवा तिथेच निवडता.",

  appLead: "सुरू करण्यापूर्वी काही प्रश्न आहेत का? toll-free number वर कॉल करा, सकाळी 9 ते रात्री 9, दररोज.",
  appLink: "कॉल करा",
  appStoreAria: "App Store वरून Dealer Kavach app download करा",
  playAria: "Google Play वरून Dealer Kavach app मिळवा",
  stepsHeading: "तीन पायऱ्या",
  steps: [
    { title: "app download करा", body: "iPhone वर App Store चे button दाबा, Android फोनवर Google Play चे. app मोफत आहे." },
    { title: "त्यातच नोंदणी करा", body: "आपले नाव, mobile number आणि pump ची माहिती द्या. या website वर काहीही भरावे लागत नाही." },
    { title: "आपल्या सेवा निवडा", body: "आपल्याला जे हवे ते निवडा. आमचे काम सुरू होण्यापूर्वी आपल्यासाठीची किंमत लेखी निश्चित केली जाते." },
  ],
  computerNote: "कॉम्प्युटरवर आहात का? हे पान आपल्या फोनवर उघडा, किंवा आपल्या फोनच्या store मध्ये Dealer Kavach शोधा.",

  sectionAria: "नोंदणी फॉर्म",
  formAria: "Dealer ची नोंदणी",
  requiredLead: "ज्या रकान्यांवर",
  requiredTail: "हे चिन्ह आहे, ते भरणे आवश्यक आहे.",

  fields: {
    name: { label: "आपले नाव", placeholder: "रमेश पाटील" },
    mobile: { label: "आपला mobile", placeholder: "आपला mobile number" },
    email: { label: "आपला email", placeholder: "आपला email लिहा" },
    pumpName: { label: "pump चे नाव", placeholder: "आपल्या pump चे नाव" },
    sapCode: { label: "SAP code", placeholder: "आपला SAP code" },
    password: {
      label: "password निवडा",
      placeholder: "किमान 8 अक्षरे",
      hint: "Dealer Kavach app मध्ये आपण आपला mobile number आणि हा password वापरून login कराल. MDG मधील कोणीही तो पाहू शकत नाही.",
    },
    passwordConfirm: { label: "password पुन्हा लिहा", placeholder: "तोच password पुन्हा एकदा" },
  },

  passwordShow: "दाखवा",
  passwordHide: "लपवा",
  passwordShowAria: "password दाखवा",
  passwordHideAria: "password लपवा",
  passwordShort: "किमान 8 अक्षरे वापरा.",
  passwordMismatch: "दोन्ही password सारखे नाहीत.",

  siteTypeLegend: "site चा प्रकार",
  siteTypes: {
    "Type A": "Type A",
    "Type B": "Type B",
  },

  agreeLead: "मी",
  termsLink: "अटी व शर्ती",
  agreeTail: " वाचल्या आहेत आणि त्या मला मान्य आहेत, तसेच माझ्या खात्यासंबंधीचे संदेश WhatsApp वर मिळण्यास मी सहमत आहे.",
  agreeAria: "मी अटी व शर्तींशी आणि माझ्या खात्यासंबंधीचे संदेश WhatsApp वर मिळण्याशी सहमत आहे",

  errorGeneric: "आम्हाला आपली नोंदणी पूर्ण करता आली नाही. कृपया पुन्हा प्रयत्न करा, किंवा",
  errorBusy: "आत्ता आम्ही आपली आणखी एक नोंदणी घेऊ शकत नाही. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा, किंवा",
  errorCallLink: "आम्हाला आत्ताच कॉल करा",
  errorEnd: ".",

  privacy: "आपली माहिती आम्ही कधीही कोणालाही देणार नाही.",
  submit: "पाठवा",
  submitting: "पाठवत आहे…",

  hours: "सकाळी 9 ते रात्री 9, दररोज",

  success: {
    ready: {
      badge: "खाते तयार",
      heading: "आपले Dealer Kavach खाते तयार आहे.",
      promise: "Dealer Kavach app मिळवा आणि आपला mobile number व येथे निवडलेला password वापरून login करा.",
      next: "आपल्या app मधील chat मध्ये पुढील पायऱ्या दिसतात, आणि MDG ची टीम आपल्याला तिथेच उत्तर देते.",
    },
    existing: {
      badge: "नोंदणी आधीच झाली आहे",
      heading: "या mobile number वर Dealer Kavach खाते आधीच आहे.",
      promise: "याच mobile number ने Dealer Kavach app मध्ये login करा. password विसरलात? login स्क्रीन वर “password विसरलात?” दाबा.",
      next: "हा आपला आणखी एखादा pump असल्यास, तो आपल्या खात्यात जोडण्यासाठी MDG ची टीम आपल्याशी संपर्क करेल.",
    },
    waiting: {
      badge: "नोंदणी मिळाली",
      heading: "धन्यवाद. आपली नोंदणी आमच्याकडे आली आहे.",
      promise: "MDG ची टीम लवकरच आपल्याशी संपर्क करेल.",
      next: "आपले खाते तयार झाल्यावर आपल्याला WhatsApp वर संदेश येईल. त्यानंतर आपला mobile number आणि येथे निवडलेला password वापरून Dealer Kavach app मध्ये login करा.",
    },
    appButton: "Dealer Kavach app मिळवा",
    bodyLead: "थांबता येत नाही? आमची फोन लाइन {hours} सुरू असते.",
    callLink: "थेट कॉल करा",
    bodyEnd: ".",
  },

  termsEyebrow: "करार",
  termsTitle: "अटी व शर्ती",
  close: "बंद करा",
  agreeContinue: "सहमत आहे, पुढे जा",

  annexureLead: "सेवा आणि दर",
  annexureTail:
    " मध्ये दिले आहेत; त्याबाहेरील कोणतीही बाब दोन्ही पक्ष आपसात चर्चा करून ठरवतात. सही करण्यापूर्वी काही प्रश्न आहेत?",
  annexureCallLink: "कॉल करा",
  annexureEnd: ".",

  /* showHindi is the key's name only; here it labels the Marathi text. */
  bindingNotice:
    "हे मराठी भाषांतर केवळ आपल्या सोयीसाठी आहे, म्हणजे आपण कशाला सहमती देत आहात ते आपल्याला समजावे. कायदेशीर दृष्टीने इंग्रजी अटीच बंधनकारक आहेत.",
  showEnglish: "इंग्रजी मूळ मजकूर वाचा",
  showHindi: "मराठीत वाचा",

  /* The ten clauses, in the same order as the English. */
  terms: [
    "Dealer ने, परस्पर ठरल्याप्रमाणे, सेवा देण्यासाठी User ID आणि Password सेवा पुरवठादाराला (Service Provider) द्यावा. सेवा पुरवठादार Dealer ला जी सेवा देईल त्या सेवांची यादी आणि त्यासाठीचे शुल्क/दर (charges/rates) Annexure-I मध्ये दिले आहेत. Annexure-I च्या कक्षेबाहेरील कोणत्याही सेवांबाबत दोन्ही पक्ष (Parties) परस्पर चर्चा करून निर्णय घेतील.",
    "दोन्ही पक्ष एकमेकांना दिलेल्या डेटा/माहितीची गोपनीयता राखण्यास सहमत आहेत. अशी गोपनीय माहिती (Confidential Information) मिळवणाऱ्या पक्षाने, ती देणाऱ्या पक्षाच्या (Disclosing Party) आधीच्या लेखी संमतीशिवाय, ही माहिती कोणालाही उघड करू नये.",
    "सेवा पुरवठादार Dealer ला सर्व सेवा केवळ ऑनलाइन पद्धतीने (Online services) देईल. मात्र, Dealer ने तातडीची विनंती केल्यास, मनुष्यबळ उपलब्ध असल्यास आणि Dealer च्या ठिकाणी (Location) पोहोचता येत असल्यास, सेवा पुरवठादार प्रत्यक्ष जागेवर (onsite) सेवा देईल. Dealer च्या ठिकाणी प्रत्यक्ष जाऊन अशा सेवा देण्याचा खर्च दोन्ही पक्ष परस्पर चर्चा करून ठरवतील.",
    "Dealer ला सेवा देण्यासाठी लागणाऱ्या डेटा/माहिती/कागदपत्रांसाठी सेवा पुरवठादार पूर्णपणे Dealer वर अवलंबून आहे, हे Dealer ने मान्य केले आहे आणि त्याची पुष्टी केली आहे. अशा डेटा/माहिती/कागदपत्रांची सत्यता/अचूकता तपासण्याची कोणतीही व्यवस्था सेवा पुरवठादाराकडे नाही, हेही Dealer ने मान्य केले आहे आणि त्याची पुष्टी केली आहे; म्हणून Dealer ने सेवा पुरवठादाराला दिलेल्या चुकीच्या/अयोग्य डेटा/माहिती/कागदपत्रांमुळे सेवेत कोणतीही त्रुटी राहिल्यास त्यासाठी सेवा पुरवठादार जबाबदार राहणार नाही.",
    "दोन्ही पक्षांमध्ये असे ठरले आहे की, सेवा पुरवठादार या सेवा ऑनलाइन देत असल्याने, खराब इंटरनेट नेटवर्क, Dealer चे असहकार्य, सुट्या भागांची अनुपलब्धता, तसेच पूर, संप, लॉकडाऊन, भूकंप, सरकारी सुट्ट्या, दंगली इत्यादी नैसर्गिक आपत्ती व नियंत्रणाबाहेरील कारणे (FORCE MAJEURE) यांमुळे सेवेत कोणताही विलंब/त्रुटी झाल्यास, PESO/OMC/सरकारी नियम/मार्गदर्शक सूचना (regulations/guidelines) यांचे पालन न केल्याबद्दल, उशिरा केल्याबद्दल किंवा करता न आल्याबद्दल Dealer वर लावला जाणारा दंड भरण्यास सेवा पुरवठादार जबाबदार असणार नाही.",
    "सेवा पुरवठादार करत असलेल्या सर्व सेवा Dealer साठी आणि Dealer च्या वतीने केल्या जात आहेत, आणि सेवा पुरवठादार स्वतंत्र सल्लागार (independent Consultant) म्हणून काम करेल, हे Dealer ने मान्य केले आहे आणि त्याची पुष्टी केली आहे. म्हणून PESO/OMC/सरकारी नियम/मार्गदर्शक सूचना पाळण्याबाबत Dealer कडून झालेल्या कोणत्याही कृतीसाठी किंवा कसुरीसाठी सेवा पुरवठादार जबाबदार राहणार नाही.",
    "Dealer ने सर्व भरणा सेवा पुरवठादाराला बँक ट्रान्सफरने किंवा UPI ट्रान्सफरने, किंवा दोन्ही पक्षांनी ठरवलेल्या इतर कोणत्याही पद्धतीने करावा. सेवा पुरवठादार लागू असलेला GST लावून Dealer च्या नावाने invoice तयार करेल. invoice मिळाल्यापासून 10 दिवसांच्या आत भरणा करावा. या मुदतीपेक्षा जास्त उशीर झाल्यास सेवा पुरवठादाराला वार्षिक 18% दराने व्याज आकारण्याचा अधिकार असेल.",
    "OMC/PESO/सरकारी प्राधिकरणांनी वेळोवेळी जाहीर केलेल्या नियामक तरतुदी/कायदेशीर मार्गदर्शक सूचनांचे पालन करण्यात Dealer कडून झालेल्या कसुरीमुळे उद्भवू शकणारे सर्व खटले, कारवाया, दंड आणि जबाबदाऱ्या यांच्यापासून सेवा पुरवठादाराचे संरक्षण करण्यास आणि त्याची नुकसानभरपाई करण्यास (defend and indemnify) Dealer सहमत आहे.",
    "या कराराची मुदत सही केल्याच्या तारखेपासून 1 वर्ष असेल, आणि कोणत्याही पक्षाने दुसऱ्या पक्षाला 30 दिवस आधी लेखी notice देऊन तो संपुष्टात आणला नाही, तर तो पुढे प्रत्येकी 1 (एक) वर्षाच्या सलग मुदतींसाठी नूतनीकरण होत राहील. मात्र, invoice मध्ये नमूद केलेल्या मुदतीत/कालमर्यादेत भरणा न मिळाल्यास सेवा पुरवठादाराला हा करार तात्काळ संपुष्टात आणण्याचा अधिकार असेल.",
    "या कराराखाली सेवा पुरवठादाराने दिलेल्या सेवांशी संबंधित सर्व वाद केवळ दिल्ली येथील न्यायालयांच्या एकमेव अधिकारक्षेत्रात येतील, यावर दोन्ही पक्ष सहमत आहेत.",
  ],

  /* Kavach Shuruaat's own terms. The English text is the binding one. */
  plannerTerms: [
    "Kavach Shuruaat ची किंमत दरमहा ₹199 + 18% GST (एकूण ₹234.82) आहे. ती आम्ही WhatsApp किंवा SMS वर पाठवलेल्या link वरून, Razorpay च्या मार्फत autopay ने भरली जाते. app मध्ये कोणताही भरणा होत नाही.",
    "पहिला भरणा झाल्यावर plan सुरू होतो, आणि तो रद्द केला जाईपर्यंत किंवा autopay थांबेपर्यंत दर महिन्याला त्याचे नूतनीकरण होत राहते.",
    "तो कधीही रद्द करता येतो. ज्या महिन्याचे पैसे आधीच भरले आहेत, त्या महिन्याच्या अखेरपर्यंत वापरता येते. सुरू झालेल्या महिन्याचे पैसे परत केले जात नाहीत, आणि पहिल्या महिन्याचे पैसे परत मिळण्याची सोयही नाही: Dealer's Kavach मधील पहिल्या महिन्याचे पैसे परत मिळण्याची सोय Kavach Shuruaat ला लागू होत नाही.",
    "पाठवल्यापासून 7 दिवसांत न भरलेले बिल बंद केले जाते, आणि plan तात्पुरता थांबलेला राहतो. भरणा तपशील कधीही पुन्हा मागता येतात, app च्या chat मध्ये किंवा आमच्याकडे, आणि ते WhatsApp व SMS वर येतात.",
    "ही उत्तरे अधिकृत कागदपत्रांमधून वाचून दिलेले सर्वसाधारण मार्गदर्शन आहे. हा कायदेशीर सल्ला नाही आणि मंजुरीही नाही: निर्णय तेल कंपनी, PESO, महामार्ग प्राधिकरण आणि संबंधित इतर कार्यालये घेतात.",
    "MDG Services dealership, licence किंवा मंजुरी यांचे वचन देत नाही, त्यांची विक्री किंवा वाटप करत नाही, आणि त्या मिळवून देण्याची व्यवस्थाही करत नाही.",
    "जेव्हा pump सुरू होतो आणि खाते Dealer's Kavach वर जाते, तेव्हा Kavach Shuruaat आणि त्याचा autopay थांबतात, आणि तेव्हापासून Dealer's Kavach ची किंमत आणि अटी लागू होतात.",
    "mdgservices.in वर प्रकाशित केलेल्या अटी व शर्ती आणि परतावा आणि रद्द करण्याचे धोरण हेही लागू होतात.",
  ],
};
