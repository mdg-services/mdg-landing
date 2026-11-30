import type { shuruaat as EN } from "../en/shuruaat";

/* Kavach Shuruaat blocks (see the English file for the rules): no promise of a dealership,
   a licence or an approval, no free month, the price comes in as {newPumpPrice}.
   Terms follow GLOSSARY.md. */
export const shuruaat: typeof EN = {
  ad: "اشتہار",

  strip: {
    text: "اس بارے میں کوئی سوال ہے؟ Dealer Kavach app کی Kavach Shuruaat میں پوچھیے۔",
    link: "اپنا سوال پوچھیے",
  },

  box: {
    title: "نیا پیٹرول پمپ کھولنے کا ارادہ ہے، یا کسی ایسے کو جانتے ہیں؟",
    text: "Dealer Kavach app کی Kavach Shuruaat پیٹرول پمپ کھولنے کے بارے میں سوالوں کے جواب باضابطہ قواعد کی کتابوں سے دیتی ہے، ہندی یا انگریزی میں، ماہانہ {newPumpPrice} + GST میں۔ یہ قواعد سمجھاتی ہے؛ کون ڈیلر بنے گا، یہ تیل کمپنی طے کرتی ہے۔",
    link: "Kavach Shuruaat میں پوچھیے",
  },

  line: {
    text: "نیا پیٹرول پمپ کھولنے کا ارادہ ہے؟",
    link: "Kavach Shuruaat میں اپنے سوال پوچھیے",
  },

  card: {
    kicker: "پیٹرول پمپ کھولنے کا ارادہ رکھنے والے ہر شخص کے لیے",
    title: "پیٹرول پمپ کھولنے کے بارے میں سوال ہیں؟ Kavach Shuruaat میں پوچھیے۔",
    text: "زمین، ہائی وے پر فاصلے، licence، ڈیلر کا انتخاب، پمپ کی تعمیر: Dealer Kavach app کی Kavach Shuruaat باضابطہ قواعد کی کتابوں سے جواب دیتی ہے، ہندی یا انگریزی میں۔ ماہانہ {newPumpPrice} + GST۔ یہ کسی کو ڈیلرشپ نہیں دلاتی؛ ڈیلر کا انتخاب تیل کمپنی کرتی ہے۔",
    link: "Kavach Shuruaat میں پوچھیے",
    more: "یہ کیا ہے اور اس کا خرچ کیا ہے",
  },

  llms: {
    questionsTitle: "پیٹرول پمپ کھولنے سے پہلے لوگ جو سوال پوچھتے ہیں",
    questionsText:
      "ہندوستان میں پیٹرول پمپ کھولنے پر تقریباً 30 مختصر جواب (درخواست کون دے سکتے ہیں، زمین اور سائٹ، پیسے اور دستاویزات، licence اور اجازتیں، انتخاب اور اس کے بعد)، ہر جواب اس گائیڈ صفحے سے جڑا ہے جو اسے پورا بتاتا ہے۔ اس سے آگے کچھ بھی Kavach Shuruaat میں پوچھیے۔",
  },
};
