/* The pricing band. What a dealer pays for and what is promised in return.

   The phone number, the "Get started" link target and the four tile numerals
   are not here: they are the same in either language and live in the
   component or in `src/data/content.ts`. */
export const membership = {
  /** The live pill above the headline. The dot is a separator, not a word. */
  badge: "ಚಂದಾದಾರಿಕೆ ತೆರೆದಿದೆ · ಹೊಸ dealer ಗಳಿಗೆ ಸ್ವಾಗತ",

  /* The mega headline is two lines with a hard break, and only the second
     line is gold. Splitting it lets each language decide where the sentence
     turns and which half carries the accent. */
  headingLead: "ನಿಮ್ಮ pump ಗೆ ಬೇಕಾದಷ್ಟಕ್ಕೆ",
  headingAccent: "ಮಾತ್ರ ಹಣ ಕೊಡಿ.",

  intro:
    "ನೀವು ಚಾಲೂ ಮಾಡುವ modules ಗೆ ತಕ್ಕಂತೆ ಒಂದೇ ಮಾಸಿಕ ಚಂದಾ. ಆರಂಭಿಸುವ ಮೊದಲೇ ಬೆಲೆ ಬರವಣಿಗೆಯಲ್ಲಿ ನಿಗದಿಯಾಗುತ್ತದೆ.",

  ctaPrimary: "ಶುರು ಮಾಡಿ",
  ctaSecondary: "ಮಾತನಾಡಲು ಕರೆ ಮಾಡಿ",
  /** A plain line under the two buttons, to the pricing page. */
  pricesLink: "ಬೆಲೆ ಮತ್ತು ಪಾವತಿ ವಿಧಾನ ನೋಡಿ",

  /* The four tiles along the bottom. A list, not a keyed record: the ids for
     these live nowhere else, and the numeral on each tile comes from its
     position, so the order is the meaning. */
  promises: [
    {
      title: "ಬೇಕಾದ modules",
      body: "ನಿಮ್ಮ pump ಗೆ ಬೇಕಾದ modules ಚಾಲೂ ಮಾಡಿ. ನೀವು ಬಳಸುವುದಕ್ಕೆ ಮಾತ್ರ ಚಂದಾ.",
    },
    {
      title: "ಬೆಲೆ ನಿಗದಿ",
      body: "ಕೆಲಸ ಆರಂಭಿಸುವ ಮೊದಲೇ ಬೆಲೆ ಬರವಣಿಗೆಯಲ್ಲಿ ನಿಗದಿಯಾಗುತ್ತದೆ. ಅನಿರೀಕ್ಷಿತ ಶುಲ್ಕವಿಲ್ಲ, ವರ್ಷದ ಮಧ್ಯದಲ್ಲಿ ಬೆಲೆ ಏರುವುದಿಲ್ಲ.",
    },
    {
      title: "ಪರಿಶೀಲನೆ",
      body: "ಮುಂದಿನ outlet ಆರಂಭಿಸುವ ಮೊದಲು ಪ್ರತಿಯೊಂದು outlet ನ ವ್ಯವಸ್ಥೆ ಮಾಡಿ ಸರಿಯಾಗಿ ಪರಿಶೀಲಿಸುತ್ತೇವೆ.",
    },
    {
      title: "ಮೊದಲ ಸುತ್ತಿನಲ್ಲೇ ವ್ಯತ್ಯಾಸ",
      body: "ಏಳು ದಿನದೊಳಗೆ onboarding. ಮೊದಲ ಸುತ್ತಿನಲ್ಲೇ ವ್ಯತ್ಯಾಸ ಕಾಣುತ್ತದೆ.",
    },
  ],
};
