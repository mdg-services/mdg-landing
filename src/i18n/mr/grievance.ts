import type { grievance as EN } from "../en/grievance";

/* The grievance page in Marathi. Spoken, plain Marathi, the way the support
   team talks to a dealer. Dealer Kavach and SAP keep their own spelling. */
export const grievance: typeof EN = {
  /** The browser tab's title on this page. */
  pageTitle: "तक्रार नोंदवा · MDG Services",

  /* ── the slim header ── */
  backToHome: "मुख्य पानावर परत",

  /* ── the dark hero band ── */
  /* The English page shows an English word, a dot, then the Devanagari word.
     Marathi is already Devanagari, so the one word goes in `eyebrow` and the
     accent line is left out, and the dot goes with it. */
  eyebrow: "तक्रार",
  eyebrowDeva: undefined,
  heading: "काही चुकले का? आम्हाला सांगा.",
  intro:
    "आमची सेवा, Dealer Kavach app, बिल किंवा भरणा, आमचे कर्मचारी, किंवा आम्ही आपली माहिती कशी हाताळतो, याबद्दल काही अडचण असल्यास कळवा. काय घडले ते लिहा. आमच्या टीममधील एक व्यक्ती त्याकडे लक्ष देईल आणि आपल्याशी संपर्क करेल.",
  metaDescription:
    "आमची सेवा, Dealer Kavach app, बिल, आमचे कर्मचारी किंवा आपली माहिती याबद्दल अडचण असल्यास कळवा. आमच्या टीममधील कोणीतरी पाहून उत्तर देईल.",
  callLead: "कोणाशी बोलणे पसंत आहे का?",
  callLink: "आम्हाला कॉल करा",
  callEnd: ".",

  /* ── the form ── */
  sectionAria: "तक्रार फॉर्म",
  formAria: "तक्रार नोंदवा",
  /* The gold asterisk sits between these two halves. */
  requiredLead: "ज्या रकान्यांवर",
  requiredTail: "चिन्ह आहे, ते आवश्यक आहेत.",

  fields: {
    name: { label: "आपले नाव", placeholder: "रमेश पाटील" },
    mobile: { label: "आपला mobile", placeholder: "आपला mobile number" },
    email: {
      label: "आपला email",
      placeholder: "आपला email लिहा",
      hint: "आपला तक्रार क्रमांक या पत्त्यावर पाठवला जातो.",
    },
    outlet: {
      label: "Pump चे नाव किंवा SAP code",
      placeholder: "साई पेट्रोलियम, नाशिक",
      hint: "आपण pump चालवत असल्यास.",
    },
    message: {
      label: "काय घडले",
      placeholder: "काय चुकले आणि केव्हा, ते सांगा. आपण जितके जास्त लिहाल, तितके आम्हाला मदत करणे सोपे जाईल.",
    },
  },

  categoryLegend: "हे कशाबद्दल आहे",
  categories: {
    service: "आमची सेवा",
    app: "Dealer Kavach app",
    billing: "बिल किंवा भरणा",
    staff: "आमचे कर्मचारी",
    privacy: "गोपनीयता किंवा आपली माहिती",
    other: "इतर काही",
  },

  messageCount: "{n} / {max}",
  messageShort: "कृपया थोडे अधिक लिहा, किमान 10 अक्षरे.",

  errorGeneric: "आपली तक्रार पाठवता आली नाही. कृपया पुन्हा प्रयत्न करा.",
  errorBusy: "आत्ता आपली आणखी तक्रार घेता येत नाही. कृपया नंतर पुन्हा प्रयत्न करा.",
  errorCallLink: "किंवा आत्ताच आम्हाला कॉल करा",
  errorEnd: ".",
  errorField: {
    email: "email पत्ता बरोबर दिसत नाही. कृपया तपासा.",
    mobile: "mobile number बरोबर दिसत नाही. कृपया तपासा.",
    message: "कृपया “काय घडले” या रकान्यात आपण जे लिहिले ते तपासा.",
  },

  privacy: "आम्ही आपली माहिती फक्त याची चौकशी करण्यासाठी आणि आपल्याला उत्तर देण्यासाठी वापरतो.",
  submit: "तक्रार पाठवा",
  submitting: "पाठवत आहे…",

  /* ── after a successful send ── */
  success: {
    badge: "तक्रार मिळाली",
    heading: "धन्यवाद. आपली तक्रार आमच्याकडे पोहोचली आहे.",
    numberLabel: "आपला तक्रार क्रमांक",
    emailed: "आपला तक्रार क्रमांक आम्ही {email} वर email केला आहे. email दिसत नसल्यास spam folder पाहा.",
    notEmailed: "कृपया हा क्रमांक लिहून ठेवा. {email} वर email पोहोचला नाही, तर फक्त हा क्रमांकच पुरेसा आहे.",
    keep: "याबद्दल कॉल करताना किंवा लिहिताना आम्हाला हा क्रमांक सांगा.",
    bodyLead: "आमच्या टीममधील एक व्यक्ती याकडे लक्ष देईल आणि आपल्याशी संपर्क करेल. थांबता येत नाही का?",
    callLink: "आम्हाला थेट कॉल करा",
    bodyEnd: ".",
  },
};
