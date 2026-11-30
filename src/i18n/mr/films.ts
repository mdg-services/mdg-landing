import type { films as EN } from "../en/films";

/* The home page's film section in Marathi. The films themselves are in Hindi. */
export const films: typeof EN = {
  sectionAria: "आमच्या फिल्म",
  eyebrow: "फिल्म पाहा",
  heading: "Dealer's Kavach आपल्या pump साठी काय करते, ते पाहा.",
  intro: "हिंदीमध्ये दोन फिल्म, हिंदी subtitle सह. त्या कोणत्याही फोनवर चालतात, app ची गरज नाही.",
  short: {
    title: "40 सेकंदांत",
    note: "थोडक्यात एक नजर",
  },
  full: {
    title: "संपूर्ण फिल्म",
    note: "{min} मिनिटे, {chapters} भाग",
  },
};
