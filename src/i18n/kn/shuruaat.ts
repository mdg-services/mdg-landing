/* The Kavach Shuruaat blocks on pages that are about something else (ADR 0059
   §6): the guides, the tools, the hubs, home, pricing, about, contact and the
   Khata Kavach page. One component draws them (components/ShuruaatBlock.tsx);
   these are its words.

   Rules, because many of these sit on the Petrol pump guide, which is held to
   its own forbidden words (pump-guide/README.md) and labels every sales line an
   advertisement:
   - Never promise or imply a dealership, a licence, an approval or an income.
     The oil company selects dealers; say so where there is room.
   - The sale (owner, 2 Dec 2026) is said as "free for a limited time" (src/i18n/sale.ts), never as a free month (ADR 0058 §13.2).
   - No figure is typed here: the usual price shows only where a page strikes it through.
   - Plain words, and nothing that assumes who the reader is. */
export const shuruaat = {
  /** The label on every block inside a guide page. */
  ad: "ಜಾಹೀರಾತು",

  /** One line after the first section of every Petrol pump guide page. */
  strip: {
    text: "ಈ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಇದೆಯೇ? Dealer Kavach app ನಲ್ಲಿರುವ Kavach Shuruaat ನಲ್ಲಿ ಕೇಳಿ.",
    link: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ",
  },

  /** Near the end of the MDG guides, the tools and the density pages. */
  box: {
    title: "ಹೊಸ petrol pump ತೆರೆಯಲು ಯೋಚಿಸುತ್ತಿದ್ದೀರಾ, ಅಥವಾ ಹಾಗೆ ಯೋಚಿಸುತ್ತಿರುವವರು ನಿಮಗೆ ಗೊತ್ತೇ?",
    text: "Dealer Kavach app ನಲ್ಲಿರುವ Kavach Shuruaat, ಅಧಿಕೃತ ನಿಯಮ ಪುಸ್ತಕಗಳಿಂದ petrol pump ತೆರೆಯುವ ಪ್ರಶ್ನೆಗಳಿಗೆ ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತರ ಕೊಡುತ್ತದೆ. ಸ್ವಲ್ಪ ಕಾಲ ಉಚಿತ. ಇದು ನಿಯಮಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ. ಯಾರು dealer ಆಗುತ್ತಾರೆ ಎಂದು ತೈಲ ಕಂಪನಿ ತೀರ್ಮಾನಿಸುತ್ತದೆ.",
    link: "Kavach Shuruaat ನಲ್ಲಿ ಕೇಳಿ",
  },

  /** One line near the end of the Khata Kavach pages. */
  line: {
    text: "ಹೊಸ petrol pump ತೆರೆಯಲು ಯೋಚಿಸುತ್ತಿದ್ದೀರಾ?",
    link: "Kavach Shuruaat ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ",
  },

  /** A card on home, pricing, about, contact, the Khata Kavach page, the guide hubs. */
  card: {
    kicker: "petrol pump ತೆರೆಯಲು ಯೋಚಿಸುವವರಿಗೆ",
    title: "petrol pump ತೆರೆಯುವ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಇದೆಯೇ? Kavach Shuruaat ನಲ್ಲಿ ಕೇಳಿ.",
    text: "ಜಮೀನು, ಹೆದ್ದಾರಿಯ ಅಂತರ, licences, dealer ಆಯ್ಕೆ, pump ಕಟ್ಟುವುದು: Dealer Kavach app ನಲ್ಲಿರುವ Kavach Shuruaat ಅಧಿಕೃತ ನಿಯಮ ಪುಸ್ತಕಗಳಿಂದ ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತರ ಕೊಡುತ್ತದೆ. ಸ್ವಲ್ಪ ಕಾಲ ಉಚಿತ. ಇದು ಯಾರಿಗೂ dealership ಕೊಡಿಸುವುದಿಲ್ಲ. ತೈಲ ಕಂಪನಿಯೇ dealers ಆಯ್ಕೆ ಮಾಡುತ್ತದೆ.",
    link: "Kavach Shuruaat ನಲ್ಲಿ ಕೇಳಿ",
    more: "ಇದು ಏನು, ಬೆಲೆ ಎಷ್ಟು",
  },

  /** llms.txt: the questions page (/new-pump/questions). */
  llms: {
    questionsTitle: "petrol pump ತೆರೆಯುವ ಮೊದಲು ಜನರು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",
    questionsText:
      "ಭಾರತದಲ್ಲಿ petrol pump ತೆರೆಯುವ ಬಗ್ಗೆ ಸುಮಾರು 30 ಕಿರು ಉತ್ತರಗಳು: ಯಾರು ಅರ್ಜಿ ಹಾಕಬಹುದು, ಜಮೀನು ಮತ್ತು ಜಾಗ, ಹಣ ಮತ್ತು ದಾಖಲೆಗಳು, licences ಮತ್ತು ಅನುಮತಿಗಳು, ಆಯ್ಕೆ ಮತ್ತು ನಂತರದ ಕೆಲಸ. ಪ್ರತಿ ಉತ್ತರಕ್ಕೂ ಪೂರ್ಣ ವಿವರಣೆ ಇರುವ ಮಾರ್ಗದರ್ಶಿಯ link ಇದೆ. ಇನ್ನೇನಾದರೂ ಇದ್ದರೆ Kavach Shuruaat ನಲ್ಲಿ ಕೇಳಿ.",
  },
};
