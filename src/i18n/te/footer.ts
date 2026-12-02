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
  promise: "Petrol pump dealers, వారి దగ్గర fuel కొనే transporters కోసం apps.",
  /** `{tagline}` is BRAND.tagline, which stays English in both languages,
      so the sentence is written around it rather than starting with it. */
  satisfaction: "{tagline}. మీరు సంతృప్తిగా ఉంటే మాకు మరింత ఉత్సాహం.",
  /** The company name is printed in white, which is what breaks this
      sentence in two. Each half carries its own spacing, and `{cin}` is
      filled in from content.ts so the registration clause can sit wherever
      the language wants it. */
  legalBeforeName: "MDG Services అనేది ",
  legalAfterName: " నిర్వహించే brand. ఈ కంపెనీ భారతదేశంలో నమోదైంది (CIN {cin}).",
  /** The WhatsApp accounts' names, BRAND.whatsappNames, are printed in white
      like the company name above them, so this sentence is stored as the
      pieces around the two names. */
  whatsappBefore: "WhatsApp లో మా business accounts ",
  whatsappJoin: ", ",
  whatsappAfter: " పేర్లతో ఉన్నాయి.",

  /* ── the two link columns ── */
  exploreHeading: "చూడండి",
  /** Keyed by the anchor each link points at, so a label never depends on
      the order of the list. Deliberately not shared with `nav`: the top bar
      says "The app" where the footer says "Services". */
  explore: {
    services: "సేవలు",
    film: "వీడియో చూడండి",
    why: "మమ్మల్ని ఎందుకు ఎంచుకోవాలి",
    process: "పని చేసే పద్ధతి",
    contact: "సంప్రదించండి",
  },
  /** Last in the same list, but a route rather than an anchor. */
  register: "App తీసుకోండి",
  /** And the grievance page, last in the list. */
  grievance: "ఫిర్యాదులు",
  /** The dealer guides to the Marketing Discipline Guidelines: plain static pages, so a plain link, not a route. */
  mdgGuide: "Dealers కోసం మార్గదర్శకాలు",
  pumpGuide: "Petrol pump మార్గదర్శిని: pump తెరవడం, నడపడం",

  /** The apps column: Dealer's Kavach on this page, Khata Kavach on its own. */
  appsHeading: "మా apps",
  dealerApp: "Dealer's Kavach",
  /** Under the app's Google Play link: the same account in Chrome on a computer. */
  dealerChrome: "మీ computer కోసం · Chrome extension",
  khataApp: "Khata Kavach",
  /** The Khata Kavach guides' front door: a plain link (guide addresses keep their trailing slash). */
  khataGuides: "Credit మీద fuel ఇవ్వడం గురించి మార్గదర్శకాలు",
  /** Not a link: the Android app is not on Google Play yet. */
  khataTransporterIos: "Transporter app · App Store",
  khataAndroid: "Android కోసం Khata Kavach: త్వరలో Google Play లో",

  /** The row under the columns: the company, and the rules a customer is under. */
  companyHeading: "కంపెనీ",
  company: {
    about: "మా గురించి",
    contact: "సంప్రదించండి",
    /** The pricing page; the home page's pricing band is reached from the top bar. */
    pricing: "ధరలు",
  },
  policiesHeading: "విధానాలు",
  policies: {
    terms: "నియమాలు, షరతులు",
    refund: "Refund, రద్దు",
    shipping: "Shipping, delivery",
  },

  reachHeading: "మమ్మల్ని సంప్రదించండి",
  /** When the toll-free line is open. Drawn in capitals by CSS, so it is
      written here in ordinary case. */
  hours: "ప్రతిరోజూ ఉదయం 9 నుంచి రాత్రి 9 వరకు",

  /* ── the hairline at the bottom ── */
  /** `{year}` is the current year and `{name}` the registered company. */
  copyright: "© {year} {name}. అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి.",
  brandLine: "MDG Services అనేది {name} నిర్వహించే brand · CIN: {cin}",
  /** The privacy page itself is English only. Its link is not. It sits in the Policies row. */
  privacy: "వ్యక్తిగత సమాచారం రక్షణ విధానం",
  madeFor: "భారతదేశంలోని fuel station dealers కోసం తయారు చేశాం",
};
