export const contact = {
  eyebrow: "ಸಂಪರ್ಕಿಸಿ",
  /** The second line is navy, so the headline is two keys: the accent can
      then land on a different part of the sentence in Hindi. */
  headingLead: "ಅತಿ ಸುಲಭ ದಾರಿ",
  headingAccent: "ಕರೆ ಮಾಡುವುದು.",
  intro:
    "ನಮ್ಮ ತಂಡದವರು ಕರೆ ಸ್ವೀಕರಿಸಿ, ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತಾಡುತ್ತಾರೆ. ನೆರವಾಗಲು ಸಾಧ್ಯವೇ ಎಂದು ನೇರವಾಗಿ ಹೇಳುತ್ತಾರೆ.",

  /* ── the toll-free card ── */
  tollFree: "ಉಚಿತ ಕರೆ",
  /** The Devanagari gloss printed beside "Toll free" on the card. The card
      is bilingual whichever language the page is in. */
  tollFreeDeva: "ಉಚಿತ",
  /** When the line is open. A sentence, not a constant, which is why it
      lives here and not in content.ts. */
  hours: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ",
  /** The same opening hours, mid-sentence. Its own string rather than
      `hours.toLowerCase()`, because lower case does not exist in
      Devanagari and the call would quietly do nothing. */
  hoursLower: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ",
  tapToCall: "ಕರೆ ಮಾಡಲು ಒತ್ತಿ",

  /* ── "Prefer a callback?" ── */
  appEyebrow: "ಆರಂಭಿಸಲು ಸಿದ್ಧವೇ?",
  appHeading: "app ಪಡೆದು ಅದರಲ್ಲೇ ನೋಂದಾಯಿಸಿ.",
  appNote: "Dealer Kavach app, App Store ಮತ್ತು Google Play ನಲ್ಲಿ ಉಚಿತ. ನಿಮ್ಮ mobile ಸಂಖ್ಯೆಯಿಂದ app ನಲ್ಲೇ ನೋಂದಾಯಿಸಿ. ಇಲ್ಲಿ ಏನೂ ತುಂಬಬೇಕಿಲ್ಲ.",

  /* ── the form ── */
  privacy: "ನಿಮ್ಮ ಸಂಖ್ಯೆಯನ್ನು ನಾವು ಯಾರಿಗೂ ಕೊಡುವುದಿಲ್ಲ.",
  submitting: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",

  /** The API answers in English and both of its messages are generic, so a
      failed send shows this instead of whatever the server said. */
  errorGeneric: "ಏನೋ ತೊಂದರೆಯಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  /** The failure note ends on a link to the number, so it is stored as the
      three pieces around that link. */
  errorCallLink: "ಅಥವಾ ಈಗಲೇ ನಮಗೆ ಕರೆ ಮಾಡಿ",
  /** The dark card that used to be the toll-free number, set enormous. */
  callHeading: "ಈಗ ನಮ್ಮ ಜೊತೆ ಮಾತನಾಡಿ",
  errorEnd: ".",

  /* ── after a successful send ── */
  success: {
    badge: "ತಲುಪಿದೆ",
    heading: "ಧನ್ಯವಾದಗಳು. ಬೇಗ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.",
    /** Same three-part shape as the failure note: the sentence wraps a link. */
    bodyLead: "ಸಾಮಾನ್ಯವಾಗಿ ಒಂದು ಗಂಟೆಯೊಳಗೆ ನಮ್ಮ ತಂಡದವರು ಕರೆ ಮಾಡುತ್ತಾರೆ. ಕಾಯಲು ಆಗುವುದಿಲ್ಲವೇ?",
    callLink: "ನಮಗೆ ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ",
    bodyEnd: ".",
  },
};
