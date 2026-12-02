import type { ServiceId } from "../../data/content";

/**
 * One card in the nine-card grid.
 *
 * `covers` are chips, so every entry has to stay chip-short. The portal,
 * scheme and instrument names inside them (SDMS, DSR, DAR, Dhruva, MDT,
 * QRC, AAC, DOD, XTRA) belong to other people's systems and stay in Latin
 * script in every language, because that is how a dealer sees them on the
 * screens they already use.
 */
type ServiceCard = {
  title: string;
  blurb: string;
  covers: string[];
  metric: string;
};

export const services = {
  eyebrow: "app ಒಳಗೆ",

  /* The headline runs on into a navy tail, so it is two keys rather than one
     sentence with a marker in it: the point where the colour starts moves
     with the language. The trailing space on the lead is deliberate; it is
     the gap before the coloured half. */
  headingLead: "ಒಂಬತ್ತು ಕೆಲಸಗಳನ್ನು ",
  headingAccent: "app ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ನೋಡಿಕೊಳ್ಳುತ್ತದೆ.",

  intro: "ನಿಮ್ಮ pump ಗೆ ಬೇಕಾದ ಸೇವೆಗಳನ್ನು ಆರಂಭಿಸಿ. ಉಳಿದವು ಬೇಡವಾದರೆ ಆರಂಭಿಸಬೇಕಿಲ್ಲ.",

  /* The section's own name, set twice at the foot of the header: the
     Devanagari word, then its Latin gloss. On the Hindi page the pair would
     say the same thing twice, so Hindi leaves `labelLatin` as `undefined`
     and the component drops that span. Write `undefined` there, not an
     empty string, or the development parity check will call it a hole. */
  labelDeva: "ಸೇವೆಗಳು",
  labelLatin: undefined as string | undefined,

  /* Keyed by id, not by position: the component looks each card up by
     `s.id`, so the order of SERVICES in content.ts can change freely. */
  items: {
    sdms: {
      title: "SDMS ನಿಯಮ ಪಾಲನೆ",
      blurb: "ನಿಮ್ಮ dealership ನಿಯಮ ಪಾಲಿಸಲು ಪ್ರತಿ SDMS ನಮೂದನ್ನು ಸಲ್ಲಿಸುತ್ತೇವೆ, ನವೀಕರಿಸುತ್ತೇವೆ ಮತ್ತು ಅದರ ಮುಂದಿನ ಕೆಲಸ ನೋಡುತ್ತೇವೆ.",
      covers: ["Subsidy", "Work permit", "Safety & Swachhta", "ತಿಂಗಳ ಸಂಬಳ", "declaration", "DAR automation"],
      metric: "ಯಾವ ದಾಖಲೆಯೂ ಬಾಕಿ ಇಲ್ಲ",
    },
    mdg: {
      title: "MDG ನಿಯಮ ಪಾಲನೆ",
      blurb: "stock ಮತ್ತು density ಮೇಲೆ ದಿನವೂ ನಿಗಾ ಇಡುತ್ತೇವೆ. notice ಬರುವ ಮೊದಲೇ ವ್ಯತ್ಯಾಸ ಗೊತ್ತಾಗುತ್ತದೆ.",
      covers: ["stock ವ್ಯತ್ಯಾಸದ ಮೇಲೆ ನಿಗಾ", "DSR", "density ತಪಾಸಣೆ", "ಶೌಚಾಲಯ ನಿರ್ವಹಣೆ", "sample ತಪಾಸಣೆ"],
      metric: "ವ್ಯತ್ಯಾಸ ಬೇಗ ಗೊತ್ತಾಗುತ್ತದೆ",
    },
    inspection: {
      title: "ತಪಾಸಣೆಯ ನಿಯಮ ಪಾಲನೆ",
      blurb: "ದಾಖಲೆ, ದಾಖಲೆ ಪುಸ್ತಕ ಮತ್ತು samples ವರ್ಷವಿಡೀ ತಪಾಸಣೆಗೆ ಸಿದ್ಧ. ತಂಡ ಬಂದಾಗ ಎಲ್ಲವೂ ಸಿದ್ಧವಾಗಿರುತ್ತದೆ.",
      covers: ["Dhruva", "MDT", "QRC", "AAC", "mobile lab", "DO ತಂಡ"],
      metric: "ಯಾವಾಗಲೂ ತಪಾಸಣೆಗೆ ಸಿದ್ಧ",
    },
    reminder: {
      title: "ದಾಖಲೆಗಳ ನೆನಪು",
      blurb: "ಪ್ರತಿ licence, ನವೀಕರಣ ಮತ್ತು ದಾಖಲೆ ಸಲ್ಲಿಕೆಯ ಗಡುವಿನ ಮೇಲೆ ನಿಗಾ. ಅವಧಿ ಮುಗಿಯುವ ಮುನ್ನ ನೆನಪಿಸುತ್ತೇವೆ.",
      covers: ["licences", "ನವೀಕರಣಗಳು", "Fire NOC", "Weights & measures", "ಸ್ಫೋಟಕಗಳು"],
      metric: "22 ಕೆಲಸಗಳ ಗಡುವಿನ ಮೇಲೆ ನಿಗಾ",
    },
    automation: {
      title: "automation ಗೆ ನೆರವು",
      blurb: "ಭಾನುವಾರ ರಾತ್ರಿ automation ನಿಂತರೆ ತಕ್ಷಣ ತಿಳಿಯುತ್ತದೆ. ಮತ್ತೆ ಕೆಲಸ ಮಾಡುವವರೆಗೆ ನಿಗಾ ಇಡುತ್ತೇವೆ.",
      covers: ["ತೊಂದರೆಯ ಕಾರಣ ಪತ್ತೆ", "vendor ಜೊತೆ ಮಾತುಕತೆ", "ನಿಯಮಕ್ಕೆ ತಕ್ಕ ಹೊಂದಾಣಿಕೆ", "ಕೆಲಸ ಮಾಡುತ್ತಿದೆಯೇ ಎಂದು ನೋಡುವುದು"],
      metric: "automation ನಿಂತ ತಕ್ಷಣ ಗೊತ್ತಾಗುತ್ತದೆ",
    },
    webportal: {
      title: "web portal ಗೆ ನೆರವು",
      blurb: "nozzle, tank ಅಥವಾ pipeline ಏನೇ ಆಗಿರಲಿ, ಸರಿಯಾದ portal ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ ಮುಂದಿನ ಕೆಲಸ ನೋಡುತ್ತೇವೆ. ಅಭ್ಯಾಸ ಮತ್ತು ಇಂಧನ ತುಂಬಿಸಿದ ವಿವರ ದಾಖಲಿಸುತ್ತೇವೆ.",
      covers: ["ದೂರು ದಾಖಲಿಸುವುದು", "nozzle / tank / pipeline", "ತುರ್ತು ಪರಿಸ್ಥಿತಿಯ ಅಭ್ಯಾಸ", "ATR ತುಂಬಿಕೆಗಳು"],
      metric: "ದೂರು ಕೊಟ್ಟಾಗಿನಿಂದ ಬಗೆಹರಿಯುವವರೆಗೆ ನಿಗಾ",
    },
    xtra: {
      title: "XTRA campaign ಗೆ ನೆರವು",
      blurb: "XTRA Rewards ನೋಂದಣಿ ಮತ್ತು OMC ಪ್ರಚಾರ. ನೋಂದಣಿ ಮತ್ತು campaign ಎಷ್ಟು ಮುಂದುವರಿದಿದೆ ಎಂದು ಒಂದೇ ಕಡೆ ಕಾಣುತ್ತದೆ.",
      covers: ["ಗ್ರಾಹಕರ ನೋಂದಣಿ", "ಪ್ರಚಾರದ ಕೆಲಸ", "ಗುರಿ ತಲುಪಲು ನೆರವು", "campaign report"],
      metric: "ನೋಂದಣಿ ಮತ್ತು ಪ್ರಗತಿ ಒಂದೇ ಕಡೆ",
    },
    dod: {
      title: "D.O.D ಮತ್ತು ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ stock",
      blurb: "DOD ಸೌಲಭ್ಯ ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ, ಇರುವ stock ಮೇಲೆ ನಿಗಾ ಇಡುತ್ತೇವೆ ಮತ್ತು ಇಂಧನ ಸಮಯಕ್ಕೆ ಬರಲು ನೆನಪಿಸುತ್ತೇವೆ.",
      covers: ["DOD ಸೌಲಭ್ಯ ನಿರ್ವಹಣೆ", "stock ಮೇಲೆ ನಿಗಾ", "ಇಂಧನ ಬರುವ ಬಗ್ಗೆ ನೆನಪು", "ಲೆಕ್ಕ ಹೊಂದಿಕೆ"],
      metric: "ನಿನ್ನೆಯ ಲೆಕ್ಕ ಬೆಳಿಗ್ಗೆಯೊಳಗೆ ಹೊಂದಿಸುತ್ತೇವೆ",
    },
    preparepro: {
      title: "Prepare Pro Manager",
      blurb: "ನಿಮ್ಮ ತಂಡಕ್ಕೆ pump ಕೆಲಸದ ಅನುಭವ: ತಂಡ ಮುನ್ನಡೆಸುವುದು, ಕೆಲಸ ನೋಡಿಕೊಳ್ಳುವುದು ಮತ್ತು pump ಸರಿಯಾಗಿ ನಡೆಯಲು ಬೇಕಾದ ತೀರ್ಮಾನ ತೆಗೆದುಕೊಳ್ಳುವುದು.",
      covers: ["pump ಕೆಲಸದ ಅನುಭವ", "ತಂಡ ಮುನ್ನಡೆಸಲು ತರಬೇತಿ", "ತಂಡ ನಿರ್ವಹಣೆ", "ತೀರ್ಮಾನ ತೆಗೆದುಕೊಳ್ಳುವುದು"],
      metric: "ನಿಮ್ಮ ತಂಡದಲ್ಲೇ ಈ ಕೌಶಲ",
    },
  } satisfies Record<ServiceId, ServiceCard>,
};
