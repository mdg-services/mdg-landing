import type { register as EN } from "../en/register";

/* The enrolment page and the Terms & Conditions behind its checkbox, in Kannada.

   Portal, document and product names (SDMS, SAP, Annexure-I, PESO, OMC, GST,
   UPI, Type A / Type B) stay in Latin letters, as on the Hindi page.

   The clauses below are a courtesy translation. The agreement a dealer signs
   is the English one, so the modal says so and offers the English original;
   where a legal term has no everyday Kannada word, the English term is kept in
   brackets after the Kannada. */
export const register: typeof EN = {
  pageTitle: "Dealer Kavach app ಪಡೆಯಿರಿ · MDG Services",

  backToHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",

  eyebrow: "app ಪಡೆಯಿರಿ",
  eyebrowDeva: undefined,
  heading: "Dealer Kavach app ನಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿ.",
  intro:
    "App Store ಅಥವಾ Google Play ನಿಂದ app download ಮಾಡಿ, ಅದರೊಳಗೇ ನಿಮ್ಮ mobile ಸಂಖ್ಯೆಯಿಂದ ನೋಂದಣಿ ಮಾಡಿ. ಮುಗಿಸುತ್ತಿದ್ದಂತೆಯೇ ನೀವು login ಆಗಿರುತ್ತೀರಿ, ಮತ್ತು ನಿಮ್ಮ ಸೇವೆಗಳನ್ನು ಅಲ್ಲೇ ಆರಿಸುತ್ತೀರಿ.",

  appLead: "ಆರಂಭಿಸುವ ಮೊದಲು ಯಾವುದಾದರೂ ಪ್ರಶ್ನೆ ಇದೆಯೇ? toll-free ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ, ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ.",
  appLink: "ನಮಗೆ ಕರೆ ಮಾಡಿ",
  appStoreAria: "App Store ನಲ್ಲಿ Dealer Kavach app download ಮಾಡಿ",
  playAria: "Google Play ನಲ್ಲಿ Dealer Kavach app ಪಡೆಯಿರಿ",
  stepsHeading: "ಮೂರು ಹಂತಗಳು",
  steps: [
    { title: "app download ಮಾಡಿ", body: "iPhone ನಲ್ಲಿ App Store button ಒತ್ತಿ, Android phone ನಲ್ಲಿ Google Play ಒತ್ತಿ. app ಉಚಿತ." },
    { title: "app ಒಳಗೇ ನೋಂದಣಿ ಮಾಡಿ", body: "ನಿಮ್ಮ ಹೆಸರು, mobile ಸಂಖ್ಯೆ ಮತ್ತು pump ವಿವರಗಳನ್ನು ನೀಡಿ. ಈ website ನಲ್ಲಿ ಏನನ್ನೂ ತುಂಬಬೇಕಾಗಿಲ್ಲ." },
    { title: "ನಿಮ್ಮ ಸೇವೆಗಳನ್ನು ಆರಿಸಿ", body: "ನಿಮಗೆ ಬೇಕಾದದ್ದನ್ನು ಆರಿಸಿ. ನಾವು ಕೆಲಸ ಶುರು ಮಾಡುವ ಮೊದಲು ನಿಮ್ಮ ಬೆಲೆಯನ್ನು ಬರವಣಿಗೆಯಲ್ಲಿ ದೃಢೀಕರಿಸುತ್ತೇವೆ." },
  ],
  computerNote: "computer ನಲ್ಲಿ ಇದ್ದೀರಾ? ಈ ಪುಟವನ್ನು ನಿಮ್ಮ phone ನಲ್ಲಿ ತೆರೆಯಿರಿ, ಅಥವಾ phone ನ store ನಲ್ಲಿ Dealer Kavach ಹುಡುಕಿ.",

  sectionAria: "ನೋಂದಣಿ ಅರ್ಜಿ",
  formAria: "dealer ನೋಂದಣಿ",
  /* The gold asterisk sits between the two halves: "this mark * has" ... "required". */
  requiredLead: "ಈ ಗುರುತು",
  requiredTail: "ಇರುವ ಕ್ಷೇತ್ರಗಳು ಕಡ್ಡಾಯ.",

  fields: {
    name: { label: "ನಿಮ್ಮ ಹೆಸರು", placeholder: "ರಮೇಶ್ ಕುಮಾರ್" },
    mobile: { label: "ನಿಮ್ಮ mobile", placeholder: "ನಿಮ್ಮ mobile ಸಂಖ್ಯೆ" },
    email: { label: "ನಿಮ್ಮ email", placeholder: "ನಿಮ್ಮ email ಬರೆಯಿರಿ" },
    pumpName: { label: "Pump ಹೆಸರು", placeholder: "ನಿಮ್ಮ pump ನ ಹೆಸರು" },
    sapCode: { label: "SAP code", placeholder: "ನಿಮ್ಮ SAP code" },
    password: {
      label: "password ಆರಿಸಿ",
      placeholder: "ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು",
      hint: "Dealer Kavach app ಗೆ ನೀವು ನಿಮ್ಮ mobile ಸಂಖ್ಯೆ ಮತ್ತು ಈ password ಬಳಸಿ login ಮಾಡುತ್ತೀರಿ. MDG ನಲ್ಲಿ ಯಾರಿಗೂ ಇದು ಕಾಣುವುದಿಲ್ಲ.",
    },
    passwordConfirm: { label: "password ಮತ್ತೆ ಬರೆಯಿರಿ", placeholder: "ಅದೇ password ಮತ್ತೊಮ್ಮೆ" },
  },

  passwordShow: "ತೋರಿಸಿ",
  passwordHide: "ಮರೆಮಾಡಿ",
  passwordShowAria: "password ತೋರಿಸಿ",
  passwordHideAria: "password ಮರೆಮಾಡಿ",
  passwordShort: "ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳನ್ನು ಬಳಸಿ.",
  passwordMismatch: "ಎರಡೂ passwords ಒಂದೇ ಆಗಿಲ್ಲ.",

  siteTypeLegend: "ಜಾಗದ ವಿಧ",
  siteTypes: {
    "Type A": "Type A",
    "Type B": "Type B",
  },

  agreeLead: "ನಾನು",
  termsLink: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳನ್ನು",
  agreeTail: " ಓದಿ ಒಪ್ಪಿದ್ದೇನೆ, ಮತ್ತು ನನ್ನ ಖಾತೆಯ ಬಗ್ಗೆ ಸಂದೇಶಗಳನ್ನು WhatsApp ನಲ್ಲಿ ಪಡೆಯಲು ಒಪ್ಪುತ್ತೇನೆ.",
  agreeAria: "ನಾನು ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳನ್ನು ಓದಿ ಒಪ್ಪಿದ್ದೇನೆ, ಮತ್ತು ನನ್ನ ಖಾತೆಯ ಬಗ್ಗೆ ಸಂದೇಶಗಳನ್ನು WhatsApp ನಲ್ಲಿ ಪಡೆಯಲು ಒಪ್ಪುತ್ತೇನೆ",

  errorGeneric: "ನಿಮ್ಮ ನೋಂದಣಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ",
  errorBusy: "ಈಗ ನಿಮ್ಮಿಂದ ಇನ್ನೊಂದು ನೋಂದಣಿಯನ್ನು ಸ್ವೀಕರಿಸಲು ಆಗುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ, ಅಥವಾ",
  errorCallLink: "ನಮಗೆ ಈಗಲೇ ಕರೆ ಮಾಡಿ",
  errorEnd: ".",

  privacy: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಾವು ಎಂದೂ ಹಂಚಿಕೊಳ್ಳುವುದಿಲ್ಲ.",
  submit: "ಸಲ್ಲಿಸಿ",
  submitting: "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ…",

  hours: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ",

  success: {
    ready: {
      badge: "ಖಾತೆ ಸಿದ್ಧ",
      heading: "ನಿಮ್ಮ Dealer Kavach ಖಾತೆ ಸಿದ್ಧವಾಗಿದೆ.",
      promise: "Dealer Kavach app ಪಡೆಯಿರಿ ಮತ್ತು ನಿಮ್ಮ mobile ಸಂಖ್ಯೆ ಹಾಗೂ ಇಲ್ಲಿ ನೀವು ಆರಿಸಿದ password ಬಳಸಿ login ಮಾಡಿ.",
      next: "app ನ chat ನಲ್ಲಿ ಮುಂದಿನ ಹಂತಗಳು ಕಾಣುತ್ತವೆ, ಮತ್ತು MDG ನ ತಂಡದವರು ನಿಮಗೆ ಅಲ್ಲೇ ಉತ್ತರಿಸುತ್ತಾರೆ.",
    },
    existing: {
      badge: "ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲಾಗಿದೆ",
      heading: "ಈ mobile ಸಂಖ್ಯೆಗೆ ಈಗಾಗಲೇ Dealer Kavach ಖಾತೆ ಇದೆ.",
      promise: "ಅದರಿಂದ Dealer Kavach app ಗೆ login ಮಾಡಿ. password ಮರೆತಿದ್ದೀರಾ? login screen ನಲ್ಲಿ “password ಮರೆತಿದ್ದೀರಾ?” ಒತ್ತಿ.",
      next: "ಇದು ನಿಮ್ಮ ಇನ್ನೊಂದು pump ಆಗಿದ್ದರೆ, ಅದನ್ನು ನಿಮ್ಮ ಖಾತೆಗೆ ಸೇರಿಸಲು MDG ನ ತಂಡದವರು ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತಾರೆ.",
    },
    waiting: {
      badge: "ನೋಂದಣಿ ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
      heading: "ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ನೋಂದಣಿ ನಮ್ಮ ಬಳಿ ಇದೆ.",
      promise: "MDG ನ ತಂಡದವರು ಶೀಘ್ರದಲ್ಲೇ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತಾರೆ.",
      next: "ನಿಮ್ಮ ಖಾತೆ ಸಿದ್ಧವಾದಾಗ WhatsApp ನಲ್ಲಿ ಸಂದೇಶ ಬರುತ್ತದೆ. ನಂತರ ನಿಮ್ಮ mobile ಸಂಖ್ಯೆ ಮತ್ತು ಇಲ್ಲಿ ನೀವು ಆರಿಸಿದ password ಬಳಸಿ Dealer Kavach app ಗೆ login ಮಾಡಿ.",
    },
    appButton: "Dealer Kavach app ಪಡೆಯಿರಿ",
    bodyLead: "ಕಾಯಲು ಆಗುತ್ತಿಲ್ಲವೇ? ನಮ್ಮ ಸಹಾಯವಾಣಿ {hours} ತೆರೆದಿರುತ್ತದೆ.",
    callLink: "ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ",
    bodyEnd: ".",
  },

  termsEyebrow: "ಒಪ್ಪಂದ",
  termsTitle: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
  close: "ಮುಚ್ಚಿ",
  agreeContinue: "ಒಪ್ಪಿ ಮುಂದುವರಿಯಿರಿ",

  annexureLead: "ಸೇವೆಗಳು ಮತ್ತು ದರಗಳು",
  annexureTail:
    " ನಲ್ಲಿ ಇವೆ; ಅದರ ಹೊರಗಿನ ಯಾವುದೇ ವಿಷಯ ಎರಡೂ ಪಕ್ಷಗಳ ನಡುವೆ ಮಾತುಕತೆಯಿಂದ ನಿಗದಿಯಾಗುತ್ತದೆ. ಸಹಿ ಮಾಡುವ ಮೊದಲು ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?",
  annexureCallLink: "ನಮಗೆ ಕರೆ ಮಾಡಿ",
  annexureEnd: ".",

  /* showHindi is the key's name only; here it labels the Kannada text. */
  bindingNotice:
    "ಈ ಕನ್ನಡ ಅನುವಾದ ನಿಮ್ಮ ಅನುಕೂಲಕ್ಕಾಗಿ ಮಾತ್ರ, ನೀವು ಏನನ್ನು ಒಪ್ಪುತ್ತಿದ್ದೀರಿ ಎಂದು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು. ಕಾನೂನಿನ ಪ್ರಕಾರ ಇಂಗ್ಲಿಷ್ ನಿಯಮಗಳೇ ಮಾನ್ಯ.",
  showEnglish: "ಇಂಗ್ಲಿಷ್ ಮೂಲ ಓದಿ",
  showHindi: "ಕನ್ನಡದಲ್ಲಿ ಓದಿ",

  /* The ten clauses, in the same order as the English. */
  terms: [
    "ಪರಸ್ಪರ ಒಪ್ಪಿದಂತೆ, ಸೇವೆಗಳನ್ನು ನಿರ್ವಹಿಸಲು dealer User ID ಮತ್ತು Password ಅನ್ನು ಸೇವೆ ಒದಗಿಸುವವರಿಗೆ (Service Provider) ನೀಡಬೇಕು. ಸೇವೆ ಒದಗಿಸುವವರು dealer ಗೆ ನೀಡುವ ಸೇವೆಗಳ ಪಟ್ಟಿ ಮತ್ತು ಆ ಸೇವೆಗಳಿಗೆ ಅನ್ವಯಿಸುವ ಶುಲ್ಕ ಅಥವಾ ದರಗಳನ್ನು (charges/rates) Annexure-I ನಲ್ಲಿ ನೀಡಲಾಗಿದೆ. Annexure-I ವ್ಯಾಪ್ತಿಯ ಹೊರಗಿನ ಯಾವುದೇ ಸೇವೆಗಳನ್ನು ಎರಡೂ ಪಕ್ಷಗಳು (Parties) ಪರಸ್ಪರ ಮಾತುಕತೆಯ ಮೂಲಕ ನಿಗದಿಪಡಿಸಬೇಕು.",
    "ಪಕ್ಷಗಳು ಒಂದಕ್ಕೊಂದು ತಿಳಿಸಿದ data ಮತ್ತು ಮಾಹಿತಿಯ ಗೌಪ್ಯತೆಯನ್ನು ಕಾಪಾಡಲು ಒಪ್ಪುತ್ತವೆ. ಇಂತಹ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು (Confidential Information) ಪಡೆಯುವ ಪಕ್ಷವು, ಅದನ್ನು ನೀಡಿದ ಪಕ್ಷದ (Disclosing Party) ಮುಂಚಿತ ಲಿಖಿತ ಒಪ್ಪಿಗೆ ಇಲ್ಲದೆ ಈ ಮಾಹಿತಿಯನ್ನು ಬಹಿರಂಗಪಡಿಸಬಾರದು.",
    "ಸೇವೆ ಒದಗಿಸುವವರು ಎಲ್ಲ ಸೇವೆಗಳನ್ನು dealer ಗೆ online ಮೂಲಕ ಮಾತ್ರ (Online services) ಒದಗಿಸಬೇಕು. ಆದರೆ, dealer ನ ತುರ್ತು ಕೋರಿಕೆಯ ಮೇರೆಗೆ, ಸಿಬ್ಬಂದಿ ಲಭ್ಯತೆ ಮತ್ತು dealer ನ ಸ್ಥಳಕ್ಕೆ ತಲುಪಲು ಸಾಧ್ಯವಿರುವುದಕ್ಕೆ ಒಳಪಟ್ಟು, ಸೇವೆ ಒದಗಿಸುವವರು ಸ್ಥಳದಲ್ಲಿ (onsite) ಸೇವೆಗಳನ್ನು ಒದಗಿಸಬೇಕು. dealer ನ ಸ್ಥಳಕ್ಕೆ ಬಂದು ಇಂತಹ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುವ ವೆಚ್ಚವನ್ನು ಎರಡೂ ಪಕ್ಷಗಳು ಪರಸ್ಪರ ಮಾತುಕತೆಯ ಮೂಲಕ ನಿಗದಿಪಡಿಸಬೇಕು.",
    "dealer ಗೆ ಸೇವೆ ಒದಗಿಸಲು ಬೇಕಾದ data, ಮಾಹಿತಿ ಮತ್ತು ದಾಖಲೆಗಳಿಗಾಗಿ ಸೇವೆ ಒದಗಿಸುವವರು ಸಂಪೂರ್ಣವಾಗಿ dealer ಮೇಲೆ ಅವಲಂಬಿತರಾಗಿದ್ದಾರೆ ಎಂದು dealer ಒಪ್ಪಿ ದೃಢೀಕರಿಸುತ್ತಾರೆ. ಇಂತಹ data, ಮಾಹಿತಿ ಮತ್ತು ದಾಖಲೆಗಳ ನೈಜತೆ ಮತ್ತು ನಿಖರತೆಯನ್ನು ಪರಿಶೀಲಿಸುವ ಯಾವುದೇ ವ್ಯವಸ್ಥೆ ಸೇವೆ ಒದಗಿಸುವವರ ಬಳಿ ಇಲ್ಲ ಎಂದೂ dealer ಒಪ್ಪಿ ದೃಢೀಕರಿಸುತ್ತಾರೆ; ಆದ್ದರಿಂದ dealer ಸೇವೆ ಒದಗಿಸುವವರಿಗೆ ನೀಡಿದ ತಪ್ಪಾದ ಅಥವಾ ಸರಿಯಲ್ಲದ data, ಮಾಹಿತಿ ಅಥವಾ ದಾಖಲೆಗಳ ಕಾರಣದಿಂದ ಸೇವೆಯಲ್ಲಿ ಉಂಟಾಗುವ ಯಾವುದೇ ಕೊರತೆಗೆ ಸೇವೆ ಒದಗಿಸುವವರು ಹೊಣೆಗಾರರಾಗುವುದಿಲ್ಲ.",
    "ಸೇವೆಗಳನ್ನು ಸೇವೆ ಒದಗಿಸುವವರು online ಆಗಿ ನೀಡುತ್ತಿರುವುದರಿಂದ, ಕಳಪೆ internet network, dealer ನ ಸಹಕಾರ ಸಿಗದಿರುವುದು, ಬಿಡಿಭಾಗಗಳು ಲಭ್ಯವಿಲ್ಲದಿರುವುದು, ಮತ್ತು ಪ್ರವಾಹ, ಮುಷ್ಕರ, lock down, ಭೂಕಂಪ, ಸರ್ಕಾರಿ ರಜೆಗಳು, ಗಲಭೆ ಮುಂತಾದ ನಿಯಂತ್ರಣ ಮೀರಿದ ಘಟನೆಗಳ (FORCE MAJEURE) ಕಾರಣದಿಂದ ಸೇವೆಯಲ್ಲಿ ಯಾವುದೇ ತಡ ಅಥವಾ ಕೊರತೆ ಉಂಟಾದರೆ, PESO/OMC/ಸರ್ಕಾರದ ನಿಯಮಗಳು ಮತ್ತು ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಪಾಲಿಸದಿರುವುದು, ತಡವಾಗಿ ಪಾಲಿಸುವುದು ಅಥವಾ ಪಾಲಿಸಲು ವಿಫಲವಾಗುವುದರಿಂದ dealer ಮೇಲೆ ವಿಧಿಸಬಹುದಾದ ದಂಡಕ್ಕೆ ಸೇವೆ ಒದಗಿಸುವವರು ಹೊಣೆಗಾರರಾಗುವುದಿಲ್ಲ ಎಂದು ಪಕ್ಷಗಳು ಒಪ್ಪಿವೆ.",
    "ಸೇವೆ ಒದಗಿಸುವವರು ನಿರ್ವಹಿಸುವ ಎಲ್ಲ ಸೇವೆಗಳು dealer ಗಾಗಿ ಮತ್ತು dealer ನ ಪರವಾಗಿ ಮಾಡುವಂಥವು, ಮತ್ತು ಸೇವೆ ಒದಗಿಸುವವರು ಸ್ವತಂತ್ರ ಸಲಹೆಗಾರರಾಗಿ (independent Consultant) ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಾರೆ ಎಂದು dealer ಒಪ್ಪಿ ದೃಢೀಕರಿಸುತ್ತಾರೆ. ಆದ್ದರಿಂದ PESO/OMC/ಸರ್ಕಾರದ ನಿಯಮಗಳು ಮತ್ತು ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ಪಾಲಿಸುವಲ್ಲಿ dealer ಮಾಡುವ ಯಾವುದೇ ಕ್ರಮ ಅಥವಾ ಲೋಪಕ್ಕೆ ಸೇವೆ ಒದಗಿಸುವವರು ಹೊಣೆಗಾರರಾಗುವುದಿಲ್ಲ.",
    "dealer ಎಲ್ಲ ಪಾವತಿಯನ್ನು ಸೇವೆ ಒದಗಿಸುವವರಿಗೆ bank transfer ಅಥವಾ UPI transfer ಮೂಲಕ, ಅಥವಾ ಎರಡೂ ಪಕ್ಷಗಳು ಒಪ್ಪಿದ ಬೇರೆ ಯಾವುದೇ ವಿಧಾನದಲ್ಲಿ ಮಾಡಬೇಕು. ಸೇವೆ ಒದಗಿಸುವವರು ಅನ್ವಯಿಸುವ GST ಶುಲ್ಕವನ್ನು ಸೇರಿಸಿ dealer ನ ಹೆಸರಿನಲ್ಲಿ invoice ನೀಡಬೇಕು. invoice ಪಡೆದ 10 ದಿನಗಳೊಳಗೆ ಪಾವತಿ ಮಾಡಬೇಕು. ಈ ಅವಧಿಯ ನಂತರದ ಯಾವುದೇ ತಡಕ್ಕೆ ವರ್ಷಕ್ಕೆ 18% ದರದಲ್ಲಿ ಬಡ್ಡಿ ವಿಧಿಸುವ ಹಕ್ಕು ಸೇವೆ ಒದಗಿಸುವವರಿಗೆ ಇರುತ್ತದೆ.",
    "OMC/PESO/ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರಗಳು ಕಾಲಕಾಲಕ್ಕೆ ಹೊರಡಿಸುವ ನಿಯಂತ್ರಕ ನಿಯಮಗಳು ಮತ್ತು ಶಾಸನಬದ್ಧ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು (regulatory provisions/statutory guidelines) ಪಾಲಿಸಲು dealer ವಿಫಲರಾದ ಕಾರಣ ಉಂಟಾಗಬಹುದಾದ ಎಲ್ಲ ಮೊಕದ್ದಮೆಗಳು, ಕಾನೂನು ಕ್ರಮಗಳು, ದಂಡಗಳು ಮತ್ತು ಹೊಣೆಗಾರಿಕೆಗಳಿಂದ ಸೇವೆ ಒದಗಿಸುವವರನ್ನು ರಕ್ಷಿಸಿ ಅವರ ನಷ್ಟವನ್ನು ಭರಿಸಲು (defend and indemnify) dealer ಒಪ್ಪುತ್ತಾರೆ.",
    "ಈ ಒಪ್ಪಂದ ಸಹಿ ಮಾಡಿದ ದಿನಾಂಕದಿಂದ 1 ವರ್ಷ ಮಾನ್ಯವಾಗಿರುತ್ತದೆ, ಮತ್ತು ಯಾವುದೇ ಪಕ್ಷ ಇನ್ನೊಂದು ಪಕ್ಷಕ್ಕೆ 30 ದಿನಗಳ ಮುಂಚಿತ ಲಿಖಿತ notice ನೀಡಿ ರದ್ದುಪಡಿಸದ ಹೊರತು, ಮುಂದೆಯೂ ಪ್ರತಿ ಬಾರಿ 1 (ಒಂದು) ವರ್ಷದ ಅವಧಿಗೆ ನವೀಕರಿಸಬಹುದು. ಆದರೆ invoice ನಲ್ಲಿ ನಿಗದಿಪಡಿಸಿದ ಅವಧಿ ಅಥವಾ ಗಡುವಿನೊಳಗೆ ಪಾವತಿ ಬಾರದಿದ್ದರೆ, ಸೇವೆ ಒದಗಿಸುವವರಿಗೆ ಈ ಒಪ್ಪಂದವನ್ನು ತಕ್ಷಣ ರದ್ದುಪಡಿಸುವ ಹಕ್ಕು ಇರುತ್ತದೆ.",
    "ಈ ಒಪ್ಪಂದದ ಅಡಿಯಲ್ಲಿ ಸೇವೆ ಒದಗಿಸುವವರು ನೀಡುವ ಸೇವೆಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಎಲ್ಲ ವಿವಾದಗಳನ್ನು ಆಲಿಸುವ ನ್ಯಾಯವ್ಯಾಪ್ತಿ ದೆಹಲಿಯ ನ್ಯಾಯಾಲಯಗಳಿಗೆ ಮಾತ್ರ ಇದೆ (exclusive jurisdiction) ಎಂದು ಪಕ್ಷಗಳು ಒಪ್ಪುತ್ತವೆ.",
  ],

  /* Kavach Shuruaat's own terms (ADR 0058). The English text is the binding one. */
  plannerTerms: [
    "Kavach Shuruaat ಬೆಲೆ ತಿಂಗಳಿಗೆ ₹199 ಜೊತೆಗೆ 18% GST (ಒಟ್ಟು ₹234.82). WhatsApp ಅಥವಾ SMS ನಲ್ಲಿ ಕಳುಹಿಸುವ link ನಿಂದ Razorpay ಮೂಲಕ autopay ಆಗಿ ಪಾವತಿಸಲಾಗುತ್ತದೆ. app ಒಳಗೆ ಯಾವುದೇ ಪಾವತಿ ಇಲ್ಲ.",
    "ಮೊದಲ ಪಾವತಿ ಆದಾಗ ಈ ಯೋಜನೆ ಆರಂಭವಾಗುತ್ತದೆ, ಮತ್ತು ರದ್ದು ಮಾಡುವವರೆಗೆ ಅಥವಾ autopay ನಿಲ್ಲುವವರೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ನವೀಕರಣವಾಗುತ್ತದೆ.",
    "ಇದನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ ರದ್ದು ಮಾಡಬಹುದು. ಈಗಾಗಲೇ ಪಾವತಿಸಿದ ತಿಂಗಳ ಕೊನೆಯವರೆಗೆ ಬಳಕೆ ಮುಂದುವರಿಯುತ್ತದೆ. ಆರಂಭವಾದ ತಿಂಗಳ ಹಣ ಮರುಪಾವತಿಯಾಗುವುದಿಲ್ಲ, ಮತ್ತು ಮೊದಲ ತಿಂಗಳ ಹಣ ವಾಪಸ್ ಕೂಡ ಇಲ್ಲ: Dealer's Kavach ನ ಮೊದಲ ತಿಂಗಳ ಹಣ ವಾಪಸ್ Kavach Shuruaat ಗೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.",
    "ಕಳುಹಿಸಿದ 7 ದಿನಗಳೊಳಗೆ ಪಾವತಿಯಾಗದ bill ಅನ್ನು ಮುಚ್ಚಲಾಗುತ್ತದೆ, ಮತ್ತು ಯೋಜನೆಯನ್ನು ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಲಾಗುತ್ತದೆ. ಪಾವತಿ ವಿವರಗಳನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ app ನ chat ನಲ್ಲಿ ಅಥವಾ ನಮ್ಮಿಂದ ಮತ್ತೆ ಕೇಳಬಹುದು, ಮತ್ತು ಅವು WhatsApp ಮತ್ತು SMS ನಲ್ಲಿ ಬರುತ್ತವೆ.",
    "ಉತ್ತರಗಳು ಅಧಿಕೃತ ದಾಖಲೆಗಳನ್ನು ಓದಿ ನೀಡುವ ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ. ಅವು ಕಾನೂನು ಸಲಹೆ ಅಲ್ಲ, ಅನುಮೋದನೆಯೂ ಅಲ್ಲ: ತೈಲ ಕಂಪನಿ, PESO, ಹೆದ್ದಾರಿ ಪ್ರಾಧಿಕಾರ ಮತ್ತು ಸಂಬಂಧಪಟ್ಟ ಇತರ ಕಚೇರಿಗಳು ನಿರ್ಧರಿಸುತ್ತವೆ.",
    "MDG Services ಯಾವುದೇ dealership, licence ಅಥವಾ ಅನುಮೋದನೆಯನ್ನು ಭರವಸೆ ನೀಡುವುದಿಲ್ಲ, ಮಾರುವುದಿಲ್ಲ, ಹಂಚಿಕೆ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಏರ್ಪಡಿಸುವುದಿಲ್ಲ.",
    "pump ತೆರೆದು ಖಾತೆ Dealer's Kavach ಗೆ ಬದಲಾದಾಗ, Kavach Shuruaat ಮತ್ತು ಅದರ autopay ನಿಲ್ಲುತ್ತವೆ, ಮತ್ತು ಅಂದಿನಿಂದ Dealer's Kavach ನ ಬೆಲೆ ಮತ್ತು ಷರತ್ತುಗಳು ಅನ್ವಯಿಸುತ್ತವೆ.",
    "mdgservices.in ನಲ್ಲಿ ಪ್ರಕಟಿಸಿರುವ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು ಹಾಗೂ ಮರುಪಾವತಿ ಮತ್ತು ರದ್ದತಿ ನೀತಿಯೂ ಅನ್ವಯಿಸುತ್ತವೆ.",
  ],
};
