import { cards, p, steps, table, ul } from "../doc";
import type { pricing as EN } from "../en/pricing";

/* /ur/pricing. A translation of the English page. The figures come from the
   same place as the English page ({standard}, {gst}, {standardTotal} ...), so
   they cannot drift. The English text is the binding one. */
export const pricing: typeof EN = {
  pageTitle: "قیمت · MDG Services",
  metaDescription:
    "Dealer's Kavach کی قیمت {standard} ماہانہ، اور {gstPercent} GST الگ ہے، اور مطمئن نہ ہونے پر آپ کے پہلے مہینے کی رقم واپس۔ قیمتیں روپوں میں ہیں، اور ادائیگی Razorpay کے ذریعے آن لائن UPI، کارڈ، نیٹ بینکنگ یا والیٹ سے ہوتی ہے۔",
  eyebrow: "قیمت",
  eyebrowDeva: undefined,
  heading: "سیدھی سادی ماہانہ قیمت، روپوں میں۔",
  intro:
    "Dealer's Kavach ایک ماہانہ subscription ہے، اور اگر آپ کو پہلا مہینہ راس نہ آئے تو آپ کو اس مہینے کی ادائیگی واپس ملتی ہے۔ قیمتیں ہندوستانی روپوں میں ہیں، GST الگ سے لگتا ہے، اور جو کچھ ہم طے کرتے ہیں وہ شروع کرنے سے پہلے لکھ لیا جاتا ہے۔",
  updated: "26 نومبر 2026",
  legal: true,
  sections: [
    {
      id: "plans",
      heading: "پلان",
      blocks: [
        cards([
          {
            kicker: "Dealer's Kavach",
            title: "اسٹینڈرڈ خدمات",
            price: "{standard}",
            priceNote: "ماہانہ، اور {gstPercent} GST الگ (کل {standardTotal})",
            body: "ایک outlet کے لیے نو اسٹینڈرڈ خدمات۔ پہلے مہینے سے مطمئن نہیں؟ اس مہینے کی ادائیگی آپ کو واپس ملتی ہے۔",
            items: [
              "SDMS، MDG اور inspection compliance",
              "دستاویزات اور renewal کی یاد دہانیاں",
              "automation، ویب portal اور XTRA مہم میں مدد",
              "DOD اور stock میں وقت کی پابندی",
              "Prepare Pro Manager",
            ],
          },
          {
            kicker: "Dealer's Kavach",
            title: "سب کچھ، پریمیم خدمات کے ساتھ",
            price: "تقریباً {everythingAround}",
            priceNote: "ماہانہ، اور GST الگ، کام کے حساب سے طے",
            body: "اسٹینڈرڈ خدمات کے ساتھ چار پریمیم خدمات۔ آپ کے outlet کی ٹھیک رقم شروع کرنے سے پہلے تحریری طور پر طے کی جاتی ہے۔",
            items: ["حفاظت کے لیے فوری جواب", "ڈیجیٹل ادائیگیوں کا ملان", "اکاؤنٹس میں مدد", "سائبر سیکیورٹی"],
          },
          {
            kicker: "Khata Kavach",
            title: "جب تک نیا ہے، مفت",
            price: "₹0",
            priceNote: "ماہانہ، جب تک Khata Kavach نیا ہے",
            body: "app سے رجسٹر کیجیے اور بغیر کسی فیس کے استعمال کیجیے۔ اگر کبھی یہ بدلا، تو کچھ بھی لیا جانے سے بہت پہلے ہم آپ کو بتا دیں گے۔",
            link: { label: "Khata Kavach کے بارے میں", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "new-pump",
      heading: "Kavach Shuruaat، پمپ کھولنے کا منصوبہ بنانے والوں کے لیے",
      blocks: [
        cards([
          {
            kicker: "Dealer Kavach app میں",
            title: "Kavach Shuruaat",
            price: "{newPumpPrice}",
            priceNote: "ماہانہ، اور {newPumpGstPercent} GST الگ (کل {newPumpTotal})",
            body: "پیٹرول پمپ کھولنے اور چلانے سے متعلق آپ کے سوالوں کے جواب، باضابطہ قواعد کی کتابوں سے۔ ادائیگی WhatsApp یا SMS کے لنک سے autopay کے ذریعے ہوتی ہے۔ یہ پہلی ادائیگی ہوتے ہی شروع ہو جاتا ہے۔",
            items: [
              "کسی بھی وقت منسوخ کیجیے، جس مہینے کی رقم ادا ہوئی اس کے آخر تک استعمال جاری رہتا ہے",
              "جو مہینہ شروع ہو چکا ہو اس کی رقم واپس نہیں ہوتی (پہلے مہینے کی رقم واپسی صرف Dealer's Kavach کے لیے ہے)",
              "جب آپ کا پمپ کھلتا ہے اور آپ Dealer's Kavach پر آتے ہیں، تو یہ خود بخود بند ہو جاتا ہے",
              "عام رہنمائی، قانونی مشورہ نہیں۔ یہ آپ کو ڈیلرشپ نہیں دلواتا",
            ],
            link: { label: "Kavach Shuruaat کے بارے میں", href: "route:/new-pump" },
          },
        ]),
      ],
    },
    {
      id: "example",
      heading: "ایک مہینے میں آپ کیا ادا کرتے ہیں",
      blocks: [
        p("ایک outlet کی اسٹینڈرڈ خدمات کے لیے:"),
        table(
          ["ایک outlet کے لیے، ایک مہینے میں", "رقم"],
          [
            ["Dealer's Kavach، اسٹینڈرڈ خدمات", "{standard}"],
            ["{gstPercent} کے حساب سے GST", "{gst}"],
            ["**آپ ادا کرتے ہیں**", "**{standardTotal}**"],
          ],
        ),
        p(
          "پہلے مہینے کے لیے آپ {standardTotal} ادا کرتے ہیں۔ اگر آپ اس سے مطمئن نہ ہوں، چاہے وجہ کوئی بھی ہو، تو اس مہینے کے ختم ہونے تک ہمیں بتا دیجیے، اور ہم پورے {standardTotal} واپس کر دیں گے۔ یہ ہر ڈیلر کے لیے صرف ایک بار، اور صرف پہلے مہینے کے لیے ہے۔",
        ),
      ],
    },
    {
      id: "pay",
      heading: "ادائیگی کیسے کریں",
      blocks: [
        steps([
          [
            "آپ کو ادائیگی کا لنک ملتا ہے",
            "یہ SMS، email یا WhatsApp پر آتا ہے، رقم اور اس کی وجہ کے ساتھ۔ آپ اپنے اکاؤنٹ سے ویب براؤزر میں بھی ادائیگی کر سکتے ہیں۔",
          ],
          [
            "اپنی پسند کے طریقے سے ادا کیجیے",
            "UPI، ڈیبٹ یا کریڈٹ کارڈ، نیٹ بینکنگ یا والیٹ، Razorpay کے محفوظ صفحے پر۔ ہم آپ کا کارڈ نمبر، UPI PIN یا بینک login نہ کبھی دیکھتے ہیں نہ رکھتے ہیں۔",
          ],
          [
            "اپنی رسید لیجیے",
            "Razorpay ہمیں ادائیگی کی تصدیق کرتا ہے، اور آپ کو اس رقم کی تصدیق اور GST invoice ملتا ہے۔",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "یہ بھی جان لیجیے",
      blocks: [
        ul([
          "تمام قیمتیں ہندوستانی روپوں (INR) میں ہیں۔ اس کے اوپر {gstPercent} GST لگتا ہے۔",
          "Dealer's Kavach کے پہلے مہینے سے مطمئن نہیں، چاہے وجہ کوئی بھی ہو؟ اس کے ختم ہونے تک ہمیں بتا دیجیے اور ہم اس مہینے کی پوری رقم، GST سمیت، واپس کر دیں گے۔ ہر ڈیلر کے لیے ایک بار، صرف پہلا مہینہ۔",
          "قیمت شروع کرنے سے پہلے لکھ لی جاتی ہے اور جو ہم نے طے کیا اس کے بیچ میں بڑھتی نہیں۔ کوئی اچانک لگنے والی فیس نہیں۔",
          "آپ کسی بھی وقت منسوخ کر سکتے ہیں۔ Kavach Shuruaat میں پہلے مہینے کی رقم واپسی نہیں ہے، اور جو مہینہ شروع ہو چکا ہو اس کی رقم واپس نہیں ہوتی۔ refund کی ہر درخواست ہماری ٹیم دیکھتی ہے۔ دیکھیے [Refund اور منسوخی کی پالیسی](route:/refund-policy)۔",
          "subscription آن لائن دیے جانے والے سافٹ ویئر کی ہے۔ بھیجنے کے لیے کچھ نہیں ہوتا۔ دیکھیے [شپنگ اور ڈیلیوری](route:/shipping)۔",
          "ہماری [شرائط و ضوابط](route:/terms) ہر subscription پر لاگو ہوتی ہیں۔",
        ]),
      ],
    },
  ],
};
