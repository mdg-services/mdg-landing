import type { products as EN } from "../en/products";

/* The home page's "two apps" section: outcomes only, never how. */
export const products: typeof EN = {
  sectionAria: "எங்கள் இரண்டு app-கள்",
  heading: "உங்கள் பங்க்கிற்கு இரண்டு Kavach app-கள்.",
  intro:
    "Dealer's Kavach ஆவண வேலையைக் கவனித்துக்கொள்கிறது. Khata Kavach, நீங்கள் transporter-களுக்குக் கடனுக்குக் கொடுக்கும் எரிபொருளைக் கவனித்துக்கொள்கிறது.",
  dealer: {
    name: "Dealer's Kavach",
    tagline: "ஆவண வேலை, எங்கள் பொறுப்பு.",
    points: [
      "Portal filing-களும் renewal-களும் சரியான நேரத்தில்",
      "Inspection-களும் தினசரி report-களும் தயார்",
      "phone-இல் ஒரு மனிதர், காலை 9 முதல் இரவு 9 வரை",
    ],
    link: "Dealer's Kavach-ஐப் பாருங்கள்",
  },
  khata: {
    name: "Khata Kavach",
    tagline: "கடனுக்கு எரிபொருள், காகித coupon இல்லை.",
    points: [
      "ஒவ்வொரு நிரப்புதலும் ஒரே வரியில், இரு தரப்புக்கும் தெரியும்; நீங்கள் சேர்த்தால் photo-உடன்",
      "ஒவ்வொரு transporter-க்கும் தனி credit limit",
      "WhatsApp-இல் எண் இடப்பட்ட bill-கள், செலுத்தியதும் நிலுவையும்",
    ],
    link: "Khata Kavach-ஐப் பாருங்கள்",
    imageAlt:
      "phone-இல் Khata Kavach Pump: இன்று கொடுத்த credit, bill-களில் நிலுவை, இந்த மாத credit.",
  },
  note: "டீசலையும் பெட்ரோலையும் கடனுக்குக் கொடுக்கும் பங்க்குகளுக்கும், அதை வாங்கும் transporter-களுக்கும்.",
};
