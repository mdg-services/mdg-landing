/* The words every company page shares: About us, Contact us, Pricing, Terms
   and conditions, Refund and cancellation, Shipping and delivery. The pages'
   own copy sits beside this file (about.ts, contactUs.ts, pricing.ts,
   terms.ts, refund.ts, shipping.ts) and is drawn by views/DocPage.tsx.

   `{name}` is a fact filled in when the page renders (lib/docText.ts). */
export const docs = {
  /** After the "←" in the header. */
  backToHome: "మొదటి పేజీకి వెళ్లండి",
  /** Before the date in the heading band. */
  updatedLabel: "చివరిగా మార్చిన తేదీ",
  /** In the heading band of every page, so the company is named wherever a visitor lands. */
  legalLine: "MDG Services అనేది **{legalName}** నిర్వహించే brand · CIN {cin}",
  /** The jump links above a page with several sections. */
  onThisPage: "ఈ పేజీలో",
  /** The last line of every page. */
  questions:
    "ఈ పేజీ గురించి ప్రశ్నలున్నాయా? [{email}](mailto:{email}) కు రాయండి లేదా [{tollFree}]({tollFreeHref}) కు call చేయండి. {hours}.",
  /** A translation of a policy is not the policy. English is already the binding text, so on this side both are empty and nothing is shown. */
  bindingNotice: "",
  readEnglish: "",
};
