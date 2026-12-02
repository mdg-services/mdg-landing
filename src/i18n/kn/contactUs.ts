import { cards, facts, p, type DocPage } from "../doc";

/* /contact. Every way to reach the company, the registered office, and where
   a complaint or a billing question goes. The phone number is the toll-free
   line the home page already prints (lib/tollFree.ts), the hours are the ones
   the call card prints, and the email is the one every page prints
   (BRAND.companyEmail, the same as the footer's). No new number is introduced here.
   TODO-OWNER: if you want a named Grievance Officer on this page (some
   platforms expect one), add the name and designation to the last section. */
export const contactUs: DocPage = {
  pageTitle: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ · MDG Services",
  metaDescription:
    "toll-free ಕರೆ ಮಾಡಿ, ನಮಗೆ ಬರೆಯಿರಿ ಅಥವಾ ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ, ನಾವು ಮತ್ತೆ ಕರೆ ಮಾಡುತ್ತೇವೆ. MDG Services ಎಂಬುದು ಹರಿಯಾಣದ ಗುರುಗ್ರಾಮದಲ್ಲಿರುವ VRUOOM PRIVATE LIMITED ನ ಬ್ರ್ಯಾಂಡ್.",
  eyebrow: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
  eyebrowDeva: undefined,
  heading: "ನಮ್ಮ ತಂಡದವರ ಜೊತೆ ಮಾತನಾಡಿ.",
  intro:
    "ನಮಗೆ ಕರೆ ಮಾಡಿ, ಬರೆಯಿರಿ ಅಥವಾ ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ, ನಾವು ಮತ್ತೆ ಕರೆ ಮಾಡುತ್ತೇವೆ. ನಮ್ಮ ತಂಡದವರು ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತರಿಸುತ್ತಾರೆ.",
  updated: "23 ಅಕ್ಟೋಬರ್ 2026",
  legal: false,
  sections: [
    {
      id: "ways",
      heading: "ಸಂಪರ್ಕಿಸುವ ವಿಧಾನಗಳು",
      blocks: [
        cards([
          {
            kicker: "toll-free ಕರೆ ಮಾಡಿ",
            title: "{tollFree}",
            body: "ಲಭ್ಯವಿರುವ ಸಮಯ: {hours}. ಕರೆ ಉಚಿತ.",
            link: { label: "ಈಗ ಕರೆ ಮಾಡಿ", href: "{tollFreeHref}" },
          },
          {
            kicker: "ನಮಗೆ ಬರೆಯಿರಿ",
            title: "{email}",
            body: "ಪ್ರಶ್ನೆ, bill, ಪಾವತಿ ಅಥವಾ ಬರಹದಲ್ಲಿ ಉತ್ತರ ಬೇಕಾದ ಯಾವುದೇ ವಿಷಯಕ್ಕೆ ಬರೆಯಿರಿ. ಪಾವತಿ ಬಗ್ಗೆ ಇದ್ದರೆ ನಿಮ್ಮ ರಸೀದಿಯ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ ಸೇರಿಸಿ.",
            link: { label: "email ಕಳುಹಿಸಿ", href: "mailto:{email}" },
          },
          {
            kicker: "ನಾವು ಮತ್ತೆ ಕರೆ ಮಾಡಬೇಕೇ?",
            title: "ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ",
            body: "ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು mobile ಸಂಖ್ಯೆ ಕೊಡಿ. ನಮ್ಮ ತಂಡದವರು {hours}, ಒಂದು ಗಂಟೆಯೊಳಗೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
            link: { label: "ಮತ್ತೆ ಕರೆ ಮಾಡಲು ಕೇಳಿ", href: "home:contact" },
          },
        ]),
      ],
    },
    {
      id: "office",
      heading: "ನೋಂದಾಯಿತ ಕಚೇರಿ",
      blocks: [
        facts([
          ["ಕಂಪನಿ", "{legalName}"],
          ["CIN", "{cin}"],
          ["ಬ್ರ್ಯಾಂಡ್", "MDG Services, {site} ನಲ್ಲಿ"],
          ["ವಿಳಾಸ", "{office}"],
          ["phone", "[{tollFree}]({tollFreeHref}), toll-free"],
          ["ಸಮಯ", "{hours}"],
          ["email", "[{email}](mailto:{email})"],
        ]),
        p(
          "ನಮ್ಮ ಸೇವೆ online ಮತ್ತು phone ಮೂಲಕ ಸಿಗುತ್ತದೆ. ಕೆಲಸದ ಸಮಯ ಮುಗಿದ ಮೇಲೆ ಏನಾದರೂ ಬಂದರೆ, ಮರುದಿನ ಬೆಳಿಗ್ಗೆ ಮೊದಲ ಕೆಲಸವಾಗಿ ನೋಡುತ್ತೇವೆ.",
        ),
      ],
    },
    {
      id: "grievance",
      heading: "ಏನಾದರೂ ತೊಂದರೆಯಾಯಿತೇ?",
      blocks: [
        p(
          "ನಮ್ಮ ಸೇವೆ, app, bills, ಸಿಬ್ಬಂದಿ ಅಥವಾ ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ನಾವು ಬಳಸುವ ವಿಧಾನದಿಂದ ನಿಮಗೆ ತೊಂದರೆಯಾಗಿದ್ದರೆ [ದೂರಿನ ಪುಟದಲ್ಲಿ](route:/grievance) ತಿಳಿಸಿ. ತಕ್ಷಣ ದೂರು ಸಂಖ್ಯೆ ಸಿಗುತ್ತದೆ. ನಮ್ಮ ತಂಡದವರು ಪರಿಶೀಲಿಸಿ ಉತ್ತರಿಸುತ್ತಾರೆ.",
        ),
      ],
    },
  ],
};
