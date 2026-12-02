import type { hero as EN } from "../en/hero";

/* The dark hero. "Dealer's कवच" stays inline in the component, so the eyebrow
   reads as the phrase that describes it. */
export const hero: typeof EN = {
  chooseLanguage: "ही वेबसाइट {count} भाषांमध्ये वाचा",
  eyebrow: "petrol pump dealer साठी बनवलेले app",

  headline: {
    line1: "कागदपत्रांची कामे,",
    line2: "आमच्यावर सोडा.",
    line3: "Pump आपण चालवा.",
  },

  /* Three pieces of one sentence; the middle one is picked out in white.
     The component joins them with single spaces. */
  subLead: "SDMS, Dhruva, AAC, QRC, inspection, कागदपत्रांच्या शेवटच्या तारखा. एक app",
  subEmphasis: "प्रत्येक OMC portal चा त्रास",
  subTail: "वेळेवर सांभाळते, जेणेकरून आपली dealership कधी अडचणीत सापडू नये.",

  ctaPrimary: "आमच्याशी बोला",
  filmLink: "फिल्म पाहा · 40 सेकंद",
  alsoLabel: "MDG Services कडून आणखी:",
  alsoLink: "Khata Kavach, कच्च्या पावत्यांशिवाय उधारीवर इंधन",
  callLabel: "किंवा",

  chips: [
    { value: "1,400+", label: "pump" },
    { value: "14", label: "राज्ये" },
    { value: "9", label: "portal" },
  ],
};
