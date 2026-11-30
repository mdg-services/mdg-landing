import type { footer as EN } from "../en/footer";

/* The dark footer. "Fueling Success" ({tagline}) stays English; the company
   name, the CIN and the year are filled in when the footer renders. */
export const footer: typeof EN = {
  /* ── the brand column ── */
  promise: "பெட்ரோல் பங்க் நடத்துபவர்களுக்கும், அவர்களிடம் வாங்கும் transporter-களுக்குமான app-கள்.",
  satisfaction: "{tagline}. உங்கள் திருப்தியே எங்கள் ஆற்றல்.",
  /* The company name sits between the two halves, each carrying its own spacing. */
  legalBeforeName: "MDG Services என்பது இந்தியாவில் பதிவு செய்யப்பட்ட நிறுவனமான ",
  legalAfterName: " நடத்தும் வணிகப் பெயர் (CIN {cin}).",
  whatsappBefore: "WhatsApp-இல் எங்கள் தொழில் account-கள் ",
  whatsappJoin: " மற்றும் ",
  whatsappAfter: " ஆகியவை.",

  /* ── the two link columns ── */
  exploreHeading: "மேலும் பாருங்கள்",
  explore: {
    services: "சேவைகள்",
    film: "Film-ஐப் பாருங்கள்",
    why: "ஏன் நாங்கள்",
    process: "செயல்முறை",
    contact: "தொடர்பு கொள்ளுங்கள்",
  },
  register: "App-ஐப் பெறுங்கள்",
  grievance: "புகார்கள்",
  mdgGuide: "Dealer-களுக்கான வழிகாட்டிகள்",
  pumpGuide: "பெட்ரோல் பங்க் வழிகாட்டி: பங்க்கைத் தொடங்கவும் நடத்தவும்",

  appsHeading: "எங்கள் app-கள்",
  dealerApp: "Dealer's Kavach",
  dealerChrome: "உங்கள் computer-க்கு · Chrome extension",
  khataApp: "Khata Kavach",
  khataGuides: "எரிபொருளைக் கடனுக்குக் கொடுப்பது பற்றிய வழிகாட்டிகள்",
  khataTransporterIos: "Transporter app · App Store",
  khataAndroid: "Android-க்கான Khata Kavach: Google Play-இல் வரவிருக்கிறது",

  companyHeading: "நிறுவனம்",
  company: {
    about: "எங்களைப் பற்றி",
    contact: "தொடர்புக்கு",
    pricing: "விலை",
  },
  policiesHeading: "கொள்கைகள்",
  policies: {
    terms: "விதிமுறைகள் மற்றும் நிபந்தனைகள்",
    refund: "Refund மற்றும் ரத்து செய்தல்",
    shipping: "Shipping மற்றும் delivery",
  },

  reachHeading: "எங்களைத் தொடர்பு கொள்ள",
  hours: "காலை 9 முதல் இரவு 9 வரை, தினமும்",

  /* ── the hairline at the bottom ── */
  copyright: "© {year} {name}. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
  brandLine: "MDG Services என்பது {name}-இன் வணிகப் பெயர் · CIN: {cin}",
  privacy: "தனியுரிமைக் கொள்கை",
  madeFor: "இந்தியாவின் எரிபொருள் நிலைய dealer-களுக்காக உருவாக்கப்பட்டது",
};
