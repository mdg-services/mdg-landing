import { cards, facts, note, p } from "../doc";
import type { about as EN } from "../en/about";

/* /ur/about. Facts such as the company's name, CIN and address stay in Latin
   letters, as they are on the company's papers. */
export const about: typeof EN = {
  pageTitle: "ہمارے بارے میں · MDG Services",
  metaDescription:
    "MDG Services، گروگرام، ہندوستان کی کمپنی VRUOOM PRIVATE LIMITED کا برانڈ ہے۔ ہم پیٹرول پمپ ڈیلروں کے لیے Dealer's Kavach اور ٹرانسپورٹروں کو ادھار تیل دینے والے پمپوں کے لیے Khata Kavach بناتے ہیں۔",
  eyebrow: "ہمارے بارے میں",
  eyebrowDeva: undefined,
  heading: "ہندوستان کے پیٹرول پمپ چلانے والوں کے لیے سافٹ ویئر۔",
  intro:
    "MDG Services، {legalName} کا برانڈ ہے، جو گروگرام، ہریانہ کی ایک پرائیویٹ لمیٹڈ کمپنی ہے۔ ہم دو apps بناتے ہیں، ہندی اور انگریزی میں: پیٹرول پمپ ڈیلروں کے لیے Dealer's Kavach، اور ان پمپوں کے لیے Khata Kavach جو اپنے ٹرانسپورٹروں کو ادھار تیل دیتے ہیں۔",
  updated: "23 اکتوبر 2026",
  legal: false,
  sections: [
    {
      id: "company",
      heading: "کمپنی",
      blocks: [
        p("یہ سب عوامی ریکارڈ میں موجود ہے اور اس کی جانچ کی جا سکتی ہے۔"),
        facts([
          ["رجسٹرڈ نام", "{legalName}"],
          ["CIN", "{cin}"],
          ["قیام کی تاریخ", "13 اکتوبر 2021"],
          ["رجسٹرار", "RoC دہلی"],
          ["رجسٹرڈ آفس", "{office}"],
          ["برانڈ", "MDG Services، {site} پر"],
          ["email", "[{email}](mailto:{email})"],
          ["فون", "[{tollFree}]({tollFreeHref})، toll-free، {hours}"],
        ]),
      ],
    },
    {
      id: "apps",
      heading: "ہم کیا بناتے ہیں",
      blocks: [
        cards([
          {
            kicker: "پیٹرول پمپ ڈیلروں کے لیے",
            title: "Dealer's Kavach",
            body: "ڈیلر کے ذمے تیل کمپنی اور محکموں کی جو filing، renewal، inspection اور روزانہ کی report ہوتی ہیں، وہ ایک app میں وقت پر رکھی جاتی ہیں، اور کسی بات میں مدد چاہیے ہو تو فون کرنے کے لیے ایک شخص موجود ہوتا ہے۔",
            link: { label: "قیمت دیکھیے", href: "route:/pricing" },
          },
          {
            kicker: "ادھار تیل دینے والے پمپوں کے لیے",
            title: "Khata Kavach",
            body: "پمپ اور اس کے ٹرانسپورٹروں کے لیے ایک مشترکہ کھاتہ۔ دونوں طرف والے ہر بھرائی دیکھتے ہیں، اور پمپ نمبر والے بل بناتا ہے۔ یہ صرف ریکارڈ رکھتا ہے: یہ کبھی قرض نہیں دیتا، اور نہ رقم اپنے پاس رکھتا ہے نہ منتقل کرتا ہے۔",
            link: { label: "Khata Kavach کے بارے میں", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "independent",
      heading: "تیل کمپنیوں سے آزاد",
      blocks: [
        note(
          "MDG Services، IndianOil، BPCL یا HPCL کا حصہ نہیں ہے، اور ان میں سے کوئی بھی ہماری تائید نہیں کرتا۔ ان کے نام اس سائٹ پر صرف یہ بتانے کے لیے آتے ہیں کہ ہم کن ڈیلروں کی خدمت کرتے ہیں۔",
        ),
      ],
    },
    {
      id: "reach",
      heading: "ہم سے بات کیجیے",
      blocks: [
        p(
          "فون پر ایک شخص جواب دیتا ہے، ہندی یا انگریزی میں۔ تفصیل [ہم سے رابطہ](route:/contact) کے صفحے پر ہے، اور شکایت [شکایت کے صفحے](route:/grievance) پر درج کی جا سکتی ہے۔",
        ),
      ],
    },
  ],
};
