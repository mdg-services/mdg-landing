/**
 * Every fixed word on a guide page, in Urdu: the chrome around the content,
 * the notice, the disclaimer, the topic cards and the Dealer Kavach box.
 *
 * It says exactly what the English says (see copy.ts); the legal points are not
 * softened or added to. The Dealer Kavach app works in Hindi and English only
 * today, so the box says that and does not claim Urdu.
 */
import type { MdgCopy } from "./copy-types.ts";
import { CIN, COMPANY, DOC, EMAIL, TOLL_FREE } from "./copy.js";

const ui: Record<string, string> = {
  locale: "ur_IN",
  brand: "MDG Services",
  guide: "گائیڈ",
  home: "ہوم",
  register: "Dealer Kavach app حاصل کریں",
  call: `${TOLL_FREE.display} پر کال کریں`,
  other: "انگریزی میں پڑھیں",
  shortAnswer: "مختصر جواب",
  inSection: "اس حصے کے صفحات",
  related: "متعلقہ صفحات",
  faq: "dealer کے سوالات",
  watch: "ایک منٹ کی وضاحتی ویڈیو دیکھیں",
  video: "ویڈیو",
  topics: "موضوعات",
  tools: "ٹولز",
  toolsAndReference: "ٹولز اور حوالہ",
  pages: "صفحات",
  page: "صفحہ",
  checked: `${DOC} سے ملا کر جانچا گیا:`,
  published: "MDG Services نے شائع کیا، تاریخ:",
  officialTitle: "سرکاری متن پڑھیں",
  officialBpcl: "Marketing Discipline Guidelines 2024، PDF (Bharat Petroleum کی website پر)",
  officialAlso: "iocl.com پر بھی شائع ہوا",
  ctaTitle: "Dealer Kavach کے بارے میں (اشتہار)",
  cta: "Dealer Kavach، MDG Services کا ایک app ہے جو آپ کے outlet کی فائلنگ، تجدید، معائنوں اور روزانہ کی report پر نظر رکھتا ہے اور آخری تاریخ سے پہلے یاد دلاتا ہے، ہندی اور انگریزی میں۔",
  disclaimerLink: "مکمل دستبرداری نامہ",
  privacy: "رازداری",
  updates: "تازہ کاری اور سرکاری PDF",
  company: `MDG Services، ${COMPANY} کا برانڈ ہے، جو ہندوستان میں رجسٹرڈ کمپنی ہے (CIN ${CIN})۔`,
  report: "غلطی بتائیں یا قانونی نوٹس بھیجیں",
  english: "انگریزی",
};

/** The notice at the top of every page. */
const notice =
  "Marketing Discipline Guidelines 2024 (MDG 2024) تیل کمپنیوں کے وہ قاعدے ہیں جو وہ اپنے dealer کے لیے بناتی ہیں، اور جو dealership کے معاہدے کے ذریعے dealer پر لاگو ہوتے ہیں۔ یہ صفحہ MDG Services (VRUOOM Private Limited کا برانڈ) کی طرف سے آسان زبان میں دی گئی وضاحت ہے۔ یہ سرکاری متن نہیں ہے، اور IndianOil، BPCL، HPCL یا کسی سرکاری ادارے سے نہ اس کا کوئی تعلق ہے اور نہ ان کی طرف سے اس کی منظوری ہے؛ اس لیے کوئی بھی قدم اٹھانے سے پہلے تیل کمپنیوں کی اپنی website پر تازہ ہدایات اور سرکلر دیکھیں اور اپنی تیل کمپنی کے افسر سے پوچھ لیں۔";

