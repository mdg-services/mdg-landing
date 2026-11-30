import type { numbers as EN } from "../en/numbers";

export const numbers: typeof EN = {
  ariaLabel: "اعداد میں",
  eyebrow: "اعداد میں",
  headingLine1: "ایسے اعداد، جن کا ثبوت",
  headingLine2: "آپ ہم سے مانگ سکتے ہیں۔",
  stats: {
    /* `hi` stays undefined: the small Devanagari gloss is only for a Hindi reader on the English page. */
    matched: {
      label: "اعداد جو ڈیلر کے اپنے کھاتے سے مل گئے",
      hi: undefined,
      note: "557 میں سے، جنہیں ہم نے ڈیلروں کے اپنے ریکارڈ سے ملا کر دیکھا۔ جو اعداد مختلف نکلتے ہیں، وہ بھی ہم آپ کو دکھاتے ہیں۔",
    },
    items: {
      label: "compliance کے وہ کام جن کی گھڑی چل رہی ہے",
      hi: undefined,
      note: "ہر outlet پر، 9 الگ الگ چکروں میں، روزانہ سے لے کر دو سال میں ایک بار تک",
    },
    cycles: {
      label: "وہ چکر جن پر نظر رکھی جاتی ہے",
      hi: undefined,
      note: "روزانہ کی جانچ سے لے کر اس licence تک جو دو سال میں ایک بار آتا ہے",
    },
    languages: {
      label: "زبانیں، ہر جگہ",
      hi: undefined,
      note: "ہر اسکرین، ہر report اور ہر ٹریننگ ویڈیو، ہندی اور انگریزی میں",
    },
  },
};
