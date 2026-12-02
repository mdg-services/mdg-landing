import { cards, facts, note, p, type DocPage } from "../doc";

/* /about. Who the company is, with the facts a reviewer or a customer can
   check on the public record, and what the two apps are. Outcomes only: it
   says what the apps do for a customer, never how the work is done. */
export const about: DocPage = {
  pageTitle: "ನಮ್ಮ ಬಗ್ಗೆ · MDG Services",
  metaDescription:
    "MDG Services ಎಂಬುದು ಭಾರತದ ಗುರುಗ್ರಾಮದಲ್ಲಿರುವ VRUOOM PRIVATE LIMITED ನ ಬ್ರ್ಯಾಂಡ್. petrol pump dealers ಗೆ Dealer's Kavach ಮತ್ತು transporters ಗೆ credit ಮೇಲೆ ಇಂಧನ ಕೊಡುವ pumps ಗೆ Khata Kavach ಮಾಡುತ್ತೇವೆ.",
  eyebrow: "ನಮ್ಮ ಬಗ್ಗೆ",
  eyebrowDeva: undefined,
  heading: "ಭಾರತದ petrol pumps ನಡೆಸುವವರಿಗಾಗಿ ತಂತ್ರಾಂಶ.",
  intro:
    "MDG Services ಎಂಬುದು ಹರಿಯಾಣದ ಗುರುಗ್ರಾಮದಲ್ಲಿರುವ ಖಾಸಗಿ ಲಿಮಿಟೆಡ್ ಕಂಪನಿ {legalName} ನ ಬ್ರ್ಯಾಂಡ್. ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಎರಡು apps ಮಾಡುತ್ತೇವೆ: petrol pump dealers ಗೆ Dealer's Kavach, ತಮ್ಮ transporters ಗೆ credit ಮೇಲೆ ಇಂಧನ ಕೊಡುವ pumps ಗೆ Khata Kavach.",
  updated: "23 ಅಕ್ಟೋಬರ್ 2026",
  legal: false,
  sections: [
    {
      id: "company",
      heading: "ಕಂಪನಿ",
      blocks: [
        p("ಇದೆಲ್ಲ ಸಾರ್ವಜನಿಕ ದಾಖಲೆಗಳಲ್ಲಿದೆ. ಪರಿಶೀಲಿಸಬಹುದು."),
        facts([
          ["ನೋಂದಾಯಿತ ಹೆಸರು", "{legalName}"],
          ["CIN", "{cin}"],
          ["ಕಂಪನಿ ನೋಂದಣಿಯಾದ ದಿನ", "13 ಅಕ್ಟೋಬರ್ 2021"],
          ["ನೋಂದಣಾಧಿಕಾರಿ", "RoC Delhi"],
          ["ನೋಂದಾಯಿತ ಕಚೇರಿ", "{office}"],
          ["ಬ್ರ್ಯಾಂಡ್", "MDG Services, {site} ನಲ್ಲಿ"],
          ["email", "[{email}](mailto:{email})"],
          ["phone", "[{tollFree}]({tollFreeHref}), toll-free, {hours}"],
        ]),
      ],
    },
    {
      id: "apps",
      heading: "ನಾವು ಮಾಡುವ apps",
      blocks: [
        cards([
          {
            kicker: "petrol pump dealers ಗೆ",
            title: "Dealer's Kavach",
            body: "dealer ತೈಲ ಕಂಪನಿ ಮತ್ತು ಅಧಿಕಾರಿಗಳಿಗೆ ಸಲ್ಲಿಸಬೇಕಾದ ದಾಖಲೆಗಳು, ನವೀಕರಣ, ತಪಾಸಣೆ ಮತ್ತು ದಿನದ reports ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಒಂದೇ app ನಲ್ಲಿ. ಸಹಾಯ ಬೇಕಾದಾಗ ನಮ್ಮ ತಂಡಕ್ಕೆ ಕರೆ ಮಾಡಬಹುದು.",
            link: { label: "ಬೆಲೆ ನೋಡಿ", href: "route:/pricing" },
          },
          {
            kicker: "credit ಮೇಲೆ ಇಂಧನ ಕೊಡುವ pumps ಗೆ",
            title: "Khata Kavach",
            body: "pump ಮತ್ತು ಅದರ transporters ಗೆ ಒಂದೇ ಲೆಕ್ಕಪುಸ್ತಕ. ತುಂಬಿಸಿದ ಪ್ರತಿ ಬಾರಿಯ ವಿವರ ಇಬ್ಬರಿಗೂ ಕಾಣುತ್ತದೆ. pump ಸಂಖ್ಯೆಯಿರುವ bills ಮಾಡುತ್ತದೆ. ಇದು ದಾಖಲೆ ಮಾತ್ರ ಇಡುತ್ತದೆ. ಸಾಲ ಕೊಡುವುದಿಲ್ಲ, ಹಣ ಇಟ್ಟುಕೊಳ್ಳುವುದಿಲ್ಲ ಅಥವಾ ವರ್ಗಾಯಿಸುವುದಿಲ್ಲ.",
            link: { label: "Khata Kavach ಬಗ್ಗೆ", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "independent",
      heading: "ತೈಲ ಕಂಪನಿಗಳಿಂದ ಸ್ವತಂತ್ರ",
      blocks: [
        note(
          "MDG Services, IndianOil, BPCL ಅಥವಾ HPCL ನ ಭಾಗವಲ್ಲ. ಅವುಗಳಲ್ಲಿ ಯಾವುದೂ ನಮ್ಮನ್ನು ಅನುಮೋದಿಸುವುದಿಲ್ಲ. ಯಾರಿಗೆ ಸೇವೆ ಕೊಡುತ್ತೇವೆ ಎಂದು ತಿಳಿಸಲು ಮಾತ್ರ ಈ website ನಲ್ಲಿ ಅವುಗಳ ಹೆಸರು ಬಳಸಿದ್ದೇವೆ.",
        ),
      ],
    },
    {
      id: "reach",
      heading: "ನಮ್ಮ ಜೊತೆ ಮಾತನಾಡಿ",
      blocks: [
        p(
          "ನಮ್ಮ ತಂಡದವರು phone ನಲ್ಲಿ ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತರಿಸುತ್ತಾರೆ. ವಿವರಗಳಿಗೆ [ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ](route:/contact) ಪುಟ ನೋಡಿ. [ದೂರಿನ ಪುಟದಲ್ಲಿ](route:/grievance) ದೂರು ಕೊಡಬಹುದು.",
        ),
      ],
    },
  ],
};
