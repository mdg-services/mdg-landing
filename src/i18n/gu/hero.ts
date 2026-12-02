import type { hero as EN } from "../en/hero";

/* The dark hero, in Gujarati. "Dealer's कवच" stays inline in the component. */
export const hero: typeof EN = {
  chooseLanguage: "આ વેબસાઇટ {count} ભાષાઓમાં વાંચો",
  eyebrow: "petrol pump dealer માટેની app",

  headline: {
    line1: "કાગળિયાં,",
    line2: "અમે સંભાળીએ.",
    line3: "pump તમે ચલાવો.",
  },

  /* Three pieces of one sentence; the component puts a space between them, so none carries one at its edge. */
  subLead: "SDMS, Dhruva, AAC, QRC, inspection, કાગળોની છેલ્લી તારીખ. એક app",
  subEmphasis: "OMC ના દરેક portal ની ઝંઝટ",
  subTail: "સમયસર સંભાળે છે, જેથી તમારી dealership ક્યારેય તૈયારી વગર ન પકડાય.",

  ctaPrimary: "અમારી સાથે વાત કરો",
  filmLink: "film જુઓ · 40 સેકંડ",
  alsoLabel: "MDG Services ની બીજી app પણ:",
  alsoLink: "Khata Kavach, કાગળની ચિઠ્ઠી વગર ઉધાર તેલ",
  callLabel: "અથવા",

  chips: [
    { value: "1,400+", label: "pump" },
    { value: "14", label: "રાજ્ય" },
    { value: "9", label: "portal" },
  ],
};
