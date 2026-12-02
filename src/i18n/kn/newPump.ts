/* /new-pump: Kavach Shuruaat (ADR 0058; called New Pump Guide while it was
   built), the rule-book chat inside the Dealer Kavach app for someone planning
   a petrol pump.

   Rules for these words, because the reader is about to spend money on a
   dream:
   - Never promise, or let a sentence imply, that anyone will get a dealership,
     a licence or an approval. The oil company, PESO and the highway authority
     decide; we say so more than once.
   - The sample answers (ADR 0059 §6) are short and correct, from public
     documents only, and each names its source and date: the highway
     ministry's (MoRTH) norms of 26 June 2020, the oil companies' June 2023
     dealer selection brochure, the Petroleum Rules 2002. Never a figure from
     a document that is not public.
   - Prices come in as {facts} (lib/docText.ts docFacts), never typed here.
   - No pay button and no "pay in the app": payment is a link on WhatsApp or
     SMS (Play's payments policy, ADR 0022 §1).
   - Nobody is named "Sir". Plain words; one idea per sentence.
   - Refunds (ADR 0058 §13.2): no first-month money-back, no refund of a
     started month, and a refund question in the chat goes to the team. */
export const newPump = {
  meta: {
    title: "Kavach Shuruaat: petrol pump ತೆರೆಯುವ ಬಗ್ಗೆ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ · MDG Services",
    description:
      "petrol pump ತೆರೆಯಲು ಯೋಚಿಸುತ್ತಿದ್ದೀರಾ? Dealer Kavach app ನ Kavach Shuruaat ಅಧಿಕೃತ ನಿಯಮ ಪುಸ್ತಕಗಳಿಂದ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತರ ಕೊಡುತ್ತದೆ. ತಿಂಗಳಿಗೆ {newPumpPrice} + GST.",
    ogTitle: "Kavach Shuruaat: petrol pump ತೆರೆಯುವ ಬಗ್ಗೆ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ",
  },
  /** The product's name, as the app and the menu say it. */
  name: "Kavach Shuruaat",

  hero: {
    eyebrow: "Dealer Kavach app ನಲ್ಲಿ",
    heading: "petrol pump ತೆರೆಯಲು ಯೋಚಿಸುತ್ತಿದ್ದೀರಾ? ಏನು ಬೇಕಾದರೂ ಕೇಳಿ.",
    intro:
      "petrol pump ತೆರೆಯುವ ಮತ್ತು ನಡೆಸುವ ಬಗ್ಗೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ Kavach Shuruaat ಅಧಿಕೃತ ನಿಯಮ ಪುಸ್ತಕಗಳಿಂದ ಸರಳ ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತರ ಕೊಡುತ್ತದೆ. ಜಮೀನು, ದೂರದ ಮಿತಿ, licences, dealer ಆಯ್ಕೆ, ಕಟ್ಟುವುದು ಮತ್ತು ತೆರೆಯುವುದು. ವಿಷಯ ಗೊತ್ತಿರುವ ಸ್ನೇಹಿತರನ್ನು ಹೇಗೆ ಕೇಳುತ್ತೀರೋ ಹಾಗೆಯೇ ಕೇಳಿ.",
    price: "ತಿಂಗಳಿಗೆ {newPumpPrice} + {newPumpGstPercent} GST",
    priceNote: "ತಿಂಗಳಿಗೆ ಒಟ್ಟು {newPumpTotal}, autopay ಮೂಲಕ. ಮೊದಲ ಪಾವತಿ ಆದಾಗ ಶುರುವಾಗುತ್ತದೆ.",
    storeLead: "ಉಚಿತ Dealer Kavach app ಪಡೆಯಿರಿ. ನಂತರ “I want to open a petrol pump” ಎಂಬುದನ್ನು ಆರಿಸಿ.",
    appStoreAria: "Kavach Shuruaat ಗಾಗಿ App Store ನಲ್ಲಿ Dealer Kavach app ಪಡೆಯಿರಿ",
    playAria: "Kavach Shuruaat ಗಾಗಿ Google Play ನಲ್ಲಿ Dealer Kavach app ಪಡೆಯಿರಿ",
    /** The funnel link (ADR 0059 §2): on a phone it opens the app, or its store. */
    askLink: "Kavach Shuruaat ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ",
    /** For a computer, where the funnel link comes back to this page. */
    phoneLine: "ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿದ್ದೀರಾ? ನಿಮ್ಮ phone ನಲ್ಲಿ mdgservices.in/new-pump ತೆರೆಯಿರಿ ಅಥವಾ phone ನ app store ನಲ್ಲಿ “Dealer Kavach” ಎಂದು ಹುಡುಕಿ.",
    /** A tag on the hero's list of what it covers. */
    topicsAria: "ಏನೇನು ಕೇಳಬಹುದು",
    topics: ["ಜಮೀನು ಮತ್ತು ಸ್ಥಳ", "ಹೆದ್ದಾರಿಗಳಲ್ಲಿ ದೂರದ ಮಿತಿ", "licences ಮತ್ತು ಅನುಮೋದನೆಗಳು", "dealer ಆಯ್ಕೆ", "pump ಕಟ್ಟುವುದು", "ತೆರೆಯುವ ದಿನ"],
  },

  forWho: {
    heading: "ಇದು ಯಾರಿಗೆ",
    items: [
      "petrol pump ತೆರೆಯಲು ಯೋಚಿಸುತ್ತಿದ್ದೀರಿ ಮತ್ತು ಹಣ ಖರ್ಚು ಮಾಡುವ ಮೊದಲೇ ನಿಯಮಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಬೇಕು ಎಂದಿದ್ದೀರಿ.",
      "ತೈಲ ಕಂಪನಿಗೆ ಅರ್ಜಿ ಹಾಕಿದ್ದೀರಿ ಅಥವಾ ಆಯ್ಕೆಯಾಗಿದ್ದೀರಿ. ಮುಂದೆ ಏನು ಮಾಡಬೇಕು ಎಂದು ತಿಳಿಯಬೇಕು.",
      "pump ಕಟ್ಟುತ್ತಿದ್ದೀರಿ. ಅನುಮೋದನೆಗಳು, ಜಾಗದ ವಿನ್ಯಾಸ, ಉಪಕರಣಗಳು ಮತ್ತು ತೆರೆಯುವ ಬಗ್ಗೆ ತಿಳಿಯಬೇಕು.",
    ],
    /** What it is not, said as plainly as what it is. */
    not: "ಇದರಿಂದ ನಿಮಗೆ dealership ಸಿಗುವುದಿಲ್ಲ. ತೈಲ ಕಂಪನಿ dealers ಅನ್ನು ಆಯ್ಕೆ ಮಾಡುತ್ತದೆ. PESO, ಹೆದ್ದಾರಿ ಪ್ರಾಧಿಕಾರ ಮತ್ತು ಇತರ ಕಚೇರಿಗಳು ಅನುಮೋದನೆ ಕೊಡುತ್ತವೆ. ಅವುಗಳ ನಿಯಮಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು Kavach Shuruaat ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
  },

  examples: {
    heading: "ನೀವು ಕೇಳಬಹುದಾದ ಪ್ರಶ್ನೆಗಳು",
    intro: "ಜನರು ಕೇಳುವ ಆರು ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಸಾರ್ವಜನಿಕ ದಾಖಲೆಗಳಿಂದ ಚಿಕ್ಕ ಉತ್ತರಗಳು. app ನಲ್ಲಿ ನಿಮ್ಮದೇ ಜಮೀನು ಅಥವಾ ಪರಿಸ್ಥಿತಿ ಬಗ್ಗೆ ಕೇಳಬಹುದು, ಅದೇ ವಿಷಯದಲ್ಲಿ ಇನ್ನಷ್ಟು ಕೇಳಬಹುದು.",
    items: [
      {
        q: "ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿಯ ಕೂಡು ರಸ್ತೆಯಿಂದ pump ಎಷ್ಟು ದೂರ ಇರಬೇಕು?",
        a: "ಗ್ರಾಮೀಣ ಭಾಗದಲ್ಲಿ ಕೂಡು ರಸ್ತೆ ಅಥವಾ ರಸ್ತೆಯ ಮಧ್ಯದ ವಿಭಜಕದ ತೆರವಿನಿಂದ ಕನಿಷ್ಠ 300 m ದೂರ. ನಗರ ಅಥವಾ ಗುಡ್ಡಗಾಡು ಭಾಗದಲ್ಲಿ 100 m. ಮೂಲ: ಹೆದ್ದಾರಿ ಸಚಿವಾಲಯದ (MoRTH) 26 ಜೂನ್ 2020ರ ನಿಯಮಗಳು.",
      },
      {
        q: "ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿಯ pump ಗೆ ಎಷ್ಟು ಜಮೀನು ಬೇಕು?",
        a: "ಸಮತಟ್ಟಾದ ಗ್ರಾಮೀಣ ಭಾಗದಲ್ಲಿ ಕನಿಷ್ಠ 35 m × 35 m, ನಗರದ ಭಾಗದಲ್ಲಿ 30 m × 30 m, ಗುಡ್ಡಗಾಡಿನಲ್ಲಿ 20 m × 20 m (MoRTH ನಿಯಮಗಳು, 26 ಜೂನ್ 2020). ಬೇರೆ ಸ್ಥಳಗಳಲ್ಲಿ ಪ್ರತಿ ಜಾಗಕ್ಕೆ ಎಷ್ಟು ಬೇಕು ಎಂದು ತೈಲ ಕಂಪನಿಯ ಜಾಹೀರಾತು ಹೇಳುತ್ತದೆ.",
      },
      {
        q: "dealership ಗೆ ಯಾರು ಅರ್ಜಿ ಹಾಕಬಹುದು?",
        a: "ತೈಲ ಕಂಪನಿಗಳ ಜೂನ್ 2023ರ ಆಯ್ಕೆ brochure ಪ್ರಕಾರ, ಭಾರತದಲ್ಲಿ ವಾಸಿಸುವ ಭಾರತೀಯ ನಾಗರಿಕರಾಗಿದ್ದು, ಮಾನ್ಯ PAN ಹೊಂದಿರಬೇಕು. ವಯಸ್ಸು 21ರಿಂದ 60ರವರೆಗೆ ಇರಬೇಕು ಮತ್ತು 10ನೇ ತರಗತಿ ಪಾಸಾಗಿರಬೇಕು. ಜಮೀನಿನ ಬಗ್ಗೆ ಆಯಾ ಸ್ಥಳದ ಷರತ್ತುಗಳನ್ನು ಪ್ರತಿ ಜಾಹೀರಾತು ತಿಳಿಸುತ್ತದೆ.",
      },
      {
        q: "ತೈಲ ಕಂಪನಿ dealer ಅನ್ನು ಹೇಗೆ ಆರಿಸುತ್ತದೆ?",
        a: "ಸ್ಥಳದ ಪ್ರಕಾರ ಅರ್ಹ ಅರ್ಜಿದಾರರ ನಡುವೆ ಗಣಕಯಂತ್ರದ ಮೂಲಕ draw ನಡೆಯುತ್ತದೆ ಅಥವಾ bidding ಮೂಲಕ ಆಯ್ಕೆ ಮಾಡುತ್ತಾರೆ. ಅದರ ನಂತರ ಜಮೀನು ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ (ಜೂನ್ 2023ರ ಆಯ್ಕೆ brochure).",
      },
      {
        q: "ಹೊಸ pump ಗೆ ಯಾವ licences ಬೇಕು?",
        a: "petrol ಮತ್ತು diesel ಸಂಗ್ರಹಿಸಲು PESO ದಿಂದ Form XIV ನಲ್ಲಿ licence ಮತ್ತು ಜಿಲ್ಲಾ ಪ್ರಾಧಿಕಾರದಿಂದ ನಿರಾಕ್ಷೇಪಣಾ ಪತ್ರ ಬೇಕು (Petroleum Rules 2002, ನಿಯಮ 144). ಇತರ ಅನುಮೋದನೆಗಳು ರಾಜ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಬದಲಾಗುತ್ತವೆ.",
      },
      {
        q: "ಅರ್ಜಿ ಹಾಕಲು ಎಷ್ಟು ಖರ್ಚು?",
        a: "ವರ್ಗ ಮತ್ತು outlet ಪ್ರಕಾರ GST ಸೇರಿ ₹2,500ರಿಂದ ₹10,000ವರೆಗೆ ಅರ್ಜಿ ಶುಲ್ಕ. ನಂತರ ವಾಪಸ್ ಸಿಗುವ ಭದ್ರತಾ ಠೇವಣಿ ₹2 ಲಕ್ಷದಿಂದ ₹5 ಲಕ್ಷದವರೆಗೆ (ಜೂನ್ 2023ರ ಆಯ್ಕೆ brochure). ಕಟ್ಟಡಕ್ಕೆ ಬೇಕಾದ ಹಣವನ್ನು ಆಯಾ ಸ್ಥಳದ ಜಾಹೀರಾತಿನಲ್ಲಿ ತಿಳಿಸುತ್ತಾರೆ.",
      },
    ],
    note: "ಪ್ರತಿ ಉತ್ತರ ಅಧಿಕೃತ ದಾಖಲೆಗಳನ್ನು ಆಧರಿಸಿದ ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ. ಇದು ಕಾನೂನು ಸಲಹೆಯಲ್ಲ ಮತ್ತು ಅನುಮೋದನೆಯೂ ಅಲ್ಲ. ತೈಲ ಕಂಪನಿ, PESO ಮತ್ತು ಹೆದ್ದಾರಿ ಪ್ರಾಧಿಕಾರ ತೀರ್ಮಾನಿಸುತ್ತವೆ.",
    /** The link to the questions hub, /new-pump/questions. */
    more: "ಜನರು ಕೇಳುವ ಇನ್ನಷ್ಟು ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಉತ್ತರಗಳು",
  },

  sources: {
    heading: "ಯಾವ ದಾಖಲೆಗಳನ್ನು ಬಳಸುತ್ತದೆ",
    intro: "Kavach Shuruaat ನಮ್ಮಲ್ಲಿರುವ ದಾಖಲೆಗಳಿಂದ ಮಾತ್ರ ಉತ್ತರ ಕೊಡುತ್ತದೆ. ಊಹೆ ಮಾಡಿಯಲ್ಲ:",
    items: [
      "Marketing Discipline Guidelines 2024: outlet ನಡೆಸಲು ತೈಲ ಕಂಪನಿಗಳ ನಿಯಮಗಳು.",
      "ರಾಷ್ಟ್ರೀಯ ಹೆದ್ದಾರಿಗಳ ಇಂಧನ ಕೇಂದ್ರಗಳಿಗೆ ಹೆದ್ದಾರಿ ಸಚಿವಾಲಯದ 2020ರ ನಿಯಮಗಳು: ಒಳಗೆ ಹೋಗುವ ದಾರಿ, ದೂರ ಮತ್ತು ಸ್ಥಳದ ವಿನ್ಯಾಸ.",
      "outlet ನ ಮಾಹಿತಿ ಫಲಕ ಮತ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸೆಯ ಮಾರ್ಗದರ್ಶನ.",
      "petrol pump ತೆರೆಯುವ ಮತ್ತು ನಡೆಸುವ ಬಗ್ಗೆ ನಮ್ಮ ಸರಳ ಮಾರ್ಗದರ್ಶಿಗಳು.",
    ],
    unsettled:
      "ನಿಯಮ ಪುಸ್ತಕಗಳಲ್ಲಿ ಸ್ಪಷ್ಟ ಉತ್ತರವಿಲ್ಲದಿದ್ದರೆ ಉತ್ತರದಲ್ಲೇ ಆ ಬಗ್ಗೆ ತಿಳಿಯುತ್ತದೆ. ಯಾರನ್ನು ಕೇಳಬೇಕು ಎಂದೂ ತಿಳಿಯುತ್ತದೆ: ತೈಲ ಕಂಪನಿಯ ಪ್ರದೇಶದ ಮಾರಾಟ ಕಚೇರಿ, dealer ಆಯ್ಕೆ portal, ಹೆದ್ದಾರಿ ಪ್ರಾಧಿಕಾರ ಅಥವಾ ನಿಮ್ಮ ರಾಜ್ಯದ PESO ಕಚೇರಿ.",
    noPerson: "ಯಾವ ಸಮಯದಲ್ಲೂ ಉತ್ತರ chat ನಲ್ಲೇ ಸಿಗುತ್ತದೆ. ಹಣ ವಾಪಸ್ ಕೇಳಿದ ಪ್ರಶ್ನೆ ಮಾತ್ರ ನಮ್ಮ ತಂಡಕ್ಕೆ ತಲುಪುತ್ತದೆ.",
  },

  price: {
    heading: "ಬೆಲೆ ಎಷ್ಟು",
    rows: [
      ["Kavach Shuruaat, ಒಂದು ತಿಂಗಳಿಗೆ", "{newPumpPrice}"],
      ["{newPumpGstPercent} ದರದಲ್ಲಿ GST", "{newPumpGst}"],
      ["**ತಿಂಗಳಿಗೆ ನೀವು ಕೊಡುವ ಹಣ**", "**{newPumpTotal}**"],
    ] as [string, string][],
    headLabel: "ಒಂದು ತಿಂಗಳಿಗೆ",
    headAmount: "ಮೊತ್ತ",
    points: [
      "WhatsApp ಅಥವಾ SMS ನಲ್ಲಿ ನಾವು ಕಳುಹಿಸುವ link ಮೂಲಕ autopay ಮಾಡಿ. app ಒಳಗೆ ಪಾವತಿ ಇಲ್ಲ.",
      "ಮೊದಲ ಪಾವತಿ ಆದಾಗ ಯೋಜನೆ ಶುರುವಾಗುತ್ತದೆ. ತಿಂಗಳಿಂದ ತಿಂಗಳಿಗೆ ಮುಂದುವರಿಯುತ್ತದೆ.",
      "ಯಾವಾಗ ಬೇಕಾದರೂ ರದ್ದು ಮಾಡಿ. ಹಣ ಕೊಟ್ಟ ತಿಂಗಳ ಕೊನೆಯವರೆಗೆ ಬಳಸಬಹುದು.",
      "ಆರಂಭವಾದ ತಿಂಗಳ ಹಣ ವಾಪಸ್ ಸಿಗುವುದಿಲ್ಲ. ಮೊದಲ ತಿಂಗಳ ಹಣವೂ ವಾಪಸ್ ಸಿಗುವುದಿಲ್ಲ. ಹಣ ವಾಪಸ್ ಕೇಳುವ ಮನವಿಗಳನ್ನು ನಮ್ಮ ತಂಡ ನೋಡಿಕೊಳ್ಳುತ್ತದೆ. ಪೂರ್ಣ ನಿಯಮಗಳಿಗೆ [ಹಣ ವಾಪಸ್ ನೀತಿ](route:/refund-policy) ಮತ್ತು [ಷರತ್ತುಗಳು](route:/terms) ನೋಡಿ.",
    ],
  },

  /* How it works (ADR 0059 §6): the same four steps the app takes a reader through. */
  steps: {
    heading: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    items: [
      {
        title: "“I want to open a petrol pump” ಎಂಬುದನ್ನು ಆರಿಸಿ",
        body: "Google Play ಮತ್ತು App Store ನಲ್ಲಿ ಉಚಿತವಾಗಿ ಸಿಗುವ Dealer Kavach app ನಲ್ಲಿ.",
      },
      { title: "ಒಂದು ನಿಮಿಷದಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿ", body: "ನಿಮ್ಮ ಹೆಸರು, mobile ಸಂಖ್ಯೆ, password ಮತ್ತು ರಾಜ್ಯವನ್ನು ನೀಡಿ." },
      {
        title: "WhatsApp ಮತ್ತು SMS ನಲ್ಲಿ ಪಾವತಿ ವಿವರಗಳನ್ನು ಪಡೆಯಿರಿ",
        body: "ತಿಂಗಳಿಗೆ {newPumpTotal} ಪಾವತಿಸಲು autopay link WhatsApp ಮತ್ತು SMS ನಲ್ಲಿ ಬರುತ್ತದೆ. app ಒಳಗೆ ಪಾವತಿ ಇಲ್ಲ.",
      },
      {
        title: "ಏನು ಬೇಕಾದರೂ ಕೇಳಿ",
        body: "ಮೊದಲ ಪಾವತಿ ಆದ ಮೇಲೆ chat ನಲ್ಲಿ ಹಿಂದಿ, ಹಿಂಗ್ಲಿಷ್ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಯಾವ ಸಮಯದಲ್ಲೂ ಕೇಳಿ.",
      },
    ],
  },

  opens: {
    heading: "ನಿಮ್ಮ pump ತೆರೆದಾಗ",
    body: "ನಿಮ್ಮ pump ತೆರೆದಿದೆ ಎಂದು app ನಲ್ಲಿ ಅದರ SAP ಕೋಡ್ ಮತ್ತು ಹೆಸರಿನೊಂದಿಗೆ ತಿಳಿಸಿ. ನಿಮ್ಮ ಈಗಿನ ಖಾತೆಯೇ Dealer Kavach ಖಾತೆಯಾಗುತ್ತದೆ.",
    points: [
      "ಅದೇ login ಮತ್ತು ಅದೇ chat. ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಉತ್ತರಗಳು ಉಳಿಯುತ್ತವೆ.",
      "Kavach Shuruaat ನಿಲ್ಲುತ್ತದೆ. ಅದರ autopay ಕೂಡ ನಿಲ್ಲುತ್ತದೆ.",
      "Dealer Kavach ಸಿದ್ಧಪಡಿಸುವ ಕೆಲಸ chat ನಲ್ಲಿ ಶುರುವಾಗುತ್ತದೆ. ತಿಂಗಳಿಗೆ {standard} + GST. ಮೊದಲ ತಿಂಗಳು ನಿಮಗೆ ಸರಿಹೊಂದದಿದ್ದರೆ ಆ ತಿಂಗಳ ಹಣ ವಾಪಸ್ ಸಿಗುತ್ತದೆ.",
    ],
  },

  faq: {
    heading: "ಪ್ರಶ್ನೆಗಳು",
    items: [
      {
        q: "dealership ಪಡೆಯಲು Kavach Shuruaat ಸಹಾಯ ಮಾಡುತ್ತದೆಯೇ?",
        a: "ಇಲ್ಲ. ನಿಯಮಗಳನ್ನು ತಿಳಿಸುತ್ತದೆ. ಅದರಿಂದ ನೀವು ಸರಿಯಾಗಿ ಯೋಜಿಸಬಹುದು ಮತ್ತು ಸರಿಯಾದ ಕಚೇರಿಯಲ್ಲಿ ಕೇಳಬಹುದು. ತೈಲ ಕಂಪನಿಯೇ dealers ಅನ್ನು ಆರಿಸುತ್ತದೆ. MDG Services dealerships ಅಥವಾ licences ಮಾರುವುದಿಲ್ಲ, ಹಂಚಿಕೆ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಏರ್ಪಡಿಸುವುದಿಲ್ಲ.",
      },
      {
        q: "ನನ್ನ ಪ್ರಶ್ನೆಗಳಿಗೆ ಹೇಗೆ ಉತ್ತರ ಸಿಗುತ್ತದೆ?",
        a: "ನಿಯಮ ಪುಸ್ತಕಗಳ ಆಧಾರದ ಮೇಲೆ ಯಾವ ಸಮಯದಲ್ಲೂ chat ನಲ್ಲಿ ಉತ್ತರ ಸಿಗುತ್ತದೆ. ಯಾರ ಕರೆಯನ್ನೂ ಕಾಯಬೇಕಿಲ್ಲ. ಹಣ ವಾಪಸ್ ಕೇಳಿದ ಪ್ರಶ್ನೆ ಮಾತ್ರ ನಮ್ಮ ತಂಡಕ್ಕೆ ತಲುಪುತ್ತದೆ. ತಂಡದವರು ಆ ಬಗ್ಗೆ ನಿಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡುತ್ತಾರೆ.",
      },
      {
        q: "ಉತ್ತರ ಕಾನೂನು ಸಲಹೆಯೇ ಅಥವಾ ಅನುಮೋದನೆಯೇ?",
        a: "ಇಲ್ಲ. ಇದು ಅಧಿಕೃತ ದಾಖಲೆಗಳನ್ನು ಆಧರಿಸಿದ ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ. ಜಮೀನು ಕೊಳ್ಳುವ, ಸಹಿ ಮಾಡುವ ಅಥವಾ ಕಟ್ಟಲು ಆರಂಭಿಸುವ ಮೊದಲು ತೈಲ ಕಂಪನಿ ಅಥವಾ ಸಂಬಂಧಪಟ್ಟ ಕಚೇರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
      },
      {
        q: "ಯಾವ ಭಾಷೆಗಳಲ್ಲಿ ಕೇಳಬಹುದು?",
        a: "ಹಿಂದಿ, ಹಿಂಗ್ಲಿಷ್ ಅಥವಾ ಇಂಗ್ಲಿಷ್. app ನಲ್ಲಿ ನೀವು ಬಳಸುವ ಭಾಷೆಯಲ್ಲೇ ಉತ್ತರ ಬರುತ್ತದೆ.",
      },
      {
        q: "app ಒಳಗೆ ಏಕೆ ಪಾವತಿ ಮಾಡಲು ಆಗುವುದಿಲ್ಲ?",
        a: "WhatsApp ಅಥವಾ SMS ನಲ್ಲಿ ಬರುವ ಸುರಕ್ಷಿತ link ಮೂಲಕ ಪಾವತಿ ಮಾಡಿ. ಅದು ಸಿಗದಿದ್ದರೆ app ನಲ್ಲಿ ಮತ್ತೆ ಕೇಳಿ. WhatsApp ಮತ್ತು SMS ನಲ್ಲಿ ಮತ್ತೆ ಬರುತ್ತದೆ.",
      },
      {
        q: "link ಮೂಲಕ ಪಾವತಿಸದಿದ್ದರೆ ಏನಾಗುತ್ತದೆ?",
        a: "ಯಾವ ಶುಲ್ಕವೂ ಕಡಿತವಾಗುವುದಿಲ್ಲ. 7 ದಿನದ ನಂತರ bill ಮುಚ್ಚುತ್ತದೆ. ಯೋಜನೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಂತಿರುತ್ತದೆ. ಶುರು ಮಾಡಬೇಕು ಎನಿಸಿದಾಗ app ನಲ್ಲಿ ಪಾವತಿ ವಿವರ ಮತ್ತೆ ಕೇಳಿ. ಅವು WhatsApp ಮತ್ತು SMS ನಲ್ಲಿ ಬರುತ್ತವೆ.",
      },
      {
        q: "ರದ್ದು ಮಾಡುವುದು ಹೇಗೆ?",
        a: "ನಮಗೆ email ಕಳುಹಿಸಿ ಅಥವಾ ಕರೆ ಮಾಡಿ. ಇಲ್ಲವೇ UPI app ಅಥವಾ ಬ್ಯಾಂಕ್ ಮೂಲಕ autopay ನಿಲ್ಲಿಸಿ. ಹಣ ಕೊಟ್ಟ ತಿಂಗಳ ಕೊನೆಯವರೆಗೆ ಬಳಸಬಹುದು. ಆರಂಭವಾದ ತಿಂಗಳ ಹಣ ವಾಪಸ್ ಸಿಗುವುದಿಲ್ಲ.",
      },
      {
        q: "ನಾನು ಈಗಾಗಲೇ petrol pump ನಡೆಸುತ್ತೇನೆ. ಇದು ನನಗೂ ಇದೆಯೇ?",
        a: "ನಿಮಗಾಗಿ Dealer Kavach ಇದೆ. ಅರ್ಜಿ ಸಲ್ಲಿಕೆ, ನವೀಕರಣ ಮತ್ತು reports ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ನಡೆಯಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಅದೇ ನಿಯಮ ಪುಸ್ತಕಗಳಿಂದ ನಿಮ್ಮ ನಿಯಮಗಳ ಪ್ರಶ್ನೆಗಳಿಗೂ ಉತ್ತರ ಕೊಡುತ್ತದೆ.",
      },
    ],
  },

  /** The line at the foot of the page. */
  disclaimer:
    "Kavach Shuruaat ಅಧಿಕೃತ ದಾಖಲೆಗಳಿಂದ ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ. ಇದು ಕಾನೂನು ಸಲಹೆಯಲ್ಲ ಮತ್ತು ಅನುಮೋದನೆಯೂ ಅಲ್ಲ. ನಿಯಮಗಳು ಬದಲಾಗುತ್ತವೆ, ತೈಲ ಕಂಪನಿ ಮತ್ತು ರಾಜ್ಯಕ್ಕೆ ತಕ್ಕಂತೆ ಬೇರೆ ಇರುತ್ತವೆ. MDG Services ಸ್ವತಂತ್ರವಾಗಿದೆ. ಅದು IndianOil, BPCL ಅಥವಾ HPCL ನ ಭಾಗವಲ್ಲ.",

  /* ── The card that offers Kavach Shuruaat elsewhere (the home page's products) ── */
  card: {
    kicker: "Dealer Kavach app ನಲ್ಲಿ ಹೊಸದು",
    title: "petrol pump ತೆರೆಯಲು ಯೋಚಿಸುತ್ತಿದ್ದೀರಾ?",
    body: "pump ತೆರೆಯುವ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆಗೆ ಅಧಿಕೃತ ನಿಯಮ ಪುಸ್ತಕಗಳಿಂದ Kavach Shuruaat ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತರ ಕೊಡುತ್ತದೆ.",
    price: "ತಿಂಗಳಿಗೆ {newPumpPrice} + GST",
    link: "Kavach Shuruaat ನೋಡಿ",
  },

  navItems: {
    examples: "ಪ್ರಶ್ನೆಗಳು",
    price: "ಬೆಲೆ",
    start: "ಶುರು ಮಾಡಿ",
    faq: "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",
  },
};
