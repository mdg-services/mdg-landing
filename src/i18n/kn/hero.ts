/* The dark hero: the first thing a dealer reads.

   "Dealer's कवच" itself is not here. It is the product's name, it reads the
   same in both languages, and the component keeps it inline so the कवच mark
   never loses its Devanagari span. Only the line describing it is translated. */
export const hero = {
  chooseLanguage: "ಈ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು {count} ಭಾಷೆಗಳಲ್ಲಿ ಓದಿ",
  eyebrow: "petrol pump dealers ಗಾಗಿ app",

  /* Three lines that rise one after another. Line 2 is gold and line 3 is
     muted, so where the sentence breaks is a decision each language makes
     for itself rather than one English imposes. */
  headline: {
    line1: "ಕಾಗದಪತ್ರದ ಕೆಲಸ,",
    line2: "ನಮಗೆ ಬಿಡಿ.",
    line3: "pump ನೀವು ನಡೆಸಿ.",
  },

  /* One sentence in three pieces, because its middle is picked out in white
     inside the paragraph. Splitting it lets the emphasis land wherever the
     language puts that idea, instead of at an English word position. */
  subLead: "SDMS, Dhruva, AAC, QRC, ತಪಾಸಣೆ, ದಾಖಲೆಗಳ ಗಡುವು. ಒಂದೇ app",
  subEmphasis: "ಎಲ್ಲ OMC portals ಕೆಲಸವನ್ನು",
  subTail: "ಸರಿಯಾದ ಸಮಯಕ್ಕೆ ನೋಡಿಕೊಳ್ಳುತ್ತದೆ. ನಿಮ್ಮ dealership ಗೆ ತೊಂದರೆ ಆಗುವುದಿಲ್ಲ.",

  ctaPrimary: "ನಮ್ಮ ಜೊತೆ ಮಾತನಾಡಿ",
  /** The second button: straight to the 40-second film (/film/short). */
  filmLink: "film ನೋಡಿ · 40 sec",
  /** A quiet line under the buttons that points at the second app. */
  alsoLabel: "MDG Services ನಿಂದ ಇನ್ನೊಂದು app:",
  alsoLink: "Khata Kavach, ಕಾಗದದ ಚೀಟಿ ಇಲ್ಲದೆ credit ಮೇಲೆ ಇಂಧನ",
  /** Sits just before the phone number, which is the same in either language. */
  callLabel: "ಅಥವಾ",

  /* The three figures on the hairline under the buttons. The figure is part
     of the chip, so a language may render its own digits if it wants to. */
  chips: [
    { value: "1,400+", label: "pumps" },
    { value: "14", label: "ರಾಜ್ಯಗಳು" },
    { value: "9", label: "portals" },
  ],
};
