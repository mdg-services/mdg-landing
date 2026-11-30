import type { grievance as EN } from "../en/grievance";

/* The grievance page, in plain Gujarati as a support person speaks to a dealer. Dealer Kavach and
   SAP keep their own spelling. The API key of each category never changes with the language. */
export const grievance: typeof EN = {
  pageTitle: "ફરિયાદ નોંધાવો · MDG Services",

  backToHome: "મુખ્ય પાના પર પાછા જાઓ",

  /* The English page shows a phrase, a dot, then the Devanagari word. Here the Gujarati word
     stands alone, so the Devanagari line is left out (and its dot with it). */
  eyebrow: "ફરિયાદ",
  eyebrowDeva: undefined,
  heading: "કંઈક ગરબડ થઈ? અમને જણાવો.",
  intro:
    "અમારી સેવા, Dealer Kavach app, bill કે payment, અમારા staff, અથવા તમારી માહિતી અમે કેવી રીતે સંભાળીએ છીએ તે અંગે સમસ્યા નોંધાવો. શું થયું તે લખો. અમારી ટીમનો કોઈ માણસ તે તપાસશે અને તમને જવાબ આપશે.",
  metaDescription:
    "અમારી સેવા, Dealer Kavach app, bill, અમારા staff કે તમારી માહિતી સંભાળવા અંગે સમસ્યા નોંધાવો. અમારી ટીમમાંથી કોઈ તપાસશે અને જવાબ આપશે.",
  callLead: "કોઈની સાથે વાત કરવી છે?",
  callLink: "અમને ફોન કરો",
  callEnd: ".",

  sectionAria: "ફરિયાદ form",
  formAria: "ફરિયાદ નોંધાવો",
  /* The gold asterisk sits between these two halves: "જે ખાનામાં * નિશાની છે, તે જરૂરી છે." */
  requiredLead: "જે ખાનામાં",
  requiredTail: "નિશાની છે, તે જરૂરી છે.",

  fields: {
    name: { label: "તમારું નામ", placeholder: "રમેશ કુમાર" },
    mobile: { label: "તમારો મોબાઇલ", placeholder: "તમારો મોબાઇલ નંબર" },
    email: {
      label: "તમારો email",
      placeholder: "તમારો email લખો",
      hint: "તમારી ફરિયાદનો નંબર આ email સરનામે મોકલવામાં આવશે.",
    },
    outlet: {
      label: "pump નું નામ અથવા SAP code",
      placeholder: "સાઈ પેટ્રોલિયમ્સ, અલીગઢ",
      hint: "જો તમે pump ચલાવતા હો.",
    },
    message: {
      label: "શું થયું",
      placeholder:
        "શું ગરબડ થઈ અને ક્યારે, તે જણાવો. તમે જેટલું વધુ લખશો, અમારા માટે મદદ કરવી એટલી સહેલી થશે.",
    },
  },

  categoryLegend: "કયા વિશે છે",
  categories: {
    service: "અમારી સેવા",
    app: "Dealer Kavach app",
    billing: "bill કે payment",
    staff: "અમારા staff",
    privacy: "ગોપનીયતા કે તમારી માહિતી",
    other: "બીજું કંઈક",
  },

  messageCount: "{n} / {max}",
  messageShort: "કૃપા કરીને થોડું વધુ લખો, ઓછામાં ઓછા 10 અક્ષર.",

  errorGeneric: "તમારી ફરિયાદ મોકલી શકાઈ નથી. કૃપા કરીને ફરી પ્રયત્ન કરો.",
  errorBusy: "હમણાં અમે તમારી બીજી ફરિયાદ લઈ શકતા નથી. કૃપા કરીને પછીથી ફરી પ્રયત્ન કરો.",
  errorCallLink: "અથવા હમણાં જ ફોન કરો",
  errorEnd: ".",
  errorField: {
    email: "email સરનામું બરાબર લાગતું નથી. કૃપા કરીને તપાસી લો.",
    mobile: "મોબાઇલ નંબર બરાબર લાગતો નથી. કૃપા કરીને તપાસી લો.",
    message: "“શું થયું” ખાનામાં તમે જે લખ્યું છે તે કૃપા કરીને તપાસી લો.",
  },

  privacy: "તમારી વિગતો અમે ફક્ત આની તપાસ કરવા અને તમને જવાબ આપવા માટે વાપરીએ છીએ.",
  submit: "ફરિયાદ મોકલો",
  submitting: "મોકલાય છે…",

  success: {
    badge: "ફરિયાદ મળી ગઈ",
    heading: "આભાર. તમારી ફરિયાદ અમને મળી ગઈ છે.",
    numberLabel: "તમારી ફરિયાદનો નંબર",
    emailed:
      "તમારી ફરિયાદનો નંબર અમે {email} પર email કર્યો છે. જો તમને દેખાય નહીં, તો spam folder તપાસી લો.",
    notEmailed: "કૃપા કરીને આ નંબર નોંધી લો. જો {email} પર કોઈ email ન પહોંચે, તો તમારે ફક્ત આ નંબરની જરૂર છે.",
    keep: "આ વિશે જ્યારે પણ ફોન કરો કે લખો, ત્યારે અમને આ નંબર આપો.",
    bodyLead: "અમારી ટીમનો કોઈ માણસ તે તપાસશે અને તમને જવાબ આપશે. રાહ જોઈ શકતા નથી?",
    callLink: "અમને સીધો ફોન કરો",
    bodyEnd: ".",
  },
};
