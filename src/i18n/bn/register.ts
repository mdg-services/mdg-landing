import type { register as EN } from "../en/register";

/* The enrolment page and the Terms & Conditions behind its checkbox, in Bengali.

   Portal, document and product names (SDMS, SAP, Annexure-I, PESO, OMC, GST,
   UPI, Type A / Type B) stay in Latin script, as on the Hindi page.

   The clauses below are a courtesy translation. The agreement a dealer signs
   is the English one, so the modal says so and offers the English original;
   where a legal term has no everyday Bengali word, the English term is kept in
   brackets after the Bengali. */
export const register: typeof EN = {
  pageTitle: "Dealer Kavach app নিন · MDG Services",

  backToHome: "Home-এ ফিরে যান",

  eyebrow: "app নিন",
  eyebrowDeva: undefined,
  heading: "Dealer Kavach app-এ register করুন।",
  intro:
    "App Store বা Google Play থেকে app download করুন, আর app-এর ভেতরেই আপনার মোবাইল নম্বর দিয়ে register করুন। register শেষ হলেই আপনি sign in হয়ে যান, আর সেখানেই আপনার পরিষেবা বেছে নেন।",

  appLead: "শুরু করার আগে কোনো প্রশ্ন আছে? toll-free নম্বরে আমাদের ফোন করুন, সকাল 9টা থেকে রাত 9টা, প্রতিদিন।",
  appLink: "ফোন করুন",
  appStoreAria: "App Store-এ Dealer Kavach app download করুন",
  playAria: "Google Play-তে Dealer Kavach app নিন",
  stepsHeading: "তিনটি ধাপ",
  steps: [
    { title: "app download করুন", body: "iPhone হলে App Store button চাপুন, Android ফোন হলে Google Play-র button। app-টি বিনামূল্যে।" },
    { title: "app-এর ভেতরেই register করুন", body: "আপনার নাম, মোবাইল নম্বর আর pump-এর বিবরণ দিন। এই website-এ কিছু লিখতে হবে না।" },
    { title: "আপনার পরিষেবা বেছে নিন", body: "যা দরকার বেছে নিন। কাজ শুরু করার আগে আপনার দাম লিখিতভাবে নিশ্চিত করা হয়।" },
  ],
  computerNote: "computer-এ আছেন? এই পেজ আপনার ফোনে খুলুন, অথবা ফোনের store-এ Dealer Kavach খুঁজুন।",

  sectionAria: "register করার ফর্ম",
  formAria: "dealer register করা",
  requiredLead: "যে ঘরগুলোতে",
  requiredTail: "চিহ্ন আছে, সেগুলো অবশ্যই দিতে হবে।",

  fields: {
    name: { label: "আপনার নাম", placeholder: "রমেশ কুমার" },
    mobile: { label: "আপনার মোবাইল", placeholder: "আপনার মোবাইল নম্বর" },
    email: { label: "আপনার email", placeholder: "আপনার email লিখুন" },
    pumpName: { label: "Pump-এর নাম", placeholder: "আপনার pump-এর নাম" },
    sapCode: { label: "SAP code", placeholder: "আপনার SAP code" },
    password: {
      label: "একটি password বেছে নিন",
      placeholder: "অন্তত 8 অক্ষর",
      hint: "আপনার মোবাইল নম্বর আর এই password দিয়ে আপনি Dealer Kavach app-এ sign in করবেন। MDG-তে কেউই এটা দেখতে পারেন না।",
    },
    passwordConfirm: { label: "password আবার লিখুন", placeholder: "একই password আবার" },
  },

  passwordShow: "দেখান",
  passwordHide: "লুকান",
  passwordShowAria: "password দেখান",
  passwordHideAria: "password লুকান",
  passwordShort: "অন্তত 8 অক্ষর দিন।",
  passwordMismatch: "দুটি password এক নয়।",

  siteTypeLegend: "Site-এর ধরন",
  siteTypes: {
    "Type A": "Type A",
    "Type B": "Type B",
  },

  agreeLead: "আমি",
  termsLink: "নিয়ম ও শর্ত",
  agreeTail:
    " পড়েছি এবং মেনে নিচ্ছি। আমার account সংক্রান্ত message WhatsApp-এ পেতেও আমি সম্মত।",
  agreeAria: "আমি নিয়ম ও শর্তে সম্মত, এবং আমার account সংক্রান্ত message WhatsApp-এ পেতেও সম্মত",

  errorGeneric: "আপনার registration সম্পূর্ণ করা গেল না। দয়া করে আবার চেষ্টা করুন, অথবা",
  errorBusy: "এখন আপনার কাছ থেকে আর registration নেওয়া যাচ্ছে না। দয়া করে পরে আবার চেষ্টা করুন, অথবা",
  errorCallLink: "এখনই আমাদের ফোন করুন",
  errorEnd: "।",

  privacy: "আপনার বিবরণ আমরা কখনও অন্য কাউকে দেব না।",
  submit: "জমা দিন",
  submitting: "জমা দেওয়া হচ্ছে…",

  hours: "সকাল 9টা থেকে রাত 9টা, প্রতিদিন",

  success: {
    ready: {
      badge: "Account তৈরি",
      heading: "আপনার Dealer Kavach account তৈরি হয়েছে।",
      promise: "Dealer Kavach app নিন আর আপনার মোবাইল নম্বর এবং এখানে বেছে নেওয়া password দিয়ে sign in করুন।",
      next: "app-এর chat আপনাকে পরের ধাপগুলো দেখিয়ে দেয়, আর MDG-র টিম সেখানেই আপনাকে উত্তর দেয়।",
    },
    existing: {
      badge: "আগেই register করা আছে",
      heading: "এই মোবাইল নম্বরে আগেই একটি Dealer Kavach account আছে।",
      promise: "এই নম্বর দিয়ে Dealer Kavach app-এ sign in করুন। password ভুলে গেছেন? sign-in screen-এ “Forgot your password?” চাপুন।",
      next: "এটা যদি আপনার অন্য কোনো pump হয়, তাহলে সেটা আপনার account-এ যোগ করতে MDG-র টিম আপনার সঙ্গে যোগাযোগ করবে।",
    },
    waiting: {
      badge: "Registration পাওয়া গেছে",
      heading: "ধন্যবাদ। আপনার registration আমাদের কাছে পৌঁছেছে।",
      promise: "MDG-র টিম শিগগিরই আপনার সঙ্গে যোগাযোগ করবে।",
      next: "আপনার account তৈরি হলে WhatsApp-এ একটি message পাবেন। তারপর আপনার মোবাইল নম্বর আর এখানে বেছে নেওয়া password দিয়ে Dealer Kavach app-এ sign in করুন।",
    },
    appButton: "Dealer Kavach app নিন",
    bodyLead: "অপেক্ষা করতে পারছেন না? আমাদের লাইন {hours} খোলা থাকে।",
    callLink: "সরাসরি ফোন করুন",
    bodyEnd: "।",
  },

  termsEyebrow: "চুক্তি",
  termsTitle: "নিয়ম ও শর্ত",
  close: "বন্ধ করুন",
  agreeContinue: "সম্মত, এগিয়ে যান",

  annexureLead: "কোন পরিষেবার কত দাম, তা",
  annexureTail:
    "-এ লেখা আছে; এর বাইরের যা কিছু, দুই পক্ষ নিজেদের মধ্যে আলোচনা করে ঠিক করে। সই করার আগে কোনো প্রশ্ন আছে?",
  annexureCallLink: "ফোন করুন",
  annexureEnd: "।",

  /* showHindi is the key's name only; here it labels the Bengali text. */
  bindingNotice:
    "এই বাংলা অনুবাদ শুধু আপনার সুবিধার জন্য, যাতে আপনি বুঝতে পারেন কীসে সম্মতি দিচ্ছেন। আইনত ইংরেজি শর্তগুলোই মান্য হবে।",
  showEnglish: "ইংরেজি মূল পড়ুন",
  showHindi: "বাংলায় পড়ুন",

  /* The ten clauses, in the same order as the English. */
  terms: [
    "পরস্পর যেভাবে ঠিক হয়েছে সেই অনুযায়ী, পরিষেবা দেওয়ার জন্য dealer নিজের User ID ও Password পরিষেবাদাতাকে (Service Provider) দেবেন। পরিষেবাদাতার দেওয়া যেসব পরিষেবা dealer পাবেন এবং তার জন্য যে খরচ বা rate (charges/rates) লাগবে, তার তালিকা Annexure-I-এ দেওয়া আছে। Annexure-I-এর বাইরের যে কোনো পরিষেবা দুই পক্ষ (Parties) নিজেদের মধ্যে আলোচনা করে ঠিক করবে।",
    "একে অপরকে যে তথ্য জানানো হবে, দুই পক্ষ তা গোপন রাখতে সম্মত। যে পক্ষ এই গোপনীয় তথ্য (Confidential Information) পাবে, সেই পক্ষ, তথ্য যে পক্ষ জানিয়েছে (Disclosing Party) তার আগাম লিখিত সম্মতি ছাড়া, তা কাউকে জানাবে না।",
    "পরিষেবাদাতার কাছ থেকে dealer সব পরিষেবা শুধু online-এ (Online services) পাবেন। তবে dealer জরুরি request করলে, কর্মী পাওয়া গেলে এবং dealer-এর জায়গায় পৌঁছনো সম্ভব হলে, পরিষেবাদাতা সরাসরি সেখানে গিয়ে (onsite) পরিষেবা দেবেন। সেখানে সশরীরে গিয়ে এভাবে পরিষেবা দেওয়ার খরচ দুই পক্ষ নিজেদের মধ্যে আলোচনা করে ঠিক করবে।",
    "dealer স্বীকার করছেন ও নিশ্চিত করছেন যে, dealer-কে পরিষেবা দেওয়ার জন্য যে তথ্য ও কাগজপত্র লাগে, তার জন্য পরিষেবাদাতা পুরোপুরি dealer-এর ওপর নির্ভরশীল। dealer আরও স্বীকার করছেন ও নিশ্চিত করছেন যে, ওই তথ্য ও কাগজপত্র সত্যি ও নির্ভুল কি না তা যাচাই করার কোনো ব্যবস্থা পরিষেবাদাতার নেই। তাই dealer পরিষেবাদাতাকে ভুল বা অসঠিক তথ্য বা কাগজপত্র দিলে, তার ফলে পরিষেবায় কোনো ত্রুটি হলে পরিষেবাদাতা দায়ী থাকবেন না।",
    "দুই পক্ষ সম্মত যে, পরিষেবাদাতা যেহেতু পরিষেবা online-এ দিচ্ছেন, তাই খারাপ internet network, dealer সহযোগিতা না করা, spare parts না পাওয়া, এবং বন্যা, ধর্মঘট, lock down, ভূমিকম্প, সরকারি ছুটি, দাঙ্গা ইত্যাদি অন্য FORCE MAJEURE ঘটনার কারণে পরিষেবায় কোনো দেরি বা ত্রুটি হলে, PESO/OMC/সরকারের নিয়ম ও নির্দেশিকা না মানা, দেরিতে মানা বা মানতে না পারার জন্য dealer-কে যে জরিমানা (fine/penalty) দিতে হতে পারে, তার জন্য পরিষেবাদাতা দায়ী থাকবেন না।",
    "dealer স্বীকার করছেন ও নিশ্চিত করছেন যে, পরিষেবাদাতা যেসব কাজ করছেন, তা dealer-এর হয়ে এবং তাঁর পক্ষ থেকে করছেন, আর পরিষেবাদাতা একজন স্বাধীন পরামর্শদাতা (independent Consultant) হিসেবে কাজ করবেন। তাই PESO/OMC/সরকারের নিয়ম ও নির্দেশিকা মানার ব্যাপারে dealer কিছু করলে বা মানতে না পারলে, তার জন্য পরিষেবাদাতা দায়ী থাকবেন না।",
    "dealer পরিষেবাদাতাকে সব payment ব্যাংক transfer বা UPI transfer-এর মাধ্যমে, কিংবা দুই পক্ষ যেভাবে ঠিক করবে সেভাবে করবেন। পরিষেবাদাতা প্রযোজ্য GST যোগ করে dealer-এর নামে invoice দেবেন। invoice পাওয়ার 10 দিনের মধ্যে payment করতে হবে। এর পরে দেরি হলে পরিষেবাদাতা বছরে 18% হারে সুদ নিতে পারবেন।",
    "OMC/PESO/সরকারি কর্তৃপক্ষ সময়ে সময়ে যে নিয়মকানুন ও আইনি নির্দেশিকা (regulatory provisions/statutory guidelines) জানাবে, dealer তা না মানলে তার ফলে যত মামলা, আইনি পদক্ষেপ, জরিমানা ও দায় উঠতে পারে, সেসবের বিরুদ্ধে পরিষেবাদাতাকে আইনিভাবে রক্ষা করতে (defend) এবং ক্ষতিপূরণ দিয়ে রক্ষা করতে (indemnify) dealer সম্মত।",
    "সই করার তারিখ (Signing Date) থেকে 1 বছর এই চুক্তির মেয়াদ থাকবে, এবং তার পরেও প্রতিবার 1 (One) বছরের জন্য renew হতে থাকবে, যদি না কোনো পক্ষ অন্য পক্ষকে 30 দিন আগে লিখিত notice দিয়ে চুক্তি শেষ করে। তবে invoice-এ লেখা সময়ের মধ্যে payment না পেলে পরিষেবাদাতা এই চুক্তি সঙ্গে সঙ্গে শেষ করে দিতে পারবেন।",
    "দুই পক্ষ সম্মত যে, এই চুক্তি অনুযায়ী পরিষেবাদাতা যে পরিষেবা দেবেন, তা নিয়ে সব বিরোধ শুধুমাত্র দিল্লির আদালতের এখতিয়ারে (exclusive jurisdiction) পড়বে।",
  ],

  /* Kavach Shuruaat's own terms (ADR 0058 §6, §13.2, §13.3). The English text is the binding one. */
  plannerTerms: [
    "Kavach Shuruaat মাসে ₹199 আর তার সঙ্গে 18% GST লাগে (সব মিলিয়ে ₹234.82)। WhatsApp বা SMS দিয়ে পাঠানো link থেকে Razorpay-এর autopay ব্যবস্থায় তা মেটানো হয়। app-এর ভেতরে কোনো payment হয় না।",
    "প্রথম payment হলে plan শুরু হয়, আর বাতিল না করা পর্যন্ত বা autopay বন্ধ না হওয়া পর্যন্ত প্রতি মাসে তা renew হয়।",
    "যে কোনো সময় বাতিল করা যায়। যে মাসের টাকা দেওয়া হয়ে গেছে, সেই মাস শেষ হওয়া পর্যন্ত ব্যবহার করা যায়। যে মাস শুরু হয়ে গেছে তার টাকা ফেরত দেওয়া হয় না, আর প্রথম মাসের টাকা ফেরতও নেই: Dealer's Kavach-এর প্রথম মাসের টাকা ফেরত Kavach Shuruaat-এর ক্ষেত্রে প্রযোজ্য নয়।",
    "পাঠানোর 7 দিনের মধ্যে যে bill মেটানো হয় না, সেটি বন্ধ হয়ে যায় এবং plan সাময়িকভাবে বন্ধ থাকে। app-এর chat খুলে বা আমাদের কাছে চাইলে যে কোনো সময় payment করার বিবরণ আবার পাওয়া যায়, আর তা WhatsApp ও SMS-এ আসে।",
    "উত্তরগুলো official কাগজপত্র পড়ে দেওয়া সাধারণ দিকনির্দেশ। এগুলো আইনি পরামর্শ নয়, অনুমোদনও নয়: সিদ্ধান্ত নেয় তেল কোম্পানি, PESO, highway কর্তৃপক্ষ আর সংশ্লিষ্ট অন্য অফিস।",
    "MDG Services কোনো dealership, licence বা অনুমোদনের প্রতিশ্রুতি দেয় না, তা বিক্রি করে না, বরাদ্দ করে না, আর ব্যবস্থাও করে দেয় না।",
    "pump খুললে এবং account Dealer's Kavach-এ চলে গেলে Kavach Shuruaat ও তার autopay বন্ধ হয়ে যায়, আর তখন থেকে Dealer's Kavach-এর দাম ও শর্ত প্রযোজ্য হয়।",
    "mdgservices.in-এ প্রকাশিত নিয়ম ও শর্ত এবং টাকা ফেরত ও বাতিলের নীতিও প্রযোজ্য।",
  ],
};
