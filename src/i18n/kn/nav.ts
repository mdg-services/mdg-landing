import type { NavId } from "../../data/content";

export const nav = {
  items: {
    services: "app",
    why: "ನಮ್ಮನ್ನು ಏಕೆ ಆರಿಸಬೇಕು",
    process: "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    membership: "ಬೆಲೆ",
  } satisfies Record<NavId, string>,
  /** The guides to the oil companies' dealer rules (/guides/). */
  guides: "ಮಾರ್ಗದರ್ಶಿಗಳು",
  /** The home page's film section (#film): the two films on /film/short and /film. */
  film: "film",
  /* The two apps. "Products" opens a small menu with both. */
  products: "ಉತ್ಪನ್ನಗಳು",
  productsAria: "ನಮ್ಮ apps",
  dealerKavach: { name: "Dealer's Kavach", note: "ಕಾಗದಪತ್ರ ಮತ್ತು ದಾಖಲೆ ಸಲ್ಲಿಕೆ" },
  khata: { name: "Khata Kavach", note: "transporters ಗೆ credit ಮೇಲೆ ಇಂಧನ" },
  /** New Pump Guide (ADR 0058): a feature of the Dealer Kavach app for people planning a pump. */
  newPump: { name: "Kavach Shuruaat", note: "petrol pump ತೆರೆಯುವವರಿಗೆ" },
};
