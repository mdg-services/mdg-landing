import type { products as EN } from "../en/products";

/* The home page's "two apps" section: what each app does for the pump owner, never how. */
export const products: typeof EN = {
  sectionAria: "ഞങ്ങളുടെ രണ്ട് app-കൾ",
  heading: "നിങ്ങളുടെ pump-നുള്ള രണ്ട് Kavach app-കൾ.",
  intro: "Dealer's Kavach രേഖകളുടെ ജോലി നോക്കുന്നു. Khata Kavach, transporter-മാർക്ക് നിങ്ങൾ കടമായി നൽകുന്ന ഇന്ധനം നോക്കുന്നു.",
  dealer: {
    name: "Dealer's Kavach",
    tagline: "രേഖകളുടെ ജോലി, ഞങ്ങൾ നോക്കും.",
    points: [
      "portal filing-ഉം പുതുക്കലും കൃത്യസമയത്ത്",
      "inspection-ഉം ദിവസേനയുള്ള report-ഉം തയ്യാർ",
      "phone-ൽ ഒരാൾ ഉണ്ടാകും, രാവിലെ 9 മുതൽ രാത്രി 9 വരെ",
    ],
    link: "Dealer's Kavach കാണുക",
  },
  khata: {
    name: "Khata Kavach",
    tagline: "കടമായി ഇന്ധനം, കടലാസ് ചീട്ടില്ലാതെ.",
    points: [
      "ഓരോ നിറയ്ക്കലും ഒരു വരിയിൽ, ഇരുവശവും കാണും, നിങ്ങൾ ചേർത്താൽ photo സഹിതം",
      "ഓരോ transporter-നും കടത്തിന്റെ പരിധി",
      "WhatsApp-ൽ number ഉള്ള bill, അടച്ച തുകയും അടയ്ക്കാനുള്ള തുകയും",
    ],
    link: "Khata Kavach കാണുക",
    imageAlt: "phone-ൽ Khata Kavach Pump: ഇന്ന് നൽകിയ കടം, bill-കളിൽ അടയ്ക്കാനുള്ളത്, ഈ മാസത്തെ കടം.",
  },
  note: "diesel, petrol എന്നിവ കടമായി നൽകുന്ന pump-കൾക്കും, അവ വാങ്ങുന്ന transporter-മാർക്കും വേണ്ടി.",
};
