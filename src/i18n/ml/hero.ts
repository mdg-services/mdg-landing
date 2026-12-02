import type { hero as EN } from "../en/hero";

/* The dark hero. "Dealer's कवच" stays inline in the component, so the eyebrow reads as the phrase that follows it. */
export const hero: typeof EN = {
  chooseLanguage: "ഈ വെബ്‌സൈറ്റ് {count} ഭാഷകളിൽ വായിക്കാം",
  eyebrow: "petrol pump dealer-മാർക്കുള്ള app",

  headline: {
    line1: "രേഖകളുടെ ജോലി,",
    line2: "ഞങ്ങൾ നോക്കും.",
    line3: "pump നിങ്ങൾ നടത്തൂ.",
  },

  /* Three pieces of one sentence; the middle one is picked out in white. */
  subLead: "SDMS, Dhruva, AAC, QRC, inspection, രേഖകളുടെ അവസാന തീയതികൾ. ഒരു app",
  subEmphasis: "OMC portal-ലെ എല്ലാ തലവേദനകളും",
  subTail: "കൃത്യമായി നോക്കുന്നു, അതിനാൽ നിങ്ങളുടെ dealership ഒരിക്കലും ബുദ്ധിമുട്ടിലാകില്ല.",

  ctaPrimary: "ഞങ്ങളോട് സംസാരിക്കൂ",
  filmLink: "film കാണുക · 40 സെക്കൻഡ്",
  alsoLabel: "MDG Services-ൽ നിന്ന് ഇതും:",
  alsoLink: "Khata Kavach, കടലാസ് ചീട്ടില്ലാതെ കടമായി ഇന്ധനം",
  callLabel: "അല്ലെങ്കിൽ",

  chips: [
    { value: "1,400+", label: "pump" },
    { value: "14", label: "സംസ്ഥാനം" },
    { value: "9", label: "portal" },
  ],
};
