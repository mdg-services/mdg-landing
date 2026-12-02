import type { ExtraId } from "../../data/content";

/** The navy "More services?" band that sits under the nine core services. */
export const extras = {
  sectionAria: "ಇನ್ನಷ್ಟು ಸೇವೆಗಳು",
  eyebrow: "ಇನ್ನಷ್ಟು ಸೇವೆಗಳು ಬೇಕೇ?",
  heading: "ಒಂಬತ್ತು ಸೇವೆಗಳ ಜೊತೆಗೆ ಇವನ್ನೂ ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ:",
  intro:
    "ಚಂದಾವನ್ನು ನಿಮ್ಮ outlet ಗೆ ತಕ್ಕಂತೆ ಹೊಂದಿಸುತ್ತೇವೆ. ನಿಮ್ಮ dealership ಬೆಳೆದಂತೆ ಸೇವೆಗಳನ್ನೂ ಸೇರಿಸಬಹುದು.",
  /* Keyed by id, not by position: the component zips these onto EXTRAS. */
  items: {
    payments: {
      title: "ಡಿಜಿಟಲ್ ಪಾವತಿ ಲೆಕ್ಕ ಹೊಂದಿಕೆ",
      note: "UPI, card ಮತ್ತು wallet ರಸೀದಿಗಳ ಲೆಕ್ಕ ಪ್ರತಿದಿನ ಹೊಂದಿಸುತ್ತೇವೆ",
    },
    safety: {
      title: "ಸುರಕ್ಷತಾ ಸಮಸ್ಯೆಗೆ ತಕ್ಷಣ ಸ್ಪಂದನೆ",
      note: "ಘಟನೆ ನಡೆದ ತಕ್ಷಣ ಕ್ರಮ",
    },
    accounts: {
      title: "ಲೆಕ್ಕಕ್ಕೆ ನೆರವು",
      note: "statements ಮತ್ತು ಸಣ್ಣಪುಟ್ಟ ಮುಂದಿನ ಕೆಲಸಗಳನ್ನು ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ",
    },
    cyber: {
      title: "ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ",
      note: "ನಿಮ್ಮ dealership ನ ಮಾಹಿತಿ ಮತ್ತು logins ಸುರಕ್ಷಿತ",
    },
  } satisfies Record<ExtraId, { title: string; note: string }>,
};
