import type { services as EN } from "../en/services";

export const services: typeof EN = {
  eyebrow: "app کے اندر",

  /* The trailing space on the lead is the only gap between the two halves.
     No verb that agrees with the gender of "app" sits in either piece. */
  headingLead: "نو کام، جو app میں ",
  headingAccent: "آپ کے لیے ٹھیک چلتے رہتے ہیں۔",

  intro: "جو آپ کے پمپ کو چاہیے، وہ چالو کیجیے۔ باقی بند رہنے دیجیے۔",

  /* The section's name in Urdu letters; `undefined` for the Latin gloss, as on the Hindi page. */
  labelDeva: "خدمات",
  labelLatin: undefined,

  items: {
    sdms: {
      title: "SDMS Compliance",
      blurb: "SDMS کی ہر entry file کی جاتی ہے، اپ ڈیٹ کی جاتی ہے اور اس کا فالو اپ بھی ہوتا ہے، تاکہ آپ کی ڈیلرشپ اچھی حالت میں رہے۔",
      covers: ["Subsidy", "Work permit", "Safety & Swachhta", "ماہانہ مزدوری", "Declaration", "DAR automation"],
      metric: "کوئی filing باقی نہیں",
    },
    mdg: {
      title: "MDG Compliance",
      blurb: "Stock اور density پر روزانہ نظر؛ variation نوٹس بننے سے پہلے پکڑ میں آ جاتا ہے۔",
      covers: ["Stock variation پر نظر", "DSR", "density کی جانچ", "ٹوائلٹ کی دیکھ بھال", "Sample inspection"],
      metric: "Variation جلد پکڑ میں",
    },
    inspection: {
      title: "Inspection Compliance",
      blurb: "ریکارڈ، log اور sample پورا سال inspection کے لیے تیار رہتے ہیں۔ ٹیم آ جائے تو کچھ بھی کم نہیں نکلتا۔",
      covers: ["Dhruva", "MDT", "QRC", "AAC", "Mobile lab", "DO team"],
      metric: "ہمیشہ inspection کے لیے تیار",
    },
    reminder: {
      title: "دستاویزات کی یاد دہانی",
      blurb: "ہر licence، renewal اور filing کی مدت پر نظر۔ کوئی چیز ختم ہونے سے پہلے صاف یاد دہانی ملتی ہے۔",
      covers: ["Licence", "Renewal", "Fire NOC", "Weights & measures", "دھماکہ خیز مواد"],
      metric: "22 آخری تاریخوں پر نظر",
    },
    automation: {
      title: "Automation میں مدد",
      blurb: "اتوار کی رات automation بند ہو جائے تو اسی وقت اس کی نشاندہی ہوتی ہے اور دوبارہ چالو ہونے تک اس پر نظر رکھی جاتی ہے۔",
      covers: ["خرابی کی پہچان", "vendor سے تال میل", "قاعدے کے مطابق ترتیب", "چالو رہنے پر نظر"],
      metric: "بندش فوراً پکڑی جاتی ہے، دیر سے پتا نہیں چلتی",
    },
    webportal: {
      title: "Web portal میں مدد",
      blurb: "شکایت صحیح portal پر درج کی جاتی ہے اور اس کا پیچھا کیا جاتا ہے، چاہے nozzle ہو، tank ہو یا pipeline۔ Drill اور fillup کا log رکھا جاتا ہے۔",
      covers: ["شکایت درج کرنا", "Nozzle / tank / pipeline", "Mock drill", "ATR fillup"],
      metric: "درج ہونے سے حل ہونے تک نظر",
    },
    xtra: {
      title: "XTRA مہم میں مدد",
      blurb: "XTRA Rewards کا اندراج اور OMC کی پروموشن مہمیں، اور اندراج و مہم کی پیش رفت، سب ایک ہی جگہ دکھائی دیتا ہے۔",
      covers: ["گاہکوں کا اندراج", "پروموشن کی سرگرمی", "ٹارگٹ کا پیچھا", "مہم کی report"],
      metric: "اندراج اور پیش رفت ایک ہی جگہ",
    },
    dod: {
      title: "D.O.D اور Stock میں وقت کی پابندی",
      blurb: "DOD کی سہولت کا انتظام، موجود stock پر نظر، اور وہ یاد دہانیاں جو ڈیلیوری وقت پر رکھتی ہیں۔",
      covers: ["DOD کی سہولت کا انتظام", "Stock پر نظر", "ڈیلیوری کی یاد دہانی", "ملان"],
      metric: "کل کا ملان صبح تک",
    },
    preparepro: {
      title: "Prepare Pro Manager",
      blurb: "آپ کی ٹیم کے اندر اس صنعت کی مہارت: لیڈرشپ، انتظام، اور وہ فیصلے جن سے پمپ اچھی طرح چلتا ہے۔",
      covers: ["صنعت کی مہارت", "لیڈرشپ کی تربیت", "ٹیم کا انتظام", "فیصلے لینا"],
      metric: "ٹیم کے اندر",
    },
  },
};
