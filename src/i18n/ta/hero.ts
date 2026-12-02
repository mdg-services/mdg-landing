import type { hero as EN } from "../en/hero";

/* The dark hero, in Tamil. "Dealer's कवच" stays inline in the component, so
   the eyebrow reads as the phrase that follows it. The three pieces of the
   sub-line are joined with a space on each side of the white middle. */
export const hero: typeof EN = {
  chooseLanguage: "இந்த இணையதளத்தை {count} மொழிகளில் படிக்கலாம்",
  eyebrow: "பெட்ரோல் பங்க் dealer-களுக்கான app",

  headline: {
    line1: "ஆவண வேலை,",
    line2: "எங்கள் பொறுப்பு.",
    line3: "பங்க்கை நீங்கள் நடத்துங்கள்.",
  },

  subLead: "SDMS, Dhruva, AAC, QRC, inspection-கள், ஆவணங்களின் கடைசித் தேதிகள். ஒரே app",
  subEmphasis: "OMC portal-களின் எல்லாத் தொல்லைகளையும்",
  subTail: "சரியான நேரத்தில் கவனித்துக்கொள்கிறது. அதனால் உங்கள் dealership ஒருபோதும் திணறாது.",

  ctaPrimary: "எங்களுடன் பேசுங்கள்",
  filmLink: "Film-ஐப் பாருங்கள் · 40 வினாடி",
  alsoLabel: "MDG Services-இன் மற்றொரு app:",
  alsoLink: "Khata Kavach, காகித coupon இல்லாமல் கடனுக்கு எரிபொருள்",
  callLabel: "அல்லது",

  chips: [
    { value: "1,400+", label: "பங்க்குகள்" },
    { value: "14", label: "மாநிலங்கள்" },
    { value: "9", label: "portal-கள்" },
  ],
};
