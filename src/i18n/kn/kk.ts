/* Khata Kavach, MDG Services' second product: the page at /khata-kavach.

   It is for petrol pumps that give diesel and petrol on credit to their
   transporters and other regular customers who come in their own trucks, and
   for those transporters. The two apps are Khata Kavach Pump and Khata Kavach
   Transporter, and the keys and anchors below (pump, transporter) match them.

   Outcomes only. The product is the subject of every sentence ("Khata Kavach
   shows..."), and nothing here says how MDG builds or runs it. The name is
   "Khata Kavach" in English and खाता कवच in Hindi; Dealer Kavach stays
   "Dealer's Kavach" in English sentences. */
export const kk = {
  /* ── the head of the page ── */
  meta: {
    /** At most 50 characters (the site's rule for a search title). */
    title: "Khata Kavach: ಕಾಗದದ ಚೀಟಿ ಇಲ್ಲದೆ credit ಮೇಲೆ ಇಂಧನ",
    description:
      "MDG Services ನ Khata Kavach, petrol pumps ಮತ್ತು ಅವುಗಳ transporters ಗೆ ಒಂದೇ ಲೆಕ್ಕಪುಸ್ತಕ. ಮಿತಿ ನಿಗದಿ ಮಾಡಿ, ಪ್ರತಿ ಬಾರಿ ತುಂಬಿಸಿದ ವಿವರ ನೋಡಿ, photo ಸೇರಿಸಿ, ಸಂಖ್ಯೆಯಿರುವ bills ಕಳುಹಿಸಿ.",
    ogTitle: "Khata Kavach · MDG Services",
    /** The one line the structured data gives for the app. */
    appDescription:
      "petrol pump ಮತ್ತು ಅದರ transporters ಗೆ ಒಂದೇ ಲೆಕ್ಕಪುಸ್ತಕ. pump ಪ್ರತಿ credit ಮಿತಿ ನಿಗದಿ ಮಾಡುತ್ತದೆ, transporter ಪ್ರತಿ truck ಗೆ ಕೋರಿಕೆ ಕಳುಹಿಸುತ್ತಾರೆ. ತುಂಬಿಸಿದ ಪ್ರತಿ ಬಾರಿಯ ವಿವರ ಇಬ್ಬರಿಗೂ ಕಾಣುತ್ತದೆ. ಸಂಖ್ಯೆಯಿರುವ bills, WhatsApp ನಲ್ಲಿ PDF ಆಗಿ ಹೋಗುತ್ತವೆ.",
  },
  /** Spoken name of the page in the navbar and breadcrumbs. */
  name: "Khata Kavach",
  /** The page's own navbar links (its sections, not the home page's). */
  navItems: { how: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ", pump: "pump ಮಾಲೀಕರು", transporter: "transporter", faq: "ಪ್ರಶ್ನೆಗಳು" },
  lockupAlt: "Khata Kavach",

  /* ── the first screen ── */
  hero: {
    by: "MDG Services ನಿಂದ",
    headlineLine1: "ಪ್ರತಿ ಲೀಟರ್ ಒಮ್ಮೆ ಬರೆದದ್ದು.",
    headlineLine2: "ಇಬ್ಬರಿಗೂ ಕಾಣುತ್ತದೆ.",
    sub: "Khata Kavach ಒಂದು petrol pump ಮತ್ತು ಅದರ transporters ಗೆ ಒಂದೇ ಲೆಕ್ಕಪುಸ್ತಕ. ಕಾಗದದ ಚೀಟಿ ಬೇಕಿಲ್ಲ.",
    ctaPump: "ನನ್ನ pump ಸೇರಿಸಿ",
    ctaTransporter: "ನಾನು transporter",
    assurances: [
      "ಮೊದಲು ಹಿಂದಿ, ಒಮ್ಮೆ ಒತ್ತಿದರೆ ಇಂಗ್ಲಿಷ್",
      "pump ನಲ್ಲಿ signal ಇಲ್ಲದಿದ್ದರೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      "ಸಾಲ ಕೊಡುವುದಿಲ್ಲ, ನಿಮ್ಮ ಹಣವನ್ನು ಇಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ",
    ],
    phoneAlt:
      "demo pump ನ Khata Kavach Pump: Sharma Roadlines ನ truck UP00 SH 1001 ಗೆ ಇಂಧನ ತುಂಬಿಸುವ screen. ‘ತುಂಬಿಸಬಹುದು’, 200 L diesel ಮತ್ತು Rs 17,524 ನಮೂದಾಗಿದೆ, ಜೊತೆಗೆ truck ನ photo. ತುಂಬಿಸಿದ ದಾಖಲೆಯ ಜೊತೆ photo ಹೋಗುತ್ತದೆ.",
    card: {
      heading: "ಅದೇ ಸಾಲು",
      plate: "UP00 SH 1001",
      detail: "200 L diesel · ಬೆಳಿಗ್ಗೆ 6:31",
      pump: "pump ನವರು ನೋಡಿದ್ದಾರೆ",
      transporter: "transporter ನೋಡಿದ್ದಾರೆ",
    },
  },

  /* ── the paper coupon ── */
  problem: {
    heading: "ಕಾಗದದ ಚೀಟಿಯಿಂದ ಜಗಳ ಶುರು.",
    coupons: [
      "pump ನವರು 200 ಲೀಟರ್ ಎನ್ನುತ್ತಾರೆ. ಚಾಲಕರು 180 ಎನ್ನುತ್ತಾರೆ.",
      "ಚೀಟಿ ಕಳೆದುಹೋಗುತ್ತದೆ, ಹರಿದುಹೋಗುತ್ತದೆ ಅಥವಾ ಎರಡು ಬಾರಿ ಬರೆಯುತ್ತಾರೆ.",
      "ತಿಂಗಳ ಕೊನೆಯಲ್ಲಿ ಯಾರ ಬಾಕಿ ಎಷ್ಟು ಎಂದು ಯಾರಿಗೂ ತಿಳಿಯುವುದಿಲ್ಲ.",
    ],
    close: "Khata Kavach ನಲ್ಲಿ ಚೀಟಿಯ ಬದಲು ಇಬ್ಬರಿಗೂ ಕಾಣುವ ಲೆಕ್ಕಪುಸ್ತಕದಲ್ಲಿ ಒಂದೇ ಸಾಲು.",
  },

  /* ── one day, one shared line ── */
  flow: {
    heading: "ಒಂದು ದಿನ, ಇಬ್ಬರಿಗೂ ಒಂದೇ ಸಾಲು.",
    railLabel: "ಇಬ್ಬರಿಗೂ ಕಾಣುವ ಸಾಲು",
    who: { transporter: "transporter", pump: "pump", both: "ಇಬ್ಬರೂ" },
    steps: [
      {
        who: "transporter",
        text: "ಪ್ರತಿ truck ಗೆ ತಮ್ಮ phone ನಿಂದ ಕೋರಿಕೆ ಕಳುಹಿಸುತ್ತಾರೆ: ಲೀಟರ್, ರೂಪಾಯಿ ಅಥವಾ full tank.",
      },
      {
        who: "pump",
        text: "nozzle ಹತ್ತಿರ ಕೆಲಸ ಮಾಡುವವರು truck ಸಂಖ್ಯೆಯ ಕೊನೆಯ 4 ಅಂಕಿ ನಮೂದಿಸುತ್ತಾರೆ. screen ನಲ್ಲಿ ದೀಪದ ಬಣ್ಣ ಮತ್ತು ಉಳಿದ credit ಕಾಣುತ್ತದೆ.",
      },
      {
        who: "pump",
        text: "ಇಂಧನ ತುಂಬಿಸಿ, dispenser ನಲ್ಲಿ ಕಂಡ ರೂಪಾಯಿ ಮೊತ್ತ ನಮೂದಿಸುತ್ತಾರೆ. ಇಂದಿನ ದರದಲ್ಲಿ ಲೀಟರ್ ಲೆಕ್ಕ ಬರುತ್ತದೆ. ಬೇಕಿದ್ದರೆ photo ಸೇರಿಸಿ “Done” ಒತ್ತುತ್ತಾರೆ.",
      },
      {
        who: "both",
        text: "phone online ಆದ ಕೂಡಲೇ ಎರಡೂ phones ನಲ್ಲಿ ಅದೇ ಸಾಲು ಕಾಣುತ್ತದೆ.",
      },
    ],
  },

  /* ── for the pump owner ── */
  pump: {
    heading: "ಪ್ರತಿ transporter ನ ಬಾಕಿ ಮತ್ತು ಪಾವತಿಯಾದ ಮೊತ್ತ ನೋಡಿ.",
    rows: [
      "ಪ್ರತಿ transporter ಗೆ credit ಮಿತಿ ನಿಗದಿ ಮಾಡಿ.",
      "ನೀವು ಆರಿಸಿದ transporter ಗೆ ಕೋರಿಕೆ ಇಲ್ಲದೆಯೂ manager ನ PIN ಬಳಸಿ ಇಂಧನ ತುಂಬಿಸಬಹುದು.",
      "ಇಂದಿನ credit, ಈ ತಿಂಗಳ credit, ಬಂದ ಹಣ ಮತ್ತು bills ನ ಬಾಕಿ ನೋಡಿ.",
      "ಮಿತಿಯ ಹತ್ತಿರ ಬಂದ transporter ಕಾಣುತ್ತಾರೆ. ಒಮ್ಮೆ ಒತ್ತಿ WhatsApp ನಲ್ಲಿ ಹಣ ಕೇಳಬಹುದು.",
      "ಪ್ರತಿ ದಿನ ಬೆಳಿಗ್ಗೆ 6ರಿಂದ ಪ್ರತಿ ಇಂಧನದ ದರ ಒಮ್ಮೆ ನಮೂದಿಸಿ, ಅಥವಾ ಒಮ್ಮೆ ಒತ್ತಿ ನಿನ್ನೆಯ ದರ ಬಳಸಿ.",
      "pump ನಲ್ಲಿ ಎಲ್ಲರೂ ತಮ್ಮದೇ 6 ಅಂಕಿಯ PIN ಬಳಸಿ ಒಳಗೆ ಬರುತ್ತಾರೆ. ಮಾಲೀಕರ WhatsApp ಗೆ ಬಂದ code ಇದ್ದರೆ ಮಾತ್ರ ಹೊಸ phone ಸೇರಿಸಬಹುದು. ಯಾವ phone ನ ಪ್ರವೇಶವನ್ನಾದರೂ ನಿಲ್ಲಿಸಬಹುದು. ಮಿತಿ ಮೀರಿದರೂ manager ನ PIN ಬಳಸಿ ಒಮ್ಮೆ ಇಂಧನ ತುಂಬಿಸಬಹುದು.",
      "ಯಾವುದೇ ಇಂಧನ ತುಂಬಿಸಿದ ದಾಖಲೆಗೆ truck ಅಥವಾ ಚೀಟಿಯ photo ಸೇರಿಸಿ.",
      "ಒಮ್ಮೆ ಒತ್ತಿದರೆ ಸಂಖ್ಯೆಯಿರುವ bill ಸಿದ್ಧ: ನಿಮ್ಮ letterhead ನ PDF, ನಿಮ್ಮದೇ ಸಂಖ್ಯೆಯಿಂದ WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಬಹುದು.",
      "bill ಗೆ ಹಣ ಬಂದಾಗ ಅದು ಪಾವತಿಯಾಗಿದೆ ಎಂದು ಗುರುತಾಗುತ್ತದೆ. ಅಷ್ಟು credit ಮತ್ತೆ ಸಿಗುತ್ತದೆ.",
    ],
    cta: "ನನ್ನ pump ಅನ್ನು app ನಲ್ಲಿ ಸೇರಿಸಿ",
    appLink: "Pump app ತೆರೆಯಿರಿ (web)",
    alts: [
      "demo pump ನ Khata Kavach Pump ನ ಇಂದಿನ screen: ಇಂದು ಕೊಟ್ಟ credit, bills ನ ಬಾಕಿ ಮತ್ತು ಈ ತಿಂಗಳ credit.",
      "demo pump ನ Khata Kavach Pump ನಲ್ಲಿ ಒಬ್ಬ transporter ನ ಪುಟ (Sharma Roadlines): ಮಿತಿಯಲ್ಲಿ ಎಷ್ಟು ಬಾಕಿಯಿದೆ, “Record a payment” button ಮತ್ತು ಅವರ bills.",
    ],
  },

  /* ── for the transporter ── */
  transporter: {
    heading: "ದಿನದ ಕೋರಿಕೆಗಳನ್ನು ನಿಮ್ಮ phone ನಿಂದ ಕಳುಹಿಸಿ. ತುಂಬಿಸಿದ ಪ್ರತಿ ಬಾರಿಯ ವಿವರ ಮತ್ತು ಪ್ರತಿ bill ನೋಡಿ.",
    rows: [
      "trucks ಆರಿಸಿ. ಪ್ರತಿಯೊಂದಕ್ಕೂ ಎಷ್ಟು ಬೇಕು ಎಂದು ಹೇಳಿ (ಲೀಟರ್, ರೂಪಾಯಿ ಅಥವಾ full tank, diesel ಅಥವಾ petrol). ಕೆಲವು ಬಾರಿ ಒತ್ತಿದರೆ ಕೋರಿಕೆ ಹೋಗುತ್ತದೆ.",
      "ತುಂಬಿಸಿದ ಕೂಡಲೇ ವಿವರ ಕಾಣುತ್ತದೆ: truck, ಲೀಟರ್ ಮತ್ತು ಮೊತ್ತ. nozzle ಬಳಿ ಕೆಲಸ ಮಾಡುವವರು ತೆಗೆದಿದ್ದರೆ photo ಕೂಡ ಕಾಣುತ್ತದೆ.",
      "ಪ್ರತಿ pump ಗೆ ನಿಮ್ಮ ಮಿತಿ, ಬಾಕಿ ಮತ್ತು ನೀವು ಕೊಟ್ಟ ಹಣ.",
      "ಪ್ರತಿ pump ನ ಎಲ್ಲ bills ಒಂದೇ ಕಡೆ, ಬಾಕಿ ಮತ್ತು ತೆರೆಯಲು PDF ಜೊತೆ.",
      "UPI ಮೂಲಕ bill ಪಾವತಿಸಿ. ಮೊತ್ತ ತುಂಬಿರುವ ನಿಮ್ಮ UPI app ತೆರೆಯುತ್ತದೆ. ಹಣ ನೇರವಾಗಿ pump ಗೆ ಹೋಗುತ್ತದೆ.",
      "ತಪ್ಪಾಗಿ ಕಳುಹಿಸಿದ್ದೀರಾ? ಇಂಧನ ತುಂಬಿಸುವ ಮೊದಲು ಕೋರಿಕೆಯನ್ನು ಹಿಂತೆಗೆದುಕೊಳ್ಳಿ.",
      "manager (ಮುಂಶಿ) ಸೇರಿಸಿ. ಅವರು ತಮ್ಮದೇ phone ಮತ್ತು 6 ಅಂಕಿಯ PIN ಬಳಸಿ ಕೋರಿಕೆ ಕಳುಹಿಸಬಹುದು.",
      "ನಿಮ್ಮದೇ mobile ಸಂಖ್ಯೆಯಿಂದ ನೋಂದಾಯಿಸಿ. WhatsApp ನಲ್ಲಿ code ಬರುತ್ತದೆ, ನಂತರ 6 ಅಂಕಿಯ PIN ಮಾಡಿ. ನಿಮ್ಮ pump ನಿಮ್ಮ ಸಂಖ್ಯೆ ಸೇರಿಸಿದಾಗ ಅದು app ನಲ್ಲಿ ಕಾಣುತ್ತದೆ. ಅದರ ಷರತ್ತುಗಳನ್ನು ನೀವು ಒಪ್ಪುತ್ತೀರಿ. ನಿಮ್ಮ pump ನಿಮಗೆ WhatsApp ನಲ್ಲಿ link ಕೂಡ ಕಳುಹಿಸಬಹುದು.",
    ],
    appLink: "Transporter app ತೆರೆಯಿರಿ (web)",
    alts: [
      "Khata Kavach Transporter ನ ಕೋರಿಕೆಯ screen: ಲೀಟರ್, ರೂಪಾಯಿ ಅಥವಾ full tank, diesel ಅಥವಾ petrol ಮತ್ತು ಬೇಗ ಆರಿಸಬಹುದಾದ ಲೀಟರ್ ಪ್ರಮಾಣ.",
      "Khata Kavach Transporter ನ bills ವಿಭಾಗ: bills ನ ಬಾಕಿ ಮತ್ತು ಪಾವತಿಯಾಗದ ಒಂದು bill ಇರುವ ಪಟ್ಟಿ.",
    ],
  },

  /* ── at the nozzle: the demo ── */
  nozzle: {
    heading: "truck ಸಂಖ್ಯೆ ನಮೂದಿಸಿ. ದೀಪದ ಬಣ್ಣ ನೋಡಿ.",
    intro: "nozzle ಬಳಿ ಕೆಲಸ ಮಾಡುವವರಿಗೆ ಮೂರು ಬಣ್ಣದ ದೀಪಗಳಲ್ಲಿ ಒಂದು ಕಾಣುತ್ತದೆ. ಜೊತೆಗೆ ಕಾರಣ ಮತ್ತು ಮುಂದೆ ಏನು ಮಾಡಬೇಕೆಂದು ಕಾಣುತ್ತದೆ.",
    label: "ಉದಾಹರಣೆಯ trucks ಬಳಸಿ ನೋಡಿ",
    caption: "ಉದಾಹರಣೆಯ trucks ಮತ್ತು ಮೊತ್ತಗಳು.",
    /** Each light says a word and the next step, so colour is never the only signal. */
    states: {
      go: { word: "ತುಂಬಿಸಬಹುದು", line: "200 L ತುಂಬಿಸಿ", sub: "diesel", name: "Sharma Roadlines" },
      wait: { word: "manager ಗೆ ಕರೆ ಮಾಡಿ", line: "credit ಮಿತಿ ಮೀರಿದೆ.", sub: "", name: "Gupta Transport" },
      stop: {
        word: "credit ಇಲ್ಲ",
        line: "ಈ truck ಗೆ ಇಂದು ಕೋರಿಕೆ ಇಲ್ಲ.",
        sub: "ನಗದು ಪಡೆದು ತುಂಬಿಸಬಹುದು.",
        name: "Sharma Roadlines",
      },
    },
    lightLabels: { go: "ಹಸಿರು ದೀಪ", wait: "ಅಂಬರ್ ಬಣ್ಣದ ದೀಪ", stop: "ಕೆಂಪು ದೀಪ" },
  },

  /* ── trust ── */
  trust: {
    heading: "ನಾವು ಸಾಲ ಕೊಡುವುದಿಲ್ಲ. ಲೆಕ್ಕ ಇಡುತ್ತೇವೆ.",
    blocks: [
      {
        lead: "Khata Kavach ಸಾಲ ಕೊಡುವುದಿಲ್ಲ ಮತ್ತು ನಿಮ್ಮ ಹಣವನ್ನು ಇಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ.",
        rest: "transporters ನೇರವಾಗಿ pump ಗೆ ಹಣ ಕೊಡುತ್ತಾರೆ. pump ಬಂದ ಹಣವನ್ನು ದಾಖಲಿಸುತ್ತದೆ.",
      },
      {
        lead: "ಹಿಂದಿನ ದಾಖಲೆಯನ್ನು ಬದಲಾಯಿಸುವುದಿಲ್ಲ.",
        rest: "ತಿದ್ದುಪಡಿಗೆ ಹೊಸ ಸಾಲು ಸೇರಿಸುತ್ತೇವೆ. ಹಳೆಯ ವಿವರ ಹಾಗೇ ಉಳಿಯುತ್ತದೆ.",
      },
      {
        lead: "pump ನಲ್ಲಿ signal ಇಲ್ಲವೇ?",
        rest: "ತುಂಬಿಸಿದ ವಿವರ phone ನಲ್ಲಿ ಉಳಿದು, ನಂತರ ಹೋಗುತ್ತದೆ. ಆಮೇಲೆ ಅದರ photo ಹೋಗುತ್ತದೆ.",
      },
      {
        lead: "ಎರಡೂ ಕಡೆಯವರಿಗೆ ತಮ್ಮ ಲೆಕ್ಕ ಮಾತ್ರ ಕಾಣುತ್ತದೆ.",
        rest: "transporter ಗೆ ಅವರ ಲೆಕ್ಕ ಕಾಣುತ್ತದೆ, pump ಗೆ ಅದರ transporters ನ ಲೆಕ್ಕ ಕಾಣುತ್ತದೆ. nozzle ಬಳಿ ಕೆಲಸ ಮಾಡುವವರಿಗೆ transporter ನ phone ಸಂಖ್ಯೆ ಕಾಣುವುದಿಲ್ಲ.",
      },
      {
        lead: "MDG Services ನ ತಂಡದವರು ಕರೆ ಸ್ವೀಕರಿಸುತ್ತಾರೆ,",
        rest: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ.",
      },
    ],
  },

  /* ── questions ── */
  faq: {
    sectionAria: "Khata Kavach ಬಗ್ಗೆ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    heading: "ಪ್ರಶ್ನೆಗಳಿಗೆ ಸರಳ ಉತ್ತರ.",
    items: [
      {
        q: "ಇದು ಯಾರಿಗೆ?",
        a: "ತಮ್ಮದೇ trucks ಮತ್ತು ವಾಹನಗಳಲ್ಲಿ ಬರುವ transporters, ವಾಹನ ಪಡೆ ಮಾಲೀಕರು ಮತ್ತು ಇತರ ಖಾಯಂ ಗ್ರಾಹಕರಿಗೆ diesel ಮತ್ತು petrol ಅನ್ನು credit ಮೇಲೆ ಕೊಡುವ petrol pumps ಗೆ. ಆ pumps ನಿಂದ ಖರೀದಿಸುವ transporters ಮತ್ತು ವಾಹನ ಪಡೆ ಮಾಲೀಕರಿಗೂ. ಯಾವ ತೈಲ ಕಂಪನಿಯ pump ಆದರೂ ಬಳಸಬಹುದು. MDG Services ಗೆ ಯಾವುದೇ ತೈಲ ಕಂಪನಿಯ ಜೊತೆ ಸಂಬಂಧ ಇಲ್ಲ.",
      },
      {
        q: "ಯಾವ ಇಂಧನಗಳಿಗೆ ಬಳಸಬಹುದು?",
        a: "pump ಮಾರುವ ನಾಲ್ಕು ಇಂಧನಗಳಿಗೆ: diesel, petrol, premium diesel ಮತ್ತು premium petrol, ಲೀಟರ್ ಲೆಕ್ಕದಲ್ಲಿ.",
      },
      {
        q: "transporter ಕೋರಿಕೆ ಕಳುಹಿಸದಿದ್ದರೆ ಏನು?",
        a: "ಕೆಂಪು ದೀಪ ಕಾಣುತ್ತದೆ, “credit ಇಲ್ಲ”. nozzle ಬಳಿ ಕೆಲಸ ಮಾಡುವವರು ನಗದು ಪಡೆದು ತುಂಬಿಸಬಹುದು. ನೀವು ಆರಿಸಿದ transporter ಗೆ ಕೋರಿಕೆ ಇಲ್ಲದೆಯೂ manager ನ PIN ಬಳಸಿ ತುಂಬಿಸಲು ಅವಕಾಶ ಕೊಡಬಹುದು.",
      },
      {
        q: "bills ಹೇಗೆ ಮಾಡುವುದು?",
        a: "ಇನ್ನೂ bill ಮಾಡದ ಇಂಧನ ತುಂಬಿಕೆಗಳಿಂದ pump ಪ್ರತಿ transporter ಗೆ ಸಂಖ್ಯೆಯಿರುವ bill ಮಾಡುತ್ತದೆ. pump ನ letterhead ನಲ್ಲಿ PDF ಬರುತ್ತದೆ. ಒಟ್ಟು ಮೊತ್ತ ಅಂಕಿ ಮತ್ತು ಅಕ್ಷರಗಳಲ್ಲಿ, bank ವಿವರ ಮತ್ತು UPI QR ಇರುತ್ತವೆ. pump ತನ್ನ WhatsApp ನಿಂದ ಕಳುಹಿಸುತ್ತದೆ. transporter UPI ಮೂಲಕ ಪಾವತಿಸಬಹುದು, pump ಪಾವತಿಯಾಗಿದೆ ಎಂದು ಗುರುತಿಸುತ್ತದೆ. ಇದು ಸಂಖ್ಯೆಯಿರುವ bill. GST ತೆರಿಗೆ invoice ಅಲ್ಲ.",
      },
      {
        q: "ಇದು ಸಾಲ ಕೊಡುತ್ತದೆಯೇ ಅಥವಾ ಹಣ ಇಟ್ಟುಕೊಳ್ಳುತ್ತದೆಯೇ?",
        a: "ಇಲ್ಲ. ಸಾಲ ಕೊಡುವುದಿಲ್ಲ ಮತ್ತು ಹಣವನ್ನು ಇಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ. ಹಣ ನೇರವಾಗಿ pump ಗೆ ಹೋಗುತ್ತದೆ. pump ಅದನ್ನು ದಾಖಲಿಸುತ್ತದೆ.",
      },
      {
        q: "pump ನಲ್ಲಿ signal ಇಲ್ಲದಿದ್ದರೆ ಏನು?",
        a: "nozzle ಬಳಿ ಕೆಲಸ ಮಾಡುವವರು ಇಂಧನ ತುಂಬಿಸಿ photo ಜೊತೆ ದಾಖಲಿಸಬಹುದು. phone online ಆದ ಮೇಲೆ ಎರಡೂ ಕಡೆಯವರಿಗೆ ಆ ಸಾಲು ಕಾಣುತ್ತದೆ.",
      },
      {
        q: "transporter ತಾವೇ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಬಹುದೇ?",
        a: "ಹೌದು. Transporter app ತೆರೆದು ತಮ್ಮದೇ mobile ಸಂಖ್ಯೆ ಮತ್ತು WhatsApp ನಲ್ಲಿ ಬಂದ code ನಮೂದಿಸುತ್ತಾರೆ. ಹೆಸರು ಕೊಟ್ಟು 6 ಅಂಕಿಯ PIN ಮಾಡುತ್ತಾರೆ. pump ಅವರ ಸಂಖ್ಯೆ ಸೇರಿಸಿ, ಅವರು ಆ pump ನ ಷರತ್ತು ಒಪ್ಪಿದ ಮೇಲೆ ಮಾತ್ರ credit ಆರಂಭವಾಗುತ್ತದೆ. pump ಅವರಿಗೆ WhatsApp ನಲ್ಲಿ link ಕೂಡ ಕಳುಹಿಸಬಹುದು. pump ಮಾಲೀಕರು Pump app ನಲ್ಲಿ ಸುಮಾರು ಒಂದು ನಿಮಿಷದಲ್ಲಿ ತಮ್ಮ pump ಸೇರಿಸಬಹುದು.",
      },
      {
        q: "nozzle ಬಳಿ ಕೆಲಸ ಮಾಡುವವರಿಗೆ ತರಬೇತಿ ಬೇಕೇ?",
        a: "ಏನು ಮಾಡಬೇಕೆಂದು screen ತೋರಿಸುತ್ತದೆ: truck ಸಂಖ್ಯೆಯ ಕೊನೆಯ 4 ಅಂಕಿ, ದೀಪದ ಬಣ್ಣ, ಲೀಟರ್ ಮತ್ತು ರೂಪಾಯಿ, “Done”. ನಿಮ್ಮ ತಂಡಕ್ಕೆ ನಾವು ತೋರಿಸುತ್ತೇವೆ.",
      },
      {
        q: "Android app ಇದೆಯೇ?",
        a: "ಈಗ ಎರಡೂ apps phone ನ browser ನಲ್ಲಿ ತೆರೆಯುತ್ತವೆ. Android apps Google Play ಗೆ ಬರಲಿವೆ.",
      },
      {
        q: "ಬೆಲೆ ಎಷ್ಟು?",
        a: "Khata Kavach ಹೊಸದಾಗಿರುವ ತನಕ ಉಚಿತ. ಎಂದಾದರೂ ಇದು ಬದಲಾದರೆ, ಶುಲ್ಕ ವಿಧಿಸುವುದಕ್ಕೆ ಸಾಕಷ್ಟು ಮೊದಲೇ ನಿಮಗೆ ತಿಳಿಸುತ್ತೇವೆ.",
      },
      {
        q: "ನನಗೆ Dealer's Kavach ಇನ್ನೂ ಬೇಕೇ?",
        a: "ಇವು ಬೇರೆ ಬೇರೆ apps. Dealer's Kavach petrol pump dealer ನ ಕಾಗದಪತ್ರದ ಕೆಲಸ ನೋಡಿಕೊಳ್ಳುತ್ತದೆ. Khata Kavach, transporters ಗೆ credit ಮೇಲೆ ಕೊಡುವ ಇಂಧನದ ಲೆಕ್ಕ ನೋಡಿಕೊಳ್ಳುತ್ತದೆ. ನಿಮಗೆ ಬೇಕಾದ ಒಂದನ್ನು ಅಥವಾ ಎರಡನ್ನೂ ಬಳಸಿ.",
      },
    ],
  },

  /* ── the guides: a few live pages on giving fuel on credit ── */
  guides: {
    sectionAria: "credit ಮೇಲೆ ಇಂಧನ ಕೊಡುವ ಬಗ್ಗೆ ಮಾರ್ಗದರ್ಶಿಗಳು",
    heading: "credit ಮೇಲೆ ಇಂಧನ, ಸರಳ ಮಾತಿನಲ್ಲಿ.",
    intro: "credit ಮಿತಿ, ಹಣ ಪಡೆಯುವುದು, bills ಮತ್ತು Khata Kavach ಹೇಗೆ ಹೋಲುತ್ತದೆ ಎಂಬ ಬಗ್ಗೆ ಚಿಕ್ಕ ಪುಟಗಳು, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ.",
    all: "ಎಲ್ಲ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ನೋಡಿ",
  },

  /* ── the way in ── */
  cta: {
    heading: "ಕಾಗದದ ಚೀಟಿಗೆ ವಿದಾಯ ಹೇಳಿ.",
    sub: "Pump app ನಲ್ಲಿ ಸುಮಾರು ಒಂದು ನಿಮಿಷದಲ್ಲಿ ನಿಮ್ಮ pump ಸೇರಿಸಿ. ನಂತರ WhatsApp ನಲ್ಲಿ ನಿಮ್ಮ transporters ಸೇರಿಸಿ. ಮೊದಲು ಮಾತನಾಡಬೇಕೇ? ನಮಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ.",
    startLabel: "ನನ್ನ pump ಅನ್ನು app ನಲ್ಲಿ ಸೇರಿಸಿ",
    callLabel: "ನಮಗೆ ಕರೆ ಮಾಡಿ",
    formTitle: "ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ",
    roleLabel: "ನಾನು",
    rolePump: "pump ಮಾಲೀಕರು",
    roleTransporter: "transporter",
    roleTagPump: "pump ಮಾಲೀಕರು",
    roleTagTransporter: "transporter",
    fieldName: "ನಿಮ್ಮ ಹೆಸರು",
    fieldPhone: "phone",
    fieldOutlet: "pump ಅಥವಾ ಕಂಪನಿ (ಕೊಡಬಹುದು)",
    submit: "ಮತ್ತೆ ಕರೆ ಮಾಡಲು ಕೇಳಿ",
    alreadyLabel: "ಈಗಾಗಲೇ ಸೇರಿಸಿದ್ದೀರಾ?",
    openPump: "Pump app ತೆರೆಯಿರಿ",
    openTransporter: "Transporter app ತೆರೆಯಿರಿ",
  },
};
