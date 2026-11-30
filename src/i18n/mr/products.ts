import type { products as EN } from "../en/products";

/* The home page's "two apps" section. Outcomes only: what each app does for the owner, never how. */
export const products: typeof EN = {
  sectionAria: "आमचे दोन app",
  heading: "आपल्या pump साठी दोन Kavach app.",
  intro: "Dealer's Kavach कागदपत्रांची कामे सांभाळते. Khata Kavach आपण transporter ना उधारीवर देत असलेल्या इंधनाचे काम सांभाळते.",
  dealer: {
    name: "Dealer's Kavach",
    tagline: "कागदपत्रांची कामे, आमच्यावर सोडा.",
    points: [
      "portal वरील filing आणि नूतनीकरण वेळेवर",
      "inspection आणि रोजचे report तयार",
      "फोनवर खराखुरा माणूस, सकाळी 9 ते रात्री 9",
    ],
    link: "Dealer's Kavach पाहा",
  },
  khata: {
    name: "Khata Kavach",
    tagline: "उधारीवर इंधन, कच्च्या पावत्यांशिवाय.",
    points: [
      "प्रत्येक इंधन भरणे एका ओळीत, दोन्ही बाजूंना दिसते; photo जोडला तर तोही",
      "प्रत्येक transporter साठी उधारीची मर्यादा",
      "WhatsApp वर क्रमांक असलेली बिले, आणि काय भरले व काय बाकी आहे",
    ],
    link: "Khata Kavach पाहा",
    imageAlt: "फोनवर Khata Kavach Pump: आज दिलेली उधारी, बिलांवर बाकी असलेली रक्कम आणि या महिन्याची उधारी.",
  },
  note: "diesel आणि petrol उधारीवर देणाऱ्या pump साठी, आणि ते घेणाऱ्या transporter साठी.",
};
