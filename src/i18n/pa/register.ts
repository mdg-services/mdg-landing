import type { register as EN } from "../en/register";

/* The dealer enrolment page and the Terms & Conditions behind its checkbox, in Punjabi.

   Portal, document and product names (SDMS, SAP, Annexure-I, PESO, OMC, GST, UPI,
   Type A / Type B) stay in Latin letters, as on every screen and paper a dealer holds.

   The clauses are a courtesy translation: the agreement a dealer signs is the English
   one, so the modal says so and offers the English original. Where a legal term has no
   everyday Punjabi word, the English term is kept in brackets after the Punjabi. */
export const register: typeof EN = {
  pageTitle: "Dealer Kavach app ਲਓ · MDG Services",

  backToHome: "ਮੁੱਖ ਪੰਨੇ 'ਤੇ ਵਾਪਸ",

  eyebrow: "App ਲਓ",
  eyebrowDeva: undefined,
  heading: "Dealer Kavach app ਵਿੱਚ register ਕਰੋ।",
  intro:
    "App Store ਜਾਂ Google Play ਤੋਂ app download ਕਰੋ ਅਤੇ ਆਪਣੇ mobile number ਨਾਲ app ਦੇ ਅੰਦਰ ਹੀ register ਕਰੋ। ਪੂਰਾ ਹੁੰਦੇ ਹੀ ਤੁਹਾਡਾ sign in ਹੋ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਸੇਵਾਵਾਂ ਦੀ ਚੋਣ ਉੱਥੇ ਹੀ ਹੁੰਦੀ ਹੈ।",

  appLead: "ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਸਵਾਲ ਹੈ? ਸਾਨੂੰ toll-free call ਕਰੋ, ਸਵੇਰੇ 9 ਤੋਂ ਰਾਤ 9 ਵਜੇ ਤੱਕ, ਹਰ ਰੋਜ਼।",
  appLink: "ਸਾਨੂੰ call ਕਰੋ",
  appStoreAria: "App Store ਤੋਂ Dealer Kavach app download ਕਰੋ",
  playAria: "Google Play ਤੋਂ Dealer Kavach app ਲਓ",
  stepsHeading: "ਤਿੰਨ ਕਦਮ",
  steps: [
    { title: "App download ਕਰੋ", body: "iPhone 'ਤੇ App Store ਵਾਲਾ button ਦਬਾਓ, Android phone 'ਤੇ Google Play ਵਾਲਾ। App ਮੁਫ਼ਤ ਹੈ।" },
    { title: "App ਦੇ ਅੰਦਰ register ਕਰੋ", body: "ਆਪਣਾ ਨਾਮ, mobile number ਅਤੇ pump ਦਾ ਵੇਰਵਾ ਦਿਓ। ਇਸ website 'ਤੇ ਕੁਝ ਵੀ ਭਰਨ ਦੀ ਲੋੜ ਨਹੀਂ।" },
    { title: "ਆਪਣੀਆਂ ਸੇਵਾਵਾਂ ਚੁਣੋ", body: "ਜੋ ਚਾਹੀਦਾ ਹੈ ਉਹ ਚੁਣੋ। ਸਾਡੇ ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਡੀ ਕੀਮਤ ਦੀ ਲਿਖਤੀ ਤੌਰ 'ਤੇ ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।" },
  ],
  computerNote: "Computer 'ਤੇ ਹੋ? ਇਹ ਪੰਨਾ ਆਪਣੇ phone 'ਤੇ ਖੋਲ੍ਹੋ, ਜਾਂ ਆਪਣੇ phone ਦੇ store ਵਿੱਚ Dealer Kavach ਖੋਜੋ।",

  sectionAria: "ਨਾਮ ਦਰਜ ਕਰਵਾਉਣ ਦਾ form",
  formAria: "Dealer ਦਾ ਨਾਮ ਦਰਜ ਕਰਵਾਉਣਾ",
  requiredLead: "ਜਿਨ੍ਹਾਂ ਖ਼ਾਨਿਆਂ 'ਤੇ",
  requiredTail: "ਨਿਸ਼ਾਨ ਹੈ, ਉਹ ਜ਼ਰੂਰੀ ਹਨ।",

  fields: {
    name: { label: "ਤੁਹਾਡਾ ਨਾਮ", placeholder: "ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ" },
    mobile: { label: "ਤੁਹਾਡਾ mobile", placeholder: "ਤੁਹਾਡਾ mobile number" },
    email: { label: "ਤੁਹਾਡਾ email", placeholder: "ਆਪਣਾ email ਲਿਖੋ" },
    pumpName: { label: "Pump ਦਾ ਨਾਮ", placeholder: "ਤੁਹਾਡੇ pump ਦਾ ਨਾਮ" },
    sapCode: { label: "SAP code", placeholder: "ਤੁਹਾਡਾ SAP code" },
    password: {
      label: "Password ਚੁਣੋ",
      placeholder: "ਘੱਟੋ-ਘੱਟ 8 ਅੱਖਰ",
      hint: "Dealer Kavach app ਵਿੱਚ sign in ਤੁਹਾਡੇ mobile number ਅਤੇ ਇਸ password ਨਾਲ ਹੋਵੇਗਾ। MDG ਵਿੱਚ ਕੋਈ ਵੀ ਇਸ ਨੂੰ ਨਹੀਂ ਵੇਖ ਸਕਦਾ।",
    },
    passwordConfirm: { label: "Password ਦੁਬਾਰਾ ਲਿਖੋ", placeholder: "ਉਹੀ password ਇੱਕ ਵਾਰ ਫਿਰ" },
  },

  passwordShow: "ਦਿਖਾਓ",
  passwordHide: "ਲੁਕਾਓ",
  passwordShowAria: "Password ਦਿਖਾਓ",
  passwordHideAria: "Password ਲੁਕਾਓ",
  passwordShort: "ਘੱਟੋ-ਘੱਟ 8 ਅੱਖਰ ਵਰਤੋ।",
  passwordMismatch: "ਦੋਵੇਂ password ਇੱਕੋ ਜਿਹੇ ਨਹੀਂ ਹਨ।",

  siteTypeLegend: "Site ਦੀ ਕਿਸਮ",
  siteTypes: {
    "Type A": "Type A",
    "Type B": "Type B",
  },

  agreeLead: "ਮੈਂ",
  termsLink: "ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ",
  agreeTail:
    " ਪੜ੍ਹ ਲਈਆਂ ਹਨ ਅਤੇ ਇਹ ਮੈਨੂੰ ਮਨਜ਼ੂਰ ਹਨ। ਮੈਨੂੰ ਆਪਣੇ ਖਾਤੇ ਬਾਰੇ ਸੁਨੇਹੇ WhatsApp 'ਤੇ ਮਿਲਣੇ ਵੀ ਮਨਜ਼ੂਰ ਹਨ।",
  agreeAria: "ਮੈਨੂੰ ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ ਮਨਜ਼ੂਰ ਹਨ, ਅਤੇ ਖਾਤੇ ਬਾਰੇ ਸੁਨੇਹੇ WhatsApp 'ਤੇ ਮਿਲਣੇ ਵੀ ਮਨਜ਼ੂਰ ਹਨ",

  errorGeneric: "ਅਸੀਂ ਤੁਹਾਡੀ registration ਪੂਰੀ ਨਹੀਂ ਕਰ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ",
  errorBusy: "ਅਸੀਂ ਹੁਣੇ ਤੁਹਾਡੀ ਇੱਕ ਹੋਰ registration ਨਹੀਂ ਲੈ ਸਕਦੇ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ",
  errorCallLink: "ਸਾਨੂੰ ਹੁਣੇ call ਕਰੋ",
  errorEnd: "।",

  privacy: "ਅਸੀਂ ਤੁਹਾਡਾ ਵੇਰਵਾ ਕਦੇ ਕਿਸੇ ਨਾਲ ਸਾਂਝਾ ਨਹੀਂ ਕਰਾਂਗੇ।",
  submit: "ਭੇਜੋ",
  submitting: "ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ…",

  hours: "ਸਵੇਰੇ 9 ਤੋਂ ਰਾਤ 9 ਵਜੇ ਤੱਕ, ਹਰ ਰੋਜ਼",

  success: {
    ready: {
      badge: "ਖਾਤਾ ਤਿਆਰ",
      heading: "ਤੁਹਾਡਾ Dealer Kavach ਖਾਤਾ ਤਿਆਰ ਹੈ।",
      promise: "Dealer Kavach app ਲਓ ਅਤੇ ਆਪਣੇ mobile number ਅਤੇ ਇੱਥੇ ਚੁਣੇ password ਨਾਲ sign in ਕਰੋ।",
      next: "App ਦੀ chat ਵਿੱਚ ਅਗਲੇ ਕਦਮ ਦਿਖਾਏ ਜਾਂਦੇ ਹਨ, ਅਤੇ MDG ਦੀ team ਤੁਹਾਨੂੰ ਉੱਥੇ ਹੀ ਜਵਾਬ ਦਿੰਦੀ ਹੈ।",
    },
    existing: {
      badge: "ਪਹਿਲਾਂ ਹੀ register ਹੈ",
      heading: "ਇਸ mobile number 'ਤੇ Dealer Kavach ਖਾਤਾ ਪਹਿਲਾਂ ਹੀ ਹੈ।",
      promise: "ਇਸੇ number ਨਾਲ Dealer Kavach app ਵਿੱਚ sign in ਕਰੋ। Password ਯਾਦ ਨਹੀਂ? Sign in screen 'ਤੇ “Forgot your password?” ਦਬਾਓ।",
      next: "ਜੇ ਇਹ ਤੁਹਾਡਾ ਕੋਈ ਹੋਰ pump ਹੈ, ਤਾਂ MDG ਦੀ team ਉਸ ਨੂੰ ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚ ਜੋੜਨ ਲਈ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੇਗੀ।",
    },
    waiting: {
      badge: "Registration ਮਿਲ ਗਈ",
      heading: "ਧੰਨਵਾਦ। ਤੁਹਾਡੀ registration ਸਾਡੇ ਕੋਲ ਹੈ।",
      promise: "MDG ਦੀ team ਛੇਤੀ ਹੀ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੇਗੀ।",
      next: "ਖਾਤਾ ਤਿਆਰ ਹੁੰਦੇ ਹੀ ਤੁਹਾਨੂੰ WhatsApp 'ਤੇ ਸੁਨੇਹਾ ਮਿਲੇਗਾ। ਫਿਰ Dealer Kavach app ਵਿੱਚ ਆਪਣੇ mobile number ਅਤੇ ਇੱਥੇ ਚੁਣੇ password ਨਾਲ sign in ਕਰੋ।",
    },
    appButton: "Dealer Kavach app ਲਓ",
    bodyLead: "ਉਡੀਕ ਨਹੀਂ ਹੁੰਦੀ? ਸਾਡੀ line {hours} ਖੁੱਲ੍ਹੀ ਹੈ।",
    callLink: "ਸਾਨੂੰ ਸਿੱਧਾ call ਕਰੋ",
    bodyEnd: "।",
  },

  termsEyebrow: "ਸਮਝੌਤਾ",
  termsTitle: "ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ",
  close: "ਬੰਦ ਕਰੋ",
  agreeContinue: "ਮਨਜ਼ੂਰ ਹੈ, ਅੱਗੇ ਵਧੋ",

  annexureLead: "ਸੇਵਾਵਾਂ ਅਤੇ ਦਰਾਂ",
  annexureTail:
    " ਵਿੱਚ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ; ਇਸ ਤੋਂ ਬਾਹਰ ਦੀ ਹਰ ਚੀਜ਼ ਦੋਵੇਂ ਧਿਰਾਂ ਆਪਸ ਵਿੱਚ ਗੱਲਬਾਤ ਕਰਕੇ ਤੈਅ ਕਰਦੀਆਂ ਹਨ। ਦਸਤਖ਼ਤ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕੋਈ ਸਵਾਲ ਹੈ?",
  annexureCallLink: "ਸਾਨੂੰ call ਕਰੋ",
  annexureEnd: "।",

  /* showHindi is the key's name only: here it labels the Punjabi text. */
  bindingNotice:
    "ਇਹ ਪੰਜਾਬੀ ਅਨੁਵਾਦ ਸਿਰਫ਼ ਤੁਹਾਡੀ ਸਹੂਲਤ ਲਈ ਹੈ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਸਮਝ ਸਕੋ ਕਿ ਤੁਹਾਨੂੰ ਕੀ ਮਨਜ਼ੂਰ ਕਰਨਾ ਹੈ। ਕਾਨੂੰਨੀ ਤੌਰ 'ਤੇ ਅੰਗਰੇਜ਼ੀ ਲਿਖਤ ਹੀ ਲਾਗੂ ਹੁੰਦੀ ਹੈ।",
  showEnglish: "ਅੰਗਰੇਜ਼ੀ ਮੂਲ ਲਿਖਤ ਪੜ੍ਹੋ",
  showHindi: "ਪੰਜਾਬੀ ਵਿੱਚ ਪੜ੍ਹੋ",

  /* The ten clauses, in the same order as the English. */
  terms: [
    "Dealer ਨੂੰ ਆਪਸੀ ਸਹਿਮਤੀ ਮੁਤਾਬਕ ਸੇਵਾਵਾਂ ਕਰਨ ਲਈ ਆਪਣਾ User ID ਅਤੇ Password ਸੇਵਾ ਪ੍ਰਦਾਤਾ (Service Provider) ਨੂੰ ਦੇਣਾ ਹੋਵੇਗਾ। ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਵੱਲੋਂ Dealer ਨੂੰ ਦਿੱਤੀਆਂ ਜਾਣ ਵਾਲੀਆਂ ਸੇਵਾਵਾਂ ਦੀ ਸੂਚੀ ਅਤੇ ਉਨ੍ਹਾਂ ਸੇਵਾਵਾਂ ਦੀਆਂ ਫ਼ੀਸਾਂ/ਦਰਾਂ (charges/rates) Annexure-I ਵਿੱਚ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ। Annexure-I ਤੋਂ ਬਾਹਰ ਦੀ ਕਿਸੇ ਵੀ ਸੇਵਾ ਬਾਰੇ ਦੋਵੇਂ ਧਿਰਾਂ (Parties) ਆਪਸ ਵਿੱਚ ਗੱਲਬਾਤ ਕਰਕੇ ਤੈਅ ਕਰਨਗੀਆਂ।",
    "ਦੋਵੇਂ ਧਿਰਾਂ (Parties) ਇੱਕ-ਦੂਜੇ ਨੂੰ ਦੱਸੇ ਗਏ data/ਜਾਣਕਾਰੀ ਨੂੰ ਗੁਪਤ ਰੱਖਣ ਲਈ ਸਹਿਮਤ ਹਨ। ਅਜਿਹੀ ਗੁਪਤ ਜਾਣਕਾਰੀ (Confidential Information) ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਲੀ ਧਿਰ ਇਹ ਜਾਣਕਾਰੀ ਦੱਸਣ ਵਾਲੀ ਧਿਰ (Disclosing Party) ਦੀ ਪਹਿਲਾਂ ਦਿੱਤੀ ਲਿਖਤੀ ਸਹਿਮਤੀ ਤੋਂ ਬਿਨਾਂ ਕਿਸੇ ਨੂੰ ਨਹੀਂ ਦੱਸੇਗੀ।",
    "ਸੇਵਾ ਪ੍ਰਦਾਤਾ Dealer ਨੂੰ ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਸਿਰਫ਼ virtual ਤੌਰ 'ਤੇ (Online services) ਦੇਵੇਗਾ। ਪਰ Dealer ਦੀ ਜ਼ਰੂਰੀ request 'ਤੇ, ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਮੌਕੇ 'ਤੇ (onsite) ਵੀ ਸੇਵਾਵਾਂ ਦੇਵੇਗਾ, ਇਸ ਸ਼ਰਤ 'ਤੇ ਕਿ ਕਾਮੇ ਮਿਲ ਸਕਣ ਅਤੇ Dealer ਦੀ ਥਾਂ (Location) ਤੱਕ ਪਹੁੰਚਿਆ ਜਾ ਸਕੇ। Dealer ਦੀ ਥਾਂ 'ਤੇ ਜਾ ਕੇ ਅਜਿਹੀਆਂ ਸੇਵਾਵਾਂ ਦੇਣ ਦਾ ਖ਼ਰਚਾ ਦੋਵੇਂ ਧਿਰਾਂ ਆਪਸ ਵਿੱਚ ਗੱਲਬਾਤ ਕਰਕੇ ਤੈਅ ਕਰਨਗੀਆਂ।",
    "Dealer ਵੱਲੋਂ ਇਹ ਸਵੀਕਾਰ ਅਤੇ ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਕਿ Dealer ਨੂੰ ਸੇਵਾਵਾਂ ਦੇਣ ਲਈ ਲੋੜੀਂਦੇ data/ਜਾਣਕਾਰੀ/ਦਸਤਾਵੇਜ਼ਾਂ ਲਈ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਪੂਰੀ ਤਰ੍ਹਾਂ Dealer 'ਤੇ ਨਿਰਭਰ ਹੈ। Dealer ਵੱਲੋਂ ਇਹ ਵੀ ਸਵੀਕਾਰ ਅਤੇ ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਕਿ ਅਜਿਹੇ data/ਜਾਣਕਾਰੀ/ਦਸਤਾਵੇਜ਼ਾਂ ਦੇ ਸੱਚੇ ਜਾਂ ਸਹੀ ਹੋਣ ਦੀ ਜਾਂਚ ਕਰਨ ਦਾ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਕੋਲ ਕੋਈ ਤਰੀਕਾ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ Dealer ਵੱਲੋਂ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਨੂੰ ਦਿੱਤੇ ਗ਼ਲਤ ਜਾਂ ਸਹੀ ਨਾ ਹੋਣ ਵਾਲੇ data/ਜਾਣਕਾਰੀ/ਦਸਤਾਵੇਜ਼ਾਂ ਕਾਰਨ ਸੇਵਾਵਾਂ ਵਿੱਚ ਰਹੀ ਕਿਸੇ ਵੀ ਕਮੀ ਲਈ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਜ਼ਿੰਮੇਵਾਰ ਨਹੀਂ ਹੋਵੇਗਾ।",
    "ਦੋਵੇਂ ਧਿਰਾਂ ਵਿੱਚ ਸਹਿਮਤੀ ਹੈ ਕਿ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਵੱਲੋਂ ਸੇਵਾਵਾਂ virtual ਤੌਰ 'ਤੇ ਦਿੱਤੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ, ਇਸ ਲਈ ਮਾੜੇ internet network, Dealer ਵੱਲੋਂ ਸਹਿਯੋਗ ਨਾ ਦੇਣ, spare parts ਨਾ ਮਿਲਣ, ਅਤੇ ਕੁਦਰਤੀ ਆਫ਼ਤ (FORCE MAJEURE) ਵਰਗੀਆਂ ਹੋਰ ਘਟਨਾਵਾਂ, ਜਿਵੇਂ ਹੜ੍ਹ, ਹੜਤਾਲ, lockdown, ਭੂਚਾਲ, ਸਰਕਾਰੀ ਛੁੱਟੀਆਂ, ਦੰਗੇ ਆਦਿ, ਕਾਰਨ ਸੇਵਾਵਾਂ ਵਿੱਚ ਕੋਈ ਦੇਰੀ ਜਾਂ ਕਮੀ ਹੋਣ 'ਤੇ, PESO/OMC/ਸਰਕਾਰੀ ਨਿਯਮਾਂ/ਹਦਾਇਤਾਂ (regulations/guidelines) ਦੀ compliance ਨਾ ਹੋਣ, ਦੇਰੀ ਨਾਲ ਹੋਣ ਜਾਂ ਨਾ ਹੋ ਸਕਣ ਕਾਰਨ Dealer 'ਤੇ ਜੋ ਜੁਰਮਾਨਾ ਲੱਗ ਸਕਦਾ ਹੈ, ਉਸ ਲਈ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਜ਼ਿੰਮੇਵਾਰ ਨਹੀਂ ਹੋਵੇਗਾ।",
    "Dealer ਵੱਲੋਂ ਇਹ ਸਵੀਕਾਰ ਅਤੇ ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਕਿ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਜੋ ਵੀ ਸੇਵਾਵਾਂ ਕਰਦਾ ਹੈ, ਉਹ Dealer ਲਈ ਅਤੇ Dealer ਵੱਲੋਂ ਕਰਦਾ ਹੈ, ਅਤੇ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਇੱਕ ਸੁਤੰਤਰ ਸਲਾਹਕਾਰ (independent Consultant) ਵਜੋਂ ਕੰਮ ਕਰੇਗਾ, ਇਸ ਲਈ PESO/OMC/ਸਰਕਾਰੀ ਨਿਯਮਾਂ/ਹਦਾਇਤਾਂ (regulations/guidelines) ਮੁਤਾਬਕ ਚੱਲਣ ਵਿੱਚ Dealer ਦੇ ਕਿਸੇ ਵੀ ਕੰਮ ਜਾਂ ਕੁਤਾਹੀ ਲਈ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਜ਼ਿੰਮੇਵਾਰ ਨਹੀਂ ਹੋਵੇਗਾ।",
    "Dealer ਨੂੰ ਸਾਰਾ payment ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਨੂੰ ਬੈਂਕ transfer/UPI transfer ਰਾਹੀਂ, ਜਾਂ ਦੋਵੇਂ ਧਿਰਾਂ ਦੀ ਆਪਸੀ ਸਹਿਮਤੀ ਨਾਲ ਤੈਅ ਕਿਸੇ ਵੀ ਹੋਰ ਤਰੀਕੇ ਨਾਲ ਕਰਨਾ ਹੋਵੇਗਾ। ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਲਾਗੂ GST ਜੋੜ ਕੇ Dealer ਦੇ ਨਾਮ 'ਤੇ invoice ਬਣਾਏਗਾ। Payment invoice ਮਿਲਣ ਦੇ 10 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਕਰਨਾ ਹੋਵੇਗਾ। ਇਸ ਮਿਆਦ ਤੋਂ ਬਾਅਦ ਦੀ ਕਿਸੇ ਵੀ ਦੇਰੀ 'ਤੇ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਨੂੰ 18% ਸਾਲਾਨਾ ਦਰ ਨਾਲ ਵਿਆਜ ਲੈਣ ਦਾ ਹੱਕ ਹੋਵੇਗਾ।",
    "Dealer ਇਸ ਲਈ ਸਹਿਮਤ ਹੈ ਕਿ OMC/PESO/ਸਰਕਾਰੀ authorities ਵੱਲੋਂ ਸਮੇਂ-ਸਮੇਂ 'ਤੇ ਜਾਰੀ ਕੀਤੇ ਨਿਯਮਾਂ ਅਤੇ ਕਾਨੂੰਨੀ ਹਦਾਇਤਾਂ (regulatory provisions/statutory guidelines) ਮੁਤਾਬਕ ਨਾ ਚੱਲਣ ਕਾਰਨ ਪੈਦਾ ਹੋ ਸਕਣ ਵਾਲੇ ਸਾਰੇ ਮੁਕੱਦਮਿਆਂ, ਕਾਰਵਾਈਆਂ, ਜੁਰਮਾਨਿਆਂ ਅਤੇ ਜ਼ਿੰਮੇਵਾਰੀਆਂ ਤੋਂ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਨੂੰ ਬਚਾਏਗਾ ਅਤੇ ਉਸ ਦੇ ਨੁਕਸਾਨ ਦੀ ਭਰਪਾਈ ਕਰੇਗਾ (defend and indemnify)।",
    "ਇਹ ਸਮਝੌਤਾ ਦਸਤਖ਼ਤ ਦੀ ਤਾਰੀਖ਼ (Signing Date) ਤੋਂ 1 ਸਾਲ ਦੀ ਮਿਆਦ ਲਈ ਲਾਗੂ ਰਹੇਗਾ, ਅਤੇ ਅੱਗੇ ਵੀ ਹਰ ਵਾਰ 1 (One) ਸਾਲ ਦੀ ਅਗਲੀ ਮਿਆਦ ਲਈ renew ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ, ਜਦੋਂ ਤੱਕ ਕੋਈ ਧਿਰ ਦੂਜੀ ਧਿਰ ਨੂੰ 30 ਦਿਨ ਪਹਿਲਾਂ ਲਿਖਤੀ ਸੂਚਨਾ ਦੇ ਕੇ ਇਸ ਨੂੰ ਖ਼ਤਮ ਨਾ ਕਰ ਦੇਵੇ। ਪਰ invoice ਵਿੱਚ ਦੱਸੀ ਮਿਆਦ/ਸਮਾਂ-ਸੀਮਾ ਦੇ ਅੰਦਰ payment ਨਾ ਮਿਲਣ 'ਤੇ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਨੂੰ ਇਹ ਸਮਝੌਤਾ ਤੁਰੰਤ ਖ਼ਤਮ ਕਰਨ ਦਾ ਹੱਕ ਹੋਵੇਗਾ।",
    "ਦੋਵੇਂ ਧਿਰਾਂ ਸਹਿਮਤ ਹਨ ਕਿ ਇਸ ਸਮਝੌਤੇ ਅਧੀਨ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਵੱਲੋਂ ਦਿੱਤੀਆਂ ਸੇਵਾਵਾਂ ਨਾਲ ਜੁੜੇ ਸਾਰੇ ਵਿਵਾਦ ਸਿਰਫ਼ ਦਿੱਲੀ ਦੀਆਂ ਅਦਾਲਤਾਂ ਦੇ ਅਧਿਕਾਰ ਖੇਤਰ (exclusive jurisdiction) ਵਿੱਚ ਆਉਣਗੇ।",
  ],

  /* Kavach Shuruaat's own terms (ADR 0058 §6, §13.2, §13.3). The English text is the binding one. */
  plannerTerms: [
    "Kavach Shuruaat ਦੀ ਕੀਮਤ ਮਹੀਨੇ ਦੇ ₹199 ਅਤੇ ਉੱਪਰੋਂ 18% GST ਹੈ (ਕੁੱਲ ₹234.82), ਜੋ WhatsApp ਜਾਂ SMS 'ਤੇ ਭੇਜੇ link ਤੋਂ Razorpay ਰਾਹੀਂ autopay ਨਾਲ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। App ਦੇ ਅੰਦਰ ਕੋਈ payment ਨਹੀਂ ਹੁੰਦਾ।",
    "ਪਹਿਲਾ payment ਹੋਣ 'ਤੇ plan ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਹਰ ਮਹੀਨੇ renew ਹੁੰਦਾ ਰਹਿੰਦਾ ਹੈ, ਜਦੋਂ ਤੱਕ ਇਸ ਨੂੰ ਰੱਦ ਨਾ ਕੀਤਾ ਜਾਵੇ ਜਾਂ autopay ਬੰਦ ਨਾ ਹੋ ਜਾਵੇ।",
    "ਇਸ ਨੂੰ ਕਿਸੇ ਵੀ ਸਮੇਂ ਰੱਦ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਜਿਸ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਦਿੱਤੇ ਜਾ ਚੁੱਕੇ ਹਨ, ਉਸ ਦੇ ਅੰਤ ਤੱਕ ਵਰਤੋਂ ਜਾਰੀ ਰਹਿੰਦੀ ਹੈ। ਸ਼ੁਰੂ ਹੋ ਚੁੱਕੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਮੋੜੇ ਨਹੀਂ ਜਾਂਦੇ, ਅਤੇ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਵਾਪਸ ਕਰਨ ਦਾ ਵਾਅਦਾ ਵੀ ਨਹੀਂ ਹੈ: Dealer's Kavach ਦਾ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਵਾਪਸ ਕਰਨ ਦਾ ਵਾਅਦਾ Kavach Shuruaat 'ਤੇ ਲਾਗੂ ਨਹੀਂ ਹੁੰਦਾ।",
    "ਭੇਜੇ ਜਾਣ ਦੇ 7 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਜੋ bill ਭਰਿਆ ਨਹੀਂ ਜਾਂਦਾ, ਉਹ ਬੰਦ ਕਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ plan ਰੁਕਿਆ ਰਹਿੰਦਾ ਹੈ। Payment ਦਾ ਵੇਰਵਾ ਕਿਸੇ ਵੀ ਸਮੇਂ ਦੁਬਾਰਾ ਮੰਗਿਆ ਜਾ ਸਕਦਾ ਹੈ, app ਦੀ chat ਵਿੱਚ ਜਾਂ ਸਾਡੇ ਤੋਂ, ਅਤੇ ਉਹ WhatsApp ਅਤੇ SMS 'ਤੇ ਆਉਂਦਾ ਹੈ।",
    "ਜਵਾਬ ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ ਪੜ੍ਹ ਕੇ ਦਿੱਤੀ ਆਮ ਜਾਣਕਾਰੀ ਹਨ। ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹਨ, ਅਤੇ ਨਾ ਹੀ ਮਨਜ਼ੂਰੀ ਹਨ: ਫ਼ੈਸਲਾ ਤੇਲ ਕੰਪਨੀ, PESO, highway authority ਅਤੇ ਹੋਰ ਸਬੰਧਤ ਦਫ਼ਤਰ ਕਰਦੇ ਹਨ।",
    "MDG Services dealership, licence ਜਾਂ ਮਨਜ਼ੂਰੀ ਦਾ ਨਾ ਵਾਅਦਾ ਕਰਦੀ ਹੈ, ਨਾ ਇਨ੍ਹਾਂ ਨੂੰ ਵੇਚਦੀ ਹੈ, ਨਾ allot ਕਰਦੀ ਹੈ, ਅਤੇ ਨਾ ਹੀ ਇਨ੍ਹਾਂ ਦਾ ਪ੍ਰਬੰਧ ਕਰਦੀ ਹੈ।",
    "ਜਦੋਂ pump ਖੁੱਲ੍ਹ ਜਾਂਦਾ ਹੈ ਅਤੇ ਖਾਤਾ Dealer's Kavach 'ਤੇ ਬਦਲ ਜਾਂਦਾ ਹੈ, ਤਾਂ Kavach Shuruaat ਅਤੇ ਉਸ ਦਾ autopay ਬੰਦ ਹੋ ਜਾਂਦੇ ਹਨ, ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ Dealer's Kavach ਦੀ ਕੀਮਤ ਅਤੇ ਸ਼ਰਤਾਂ ਲਾਗੂ ਹੁੰਦੀਆਂ ਹਨ।",
    "mdgservices.in 'ਤੇ ਦਿੱਤੇ ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ, ਅਤੇ Refund ਅਤੇ ਰੱਦ ਕਰਨ ਦੀ ਨੀਤੀ ਵੀ ਲਾਗੂ ਹੁੰਦੇ ਹਨ।",
  ],
};
