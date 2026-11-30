import type { register as EN } from "../en/register";

/* The dealer sign-up page and the Terms & Conditions behind its checkbox, in Malayalam.

   Portal, document and product names (SDMS, SAP, Annexure-I, PESO, OMC, GST,
   UPI, Type A / Type B) stay in Latin letters, as on the Hindi page.

   The clauses below are a courtesy translation. The agreement a dealer signs
   is the English one, so the modal says so and offers the English original;
   where a legal term has no everyday Malayalam word, the English term is kept
   in brackets after the Malayalam. */
export const register: typeof EN = {
  pageTitle: "Dealer Kavach app download ചെയ്യുക · MDG Services",

  backToHome: "home-ലേക്ക് മടങ്ങുക",

  eyebrow: "app download ചെയ്യുക",
  eyebrowDeva: undefined,
  heading: "Dealer Kavach app-ൽ register ചെയ്യുക.",
  intro:
    "App Store-ൽ നിന്നോ Google Play-യിൽ നിന്നോ app download ചെയ്ത്, നിങ്ങളുടെ mobile number ഉപയോഗിച്ച് അതിനുള്ളിൽ തന്നെ register ചെയ്യുക. പൂർത്തിയാക്കുന്ന നിമിഷം തന്നെ നിങ്ങൾ sign in ആകും, നിങ്ങളുടെ സേവനങ്ങൾ അവിടെ തന്നെ തിരഞ്ഞെടുക്കാം.",

  appLead: "തുടങ്ങുംമുമ്പ് എന്തെങ്കിലും ചോദ്യമുണ്ടോ? toll-free number-ൽ ഞങ്ങളെ വിളിക്കൂ, രാവിലെ 9 മുതൽ രാത്രി 9 വരെ, എല്ലാ ദിവസവും.",
  appLink: "ഞങ്ങളെ വിളിക്കൂ",
  appStoreAria: "App Store-ൽ നിന്ന് Dealer Kavach app download ചെയ്യുക",
  playAria: "Google Play-യിൽ നിന്ന് Dealer Kavach app download ചെയ്യുക",
  stepsHeading: "മൂന്ന് ഘട്ടങ്ങൾ",
  steps: [
    { title: "app download ചെയ്യുക", body: "iPhone-ൽ App Store button അമർത്തുക; Android phone-ൽ Google Play അമർത്തുക. app സൗജന്യമാണ്." },
    { title: "അതിനുള്ളിൽ register ചെയ്യുക", body: "നിങ്ങളുടെ പേര്, mobile number, pump-ന്റെ വിവരങ്ങൾ എന്നിവ നൽകുക. ഈ website-ൽ ഒന്നും പൂരിപ്പിക്കേണ്ടതില്ല." },
    { title: "നിങ്ങളുടെ സേവനങ്ങൾ തിരഞ്ഞെടുക്കുക", body: "ആവശ്യമുള്ളത് തിരഞ്ഞെടുക്കുക. ഞങ്ങൾ തുടങ്ങുംമുമ്പ് നിങ്ങളുടെ വില രേഖാമൂലം സ്ഥിരീകരിക്കും." },
  ],
  computerNote: "computer ആണോ ഉപയോഗിക്കുന്നത്? ഈ page നിങ്ങളുടെ phone-ൽ തുറക്കുക, അല്ലെങ്കിൽ അവിടത്തെ store-ൽ Dealer Kavach തിരയുക.",

  sectionAria: "ചേരാനുള്ള form",
  formAria: "dealer register ചെയ്യൽ",
  requiredLead: "ഈ അടയാളം",
  requiredTail: "ഉള്ള ഭാഗങ്ങൾ നിർബന്ധമാണ്.",

  fields: {
    name: { label: "നിങ്ങളുടെ പേര്", placeholder: "രമേഷ് കുമാർ" },
    mobile: { label: "നിങ്ങളുടെ mobile", placeholder: "നിങ്ങളുടെ mobile number" },
    email: { label: "നിങ്ങളുടെ email", placeholder: "നിങ്ങളുടെ email എഴുതുക" },
    pumpName: { label: "Pump-ന്റെ പേര്", placeholder: "നിങ്ങളുടെ pump-ന്റെ പേര്" },
    sapCode: { label: "SAP code", placeholder: "നിങ്ങളുടെ SAP code" },
    password: {
      label: "password തിരഞ്ഞെടുക്കുക",
      placeholder: "കുറഞ്ഞത് 8 അക്ഷരം",
      hint: "mobile number, ഈ password എന്നിവ ഉപയോഗിച്ച് നിങ്ങൾ Dealer Kavach app-ൽ sign in ചെയ്യും. MDG-യിൽ ആർക്കും ഇത് കാണാൻ കഴിയില്ല.",
    },
    passwordConfirm: { label: "password വീണ്ടും എഴുതുക", placeholder: "അതേ password വീണ്ടും" },
  },

  passwordShow: "കാണിക്കുക",
  passwordHide: "മറയ്ക്കുക",
  passwordShowAria: "password കാണിക്കുക",
  passwordHideAria: "password മറയ്ക്കുക",
  passwordShort: "കുറഞ്ഞത് 8 അക്ഷരം ഉപയോഗിക്കുക.",
  passwordMismatch: "ഈ രണ്ട് password-ഉം ഒരുപോലെയല്ല.",

  siteTypeLegend: "Site type",
  siteTypes: {
    "Type A": "Type A",
    "Type B": "Type B",
  },

  agreeLead: "ഞാൻ",
  termsLink: "നിബന്ധനകളും വ്യവസ്ഥകളും",
  agreeTail: " വായിച്ച് സമ്മതിക്കുന്നു; എന്റെ account സംബന്ധിച്ച സന്ദേശങ്ങൾ WhatsApp-ൽ ലഭിക്കുന്നതിനും ഞാൻ സമ്മതിക്കുന്നു.",
  agreeAria: "ഞാൻ നിബന്ധനകളും വ്യവസ്ഥകളും സമ്മതിക്കുന്നു, എന്റെ account സംബന്ധിച്ച സന്ദേശങ്ങൾ WhatsApp-ൽ ലഭിക്കുന്നതിനും സമ്മതിക്കുന്നു",

  errorGeneric: "നിങ്ങളുടെ registration പൂർത്തിയാക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ",
  errorBusy: "ഇപ്പോൾ നിങ്ങളിൽ നിന്ന് മറ്റൊരു registration സ്വീകരിക്കാൻ ഞങ്ങൾക്ക് കഴിയില്ല. ദയവായി പിന്നീട് വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ",
  errorCallLink: "ഇപ്പോൾ ഞങ്ങളെ വിളിക്കുക",
  errorEnd: ".",

  privacy: "നിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങൾ ഒരിക്കലും മറ്റാരുമായും പങ്കിടില്ല.",
  submit: "അയയ്ക്കുക",
  submitting: "അയയ്ക്കുന്നു…",

  hours: "രാവിലെ 9 മുതൽ രാത്രി 9 വരെ, എല്ലാ ദിവസവും",

  success: {
    ready: {
      badge: "account തയ്യാർ",
      heading: "നിങ്ങളുടെ Dealer Kavach account തയ്യാറായി.",
      promise: "Dealer Kavach app എടുത്ത്, mobile number, ഇവിടെ തിരഞ്ഞെടുത്ത password എന്നിവ ഉപയോഗിച്ച് sign in ചെയ്യുക.",
      next: "അടുത്ത ഘട്ടങ്ങൾ app-ലെ chat കാണിക്കും; അവിടെ MDG team മറുപടി നൽകും.",
    },
    existing: {
      badge: "നേരത്തേ register ചെയ്തു",
      heading: "ഈ mobile number-ന് നേരത്തേ Dealer Kavach account ഉണ്ട്.",
      promise: "ഇതുപയോഗിച്ച് Dealer Kavach app-ൽ sign in ചെയ്യുക. password മറന്നുപോയോ? sign-in screen-ൽ “Forgot your password?” അമർത്തുക.",
      next: "ഇത് നിങ്ങളുടെ മറ്റൊരു pump ആണെങ്കിൽ, അത് നിങ്ങളുടെ account-ൽ ചേർക്കാൻ MDG team നിങ്ങളെ ബന്ധപ്പെടും.",
    },
    waiting: {
      badge: "registration ലഭിച്ചു",
      heading: "നന്ദി. നിങ്ങളുടെ registration ഞങ്ങളുടെ പക്കലുണ്ട്.",
      promise: "MDG team വൈകാതെ നിങ്ങളെ ബന്ധപ്പെടും.",
      next: "account തയ്യാറാകുമ്പോൾ നിങ്ങൾക്ക് WhatsApp വഴി ഒരു സന്ദേശം ലഭിക്കും. തുടർന്ന് mobile number, ഇവിടെ തിരഞ്ഞെടുത്ത password എന്നിവ ഉപയോഗിച്ച് Dealer Kavach app-ൽ sign in ചെയ്യുക.",
    },
    appButton: "Dealer Kavach app download ചെയ്യുക",
    bodyLead: "കാത്തിരിക്കാൻ കഴിയില്ലേ? ഞങ്ങളുടെ phone line {hours} തുറന്നിരിക്കും.",
    callLink: "ഞങ്ങളെ നേരിട്ട് വിളിക്കുക",
    bodyEnd: ".",
  },

  termsEyebrow: "കരാർ",
  termsTitle: "നിബന്ധനകളും വ്യവസ്ഥകളും",
  close: "അടയ്ക്കുക",
  agreeContinue: "ഞാൻ സമ്മതിക്കുന്നു, തുടരുക",

  annexureLead: "സേവനങ്ങളും നിരക്കുകളും",
  annexureTail: " എന്ന രേഖയിൽ നൽകിയിരിക്കുന്നു; അതിന് പുറത്തുള്ളത് ഇരു കക്ഷികളും തമ്മിൽ ചർച്ച ചെയ്ത് തീരുമാനിക്കും. ഒപ്പിടുംമുമ്പ് ചോദ്യങ്ങളുണ്ടോ?",
  annexureCallLink: "ഞങ്ങളെ വിളിക്കൂ",
  annexureEnd: ".",

  /* showHindi is the key's name only; here it labels the Malayalam text. */
  bindingNotice: "ഈ മലയാളം പരിഭാഷ നിങ്ങളുടെ സൗകര്യത്തിന് മാത്രമാണ്. നിയമപരമായി ഇംഗ്ലീഷ് പാഠമാണ് ബാധകം.",
  showEnglish: "ഇംഗ്ലീഷ് മൂലം വായിക്കുക",
  showHindi: "മലയാളത്തിൽ വായിക്കുക",

  /* The ten clauses, in the same order as the English. */
  terms: [
    "പരസ്പരം സമ്മതിച്ചതുപോലെ, സേവനങ്ങൾ നിർവഹിക്കുന്നതിനായി dealer, User ID, Password എന്നിവ സേവനദാതാവിന് (Service Provider) പങ്കിടണം. dealer-ക്ക് സേവനദാതാവ് നൽകുന്ന സേവനങ്ങളുടെ പട്ടികയും അവയ്ക്കുള്ള charges/rates-ഉം Annexure-I രേഖയിൽ നൽകിയിട്ടുണ്ട്. Annexure-I രേഖയുടെ പരിധിക്ക് പുറത്തുള്ള ഏതൊരു സേവനവും കക്ഷികൾ (Parties) പരസ്പരം ചർച്ച ചെയ്ത് തീരുമാനിക്കണം.",
    "പരസ്പരം കൈമാറുന്ന വിവരങ്ങളുടെ രഹസ്യസ്വഭാവം കാത്തുസൂക്ഷിക്കാൻ കക്ഷികൾ സമ്മതിക്കുന്നു. അത്തരം രഹസ്യവിവരങ്ങൾ (Confidential Information) ലഭിക്കുന്ന കക്ഷി, അത് നൽകുന്ന കക്ഷിയുടെ (Disclosing Party) മുൻകൂർ രേഖാമൂലമുള്ള അനുമതി ഇല്ലാതെ ഈ വിവരങ്ങൾ വെളിപ്പെടുത്തരുത്.",
    "സേവനദാതാവ് എല്ലാ സേവനങ്ങളും online ആയി മാത്രം (Online services) dealer-ക്ക് നൽകും. എന്നാൽ dealer അടിയന്തരമായി request ചെയ്താൽ, ജീവനക്കാരുടെ ലഭ്യതയ്ക്കും dealer ഉള്ള സ്ഥലത്ത് (Location) എത്താനുള്ള സൗകര്യത്തിനും വിധേയമായി, സേവനദാതാവ് സ്ഥലത്തെത്തിയും (onsite) സേവനങ്ങൾ നൽകും. അത്തരം സേവനങ്ങൾ dealer ഉള്ള സ്ഥലത്ത് നേരിട്ട് നൽകുന്നതിനുള്ള ചെലവ് കക്ഷികൾ പരസ്പരം ചർച്ച ചെയ്ത് തീരുമാനിക്കണം.",
    "dealer-ക്ക് സേവനങ്ങൾ നൽകാൻ ആവശ്യമായ വിവരങ്ങൾക്കും രേഖകൾക്കും സേവനദാതാവ് പൂർണമായും dealer-നെ ആശ്രയിക്കുന്നു എന്ന് dealer സമ്മതിക്കുകയും സ്ഥിരീകരിക്കുകയും ചെയ്യുന്നു. അത്തരം വിവരങ്ങളുടെയും രേഖകളുടെയും ആധികാരികതയും കൃത്യതയും പരിശോധിക്കാൻ സേവനദാതാവിന് ഒരു സംവിധാനവുമില്ലെന്നും dealer സമ്മതിക്കുകയും സ്ഥിരീകരിക്കുകയും ചെയ്യുന്നു; അതിനാൽ dealer സേവനദാതാവിന് നൽകിയ തെറ്റായ വിവരങ്ങളോ രേഖകളോ മൂലം സേവനങ്ങളിൽ ഉണ്ടാകുന്ന ഏതൊരു കുറവിനും സേവനദാതാവ് ഉത്തരവാദിയായിരിക്കില്ല.",
    "സേവനങ്ങൾ സേവനദാതാവ് ദൂരെ നിന്ന് (virtually) നൽകുന്നതിനാൽ, മോശം internet network, dealer-ന്റെ സഹകരണമില്ലായ്മ, spare parts ലഭ്യമല്ലാത്തത്, വെള്ളപ്പൊക്കം, പണിമുടക്ക്, അടച്ചിടൽ (Lock down), ഭൂകമ്പം, സർക്കാർ അവധി ദിവസങ്ങൾ, കലാപം തുടങ്ങിയ FORCE MAJEURE സംഭവങ്ങൾ എന്നിവ കാരണം സേവനങ്ങൾ വൈകുകയോ കുറവുണ്ടാകുകയോ ചെയ്താൽ, PESO/OMC/സർക്കാർ ചട്ടങ്ങളോ മാർഗനിർദേശങ്ങളോ പാലിക്കാത്തതിനോ വൈകി പാലിച്ചതിനോ dealer-ക്ക് മേൽ ചുമത്തപ്പെട്ടേക്കാവുന്ന പിഴയ്ക്ക് സേവനദാതാവിന് ബാധ്യതയുണ്ടായിരിക്കില്ല എന്ന് കക്ഷികൾ സമ്മതിക്കുന്നു.",
    "സേവനദാതാവ് നിർവഹിക്കുന്ന എല്ലാ സേവനങ്ങളും dealer-ന് വേണ്ടിയും ആ കക്ഷിയുടെ പേരിലുമാണെന്നും, സേവനദാതാവ് ഒരു സ്വതന്ത്ര ഉപദേഷ്ടാവായി (independent Consultant) പ്രവർത്തിക്കുമെന്നും dealer സമ്മതിക്കുകയും സ്ഥിരീകരിക്കുകയും ചെയ്യുന്നു; അതിനാൽ PESO/OMC/സർക്കാർ ചട്ടങ്ങളും മാർഗനിർദേശങ്ങളും dealer പാലിക്കാതിരിക്കുന്നതിനോ പാലിക്കുന്നതിൽ വീഴ്ച വരുത്തുന്നതിനോ സേവനദാതാവ് ഉത്തരവാദിയായിരിക്കില്ല.",
    "dealer എല്ലാ പണവും Bank Transfer/UPI Transfer വഴിയോ കക്ഷികൾ പരസ്പരം സമ്മതിക്കുന്ന മറ്റേതെങ്കിലും രീതിയിലോ സേവനദാതാവിന് അടയ്ക്കണം. ബാധകമായ GST ചേർത്ത് dealer-ന്റെ പേരിൽ സേവനദാതാവ് invoice തയ്യാറാക്കും. invoice ലഭിച്ച് 10 ദിവസത്തിനുള്ളിൽ പണം അടയ്ക്കണം. ഈ കാലയളവിന് ശേഷമുള്ള ഏതൊരു വൈകലിനും പ്രതിവർഷം 18% നിരക്കിൽ പലിശ ഈടാക്കാൻ സേവനദാതാവിന് അവകാശമുണ്ടായിരിക്കും.",
    "OMC/PESO/സർക്കാർ authority-കൾ കാലാകാലങ്ങളിൽ വിജ്ഞാപനം ചെയ്യുന്ന നിയന്ത്രണ വ്യവസ്ഥകളും നിയമപരമായ മാർഗനിർദേശങ്ങളും dealer പാലിക്കാത്തതിനാൽ ഉണ്ടായേക്കാവുന്ന എല്ലാ കേസുകൾ, നടപടികൾ, പിഴകൾ, ബാധ്യതകൾ എന്നിവയിൽ നിന്നും സേവനദാതാവിനെ സംരക്ഷിക്കാനും നഷ്ടപരിഹാരം നൽകി ബാധ്യതയിൽ നിന്ന് ഒഴിവാക്കാനും (defend and indemnify) dealer സമ്മതിക്കുന്നു.",
    "ഈ കരാർ ഒപ്പിട്ട തീയതി (Signing Date) മുതൽ 1 വർഷത്തേക്ക് സാധുവായിരിക്കും; കൂടാതെ 1 (One) വർഷം വീതമുള്ള തുടർകാലയളവുകളിലേക്ക് പുതുക്കാവുന്നതുമാണ്, ഒരു കക്ഷി മറ്റേ കക്ഷിക്ക് 30 ദിവസത്തെ മുൻകൂർ രേഖാമൂലമുള്ള അറിയിപ്പ് നൽകി ഇത് അവസാനിപ്പിക്കുന്നില്ലെങ്കിൽ. എന്നാൽ invoice-ൽ പറഞ്ഞിട്ടുള്ള കാലയളവിനുള്ളിൽ പണം ലഭിച്ചില്ലെങ്കിൽ, ഈ കരാർ ഉടൻ അവസാനിപ്പിക്കാൻ സേവനദാതാവിന് അവകാശമുണ്ടായിരിക്കും.",
    "ഈ കരാർ പ്രകാരം സേവനദാതാവ് നൽകുന്ന സേവനങ്ങളുമായി ബന്ധപ്പെട്ട എല്ലാ തർക്കങ്ങളും ഡൽഹിയിലെ കോടതികളുടെ മാത്രം അധികാരപരിധിയിൽ (exclusive jurisdiction) വരുമെന്ന് കക്ഷികൾ സമ്മതിക്കുന്നു.",
  ],

  /* Kavach Shuruaat's own terms (ADR 0058 §6, §13.2, §13.3). The English text is the binding one. */
  plannerTerms: [
    "Kavach Shuruaat-ന് പ്രതിമാസം ₹199, കൂടാതെ 18% GST (ആകെ ₹234.82); WhatsApp അല്ലെങ്കിൽ SMS വഴി അയയ്ക്കുന്ന link ഉപയോഗിച്ച് Razorpay വഴി autopay ആയി പണം അടയ്ക്കുന്നു. app-നുള്ളിൽ payment ഇല്ല.",
    "ആദ്യ payment നടക്കുമ്പോൾ plan തുടങ്ങും; അത് റദ്ദാക്കുകയോ autopay നിൽക്കുകയോ ചെയ്യുന്നതുവരെ ഓരോ മാസവും പുതുക്കപ്പെടും.",
    "ഇത് എപ്പോൾ വേണമെങ്കിലും റദ്ദാക്കാം. പണം അടച്ചുകഴിഞ്ഞ മാസത്തിന്റെ അവസാനം വരെ ഉപയോഗം തുടരും. തുടങ്ങിയ മാസത്തെ പണം തിരികെ നൽകില്ല, ആദ്യ മാസത്തെ പണം തിരികെ നൽകുന്ന വ്യവസ്ഥയും ഇല്ല: Dealer's Kavach-ന്റെ ആദ്യ മാസത്തെ പണം തിരികെ നൽകൽ Kavach Shuruaat-ന് ബാധകമല്ല.",
    "അയച്ച് 7 ദിവസത്തിനുള്ളിൽ അടച്ചില്ലെങ്കിൽ ആ bill അവസാനിപ്പിക്കും, plan നിർത്തിവച്ച നിലയിൽ തുടരും. payment വിവരങ്ങൾ എപ്പോൾ വേണമെങ്കിലും വീണ്ടും ആവശ്യപ്പെടാം, app-ലെ chat വഴിയോ ഞങ്ങളിൽ നിന്നോ; അവ WhatsApp, SMS എന്നിവയിൽ വരും.",
    "ഉത്തരങ്ങൾ ഔദ്യോഗിക രേഖകളിൽ നിന്ന് വായിച്ചെടുത്ത പൊതുവായ മാർഗനിർദേശമാണ്. അവ നിയമോപദേശമല്ല, അനുമതിയുമല്ല: എണ്ണക്കമ്പനി, PESO, highway authority, ബന്ധപ്പെട്ട മറ്റ് office-കൾ എന്നിവയാണ് തീരുമാനിക്കുന്നത്.",
    "dealership, licence, അനുമതി എന്നിവ MDG Services വാഗ്ദാനം ചെയ്യുകയോ വിൽക്കുകയോ അനുവദിക്കുകയോ ഏർപ്പാടാക്കുകയോ ചെയ്യുന്നില്ല.",
    "pump തുറന്ന് account Dealer's Kavach-ലേക്ക് മാറുമ്പോൾ Kavach Shuruaat നിൽക്കും, അതിന്റെ autopay നിൽക്കും; അതിനുശേഷം Dealer's Kavach-ന്റെ വിലയും നിബന്ധനകളുമാണ് ബാധകം.",
    "mdgservices.in-ൽ പ്രസിദ്ധീകരിച്ചിട്ടുള്ള നിബന്ധനകളും വ്യവസ്ഥകളും, പണം തിരികെ നൽകൽ, റദ്ദാക്കൽ നയവും കൂടി ബാധകമാണ്.",
  ],
};
