import type { hero as EN } from "../en/hero";

/* The dark hero. "Dealer's कवच" stays inline in the component, so the eyebrow reads as
   the phrase that follows it. The three pieces of the sub line carry no space or stop at
   their edges: the component joins them with a space. */
export const hero: typeof EN = {
  chooseLanguage: "یہ ویب سائٹ {count} زبانوں میں پڑھیں",
  eyebrow: "پیٹرول پمپ ڈیلروں کے لیے app",

  headline: {
    line1: "کاغذی کام،",
    line2: "ہمارے ذمے۔",
    line3: "پمپ آپ چلائیے۔",
  },

  subLead: "SDMS، Dhruva، AAC، QRC، inspection، دستاویزات کی آخری تاریخیں۔ ایک app کے ساتھ",
  subEmphasis: "ہر OMC portal کا جھنجھٹ",
  subTail: "وقت پر نمٹتا رہتا ہے، تاکہ آپ کی ڈیلرشپ کبھی نہ اٹکے۔",

  ctaPrimary: "ہم سے بات کیجیے",
  filmLink: "فلم دیکھیے · 40 سیکنڈ",
  alsoLabel: "MDG Services کا ایک اور app:",
  alsoLink: "Khata Kavach، بغیر کچی پرچی کے ادھار تیل",
  callLabel: "یا",

  chips: [
    { value: "1,400+", label: "پمپ" },
    { value: "14", label: "ریاستیں" },
    { value: "9", label: "portal" },
  ],
};
