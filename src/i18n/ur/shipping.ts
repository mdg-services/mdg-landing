import { p, steps, table, ul } from "../doc";
import type { shipping as EN } from "../en/shipping";

/* /ur/shipping. A translation of the English page. The English text is the
   binding one, and the page says so through docs.bindingNotice. */
export const shipping: typeof EN = {
  pageTitle: "شپنگ اور ڈیلیوری · MDG Services",
  metaDescription:
    "Dealer's Kavach اور Khata Kavach آن لائن سافٹ ویئر ہیں۔ کچھ بھیجا نہیں جاتا اور ڈیلیوری کی کوئی فیس نہیں۔ آپ کا outlet سیٹ اپ ہوتے ہی استعمال شروع ہو جاتا ہے۔",
  eyebrow: "شپنگ اور ڈیلیوری",
  eyebrowDeva: undefined,
  heading: "بھیجنے کو کچھ نہیں۔ استعمال آن لائن شروع ہوتا ہے۔",
  intro:
    "Dealer's Kavach اور Khata Kavach آن لائن سافٹ ویئر ہیں۔ نہ کوئی سامان، نہ کوریئر، اور نہ ڈیلیوری کی کوئی فیس۔",
  updated: "23 اکتوبر 2026",
  legal: true,
  sections: [
    {
      id: "access",
      heading: "استعمال کیسے شروع ہوتا ہے",
      blocks: [
        table(
          ["App", "استعمال کب ملتا ہے", "ڈیلیوری کی فیس"],
          [
            [
              "Dealer's Kavach",
              "انتظام تحریری طور پر طے ہونے کے سات دن کے اندر آپ کا outlet سیٹ اپ کر دیا جاتا ہے۔",
              "کوئی نہیں",
            ],
            [
              "Khata Kavach",
              "فوراً: Khata Kavach Pump app میں تقریباً ایک منٹ میں اپنا پمپ سیٹ اپ کیجیے، پھر WhatsApp پر اپنے ٹرانسپورٹروں کو شامل کیجیے۔",
              "کوئی نہیں",
            ],
          ],
        ),
      ],
    },
    {
      id: "steps",
      heading: "کیا ہوتا ہے",
      blocks: [
        steps([
          ["آپ رجسٹر کرتے ہیں", "اپنا outlet رجسٹر کیجیے، ہندی یا انگریزی میں، اس سائٹ پر یا app میں۔"],
          [
            "ہم سیٹ اپ کرتے ہیں",
            "Dealer's Kavach کے لیے ہم آپ کا outlet سیٹ اپ کرتے ہیں اور اگلا شروع ہونے سے پہلے اسے جانچ لیتے ہیں۔ Khata Kavach کے لیے ہماری طرف سے کسی سیٹ اپ کی ضرورت نہیں۔",
          ],
          [
            "آپ استعمال شروع کرتے ہیں",
            "اپنے فون پر یا ویب براؤزر میں sign in کیجیے۔ اگر آپ کو پہلا مہینہ راس نہ آئے تو آپ کو اس مہینے کی ادائیگی واپس ملتی ہے۔",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "یہ بھی جان لیجیے",
      blocks: [
        ul([
          "ہندوستان میں کہیں بھی، جہاں انٹرنیٹ ہو۔",
          "ڈیلیوری، کوریئر یا ہینڈلنگ کی کوئی فیس نہیں۔ صرف subscription کی وہ قیمت لگتی ہے جو [قیمت](route:/pricing) کے صفحے پر ہے۔",
          "اگر ہمارے بتائے وقت پر آپ کا استعمال شروع نہ ہوا ہو، تو [{tollFree}]({tollFreeHref}) پر فون کیجیے یا [{email}](mailto:{email}) پر لکھیے، ہم اسے ٹھیک کر دیں گے۔",
        ]),
        p(
          "شکایت [شکایت کے صفحے](route:/grievance) پر درج کی جا سکتی ہے۔ منسوخی اور refund کی تفصیل [Refund اور منسوخی کی پالیسی](route:/refund-policy) میں ہے۔",
        ),
      ],
    },
  ],
};