/** The full disclaimer. [heading, text] pairs, in the same order as the English. */
const disclaimer: [string, string][] = [
  [
    "اس صفحے کے بارے میں",
    `یہ صفحہ آسان زبان کی وضاحت ہے جسے MDG Services نے شائع کیا ہے، جو ${COMPANY} کا برانڈ ہے (CIN ${CIN})۔ یہ عام معلومات ہے جو مفت دی جاتی ہے۔ یہ کسی بھی قاعدے کا سرکاری متن نہیں ہے۔`,
  ],
  [
    "تیل کمپنیوں یا حکومت سے کوئی تعلق نہیں",
    `MDG Services ایک نجی کمپنی ہے۔ اس کا Indian Oil Corporation Limited (IndianOil)، Bharat Petroleum Corporation Limited (BPCL)، Hindustan Petroleum Corporation Limited (HPCL) یا کسی سرکاری ادارے سے کوئی تعلق نہیں ہے؛ نہ اسے ان میں سے کسی نے منظور کیا ہے، نہ اس کی تائید کی ہے، اور نہ یہ ان کی طرف سے کام کرتی ہے۔ ہمارے نام میں “MDG” کے جو حروف ہیں، وہی حروف تیل کمپنیاں اپنے Marketing Discipline Guidelines کے مخفف کے طور پر استعمال کرتی ہیں۔ اس کا یہ مطلب نہیں کہ ہمارا ان سے کوئی تعلق ہے۔`,
  ],
  [
    "نام اور تجارتی نشان",
    "IndianOil، BPCL، HPCL اور ان کے دستاویزات کے نام ان کے اپنے مالکان کی ملکیت ہیں۔ ہم انہیں صرف یہ بتانے کے لیے لکھتے ہیں کہ ہم کس کے قاعدے سمجھا رہے ہیں۔",
  ],
  [
    "سرکاری ذریعہ جانچیں",
    `${DOC} اور اس سے متعلق سرکلر تیل کمپنیاں جاری کرتی ہیں۔ قاعدے، رقمیں اور تاریخیں بدل سکتی ہیں، اور ترمیمیں عام کیے بغیر سیدھے dealer تک بھی پہنچ سکتی ہیں۔ کوئی بھی قدم اٹھانے سے پہلے تیل کمپنیوں کی اپنی website (iocl.com، bharatpetroleum.in، hindustanpetroleum.com) پر موجودہ کاغذات پڑھیں اور اپنی تیل کمپنی کے افسر سے پوچھیں۔ اگر اس صفحے اور سرکاری دستاویز میں فرق ہو تو سرکاری دستاویز کی بات ہی مانیں۔`,
  ],
  [
    "رقموں کا مطلب",
    "ہدایات میں دی گئی رقمیں کم از کم کارروائی ہیں۔ تیل کمپنی اس سے سخت کارروائی بھی کر سکتی ہے، یہاں تک کہ dealership کی منسوخی تک۔ اس لیے یہاں دکھائی گئی کسی بھی رقم کو اپنے نقصان کی آخری حد نہ سمجھیں۔",
  ],
  [
    "عدالت اور پارلیمنٹ کی باتیں",
    "جہاں ہم نے کسی عدالتی حکم یا پارلیمنٹ میں کہی گئی بات کا ذکر کیا ہے، وہاں ہم صرف یہ بتاتے ہیں کہ دکھائی گئی تاریخ پر کیا کہا گیا تھا۔ یہ آپ کے outlet کا قاعدہ نہیں ہے، اور ہو سکتا ہے اس کے بعد صورت حال بدل گئی ہو۔ اس کا فیصلہ آپ کے dealership کے معاہدے اور تیل کمپنی کی موجودہ ہدایات کے مطابق ہوتا ہے۔",
  ],
  [
    "قانونی مشورہ نہیں",
    "یہ عام معلومات ہے، قانونی مشورہ نہیں ہے۔ اپنے نوٹس، جواب یا اپیل کے لیے وکیل یا اپنی تیل کمپنی سے بات کریں۔ مثالوں میں دیے گئے تمام outlet فرضی ہیں۔",
  ],
  [
    "آخری بار جانچا گیا",
    "“جانچا گیا” کی تاریخ وہ دن ہے جب ہم نے اس صفحے کا آخری بار سرکاری کاغذات سے موازنہ کیا تھا۔ اس کی ضمانت نہیں ہے کہ اس کے بعد کچھ نہیں بدلا۔",
  ],
  [
    "غلطی بتائیں یا قانونی نوٹس بھیجیں",
    `اگر آپ کو کوئی غلطی نظر آئے، یا ہمیں کوئی نوٹس بھیجنا ہو، تو ${EMAIL} پر لکھیں۔ ہم ہر پیغام پڑھتے ہیں، اسے جانچتے ہیں، اور صفحے کو درست کرتے ہیں یا ہٹا دیتے ہیں۔`,
  ],
  [
    "ہماری ذمہ داری کی حد",
    `ہم صفحے کو درست رکھنے میں مناسب احتیاط برتتے ہیں۔ قانون جس حد تک اجازت دیتا ہے، اسی حد تک MDG Services اور ${COMPANY} اس نقصان کے ذمہ دار نہیں ہیں جو اصل کاغذات دیکھے بغیر صرف اس صفحے پر بھروسا کرنے سے ہو۔ یہ ان باتوں کو محدود نہیں کرتا جنہیں محدود کرنے کی قانون ہمیں اجازت نہیں دیتا، جیسے دھوکا، یا ایسی غلطی جس کا ہمیں علم تھا اور ہم نے اسے درست نہیں کیا۔ آپ کے قانونی حقوق جیسے ہیں ویسے ہی رہتے ہیں۔`,
  ],
  [
    "اشتہار",
    `“Dealer Kavach کے بارے میں” عنوان والا خانہ اور Kavach Shuruaat کے بارے میں “اشتہار” لکھا ہوا حصہ MDG Services کی قیمت لے کر دی جانے والی خدمات کے اشتہار ہیں۔ یہ وضاحت مفت ہے، اسے پڑھنے کے لیے رجسٹر ہونا یا کچھ خریدنا ضروری نہیں ہے۔`,
  ],
  [
    "اردو صفحات",
    "اردو صفحات آسانی سے پڑھنے کے لیے لکھے گئے ہیں۔ اگر کسی اردو صفحے اور سرکاری انگریزی دستاویز میں فرق ہو تو سرکاری انگریزی دستاویز کی بات ہی مانیں۔",
  ],
];

