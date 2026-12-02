import type { PillarId } from "../../data/content";

export const why = {
  eyebrow: "ನಮ್ಮನ್ನು ಏಕೆ ಆರಿಸಬೇಕು",
  /** The headline carries a navy tail, so it is split to let the accent
      land on a different part of the sentence in Hindi. */
  headingLead: "dealers ಕಾಗದಪತ್ರದ ಕೆಲಸವನ್ನು",
  headingAccent: "ನಮಗೆ ಏಕೆ ಬಿಡುತ್ತಾರೆ.",
  intro:
    "ಒಂದೇ ಉತ್ಪನ್ನ, ಒಂದೇ ಚಂದಾ, ಅಲೆದಾಟವಿಲ್ಲ. ನಿಯಮ ಪಾಲನೆಯ app ನಿಂದ ಪ್ರತಿ dealer ಗೆ ಬೇಕಾದ ನಾಲ್ಕು ಕೆಲಸಗಳು ಇಲ್ಲಿವೆ.",
  /** Keyed by PillarId, so a tile never depends on the order of PILLARS. */
  pillars: {
    deadline: {
      title: "ಯಾವ ಗಡುವೂ ತಪ್ಪದು",
      body: "ಪ್ರತಿ ನವೀಕರಣ ಮತ್ತು ದಾಖಲೆ ಸಲ್ಲಿಕೆಯ ಗಡುವನ್ನು ಗಮನಿಸಿ, ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಮುಗಿಸುತ್ತೇವೆ.",
    },
    monitoring: {
      title: "ನಿರಂತರ ನಿಗಾ",
      body: "stock, density ಮತ್ತು portals ಮೇಲೆ ದಿನವೂ ನಿಗಾ ಇಡುತ್ತೇವೆ, ಮೂರು ತಿಂಗಳಿಗೊಮ್ಮೆ ಮಾತ್ರ ಅಲ್ಲ.",
    },
    portals: {
      title: "OMC portals ನ ಎಲ್ಲ ತಲೆನೋವು",
      body: "SDMS, Dhruva, AAC, QRC ಮತ್ತು ಉಳಿದ ಕೆಲಸಗಳನ್ನೂ ನಾವು ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ.",
    },
    person: {
      title: "ನಮ್ಮ ತಂಡದವರೇ ಉತ್ತರಿಸುತ್ತಾರೆ",
      body: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ. ಪ್ರತಿ ಬಾರಿಯೂ ಅದೇ ತಂಡ.",
    },
  } satisfies Record<PillarId, { title: string; body: string }>,
};
