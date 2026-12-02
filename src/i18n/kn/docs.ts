/* The words every company page shares: About us, Contact us, Pricing, Terms
   and conditions, Refund and cancellation, Shipping and delivery. The pages'
   own copy sits beside this file (about.ts, contactUs.ts, pricing.ts,
   terms.ts, refund.ts, shipping.ts) and is drawn by views/DocPage.tsx.

   `{name}` is a fact filled in when the page renders (lib/docText.ts). */
export const docs = {
  /** After the "←" in the header. */
  backToHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
  /** Before the date in the heading band. */
  updatedLabel: "ಕೊನೆಯದಾಗಿ ನವೀಕರಿಸಿದ್ದು",
  /** In the heading band of every page, so the company is named wherever a visitor lands. */
  legalLine: "MDG Services ಎಂಬುದು **{legalName}** ನ ಬ್ರ್ಯಾಂಡ್ · CIN {cin}",
  /** The jump links above a page with several sections. */
  onThisPage: "ಈ ಪುಟದಲ್ಲಿ",
  /** The last line of every page. */
  questions:
    "ಈ ಪುಟದ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳಿವೆಯೇ? [{email}](mailto:{email}) ಗೆ ಬರೆಯಿರಿ ಅಥವಾ [{tollFree}]({tollFreeHref}) ಗೆ ಕರೆ ಮಾಡಿ, {hours}.",
  /** A translation of a policy is not the policy. English is already the binding text, so on this side both are empty and nothing is shown. */
  bindingNotice: "ಈ ಕನ್ನಡ ಅನುವಾದ ನಿಮ್ಮ ಅನುಕೂಲಕ್ಕಾಗಿ ಮಾತ್ರ. ಕಾನೂನಿನ ಪ್ರಕಾರ ಇಂಗ್ಲಿಷ್ ಪಠ್ಯವೇ ಮಾನ್ಯ.",
  readEnglish: "ಇಂಗ್ಲಿಷ್ ಮೂಲ ಓದಿ",
};
