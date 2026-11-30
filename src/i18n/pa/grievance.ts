import type { grievance as EN } from "../en/grievance";

/* The grievance page. Plain spoken Punjabi, the way the support desk talks to a
   dealer: "ਸ਼ਿਕਾਇਤ". Dealer Kavach and SAP keep their own spelling, as a dealer
   sees them on every screen and paper. */
export const grievance: typeof EN = {
  pageTitle: "ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ · MDG Services",

  backToHome: "ਮੁੱਖ ਪੰਨੇ 'ਤੇ ਵਾਪਸ",

  /* The English page prints its phrase, a dot, then the Devanagari word. Here
     the Punjabi word is the eyebrow itself and the gloss is dropped. */
  eyebrow: "ਸ਼ਿਕਾਇਤਾਂ",
  eyebrowDeva: undefined,
  heading: "ਕੁਝ ਗੜਬੜ ਹੋ ਗਈ? ਸਾਨੂੰ ਦੱਸੋ।",
  intro:
    "ਸਾਡੀ ਸੇਵਾ, Dealer Kavach app, billing ਜਾਂ payment, ਸਾਡੇ staff, ਜਾਂ ਤੁਹਾਡੇ data ਨੂੰ ਸੰਭਾਲਣ ਦੇ ਤਰੀਕੇ ਬਾਰੇ ਕੋਈ ਮੁਸ਼ਕਲ ਦੱਸੋ। ਲਿਖੋ ਕਿ ਕੀ ਹੋਇਆ। ਸਾਡੀ team ਦਾ ਕੋਈ ਇਨਸਾਨ ਇਸ ਨੂੰ ਵੇਖੇਗਾ ਅਤੇ ਤੁਹਾਨੂੰ ਜਵਾਬ ਦੇਵੇਗਾ।",
  metaDescription:
    "ਸਾਡੀ ਸੇਵਾ, Dealer Kavach app, billing, ਸਾਡੇ staff ਜਾਂ ਤੁਹਾਡੇ data ਨੂੰ ਸੰਭਾਲਣ ਦੇ ਤਰੀਕੇ ਬਾਰੇ ਕੋਈ ਮੁਸ਼ਕਲ ਦੱਸੋ। ਸਾਡੀ team ਦਾ ਕੋਈ ਇਨਸਾਨ ਵੇਖੇਗਾ ਅਤੇ ਜਵਾਬ ਦੇਵੇਗਾ।",
  callLead: "ਕਿਸੇ ਨਾਲ ਗੱਲ ਕਰਨੀ ਹੈ?",
  callLink: "ਸਾਨੂੰ call ਕਰੋ",
  callEnd: "।",

  sectionAria: "ਸ਼ਿਕਾਇਤ form",
  formAria: "ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ",
  /* The gold asterisk sits between these two halves. */
  requiredLead: "ਜਿਨ੍ਹਾਂ ਖ਼ਾਨਿਆਂ 'ਤੇ",
  requiredTail: "ਦਾ ਨਿਸ਼ਾਨ ਹੈ, ਉਹ ਭਰਨੇ ਜ਼ਰੂਰੀ ਹਨ।",

  fields: {
    name: { label: "ਤੁਹਾਡਾ ਨਾਮ", placeholder: "ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ" },
    mobile: { label: "ਤੁਹਾਡਾ mobile", placeholder: "ਆਪਣਾ mobile number" },
    email: {
      label: "ਤੁਹਾਡਾ email ਪਤਾ",
      placeholder: "ਆਪਣਾ email ਪਤਾ ਲਿਖੋ",
      hint: "ਤੁਹਾਡਾ ਸ਼ਿਕਾਇਤ number ਇਸੇ ਪਤੇ 'ਤੇ ਭੇਜਿਆ ਜਾਵੇਗਾ।",
    },
    outlet: {
      label: "pump ਦਾ ਨਾਮ ਜਾਂ SAP code",
      placeholder: "ਸਾਈਂ ਪੈਟਰੋਲੀਅਮਜ਼, ਲੁਧਿਆਣਾ",
      hint: "pump ਚਲਾਉਣ ਵਾਲਿਆਂ ਲਈ।",
    },
    message: {
      label: "ਕੀ ਹੋਇਆ",
      placeholder:
        "ਦੱਸੋ ਕੀ ਗੜਬੜ ਹੋਈ ਅਤੇ ਕਦੋਂ। ਜਿੰਨਾ ਵੱਧ ਲਿਖਿਆ ਜਾਵੇ, ਸਾਡੇ ਲਈ ਮਦਦ ਕਰਨੀ ਓਨੀ ਸੌਖੀ ਹੋਵੇਗੀ।",
    },
  },

  categoryLegend: "ਇਹ ਕਿਸ ਬਾਰੇ ਹੈ",
  /* The label only. The value sent to the API is the key and never changes. */
  categories: {
    service: "ਸਾਡੀ ਸੇਵਾ",
    app: "Dealer Kavach app",
    billing: "billing ਜਾਂ payment",
    staff: "ਸਾਡਾ staff",
    privacy: "privacy ਜਾਂ ਤੁਹਾਡਾ data",
    other: "ਕੁਝ ਹੋਰ",
  },

  messageCount: "{n} / {max}",
  messageShort: "ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹਾ ਹੋਰ ਲਿਖੋ, ਘੱਟੋ-ਘੱਟ 10 ਅੱਖਰ।",

  errorGeneric: "ਤੁਹਾਡੀ ਸ਼ਿਕਾਇਤ ਭੇਜੀ ਨਹੀਂ ਜਾ ਸਕੀ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  errorBusy: "ਅਸੀਂ ਇਸ ਵੇਲੇ ਤੁਹਾਡੀ ਇੱਕ ਹੋਰ ਸ਼ਿਕਾਇਤ ਨਹੀਂ ਲੈ ਸਕਦੇ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  errorCallLink: "ਜਾਂ ਹੁਣੇ ਸਾਨੂੰ call ਕਰੋ",
  errorEnd: "।",
  errorField: {
    email: "email ਪਤਾ ਠੀਕ ਨਹੀਂ ਲੱਗ ਰਿਹਾ। ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਵਾਰ ਵੇਖ ਲਓ।",
    mobile: "mobile number ਠੀਕ ਨਹੀਂ ਲੱਗ ਰਿਹਾ। ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਵਾਰ ਵੇਖ ਲਓ।",
    message: "ਕਿਰਪਾ ਕਰਕੇ “ਕੀ ਹੋਇਆ” ਵਾਲੇ ਖ਼ਾਨੇ ਵਿੱਚ ਜੋ ਲਿਖਿਆ ਹੈ, ਉਸ ਨੂੰ ਇੱਕ ਵਾਰ ਵੇਖ ਲਓ।",
  },

  privacy: "ਤੁਹਾਡਾ ਵੇਰਵਾ ਅਸੀਂ ਸਿਰਫ਼ ਇਸ ਸ਼ਿਕਾਇਤ ਨੂੰ ਵੇਖਣ ਅਤੇ ਤੁਹਾਨੂੰ ਜਵਾਬ ਦੇਣ ਲਈ ਵਰਤਦੇ ਹਾਂ।",
  submit: "ਸ਼ਿਕਾਇਤ ਭੇਜੋ",
  submitting: "ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ…",

  success: {
    badge: "ਸ਼ਿਕਾਇਤ ਮਿਲ ਗਈ",
    heading: "ਧੰਨਵਾਦ। ਤੁਹਾਡੀ ਸ਼ਿਕਾਇਤ ਸਾਡੇ ਕੋਲ ਪਹੁੰਚ ਗਈ ਹੈ।",
    numberLabel: "ਤੁਹਾਡਾ ਸ਼ਿਕਾਇਤ number",
    emailed: "ਅਸੀਂ ਤੁਹਾਡਾ ਸ਼ਿਕਾਇਤ number {email} 'ਤੇ email ਕਰ ਦਿੱਤਾ ਹੈ। ਜੇ ਨਾ ਦਿਸੇ, ਤਾਂ spam folder ਵੇਖ ਲਓ।",
    notEmailed: "ਕਿਰਪਾ ਕਰਕੇ ਇਹ number ਕਿਤੇ ਲਿਖ ਲਓ। ਜੇ {email} 'ਤੇ ਕੋਈ email ਨਾ ਪਹੁੰਚੇ, ਤਾਂ ਤੁਹਾਨੂੰ ਬੱਸ ਇਹੀ number ਚਾਹੀਦਾ ਹੈ।",
    keep: "ਇਸ ਬਾਰੇ ਜਦੋਂ ਵੀ call ਕਰੋ ਜਾਂ ਲਿਖੋ, ਸਾਨੂੰ ਇਹ number ਦੱਸ ਦਿਓ।",
    bodyLead: "ਸਾਡੀ team ਦਾ ਕੋਈ ਇਨਸਾਨ ਇਸ ਨੂੰ ਵੇਖੇਗਾ ਅਤੇ ਤੁਹਾਨੂੰ ਜਵਾਬ ਦੇਵੇਗਾ। ਛੇਤੀ ਜਵਾਬ ਚਾਹੀਦਾ ਹੈ?",
    callLink: "ਸਾਨੂੰ ਸਿੱਧਾ call ਕਰੋ",
    bodyEnd: "।",
  },
};
