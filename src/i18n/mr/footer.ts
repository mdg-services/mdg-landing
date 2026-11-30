import type { footer as EN } from "../en/footer";

/* The dark footer. The registered company name, the CIN and the current year
   are facts filled in when the footer renders. */
export const footer: typeof EN = {
  /* ── the brand column ── */
  promise: "petrol pump dealer साठी आणि त्यांच्याकडून खरेदी करणाऱ्या transporter साठी app.",
  /* `{tagline}` is the brand line "Fueling Success", which stays English. */
  satisfaction: "{tagline}. आपले समाधान हीच आमची ऊर्जा आहे.",
  /* The company name is printed in white in the middle of the sentence. */
  legalBeforeName: "MDG Services हा ब्रँड ",
  legalAfterName: " या भारतात नोंदणीकृत कंपनीतर्फे चालवला जातो (CIN {cin}).",
  whatsappBefore: "WhatsApp वर आमची व्यावसायिक खाती ",
  whatsappJoin: " आणि ",
  whatsappAfter: " आहेत.",

  /* ── the two link columns ── */
  exploreHeading: "आणखी पाहा",
  explore: {
    services: "सेवा",
    film: "फिल्म पाहा",
    why: "आम्हीच का",
    process: "प्रक्रिया",
    contact: "संपर्क करा",
  },
  register: "app मिळवा",
  grievance: "तक्रार",
  mdgGuide: "dealer साठी guide",
  pumpGuide: "Petrol pump guide: pump सुरू करणे आणि चालवणे",

  appsHeading: "आमचे app",
  dealerApp: "Dealer's Kavach",
  dealerChrome: "आपल्या कॉम्प्युटरसाठी · Chrome extension",
  khataApp: "Khata Kavach",
  khataGuides: "उधारीवर इंधन देण्याबद्दलचे guide",
  khataTransporterIos: "Transporter app · App Store",
  khataAndroid: "Android साठी Khata Kavach: Google Play वर लवकरच",

  companyHeading: "कंपनी",
  company: {
    about: "आमच्याबद्दल",
    contact: "संपर्क",
    pricing: "किंमत",
  },
  policiesHeading: "धोरणे",
  policies: {
    terms: "अटी व शर्ती",
    refund: "परतावा आणि रद्द करणे",
    shipping: "Shipping आणि delivery",
  },

  reachHeading: "आमच्याशी संपर्क",
  hours: "सकाळी 9 ते रात्री 9, दररोज",

  /* ── the hairline at the bottom ── */
  copyright: "© {year} {name}. सर्व हक्क राखीव.",
  brandLine: "MDG Services हा {name} चा ब्रँड आहे · CIN: {cin}",
  /* The privacy page itself is English only. */
  privacy: "गोपनीयता धोरण (इंग्रजीत)",
  madeFor: "भारतातील petrol pump dealer साठी बनवलेले",
};
