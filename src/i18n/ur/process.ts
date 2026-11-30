import type { process as EN } from "../en/process";

export const process: typeof EN = {
  eyebrow: "کیسے چلتا ہے",
  /* The two keys are joined by a space in the JSX, so neither carries one of its own. */
  headingLead: "پہلی کال سے پہلے صاف چکر تک،",
  headingAccent: "دو ہفتے سے کم میں۔",
  intro:
    "تین قدم، کوئی مشکل زبان نہیں۔ کیا شامل ہو اور کیا نہیں، یہ آپ کے ہاتھ میں رہتا ہے، اور شروع کرنے سے پہلے قیمت لکھ کر طے ہو جاتی ہے۔",
  steps: {
    call: {
      when: "دن 1",
      title: "ایک فون، سیدھی بات",
      body: "فون پر اپنے پمپ کے بارے میں بتائیے، ہندی یا انگریزی میں۔ نہ کوئی فارم، نہ مشکل الفاظ۔",
    },
    pick: {
      when: "دن 2 سے 3",
      title: "جو چاہیے، وہ آپ چنیے",
      body: "جو ماڈیول آپ کی ڈیلرشپ کے مطابق ہوں، انہیں چالو کیجیے۔ کیا شامل ہو، یہ آپ طے کرتے ہیں۔ قیمت لکھ کر طے ہوتی ہے۔",
    },
    live: {
      when: "دن 4 سے 7",
      title: "اسی ہفتے چالو",
      body: "سات دن کے اندر شروعات مکمل۔ آپ کا outlet app میں چالو ہو جاتا ہے اور اسی ہفتے چلنے لگتا ہے۔",
    },
  },
};
