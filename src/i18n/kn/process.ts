import type { StepId } from "../../data/content";

export const process = {
  eyebrow: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
  /** The headline carries a navy tail, so it is split to let the accent
      land on a different part of the sentence in Hindi. */
  headingLead: "ಮೊದಲ ಕರೆಯಿಂದ ಮೊದಲ ಸುತ್ತಿನ ಕೆಲಸ ಮುಗಿಯುವವರೆಗೆ,",
  headingAccent: "ಎರಡು ವಾರಕ್ಕಿಂತ ಕಡಿಮೆ.",
  intro:
    "ಮೂರು ಸರಳ ಹಂತಗಳು. ಯಾವ ಸೇವೆಗಳು ಬೇಕು ಎಂದು ನೀವೇ ತೀರ್ಮಾನಿಸಿ. ಆರಂಭಿಸುವ ಮೊದಲು ಬೆಲೆಯನ್ನು ಲಿಖಿತವಾಗಿ ನಿಗದಿ ಮಾಡುತ್ತೇವೆ.",
  /** Keyed by StepId, so a step never depends on the order of STEPS.
      `when` is the day range above the title; the numeral beside it comes
      from content.ts and is the same in both languages. */
  steps: {
    call: {
      when: "ದಿನ 1",
      title: "ಒಂದೇ ಕರೆ, ಸರಳ ಮಾತು",
      body: "ನಿಮ್ಮ pump ಬಗ್ಗೆ phone ನಲ್ಲಿ ಹೇಳಿ, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ. ಅರ್ಜಿ ತುಂಬಬೇಕಿಲ್ಲ, ಕಷ್ಟದ ಪದಗಳಿಲ್ಲ.",
    },
    pick: {
      when: "ದಿನ 2ರಿಂದ 3",
      title: "ಬೇಕಾದದ್ದನ್ನು ನೀವೇ ಆರಿಸಿ",
      body: "ನಿಮ್ಮ dealership ಗೆ ಹೊಂದುವ modules ಆರಂಭಿಸಿ. ಯಾವುವು ಬೇಕೆಂದು ನೀವೇ ತೀರ್ಮಾನಿಸಿ. ಬೆಲೆಯನ್ನು ಲಿಖಿತವಾಗಿ ನಿಗದಿ ಮಾಡುತ್ತೇವೆ.",
    },
    live: {
      when: "ದಿನ 4ರಿಂದ 7",
      title: "ಅದೇ ವಾರ ಆರಂಭ",
      body: "ಏಳು ದಿನದೊಳಗೆ onboarding ಮುಗಿಯುತ್ತದೆ. ನಿಮ್ಮ outlet ಅದೇ ವಾರ app ನಲ್ಲಿ ಕೆಲಸ ಆರಂಭಿಸುತ್ತದೆ.",
    },
  } satisfies Record<StepId, { when: string; title: string; body: string }>,
};
