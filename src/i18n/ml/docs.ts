import type { docs as EN } from "../en/docs";

/* The words every company page shares. The company name, the CIN and the
   address stay in Latin script: that is how they are on the company's papers. */
export const docs: typeof EN = {
  backToHome: "home-ലേക്ക് മടങ്ങുക",
  updatedLabel: "അവസാനം പുതുക്കിയത്",
  legalLine: "**{legalName}** കമ്പനിയുടെ brand ആണ് MDG Services · CIN {cin}",
  onThisPage: "ഈ page-ൽ",
  questions:
    "ഈ page-നെക്കുറിച്ച് ചോദ്യമുണ്ടോ? [{email}](mailto:{email}) എന്ന വിലാസത്തിൽ എഴുതുക, അല്ലെങ്കിൽ [{tollFree}]({tollFreeHref}) എന്ന number-ൽ വിളിക്കുക, {hours}.",
  bindingNotice: "ഈ മലയാളം പരിഭാഷ നിങ്ങളുടെ സൗകര്യത്തിന് മാത്രമാണ്. നിയമപരമായി ഇംഗ്ലീഷ് പാഠമാണ് ബാധകം.",
  readEnglish: "ഇംഗ്ലീഷ് മൂലം വായിക്കുക",
};
