import type { grievance as EN } from "../en/grievance";

/* Grievance page. Plain, polite written Malayalam, the way a support team
   talks to a dealer. Dealer Kavach and SAP keep their own spelling. */
export const grievance: typeof EN = {
  pageTitle: "പരാതി നൽകുക · MDG Services",

  backToHome: "home-ലേക്ക് മടങ്ങുക",

  /* The English page prints a phrase, a dot, then a Devanagari word. Here the
     Malayalam word is the eyebrow itself, so the gloss and its dot are dropped. */
  eyebrow: "പരാതി",
  eyebrowDeva: undefined,
  heading: "എന്തെങ്കിലും കുഴപ്പമുണ്ടായോ? ഞങ്ങളെ അറിയിക്കൂ.",
  intro:
    "ഞങ്ങളുടെ സേവനം, Dealer Kavach app, bill അല്ലെങ്കിൽ payment, ഞങ്ങളുടെ ജീവനക്കാർ, നിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങൾ കൈകാര്യം ചെയ്യുന്ന രീതി എന്നിവയിൽ പ്രശ്നമുണ്ടെങ്കിൽ ഇവിടെ അറിയിക്കുക. എന്താണ് സംഭവിച്ചതെന്ന് എഴുതുക. ഞങ്ങളുടെ team-ലെ ഒരാൾ ഇത് പരിശോധിച്ച് നിങ്ങൾക്ക് മറുപടി നൽകും.",
  metaDescription:
    "ഞങ്ങളുടെ സേവനം, Dealer Kavach app, bill, ഞങ്ങളുടെ ജീവനക്കാർ, നിങ്ങളുടെ വിവരങ്ങളുടെ കൈകാര്യം എന്നിവയിലെ പ്രശ്നം അറിയിക്കുക. ഞങ്ങളുടെ team-ലെ ഒരാൾ പരിശോധിച്ച് മറുപടി നൽകും.",
  callLead: "ഒരാളോട് സംസാരിക്കാനാണോ ഇഷ്ടം?",
  callLink: "ഞങ്ങളെ വിളിക്കൂ",
  callEnd: ".",

  sectionAria: "പരാതി form",
  formAria: "പരാതി നൽകുക",
  /* The gold asterisk sits between these two halves: "ഇതുപോലെ * അടയാളമുള്ള ഭാഗങ്ങൾ നിർബന്ധമാണ്." */
  requiredLead: "ഇതുപോലെ",
  requiredTail: "അടയാളമുള്ള ഭാഗങ്ങൾ നിർബന്ധമാണ്.",

  fields: {
    name: { label: "നിങ്ങളുടെ പേര്", placeholder: "രമേഷ് കുമാർ" },
    mobile: { label: "നിങ്ങളുടെ mobile", placeholder: "നിങ്ങളുടെ mobile number" },
    email: {
      label: "നിങ്ങളുടെ email",
      placeholder: "നിങ്ങളുടെ email നൽകുക",
      hint: "നിങ്ങളുടെ പരാതി number ഈ വിലാസത്തിലേക്ക് അയയ്ക്കും.",
    },
    outlet: {
      label: "Pump-ന്റെ പേര് അല്ലെങ്കിൽ SAP code",
      placeholder: "Sai Petroleums, അലിഗഢ്",
      hint: "pump നടത്തുന്നുണ്ടെങ്കിൽ.",
    },
    message: {
      label: "എന്താണ് സംഭവിച്ചത്",
      placeholder:
        "എന്താണ് തെറ്റിയതെന്നും എപ്പോഴാണെന്നും ഞങ്ങളോട് പറയുക. കൂടുതൽ എഴുതുന്തോറും സഹായിക്കാൻ ഞങ്ങൾക്ക് എളുപ്പമാകും.",
    },
  },

  categoryLegend: "എന്തിനെക്കുറിച്ചാണ്",
  categories: {
    service: "ഞങ്ങളുടെ സേവനം",
    app: "Dealer Kavach app",
    billing: "bill അല്ലെങ്കിൽ payment",
    staff: "ഞങ്ങളുടെ ജീവനക്കാർ",
    privacy: "സ്വകാര്യത അല്ലെങ്കിൽ നിങ്ങളുടെ വിവരങ്ങൾ",
    other: "മറ്റെന്തെങ്കിലും",
  },

  messageCount: "{n} / {max}",
  messageShort: "ദയവായി കുറച്ചുകൂടി എഴുതുക, കുറഞ്ഞത് 10 അക്ഷരം.",

  errorGeneric: "നിങ്ങളുടെ പരാതി അയയ്ക്കാൻ ഞങ്ങൾക്ക് കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക.",
  errorBusy: "ഇപ്പോൾ നിങ്ങളുടെ മറ്റൊരു പരാതി സ്വീകരിക്കാൻ ഞങ്ങൾക്ക് കഴിയില്ല. ദയവായി കുറച്ചു കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.",
  errorCallLink: "അല്ലെങ്കിൽ ഇപ്പോൾ ഞങ്ങളെ വിളിക്കുക",
  errorEnd: ".",
  errorField: {
    email: "email വിലാസം ശരിയല്ലെന്ന് തോന്നുന്നു. ദയവായി ഒന്നു പരിശോധിക്കുക.",
    mobile: "mobile number ശരിയല്ലെന്ന് തോന്നുന്നു. ദയവായി ഒന്നു പരിശോധിക്കുക.",
    message: "“എന്താണ് സംഭവിച്ചത്” എന്ന ഭാഗത്ത് നിങ്ങൾ എഴുതിയത് ദയവായി പരിശോധിക്കുക.",
  },

  privacy: "നിങ്ങളുടെ വിവരങ്ങൾ ഇത് പരിശോധിക്കാനും മറുപടി നൽകാനും മാത്രമാണ് ഞങ്ങൾ ഉപയോഗിക്കുന്നത്.",
  submit: "പരാതി അയയ്ക്കുക",
  submitting: "അയയ്ക്കുന്നു…",

  success: {
    badge: "പരാതി ലഭിച്ചു",
    heading: "നന്ദി. നിങ്ങളുടെ പരാതി ഞങ്ങൾക്ക് ലഭിച്ചു.",
    numberLabel: "നിങ്ങളുടെ പരാതി number",
    emailed:
      "നിങ്ങളുടെ പരാതി number {email} എന്ന വിലാസത്തിലേക്ക് ഞങ്ങൾ email ആയി അയച്ചിട്ടുണ്ട്. കാണുന്നില്ലെങ്കിൽ spam folder നോക്കുക.",
    notEmailed: "ദയവായി ഈ number എഴുതിവയ്ക്കുക. {email} എന്ന വിലാസത്തിൽ email ഒന്നും എത്തിയില്ലെങ്കിൽ, നിങ്ങൾക്ക് ഈ number മാത്രം മതി.",
    keep: "ഇതിനെക്കുറിച്ച് വിളിക്കുമ്പോഴോ എഴുതുമ്പോഴോ ഈ number ഞങ്ങളോട് പറയുക.",
    bodyLead: "ഞങ്ങളുടെ team-ലെ ഒരാൾ ഇത് പരിശോധിച്ച് നിങ്ങൾക്ക് മറുപടി നൽകും. കാത്തിരിക്കാൻ കഴിയില്ലേ?",
    callLink: "ഞങ്ങളെ നേരിട്ട് വിളിക്കുക",
    bodyEnd: ".",
  },
};