/** One short line for each topic's card on the guides hub. */
const blurb: Record<string, string> = {
  penalties: "انتہائی سنگین، بڑی اور چھوٹی خلاف ورزیوں پر کارروائی، اور فروخت بند ہونے کے اہم طریقے۔",
  inspection: "پمپ کا معائنہ کون کر سکتا ہے، دورے میں کیا کیا دیکھا جاتا ہے، اور معائنے میں کوئی بات سامنے آنے کے بعد آگے کیا ہوتا ہے۔",
  density: "15°C پر density: کب ناپنی ہے، density کا register اور density کا بورڈ۔",
  stock: "tank کے stock کی 4% کی حد، باقی الاؤنس، اور حد سے باہر ہونے پر کارروائی۔",
  quantity: "seal، nozzle کی جانچ، 5 litre کا پیمانہ اور مال دینے سے پہلے صفر۔",
  tanker: "invoice ملانے سے لے کر density درج کرنے تک 14 مراحل۔",
  sampling: "تین sample، ہر sample کون لیتا اور کون رکھتا ہے، اور کتنے دن تک۔",
  service: "ہوا، ٹوائلٹ، فون، ابتدائی طبی امداد کا ڈبہ، پینے کا پانی اور شکایت کی کتاب۔",
  automation: "automation والے outlet میں خرابی کی اطلاع، اور دستی موڈ کے لیے تحریری اجازت۔",
  company: "MDG 2024 میں تیل کمپنی کے لیے کیا ضروری ہے: ڈپو کی جانچ سے لے کر تربیت تک۔",
  sko: "PDS مٹی کا تیل (SKO) کے تھوک dealer کی ذمہ داریاں، خلاف ورزیاں اور سزائیں۔",
};

/** The name of each topic (pillar of guide/inventory.ts) in Urdu. */
const pillarNames: Record<string, string> = {
  hub: "گائیڈ",
  penalties: "سزائیں",
  inspection: "معائنے اور نوٹس",
  density: "density اور معیار",
  stock: "stock کا فرق",
  quantity: "meter اور seal",
  tanker: "tanker سے مال اتارنا",
  sampling: "sample اور lab",
  service: "گاہکوں کی سہولتیں",
  automation: "automation والے outlet",
  company: "تیل کمپنی کی ذمہ داریاں",
  sko: "مٹی کے تیل کے dealer",
  tools: "ٹولز",
};

/** The block of links to the petrol pump guide (same four paths as PUMP_CROSS). */
const pumpCross: MdgCopy["pumpCross"] = {
  heading: "MDG Services کی طرف سے مزید: پیٹرول پمپ گائیڈ",
  cards: [
    {
      path: "/petrol-pump/",
      title: "ہندوستان کے لیے پیٹرول پمپ گائیڈ",
      description: "پمپ کھولنا، اس کا لائسنس لینا اور اسے چلانا: نو موضوعات، ہر بات کے ساتھ اس کا سرکاری ذریعہ اور تاریخ۔",
    },
    {
      path: "/petrol-pump/dealership/",
      title: "ہندوستان میں پیٹرول پمپ کھولنے کا طریقہ",
      description: "تیل کمپنیوں کے ذریعے راستہ: کون درخواست دے سکتا ہے اور dealer کا انتخاب کیسے ہوتا ہے۔",
    },
    {
      path: "/petrol-pump/licences/",
      title: "پیٹرول پمپ کو جو لائسنس اور NOC چاہئیں",
      description: "PESO، آلودگی کی منظوری، فائر بریگیڈ کی اجازت اور دوسری، اور ہر ایک کون دیتا ہے۔",
    },
    {
      path: "/petrol-pump/equipment/",
      title: "پیٹرول پمپ کا کام کرنے کا طریقہ: tank اور dispenser",
      description: "tank، dispenser، nozzle اور بخارات واپس لینے کا نظام، اور ہر ایک کی جانچ کیسے ہوتی ہے۔",
    },
  ],
};

/** The title of each explainer video card, keyed like VIDEOS in inventory.ts. */
const videos: Record<string, string> = {
  "gen-daily-books": "صبح 10 بجے تک تین کتابیں",
  "gen-density-15": "invoice پر لکھی density",
  "gen-stock-variation": "الاؤنس ایک نہیں، دو ہیں",
  "gen-plus-vs-minus": "زیادہ اور کم",
  "gen-inspection-window": "گنتی پھر سے شروع",
  "gen-cumulative-column": "اس مہینے کی فروخت",
  "gen-tanker-day": "tanker کس دن کا ہے؟",
  "gen-testing-litres": "جانچ کے litre",
  "gen-du-seals": "seal اور سرٹیفکیٹ",
  "gen-prove-the-meter": "پرچی سے ثابت کریں",
  "gen-decantation": "tanker سے مال صحیح طریقے سے اتاریں",
  "gen-dip-settle": "tank کو ٹھہرنے دیں",
  "gen-invoice-vs-decant": "invoice کے litre، dip کے litre",
  "gen-water-dip": "پانی کا dip",
  "gen-wall-papers": "کتابوں سے پہلے دیوار",
};

export const COPY_MDG: MdgCopy = { ui, notice, disclaimer, blurb, pillarNames, pumpCross, videos };
