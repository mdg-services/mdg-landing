import type { hero as EN } from "../en/hero";

/* The dark hero, in Bengali. "Dealer's कवच" stays inline in the component, so the
   eyebrow reads as the phrase that follows it. Same three-piece sentence as the Hindi file. */
export const hero: typeof EN = {
  chooseLanguage: "এই ওয়েবসাইট {count}টি ভাষায় পড়ুন",
  eyebrow: "petrol pump dealer-দের জন্য app",

  headline: {
    line1: "কাগজের কাজ,",
    line2: "আমাদের দায়িত্বে।",
    line3: "pump আপনি চালান।",
  },

  /* Three pieces of one sentence; the middle one is picked out in white. No
     piece carries a space or a stop at its edge. */
  subLead: "SDMS, Dhruva, AAC, QRC, inspection, কাগজপত্রের শেষ তারিখ। একটি app",
  subEmphasis: "OMC portal-এর সব ঝামেলা",
  subTail: "সময়মতো সামলে রাখে, যাতে আপনার dealership কখনও আটকে না যায়।",

  ctaPrimary: "কথা বলুন",
  filmLink: "Film দেখুন · 40 সেকেন্ড",
  alsoLabel: "MDG Services-এর আরও একটি app:",
  alsoLink: "Khata Kavach, কাগজের coupon ছাড়া ধারে তেল",
  callLabel: "বা",

  chips: [
    { value: "1,400+", label: "pump" },
    { value: "14", label: "রাজ্য" },
    { value: "9", label: "portal" },
  ],
};
