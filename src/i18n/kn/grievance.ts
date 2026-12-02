import type { GrievanceCategory } from "../../data/content";

/* The grievance page at /grievance, where anyone can report a problem and is
   emailed a grievance number.

   Product and document names (Dealer Kavach, SAP) belong to us and to other
   people's paperwork, so they keep their own spelling in both languages. */
export const grievance = {
  /** The browser tab's title on this page. */
  pageTitle: "ದೂರು ಸಲ್ಲಿಸಿ · MDG Services",

  /* ── the slim header ── */
  /** Used twice: after the "←" in the header, and on the success card. */
  backToHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",

  /* ── the dark hero band ── */
  /* Bilingual on the English page, the way the enrolment page is: the English
     phrase, a dot, then the Devanagari word. Hindi puts its own word in
     `eyebrow` and leaves `eyebrowDeva` as `undefined`, and the dot goes with
     it. Write `undefined` there, not an empty string. */
  eyebrow: "ದೂರುಗಳು",
  eyebrowDeva: undefined as string | undefined,
  heading: "ಏನಾದರೂ ತೊಂದರೆಯಾಯಿತೇ? ನಮಗೆ ತಿಳಿಸಿ.",
  /** What this page is for, in plain words, and what happens to what is sent. */
  intro:
    "ನಮ್ಮ ಸೇವೆ, Dealer Kavach app, bill ಅಥವಾ ಪಾವತಿ, ನಮ್ಮ ಸಿಬ್ಬಂದಿ ಅಥವಾ ನಿಮ್ಮ data ಅನ್ನು ನಾವು ಬಳಸುವ ರೀತಿಯಲ್ಲಿ ಏನಾದರೂ ತೊಂದರೆಯಿದ್ದರೆ ನಮಗೆ ತಿಳಿಸಿ. ಏನಾಯಿತು ಎಂದು ಬರೆಯಿರಿ. ನಮ್ಮ ತಂಡದವರು ಪರಿಶೀಲಿಸಿ ನಿಮ್ಮನ್ನು ಮತ್ತೆ ಸಂಪರ್ಕಿಸುತ್ತಾರೆ.",
  /** The search-result description: the intro, cut to fit about 155 characters. */
  metaDescription:
    "ನಮ್ಮ ಸೇವೆ, Dealer Kavach app, bill, ನಮ್ಮ ಸಿಬ್ಬಂದಿ ಅಥವಾ ನಿಮ್ಮ data ಬಳಸುವ ರೀತಿಯ ಬಗ್ಗೆ ದೂರು ನೀಡಿ. ನಮ್ಮ ತಂಡದವರು ಪರಿಶೀಲಿಸಿ ಉತ್ತರಿಸುತ್ತಾರೆ.",
  /** Under the intro, ending on a link that starts a call. */
  callLead: "ಯಾರೊಂದಿಗಾದರೂ ಮಾತನಾಡಲು ಇಷ್ಟವೇ?",
  callLink: "ನಮಗೆ ಕರೆ ಮಾಡಿ",
  callEnd: ".",

  /* ── the form ── */
  sectionAria: "ದೂರು ಅರ್ಜಿ",
  formAria: "ದೂರು ಸಲ್ಲಿಸಿ",
  /** The gold asterisk sits between these two halves, so each language
      decides for itself where in the sentence the mark belongs. */
  requiredLead: "ಗುರುತು ಇರುವ ಕ್ಷೇತ್ರಗಳು",
  requiredTail: "ಕಡ್ಡಾಯ.",

  fields: {
    name: { label: "ನಿಮ್ಮ ಹೆಸರು", placeholder: "ರಮೇಶ್ ಕುಮಾರ್" },
    mobile: { label: "ನಿಮ್ಮ mobile", placeholder: "ನಿಮ್ಮ mobile ಸಂಖ್ಯೆ" },
    email: {
      label: "ನಿಮ್ಮ email",
      placeholder: "ನಿಮ್ಮ email ಬರೆಯಿರಿ",
      /** Under the box: why it is asked for. */
      hint: "ನಿಮ್ಮ ದೂರು ಸಂಖ್ಯೆಯನ್ನು ಈ ವಿಳಾಸಕ್ಕೆ ಕಳುಹಿಸುತ್ತೇವೆ.",
    },
    outlet: {
      label: "pump ಹೆಸರು ಅಥವಾ SAP ಕೋಡ್",
      placeholder: "Sai Petroleums, ಅಲಿಗಢ",
      hint: "ನೀವು pump ನಡೆಸುತ್ತಿದ್ದರೆ.",
    },
    message: {
      label: "ಏನಾಯಿತು",
      placeholder:
        "ಏನು ತೊಂದರೆಯಾಯಿತು, ಯಾವಾಗ ಆಯಿತು ಎಂದು ತಿಳಿಸಿ. ಹೆಚ್ಚು ವಿವರ ಕೊಟ್ಟರೆ ನಿಮಗೆ ಸಹಾಯ ಮಾಡುವುದು ಸುಲಭವಾಗುತ್ತದೆ.",
    },
  },

  categoryLegend: "ಯಾವುದರ ಬಗ್ಗೆ ದೂರು",
  /**
   * Only the label a visitor reads. The value sent to the grievance API is the
   * key itself and never changes with the language.
   */
  categories: {
    service: "ನಮ್ಮ ಸೇವೆ",
    app: "Dealer Kavach app",
    billing: "bill ಅಥವಾ ಪಾವತಿ",
    staff: "ನಮ್ಮ ಸಿಬ್ಬಂದಿ",
    privacy: "ಗೌಪ್ಯತೆ ಅಥವಾ ನಿಮ್ಮ data",
    other: "ಬೇರೆ ವಿಷಯ",
  } satisfies Record<GrievanceCategory, string>,

  /** Under the box, as the visitor types. `{n}` is what is written so far and
      `{max}` the most the form takes. */
  messageCount: "{n} / {max}",
  /** Shown under the box when what was written is too short to send. */
  messageShort: "ದಯವಿಟ್ಟು ಇನ್ನಷ್ಟು ಬರೆಯಿರಿ, ಕನಿಷ್ಠ 10 ಅಕ್ಷರ.",

  /** The API answers in English and its messages are generic, so a failed
      send shows this instead of whatever the server said. */
  errorGeneric: "ನಿಮ್ಮ ದೂರನ್ನು ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  /** Instead of the line above when the form was refused for coming too often:
      trying again at once would only be refused again. */
  errorBusy: "ಈಗ ನಿಮ್ಮಿಂದ ಇನ್ನೊಂದು ದೂರು ತೆಗೆದುಕೊಳ್ಳಲು ಸಾಧ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  /** The failure note ends on a link that starts a call. */
  errorCallLink: "ಅಥವಾ ಈಗಲೇ ನಮಗೆ ಕರೆ ಮಾಡಿ",
  errorEnd: ".",
  /** One line under the failure note when the server named the box it did not
      accept. Only these three: the others the form's own checks catch first. */
  errorField: {
    email: "email ವಿಳಾಸ ಸರಿಯಾಗಿಲ್ಲವೆನಿಸುತ್ತದೆ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.",
    mobile: "mobile ಸಂಖ್ಯೆ ಸರಿಯಾಗಿಲ್ಲವೆನಿಸುತ್ತದೆ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.",
    message: "“ಏನಾಯಿತು” ಎಂಬ ಜಾಗದಲ್ಲಿ ಬರೆದದ್ದನ್ನು ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.",
  },

  privacy: "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಈ ದೂರನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ನಿಮಗೆ ಉತ್ತರಿಸಲು ಮಾತ್ರ ಬಳಸುತ್ತೇವೆ.",
  submit: "ದೂರು ಕಳುಹಿಸಿ",
  submitting: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",

  /* ── after a successful send ── */
  success: {
    badge: "ದೂರು ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
    heading: "ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ದೂರು ನಮಗೆ ತಲುಪಿದೆ.",
    numberLabel: "ನಿಮ್ಮ ದೂರು ಸಂಖ್ಯೆ",
    /** `{email}` is the address the person typed. */
    emailed:
      "ನಿಮ್ಮ ದೂರು ಸಂಖ್ಯೆಯನ್ನು {email} ಗೆ ಕಳುಹಿಸಿದ್ದೇವೆ. ಕಾಣಿಸದಿದ್ದರೆ ಅನಗತ್ಯ ಸಂದೇಶಗಳ ಕಡತದಲ್ಲಿ ನೋಡಿ.",
    /** No email went: it could not be sent, or this was a repeat of one already
        saved. The number on screen is all they may have. `{email}` as above. */
    notEmailed: "ದಯವಿಟ್ಟು ಈ ಸಂಖ್ಯೆಯನ್ನು ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ. {email} ಗೆ email ತಲುಪದಿದ್ದರೆ ಈ ಸಂಖ್ಯೆಯೊಂದೇ ಸಾಕು.",
    keep: "ಈ ಬಗ್ಗೆ ಕರೆ ಮಾಡಿದಾಗ ಅಥವಾ ಬರೆದಾಗ ಈ ಸಂಖ್ಯೆಯನ್ನು ನಮಗೆ ನೀಡಿ.",
    /** Ends on a link that starts a call, so it is stored as the pieces around it. */
    bodyLead: "ನಮ್ಮ ತಂಡದವರು ಪರಿಶೀಲಿಸಿ ನಿಮ್ಮನ್ನು ಮತ್ತೆ ಸಂಪರ್ಕಿಸುತ್ತಾರೆ. ಕಾಯಲು ಆಗುವುದಿಲ್ಲವೇ?",
    callLink: "ನೇರವಾಗಿ ನಮಗೆ ಕರೆ ಮಾಡಿ",
    bodyEnd: ".",
  },
};
