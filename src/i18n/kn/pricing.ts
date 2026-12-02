import { cards, p, steps, table, ul } from "../doc";
import type { pricing as EN } from "../en/pricing";

export const pricing: typeof EN = {
  pageTitle: "ಬೆಲೆ · MDG Services",
  metaDescription:
    "Dealer's Kavach ಗೆ ತಿಂಗಳಿಗೆ {standard} ಜೊತೆಗೆ {gstPercent} GST. ಮೊದಲ ತಿಂಗಳು ನಿಮಗೆ ಸರಿಹೊಂದದಿದ್ದರೆ ಆ ತಿಂಗಳ ಹಣ ವಾಪಸ್ ಸಿಗುತ್ತದೆ. ಬೆಲೆ ರೂಪಾಯಿಗಳಲ್ಲಿ. Razorpay ಮೂಲಕ UPI, ಕಾರ್ಡ್, netbanking ಅಥವಾ wallet ಬಳಸಿ online ನಲ್ಲಿ ಪಾವತಿಸಿ.",
  eyebrow: "ಬೆಲೆ",
  eyebrowDeva: undefined,
  heading: "ತಿಂಗಳ ಬೆಲೆ ರೂಪಾಯಿಗಳಲ್ಲಿ, ಸರಳವಾಗಿ.",
  intro:
    "Dealer's Kavach ಒಂದು ಮಾಸಿಕ ಚಂದಾ. ಮೊದಲ ತಿಂಗಳು ನಿಮಗೆ ಸರಿಹೊಂದದಿದ್ದರೆ ಆ ತಿಂಗಳು ಕೊಟ್ಟ ಹಣ ವಾಪಸ್ ಸಿಗುತ್ತದೆ. ಬೆಲೆ ಭಾರತೀಯ ರೂಪಾಯಿಗಳಲ್ಲಿ, ಅದಕ್ಕೆ GST ಸೇರುತ್ತದೆ. ನೀವು ಶುರು ಮಾಡುವ ಮುನ್ನ ಒಪ್ಪಿದ ವಿವರಗಳನ್ನು ಬರವಣಿಗೆಯಲ್ಲಿ ದಾಖಲಿಸುತ್ತೇವೆ.",
  updated: "26 ನವೆಂಬರ್ 2026",
  legal: true,
  sections: [
    {
      id: "plans",
      heading: "ಯೋಜನೆಗಳು",
      blocks: [
        cards([
          {
            kicker: "Dealer's Kavach",
            title: "standard ಸೇವೆಗಳು",
            price: "{standard}",
            priceNote: "ತಿಂಗಳಿಗೆ, ಜೊತೆಗೆ {gstPercent} GST (ಒಟ್ಟು {standardTotal})",
            body: "ಒಂದು outlet ಗೆ ಒಂಬತ್ತು standard ಸೇವೆಗಳು. ಮೊದಲ ತಿಂಗಳು ನಿಮಗೆ ಸರಿಹೊಂದಲಿಲ್ಲವೇ? ಆ ತಿಂಗಳು ಕೊಟ್ಟ ಹಣ ವಾಪಸ್ ಸಿಗುತ್ತದೆ.",
            items: [
              "SDMS, MDG ಮತ್ತು ತಪಾಸಣೆ ನಿಯಮ ಪಾಲನೆ",
              "ದಾಖಲೆಗಳು ಮತ್ತು ನವೀಕರಣದ reminders",
              "Automation, web portal ಮತ್ತು XTRA campaign ಸಹಾಯ",
              "DOD ಮತ್ತು ಸಮಯಕ್ಕೆ stock",
              "Prepare Pro Manager",
            ],
          },
          {
            kicker: "Dealer's Kavach",
            title: "premium ಸೇವೆಗಳೂ ಸೇರಿ ಎಲ್ಲ ಸೇವೆಗಳು",
            price: "ಸುಮಾರು {everythingAround}",
            priceNote: "ತಿಂಗಳಿಗೆ, ಜೊತೆಗೆ GST. ಕೆಲಸಕ್ಕೆ ತಕ್ಕಂತೆ ಬೆಲೆ ತಿಳಿಸುತ್ತೇವೆ",
            body: "standard ಸೇವೆಗಳ ಜೊತೆಗೆ ನಾಲ್ಕು premium ಸೇವೆಗಳು. ನೀವು ಶುರು ಮಾಡುವ ಮುನ್ನ ನಿಮ್ಮ outlet ಗೆ ನಿಖರವಾದ ಬೆಲೆ ಬರವಣಿಗೆಯಲ್ಲಿ ಒಪ್ಪಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.",
            items: ["ಸುರಕ್ಷತೆಗೆ ತ್ವರಿತ ಸ್ಪಂದನೆ", "digital ಪಾವತಿ ಲೆಕ್ಕ ತಾಳೆ", "ಲೆಕ್ಕಪತ್ರ ಸಹಾಯ", "cyber ಸುರಕ್ಷತೆ"],
          },
          {
            kicker: "Khata Kavach",
            title: "ಹೊಸದಾಗಿರುವವರೆಗೆ ಉಚಿತ",
            price: "₹0",
            priceNote: "ತಿಂಗಳಿಗೆ, Khata Kavach ಹೊಸದಾಗಿರುವವರೆಗೆ",
            body: "app ನಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿ ಉಚಿತವಾಗಿ ಬಳಸಿ. ಇದು ಎಂದಾದರೂ ಬದಲಾದರೆ, ಶುಲ್ಕ ಪಡೆಯುವ ಸಾಕಷ್ಟು ಮುಂಚೆಯೇ ನಿಮಗೆ ತಿಳಿಸುತ್ತೇವೆ.",
            link: { label: "Khata Kavach ಬಗ್ಗೆ", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      // Kavach Shuruaat (ADR 0058). Its own section so the page can drop it when
      // the owner switches the product off (views/DocPage.tsx); the price comes
      // from NEW_PUMP in data/content.ts, never typed here.
      id: "new-pump",
      heading: "pump ತೆರೆಯಲು ಯೋಚಿಸುತ್ತಿರುವವರಿಗೆ Kavach Shuruaat",
      blocks: [
        cards([
          {
            kicker: "Dealer Kavach app ನಲ್ಲಿ",
            title: "Kavach Shuruaat",
            price: "{newPumpPrice}",
            priceNote: "ತಿಂಗಳಿಗೆ, ಜೊತೆಗೆ {newPumpGstPercent} GST (ಒಟ್ಟು {newPumpTotal})",
            body: "petrol pump ತೆರೆಯುವ ಮತ್ತು ನಡೆಸುವ ಬಗ್ಗೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಅಧಿಕೃತ ನಿಯಮ ಪುಸ್ತಕಗಳ ಆಧಾರದ ಮೇಲೆ ಉತ್ತರ. WhatsApp ಅಥವಾ SMS ನಲ್ಲಿ ಬರುವ link ಮೂಲಕ autopay ಪಾವತಿ. ಮೊದಲ ಪಾವತಿ ಆದಾಗ ಬಳಕೆ ಆರಂಭವಾಗುತ್ತದೆ.",
            items: [
              "ಯಾವಾಗ ಬೇಕಾದರೂ ರದ್ದು ಮಾಡಿ. ಹಣ ಕೊಟ್ಟ ತಿಂಗಳ ಕೊನೆಯವರೆಗೆ ಬಳಸಬಹುದು",
              "ಆರಂಭವಾದ ತಿಂಗಳ ಹಣ ವಾಪಸ್ ಸಿಗುವುದಿಲ್ಲ (ಮೊದಲ ತಿಂಗಳ ಹಣ ವಾಪಸ್ ಸಿಗುವುದು Dealer's Kavach ಗೆ ಮಾತ್ರ)",
              "ನಿಮ್ಮ pump ತೆರೆದು ನೀವು Dealer's Kavach ಗೆ ಬದಲಾದಾಗ ಇದು ತಾನಾಗಿಯೇ ನಿಲ್ಲುತ್ತದೆ",
              "ಇದು ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ, ಕಾನೂನು ಸಲಹೆಯಲ್ಲ. ಇದರಿಂದ dealership ಸಿಗುವುದಿಲ್ಲ",
            ],
            link: { label: "Kavach Shuruaat ಬಗ್ಗೆ", href: "route:/new-pump" },
          },
        ]),
      ],
    },
    {
      id: "example",
      heading: "ಒಂದು ತಿಂಗಳಿಗೆ ನೀವು ಕೊಡುವ ಹಣ",
      blocks: [
        p("ಒಂದು outlet ನ standard ಸೇವೆಗಳಿಗೆ:"),
        table(
          ["ಒಂದು outlet ಗೆ, ಒಂದು ತಿಂಗಳಿಗೆ", "ಮೊತ್ತ"],
          [
            ["Dealer's Kavach, standard ಸೇವೆಗಳು", "{standard}"],
            ["{gstPercent} ದರದಲ್ಲಿ GST", "{gst}"],
            ["**ನೀವು ಕೊಡುವ ಹಣ**", "**{standardTotal}**"],
          ],
        ),
        p(
          "ಮೊದಲ ತಿಂಗಳಿಗೆ ನೀವು {standardTotal} ಕೊಡುತ್ತೀರಿ. ಯಾವುದೇ ಕಾರಣಕ್ಕೆ ಅದು ನಿಮಗೆ ಸರಿಹೊಂದದಿದ್ದರೆ ಆ ತಿಂಗಳ ಕೊನೆಯೊಳಗೆ ನಮಗೆ ತಿಳಿಸಿ. ನಾವು ಪೂರ್ಣ {standardTotal} ವಾಪಸ್ ಕೊಡುತ್ತೇವೆ. ಪ್ರತಿ dealer ಗೆ ಒಮ್ಮೆ ಮಾತ್ರ, ಮೊದಲ ತಿಂಗಳಿಗೆ ಮಾತ್ರ.",
        ),
      ],
    },
    {
      id: "pay",
      heading: "ಪಾವತಿ ಮಾಡುವುದು ಹೇಗೆ",
      blocks: [
        steps([
          [
            "ನಿಮಗೆ ಪಾವತಿ link ಬರುತ್ತದೆ",
            "ಎಷ್ಟು ಹಣ, ಯಾವುದಕ್ಕಾಗಿ ಎಂದು ವಿವರಗಳಿರುವ link SMS, email ಅಥವಾ WhatsApp ನಲ್ಲಿ ಬರುತ್ತದೆ. web browser ನಲ್ಲಿ ನಿಮ್ಮ ಖಾತೆಯಿಂದಲೂ ಪಾವತಿಸಬಹುದು.",
          ],
          [
            "ನಿಮಗೆ ಬೇಕಾದ ರೀತಿಯಲ್ಲಿ ಪಾವತಿಸಿ",
            "Razorpay ನ ಸುರಕ್ಷಿತ ಪುಟದಲ್ಲಿ UPI, debit ಅಥವಾ credit card, netbanking ಅಥವಾ wallet ಬಳಸಿ. ನಿಮ್ಮ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ, UPI PIN ಅಥವಾ bank login ಅನ್ನು ನಾವು ಎಂದಿಗೂ ನೋಡುವುದಿಲ್ಲ, ಇಟ್ಟುಕೊಳ್ಳುವುದೂ ಇಲ್ಲ.",
          ],
          [
            "ಪಾವತಿ ರಸೀದಿ ಪಡೆಯಿರಿ",
            "Razorpay ಪಾವತಿಯನ್ನು ನಮಗೆ ಖಚಿತಪಡಿಸುತ್ತದೆ. ನಿಮಗೆ ಪಾವತಿ ಖಚಿತವಾದ ಮಾಹಿತಿ ಮತ್ತು ಆ ಮೊತ್ತಕ್ಕೆ GST invoice ಸಿಗುತ್ತದೆ.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "ತಿಳಿದಿರಲಿ",
      blocks: [
        ul([
          "ಎಲ್ಲ ಬೆಲೆಗಳೂ ಭಾರತೀಯ ರೂಪಾಯಿಗಳಲ್ಲಿ (INR). ಅದರ ಮೇಲೆ {gstPercent} GST ಸೇರುತ್ತದೆ.",
          "ಯಾವುದೇ ಕಾರಣಕ್ಕೆ Dealer's Kavach ನ ಮೊದಲ ತಿಂಗಳು ನಿಮಗೆ ಸರಿಹೊಂದಲಿಲ್ಲವೇ? ಆ ತಿಂಗಳ ಕೊನೆಯೊಳಗೆ ನಮಗೆ ತಿಳಿಸಿ. GST ಸೇರಿ ಆ ತಿಂಗಳ ಪೂರ್ಣ ಮೊತ್ತ ವಾಪಸ್ ಕೊಡುತ್ತೇವೆ. ಪ್ರತಿ dealer ಗೆ ಒಮ್ಮೆ ಮಾತ್ರ, ಮೊದಲ ತಿಂಗಳಿಗೆ ಮಾತ್ರ.",
          "ನೀವು ಶುರು ಮಾಡುವ ಮೊದಲೇ ಬೆಲೆಯನ್ನು ಬರವಣಿಗೆಯಲ್ಲಿ ದಾಖಲಿಸುತ್ತೇವೆ. ಒಪ್ಪಿದ ಅವಧಿಯ ಮಧ್ಯದಲ್ಲಿ ಅದು ಏರುವುದಿಲ್ಲ. ಅನಿರೀಕ್ಷಿತ ಶುಲ್ಕವಿಲ್ಲ.",
          "ಯಾವಾಗ ಬೇಕಾದರೂ ರದ್ದು ಮಾಡಬಹುದು. Kavach Shuruaat ಗೆ ಮೊದಲ ತಿಂಗಳ ಹಣ ವಾಪಸ್ ಸಿಗುವುದಿಲ್ಲ. ಆರಂಭವಾದ ತಿಂಗಳಿಗೂ ಹಣ ವಾಪಸ್ ಸಿಗುವುದಿಲ್ಲ. ಹಣ ವಾಪಸ್ ಕೇಳುವ ಪ್ರತಿಯೊಂದು ಮನವಿಯನ್ನು ನಮ್ಮ ತಂಡ ನೋಡಿಕೊಳ್ಳುತ್ತದೆ. [ಹಣ ವಾಪಸ್ ಮತ್ತು ರದ್ದತಿ ನೀತಿ](route:/refund-policy) ನೋಡಿ.",
          "ಚಂದಾ online ನಲ್ಲಿ ಸಿಗುವ ತಂತ್ರಾಂಶಕ್ಕೆ. ರವಾನಿಸಲು ಏನೂ ಇಲ್ಲ. [ರವಾನೆ ಮತ್ತು ತಲುಪಿಸುವಿಕೆ](route:/shipping) ನೋಡಿ.",
          "ನಮ್ಮ [ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು](route:/terms) ಎಲ್ಲ ಚಂದಾಗಳಿಗೂ ಅನ್ವಯಿಸುತ್ತವೆ.",
        ]),
      ],
    },
  ],
};
