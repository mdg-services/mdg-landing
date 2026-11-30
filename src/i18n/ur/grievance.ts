import type { grievance as EN } from "../en/grievance";

/* The grievance page. Plain spoken Urdu, the way the support team talks to a dealer.
   Dealer Kavach and SAP keep their own spelling. */
export const grievance: typeof EN = {
  pageTitle: "شکایت درج کیجیے · MDG Services",

  backToHome: "ہوم پر واپس",

  /* The English page shows a word, a dot, then the Devanagari word. Here the Urdu word is
     the eyebrow itself and the Devanagari line is left out. */
  eyebrow: "شکایت",
  eyebrowDeva: undefined,
  heading: "کچھ گڑبڑ ہو گئی؟ ہمیں بتائیے۔",
  intro:
    "ہماری خدمت، Dealer Kavach app، بل یا ادائیگی، ہمارے عملے، یا آپ کے ڈیٹا کو ہم کیسے سنبھالتے ہیں، اس کے بارے میں کوئی مسئلہ بتائیے۔ جو ہوا وہ لکھیے۔ ہماری ٹیم کا کوئی فرد اسے دیکھے گا اور آپ کو جواب دے گا۔",
  metaDescription:
    "ہماری خدمت، Dealer Kavach app، بل، ہمارے عملے یا آپ کے ڈیٹا کو ہم کیسے سنبھالتے ہیں، اس کے بارے میں مسئلہ بتائیے۔ ہماری ٹیم کا کوئی فرد دیکھے گا اور جواب دے گا۔",
  callLead: "کسی سے بات کرنی ہے؟",
  callLink: "ہمیں فون کیجیے",
  callEnd: "۔",

  sectionAria: "شکایت کا فارم",
  formAria: "شکایت درج کیجیے",
  /* The gold asterisk sits between these two halves. */
  requiredLead: "جن خانوں پر",
  requiredTail: "کا نشان ہے، وہ ضروری ہیں۔",

  fields: {
    name: { label: "آپ کا نام", placeholder: "رمیش کمار" },
    mobile: { label: "آپ کا موبائل", placeholder: "اپنا موبائل نمبر" },
    email: {
      label: "آپ کا email",
      placeholder: "اپنا email لکھیے",
      hint: "آپ کی شکایت کا نمبر اسی پتے پر بھیجا جاتا ہے۔",
    },
    outlet: {
      label: "پمپ کا نام یا SAP کوڈ",
      placeholder: "سائی پیٹرولیمز، علی گڑھ",
      hint: "اگر آپ پمپ چلاتے ہیں۔",
    },
    message: {
      label: "کیا ہوا",
      placeholder:
        "بتائیے کہ کیا گڑبڑ ہوئی اور کب۔ آپ جتنا زیادہ لکھیں گے، ہمارے لیے مدد کرنا اتنا آسان ہوگا۔",
    },
  },

  categoryLegend: "یہ کس بارے میں ہے",
  categories: {
    service: "ہماری خدمت",
    app: "Dealer Kavach app",
    billing: "بل یا ادائیگی",
    staff: "ہمارا عملہ",
    privacy: "پرائیویسی یا آپ کا ڈیٹا",
    other: "کچھ اور",
  },

  messageCount: "{n} / {max}",
  messageShort: "براہِ کرم تھوڑا اور لکھیے، کم از کم 10 حروف۔",

  errorGeneric: "ہم آپ کی شکایت نہیں بھیج سکے۔ براہِ کرم دوبارہ کوشش کیجیے۔",
  errorBusy: "ہم ابھی آپ کی دوسری شکایت نہیں لے سکتے۔ براہِ کرم کچھ دیر بعد دوبارہ کوشش کیجیے۔",
  errorCallLink: "یا ابھی ہمیں فون کیجیے",
  errorEnd: "۔",
  errorField: {
    email: "email کا پتہ ٹھیک نہیں لگ رہا۔ براہِ کرم اسے دیکھ لیجیے۔",
    mobile: "موبائل نمبر ٹھیک نہیں لگ رہا۔ براہِ کرم اسے دیکھ لیجیے۔",
    message: "براہِ کرم “کیا ہوا” والے خانے میں جو لکھا ہے اسے دیکھ لیجیے۔",
  },

  privacy: "ہم آپ کی تفصیل صرف اس معاملے کو دیکھنے اور آپ کو جواب دینے کے لیے استعمال کرتے ہیں۔",
  submit: "شکایت بھیجیے",
  submitting: "بھیجا جا رہا ہے…",

  success: {
    badge: "شکایت مل گئی",
    heading: "شکریہ۔ آپ کی شکایت ہمیں مل گئی ہے۔",
    numberLabel: "آپ کی شکایت کا نمبر",
    emailed:
      "ہم نے آپ کی شکایت کا نمبر {email} پر email کر دیا ہے۔ اگر نظر نہ آئے تو اپنے spam folder میں دیکھیے۔",
    notEmailed: "براہِ کرم یہ نمبر لکھ لیجیے۔ اگر {email} پر کوئی email نہ پہنچے تو آپ کو صرف یہی نمبر چاہیے۔",
    keep: "اس کے بارے میں جب بھی فون کریں یا لکھیں، ہمیں یہ نمبر بتائیے۔",
    bodyLead: "ہماری ٹیم کا کوئی فرد اسے دیکھے گا اور آپ کو جواب دے گا۔ جلدی ہے؟",
    callLink: "ہمیں سیدھے فون کیجیے",
    bodyEnd: "۔",
  },
};
