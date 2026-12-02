import type { hero as EN } from "../en/hero";

/* The first screen. "Dealer's कवच" itself sits in the component, so only the
   line that describes it is written here. */
export const hero: typeof EN = {
  chooseLanguage: "ਇਹ ਵੈੱਬਸਾਈਟ {count} ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਪੜ੍ਹੋ",
  eyebrow: "petrol pump dealers ਲਈ ਬਣਿਆ app",

  headline: {
    line1: "ਕਾਗ਼ਜ਼ੀ ਕੰਮ,",
    line2: "ਸਾਡੇ ਜ਼ਿੰਮੇ।",
    line3: "pump ਤੁਸੀਂ ਚਲਾਓ।",
  },

  /* One sentence in three pieces: the middle is the white emphasis, and no
     piece carries a space at its edge. */
  subLead: "SDMS, Dhruva, AAC, QRC, inspections, ਦਸਤਾਵੇਜ਼ਾਂ ਦੀਆਂ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ਾਂ। ਇੱਕ app",
  subEmphasis: "OMC portals ਦੇ ਸਾਰੇ ਝੰਜਟ",
  subTail: "ਸਮੇਂ ਸਿਰ ਨਿਬੇੜਦਾ ਹੈ, ਤਾਂ ਜੋ ਤੁਹਾਡੀ dealership ਕਦੇ ਨਾ ਅਟਕੇ।",

  ctaPrimary: "ਸਾਡੇ ਨਾਲ ਗੱਲ ਕਰੋ",
  filmLink: "film ਵੇਖੋ · 40 ਸਕਿੰਟ",
  alsoLabel: "MDG Services ਦਾ ਇੱਕ ਹੋਰ app:",
  alsoLink: "Khata Kavach, ਕੱਚੀ ਪਰਚੀ ਤੋਂ ਬਿਨਾਂ ਉਧਾਰ ਤੇਲ",
  callLabel: "ਜਾਂ",

  chips: [
    { value: "1,400+", label: "pump" },
    { value: "14", label: "ਸੂਬੇ" },
    { value: "9", label: "portal" },
  ],
};
