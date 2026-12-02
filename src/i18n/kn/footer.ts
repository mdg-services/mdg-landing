/* The dark footer.

   Two of its lines used to sit in content.ts as BRAND.promise and
   BRAND.hours. Both are sentences rather than facts, so both moved here.
   BRAND.tagline did not move: "Fueling Success" is a brand line and stays
   in English on the Hindi page too.

   The registered company name, the CIN and the current year are facts, so
   they are filled into these strings when the footer renders instead of
   being written into them. Where such a fact carries its own markup, as the
   company name does in the paragraph under the logo, the sentence is stored
   as the two halves around it instead of as a placeholder. */
export const footer = {
  /* ── the brand column ── */
  /** The muted line under "Dealer's कवच". */
  promise: "petrol pump dealers ಮತ್ತು ಅವರಿಂದ ಇಂಧನ ಖರೀದಿಸುವ transporters ಗಾಗಿ apps.",
  /** `{tagline}` is BRAND.tagline, which stays English in both languages,
      so the sentence is written around it rather than starting with it. */
  satisfaction: "{tagline}. ನಿಮ್ಮ ತೃಪ್ತಿಯೇ ನಮ್ಮ ಶಕ್ತಿ.",
  /** The company name is printed in white, which is what breaks this
      sentence in two. Each half carries its own spacing, and `{cin}` is
      filled in from content.ts so the registration clause can sit wherever
      the language wants it. */
  legalBeforeName: "MDG Services ಎಂಬ ಬ್ರ್ಯಾಂಡ್ ನಡೆಸುವ ಕಂಪನಿ ",
  legalAfterName: ". ಇದು ಭಾರತದಲ್ಲಿ ನೋಂದಣಿಯಾಗಿದೆ (CIN {cin}).",
  /** The WhatsApp accounts' names, BRAND.whatsappNames, are printed in white
      like the company name above them, so this sentence is stored as the
      pieces around the two names. */
  whatsappBefore: "WhatsApp ನಲ್ಲಿ ನಮ್ಮ ವ್ಯಾಪಾರದ ಖಾತೆಗಳು ",
  whatsappJoin: " ಮತ್ತು ",
  whatsappAfter: ".",

  /* ── the two link columns ── */
  exploreHeading: "ಇನ್ನಷ್ಟು ನೋಡಿ",
  /** Keyed by the anchor each link points at, so a label never depends on
      the order of the list. Deliberately not shared with `nav`: the top bar
      says "The app" where the footer says "Services". */
  explore: {
    services: "ಸೇವೆಗಳು",
    film: "film ನೋಡಿ",
    why: "ನಮ್ಮನ್ನು ಏಕೆ ಆರಿಸಬೇಕು",
    process: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    contact: "ಸಂಪರ್ಕಿಸಿ",
  },
  /** Last in the same list, but a route rather than an anchor. */
  register: "app ಪಡೆಯಿರಿ",
  /** And the grievance page, last in the list. */
  grievance: "ದೂರುಗಳು",
  /** The dealer guides to the Marketing Discipline Guidelines: plain static pages, so a plain link, not a route. */
  mdgGuide: "dealers ಗೆ ಮಾರ್ಗದರ್ಶಿಗಳು",
  pumpGuide: "petrol pump ಮಾರ್ಗದರ್ಶಿ: pump ತೆರೆಯುವುದು ಮತ್ತು ನಡೆಸುವುದು",

  /** The apps column: Dealer's Kavach on this page, Khata Kavach on its own. */
  appsHeading: "ನಮ್ಮ apps",
  dealerApp: "Dealer's Kavach",
  /** Under the app's Google Play link: the same account in Chrome on a computer. */
  dealerChrome: "ನಿಮ್ಮ ಕಂಪ್ಯೂಟರ್‌ಗೆ · Chrome extension",
  khataApp: "Khata Kavach",
  /** The Khata Kavach guides' front door: a plain link (guide addresses keep their trailing slash). */
  khataGuides: "credit ಮೇಲೆ ಇಂಧನ ಕೊಡುವ ಬಗ್ಗೆ ಮಾರ್ಗದರ್ಶಿಗಳು",
  /** Not a link: the Android app is not on Google Play yet. */
  khataTransporterIos: "Transporter app · App Store",
  khataAndroid: "Android ಗಾಗಿ Khata Kavach: Google Play ಗೆ ಬರಲಿದೆ",

  /** The row under the columns: the company, and the rules a customer is under. */
  companyHeading: "ಕಂಪನಿ",
  company: {
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    contact: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
    /** The pricing page; the home page's pricing band is reached from the top bar. */
    pricing: "ಬೆಲೆ",
  },
  policiesHeading: "ನೀತಿಗಳು",
  policies: {
    terms: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
    refund: "ಹಣ ಮರುಪಾವತಿ ಮತ್ತು ರದ್ದು",
    shipping: "ರವಾನೆ ಮತ್ತು ವಿತರಣೆ",
  },

  reachHeading: "ಸಂಪರ್ಕಿಸಿ",
  /** When the toll-free line is open. Drawn in capitals by CSS, so it is
      written here in ordinary case. */
  hours: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ",

  /* ── the hairline at the bottom ── */
  /** `{year}` is the current year and `{name}` the registered company. */
  copyright: "© {year} {name}. ಎಲ್ಲ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
  brandLine: "MDG Services ಎಂಬುದು {name} ನ ಬ್ರ್ಯಾಂಡ್ · CIN: {cin}",
  /** The privacy page itself is English only. Its link is not. It sits in the Policies row. */
  privacy: "ಗೌಪ್ಯತಾ ನೀತಿ",
  madeFor: "ಭಾರತದ ಇಂಧನ ಬಂಕ್ dealers ಗಾಗಿ ಮಾಡಿದ್ದು",
};
