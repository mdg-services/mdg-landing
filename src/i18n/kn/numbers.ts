import type { StatId } from "../../data/content";

/** The words beside one counter. */
type StatCopy = {
  label: string;
  /**
   * A small Devanagari gloss printed next to an English label. It exists to
   * put a familiar word in front of a Hindi-first reader who is on the
   * English page, so the Hindi page sets it to `undefined` throughout.
   */
  hi?: string;
  note: string;
};

/* Keyed by the id in content.ts rather than by position, so re-ordering the
   counters can never silently re-label one. */
const stats: Record<StatId, StatCopy> = {
  matched: {
    label: "dealer ನ ಸ್ವಂತ ಲೆಕ್ಕಪುಸ್ತಕಕ್ಕೆ ಹೊಂದಿದ ಅಂಕಿಗಳು",
    hi: undefined,
    note: "dealers ನ ದಾಖಲೆಗಳ ಜೊತೆ ಹೋಲಿಸಿ ನೋಡಿದ 557 ಅಂಕಿಗಳಲ್ಲಿ. ವ್ಯತ್ಯಾಸ ಇದ್ದರೆ ನಿಮಗೆ ತೋರಿಸುತ್ತೇವೆ.",
  },
  items: {
    label: "ಗಡುವಿನೊಳಗೆ ಮಾಡಬೇಕಾದ ನಿಯಮ ಪಾಲನೆಯ ಕೆಲಸಗಳು",
    hi: undefined,
    note: "ಪ್ರತಿ outlet ಗೆ, ದಿನನಿತ್ಯದಿಂದ ಎರಡು ವರ್ಷಕ್ಕೊಮ್ಮೆಯವರೆಗೆ 9 ಬೇರೆ ಬೇರೆ ಅವಧಿಗಳಲ್ಲಿ",
  },
  cycles: {
    label: "ನಿಗಾ ಇಡುವ ಕೆಲಸದ ಅವಧಿಗಳು",
    /* This counter has never carried a gloss. The key is spelled out anyway
       so both languages hold the same set of keys. */
    hi: undefined,
    note: "ದಿನದ ತಪಾಸಣೆಯಿಂದ ಎರಡು ವರ್ಷಕ್ಕೊಮ್ಮೆ ನವೀಕರಿಸುವ licence ವರೆಗೆ",
  },
  languages: {
    label: "ಎಲ್ಲೆಡೆ ಭಾಷೆಯ ಆಯ್ಕೆ",
    hi: undefined,
    note: "ಪ್ರತಿ screen, report ಮತ್ತು ತರಬೇತಿ video ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ",
  },
};

export const numbers = {
  /** The accessible name of the section, not printed on the page. */
  ariaLabel: "ಅಂಕಿಗಳಲ್ಲಿ",
  eyebrow: "ಅಂಕಿಗಳಲ್ಲಿ",
  /* The headline breaks on a <br />, so each line is its own key and the
     break can fall somewhere else in another language. */
  headingLine1: "ಈ ಅಂಕಿಗಳಿಗೆ",
  headingLine2: "ಆಧಾರ ಕೇಳಬಹುದು.",
  stats,
};
