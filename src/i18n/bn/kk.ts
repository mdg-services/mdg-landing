import type { kk as EN } from "../en/kk";

/* Khata Kavach in Bengali: the shared account book between a petrol pump and
   its transporters. The product name stays in Latin letters. The product never
   lends and never holds money, so "ঋণ" appears only in those lines; credit
   fuel is "ধার". The nozzle man and the transporter are spoken of with তিনি. */
export const kk: typeof EN = {
  meta: {
    title: "Khata Kavach: ধারে তেল, কাগজের coupon ছাড়া",
    description:
      "MDG Services-এর Khata Kavach petrol pump আর তাদের transporter-দের যৌথ হিসেবের খাতা। সীমা ঠিক করুন, প্রতিটি fill দেখুন, ছবি যোগ করুন, নম্বর দেওয়া bill পাঠান।",
    ogTitle: "Khata Kavach · MDG Services",
    appDescription:
      "petrol pump আর তার transporter-দের মধ্যে একটি যৌথ হিসেবের খাতা। pump প্রতিটি ধারের সীমা ঠিক করে, transporter প্রতিটি গাড়ির জন্য request পাঠান, আর দুই পক্ষই প্রতিটি fill দেখতে পান। নম্বর দেওয়া bill PDF হয়ে WhatsApp-এ যায়।",
  },
  name: "Khata Kavach",
  navItems: { how: "কীভাবে কাজ করে", pump: "Pump-এর মালিক", transporter: "Transporter", faq: "প্রশ্ন" },
  lockupAlt: "Khata Kavach",

  hero: {
    by: "MDG Services-এর তরফে",
    headlineLine1: "প্রতিটি লিটার একবারই লেখা।",
    headlineLine2: "দুই পক্ষই দেখে।",
    sub: "Khata Kavach হলো petrol pump আর তার transporter-দের মধ্যে যৌথ হিসেবের খাতা। কাগজের coupon লাগে না।",
    ctaPump: "আমার pump চালু করুন",
    ctaTransporter: "আমি একজন transporter",
    assurances: [
      "প্রথমে হিন্দি, ইংরেজি মাত্র এক চাপে",
      "pump-এ signal না থাকলেও চলে",
      "কখনও টাকা ঋণ দেয় না, আপনার টাকা নিজের কাছে রাখেও না",
    ],
    phoneAlt:
      "Demo pump-এ Khata Kavach Pump, UP00 SH 1001 নম্বরের গাড়ির (Sharma Roadlines) fill screen: 'ভরতে পারেন', 200 L diesel আর Rs 17,524 লেখা, সঙ্গে গাড়ির একটি ছবি জোড়া। ছবিটি fill-এর সঙ্গে যায়।",
    card: {
      heading: "একই entry",
      plate: "UP00 SH 1001",
      detail: "200 L diesel · সকাল 6:31",
      pump: "Pump দেখেছে",
      transporter: "Transporter দেখেছেন",
    },
  },

  problem: {
    heading: "কাগজের coupon থেকেই তর্ক শুরু হয়।",
    coupons: [
      "pump বলে 200 লিটার। driver বলে 180।",
      "coupon হারিয়ে যায়, ছিঁড়ে যায়, বা দুবার লেখা হয়ে যায়।",
      "মাসের শেষে কার কত বাকি, কেউ বলতে পারে না।",
    ],
    close: "Khata Kavach coupon-এর জায়গায় যৌথ হিসেবের খাতায় একটি entry রাখে।",
  },

  flow: {
    heading: "এক দিন, একটি যৌথ entry।",
    railLabel: "যৌথ entry",
    who: { transporter: "Transporter", pump: "Pump", both: "দুই পক্ষ" },
    steps: [
      {
        who: "transporter",
        text: "নিজের ফোন থেকে প্রতিটি গাড়ির জন্য request পাঠান: কত লিটার, কত টাকা, বা full tank।",
      },
      {
        who: "pump",
        text: "Nozzle-এ nozzle man গাড়ির নম্বরের শেষ 4টি অঙ্ক লেখেন। screen-এ একটি আলো দেখা যায়, আর ধারের সীমার কতটা বাকি আছে তা-ও।",
      },
      {
        who: "pump",
        text: "তিনি fill করেন, dispenser-এ যত টাকা দেখায় তা লেখেন (আজকের rate ধরে লিটার নিজে থেকে বসে যায়), চাইলে একটি ছবি যোগ করেন, আর “হয়ে গেছে” চাপেন।",
      },
      {
        who: "both",
        text: "একই entry দুটি ফোনেই দেখা যায়, ফোন online হলেই।",
      },
    ],
  },

  pump: {
    heading: "প্রতিটি transporter-এর কত বাকি আর তিনি কত দিয়েছেন, দেখুন।",
    rows: [
      "প্রত্যেক transporter-এর জন্য ধারের সীমা ঠিক করুন।",
      "আপনার বেছে নেওয়া কোনো transporter-এর ক্ষেত্রে manager-এর PIN দিয়ে request ছাড়াই fill করার অনুমতি দেওয়া যায়।",
      "আজকের ধার, এই মাসের ধার, পাওয়া টাকা আর bill-এ কত বাকি, সব দেখুন।",
      "সীমার কাছাকাছি পৌঁছে যাওয়া transporter আলাদা করে দেখা যায়, আর এক চাপেই WhatsApp-এ টাকা চাইতে পারেন।",
      "প্রতিদিন সকাল 6টা থেকে, প্রতিটি তেলের সেদিনের rate একবার লেখা হয়, বা এক চাপে গতকালেরটা নেওয়া যায়।",
      "pump-এর সবাই নিজের 6 অঙ্কের PIN দিয়ে sign in করেন। নতুন ফোন যুক্ত হয় শুধু মালিকের WhatsApp নম্বরে পাঠানো code দিয়ে, আর যে কোনো ফোন আপনি বন্ধ করে দিতে পারেন। manager-এর PIN সীমা ছাড়িয়েও একটি fill করার অনুমতি দেয়।",
      "যে কোনো fill-এ গাড়ির বা slip-এর ছবি যোগ করুন।",
      "এক চাপে নম্বর দেওয়া bill বানান: আপনার letterhead-এ একটি PDF, নিজের নম্বর থেকে WhatsApp-এ পাঠানোর জন্য তৈরি।",
      "bill-এর বিপরীতে টাকা পাওয়া গেলে সেটি মেটানো হয়েছে বলে চিহ্নিত হয়, আর ততটা ধারের সীমা আবার খুলে যায়।",
    ],
    cta: "app-এ আমার pump চালু করুন",
    appLink: "Pump app খুলুন (web)",
    alts: [
      "Demo pump-এ Khata Kavach Pump, ‘আজ’ screen: আজ কত ধার দেওয়া হয়েছে, bill-এ কত বাকি, আর এই মাসের ধার।",
      "Demo pump-এ Khata Kavach Pump, একজন transporter-এর পেজ (Sharma Roadlines): সীমার বিপরীতে কত বাকি, ‘payment লিখুন’ button, আর তাঁর bill।",
    ],
  },

  transporter: {
    heading: "আপনার ফোন থেকে সেদিনের request পাঠান। প্রতিটি fill আর প্রতিটি bill দেখুন।",
    rows: [
      "গাড়িগুলো বেছে নিন, প্রতিটির জন্য কতটা লাগবে বলুন (কত লিটার, কত টাকা বা full tank, diesel বা petrol), আর কয়েকটি চাপেই পাঠিয়ে দিন।",
      "প্রতিটি fill হওয়ামাত্র দেখা যায়: কোন গাড়ি, কত লিটার আর কত টাকা, আর nozzle man ছবি তুললে সেটিও।",
      "প্রতিটি pump-এর জন্য আপনার সীমা, আপনার কত বাকি আর আপনি কত দিয়েছেন।",
      "সব pump-এর সব bill এক জায়গায়, কত বাকি আর খোলার জন্য PDF-সহ।",
      "UPI-তে bill মিটিয়ে দিন। আপনার UPI app টাকার অঙ্ক বসানো অবস্থায় খুলে যায়, আর টাকা সরাসরি pump-এর কাছে যায়।",
      "ভুল করে পাঠিয়ে ফেলেছেন? fill হওয়ার আগে request ফিরিয়ে নিন।",
      "একজন manager (munshi) যোগ করুন, যিনি নিজের ফোন থেকে নিজের 6 অঙ্কের PIN দিয়ে request পাঠান।",
      "নিজের মোবাইল নম্বর দিয়ে নিজেই যুক্ত হতে পারেন: WhatsApp-এ একটি code আসে আর আপনি 6 অঙ্কের একটি PIN বানান। আপনার pump আপনার নম্বর যোগ করলে সেটি app-এ দেখা যায় আর আপনি তার নিয়ম ও শর্তে সম্মত হন। আপনার pump WhatsApp দিয়ে আপনাকে একটি link পাঠাতেও পারে।",
    ],
    appLink: "Transporter app খুলুন (web)",
    alts: [
      "Khata Kavach Transporter, request screen: লিটার, টাকা বা full tank, diesel বা petrol, আর তাড়াতাড়ি বেছে নেওয়ার লিটারের অঙ্ক।",
      "Khata Kavach Transporter, bill tab: bill-এ কত বাকি, আর মেটানো হয়নি এমন একটি bill-সহ তালিকা।",
    ],
  },

  nozzle: {
    heading: "গাড়ির নম্বর লিখুন। আলো দেখুন।",
    intro: "nozzle man তিনটি আলোর একটি দেখেন, সঙ্গে কারণ আর এরপর কী করতে হবে।",
    label: "কাল্পনিক গাড়ি দিয়ে চালিয়ে দেখুন",
    caption: "কাল্পনিক গাড়ি আর টাকার অঙ্ক।",
    states: {
      go: { word: "ভরতে পারেন", line: "200 L ভরুন", sub: "Diesel", name: "Sharma Roadlines" },
      wait: { word: "Manager-কে ডাকুন", line: "ধারের সীমা পেরিয়ে গেছে।", sub: "", name: "Gupta Transport" },
      stop: {
        word: "ধার নেই",
        line: "আজ এই গাড়ির জন্য কোনো request নেই।",
        sub: "নগদে ভরতে পারেন।",
        name: "Sharma Roadlines",
      },
    },
    lightLabels: { go: "সবুজ আলো", wait: "হলুদ আলো", stop: "লাল আলো" },
  },

  trust: {
    heading: "আমরা ঋণ দিই না। আমরা হিসেব রাখি।",
    blocks: [
      {
        lead: "Khata Kavach কখনও টাকা ঋণ দেয় না, আপনার টাকা নিজের কাছেও রাখে না।",
        rest: "Transporter-রা সরাসরি pump-কে টাকা দেন, আর pump যা পায় তা লিখে রাখে।",
      },
      {
        lead: "কিছুই বদলানো হয় না।",
        rest: "সংশোধন মানে একটি নতুন entry, তাই আগের হিসেব পুরোটাই থাকে।",
      },
      {
        lead: "pump-এ signal নেই?",
        rest: "fill ফোনেই রাখা থাকে আর পরে পাঠানো হয়। ছবিও তার পিছু পিছু যায়।",
      },
      {
        lead: "প্রতিটি পক্ষ শুধু নিজের হিসেব দেখে।",
        rest: "Transporter নিজের হিসেব দেখেন; pump দেখে তার যত transporter আছেন তাঁদের হিসেব। Nozzle man কখনও কোনো transporter-এর ফোন নম্বর দেখতে পান না।",
      },
      {
        lead: "MDG Services-এর একজন মানুষ ফোন ধরেন,",
        rest: "সকাল 9টা থেকে রাত 9টা, প্রতিদিন।",
      },
    ],
  },

  faq: {
    sectionAria: "Khata Kavach নিয়ে সাধারণ প্রশ্ন",
    heading: "প্রশ্ন আর তার সোজা উত্তর।",
    items: [
      {
        q: "এটা কাদের জন্য?",
        a: "যেসব petrol pump transporter, fleet owner আর নিজেদের গাড়ি নিয়ে আসা অন্য নিয়মিত গ্রাহককে ধারে diesel আর petrol দেয়, তাদের জন্য; আর যেসব transporter ও fleet owner তাদের কাছ থেকে কেনেন, তাঁদের জন্যও। যে কোনো তেল কোম্পানির pump-এর জন্য এটি। MDG Services কোনো তেল কোম্পানির সঙ্গে যুক্ত নয়।",
      },
      {
        q: "কোন কোন তেল এর আওতায়?",
        a: "pump যে চার রকম তেল বিক্রি করে: diesel, petrol, premium diesel আর premium petrol, লিটার হিসেবে।",
      },
      {
        q: "transporter request না পাঠালে কী হয়?",
        a: "আলো লাল হয়, \"ধার নেই\", আর nozzle man নগদে fill করতে পারেন। আপনার বেছে নেওয়া কোনো transporter-এর ক্ষেত্রে আপনি manager-এর PIN দিয়ে request ছাড়াই fill করার অনুমতি দিতে পারেন।",
      },
      {
        q: "bill কীভাবে কাজ করে?",
        a: "কোনো transporter-এর যেসব fill এখনও bill হয়নি, সেগুলো নিয়ে pump একটি নম্বর দেওয়া bill বানায়। এটি একটি PDF; তাতে pump-এর letterhead, মোট অঙ্ক সংখ্যায় আর কথায়, ব্যাংকের বিবরণ আর একটি UPI QR থাকে। pump নিজের WhatsApp থেকে এটি পাঠায়। transporter UPI দিয়ে টাকা দিতে পারেন, আর pump সেটিকে মেটানো হয়েছে বলে চিহ্নিত করে। এটি নম্বর দেওয়া bill, GST tax invoice নয়।",
      },
      {
        q: "এটি কি টাকা ধার দেয়, বা payment নিজের কাছে রাখে?",
        a: "না। এটি কখনও ঋণ দেয় না, আর টাকাও নিজের কাছে রাখে না। payment সরাসরি pump-এর কাছে যায়, আর pump তা লিখে রাখে।",
      },
      {
        q: "pump-এ signal না থাকলে কী হবে?",
        a: "তবুও nozzle man ছবি-সহ fill করে record করে রাখতে পারেন। ফোন online হলেই দুই পক্ষ entry-টি দেখতে পান।",
      },
      {
        q: "transporter কি নিজে যুক্ত হতে পারেন?",
        a: "হ্যাঁ। তিনি Transporter app খোলেন, নিজের মোবাইল নম্বর লেখেন, WhatsApp-এ আসা code লেখেন, নিজের নাম দেন আর 6 অঙ্কের একটি PIN বানান। ধার শুরু হয় শুধু তখনই, যখন কোনো pump তাঁর নম্বর যোগ করেছে এবং তিনি তার নিয়ম ও শর্তে সম্মত হয়েছেন। pump তাঁকে WhatsApp দিয়ে একটি link পাঠাতেও পারে। pump-এর মালিক Pump app খুলে প্রায় এক মিনিটে নিজের pump চালু করে নেন।",
      },
      {
        q: "আমার nozzle man-দের কি training লাগবে?",
        a: "screen-ই তাঁদের বলে দেয় কী করতে হবে: গাড়ির নম্বরের শেষ 4টি অঙ্ক, আলো, লিটার আর টাকা, “হয়ে গেছে”। আপনার staff-দের কীভাবে করতে হয়, আমরা দেখিয়ে দিই।",
      },
      {
        q: "Android app আছে কি?",
        a: "এখন দুটি app ফোনের browser-এ খোলে। Android app Google Play-তে আসছে।",
      },
      {
        q: "খরচ কত?",
        a: "Khata Kavach নতুন থাকা পর্যন্ত কিছুই লাগে না। কখনও এটি বদলালে, কোনো টাকা কেটে নেওয়ার অনেক আগেই আমরা আপনাকে জানাব।",
      },
      {
        q: "আমার কি এখনও Dealer's Kavach লাগবে?",
        a: "এ দুটি আলাদা app। Dealer's Kavach petrol pump dealer-এর কাগজের কাজ সামলায়। Khata Kavach transporter-দের ধারে তেল দেওয়ার হিসেব সামলায়। একটি বা দুটিই ব্যবহার করতে পারেন।",
      },
    ],
  },

  guides: {
    sectionAria: "ধারে তেল দেওয়া নিয়ে guide",
    heading: "ধারে তেল, সহজ কথায়।",
    intro: "ধারের সীমা, টাকা পাওয়া, bill আর Khata Kavach অন্যদের তুলনায় কেমন, এসব নিয়ে ছোট ছোট পেজ, হিন্দি আর ইংরেজিতে।",
    all: "সব guide দেখুন",
  },

  cta: {
    heading: "কাগজের coupon এবার বিদায় দিন।",
    sub: "Pump app খুলে প্রায় এক মিনিটে আপনার pump চালু করুন, তারপর WhatsApp-এ আপনার transporter-দের যোগ করুন। আগে কথা বলতে চান? ফোন করুন, বা আপনার নম্বর রেখে যান।",
    startLabel: "app-এ আমার pump চালু করুন",
    callLabel: "ফোন করুন",
    formTitle: "আপনার নম্বর রেখে যান",
    roleLabel: "আমি",
    rolePump: "একজন pump-এর মালিক",
    roleTransporter: "একজন transporter",
    roleTagPump: "Pump-এর মালিক",
    roleTagTransporter: "Transporter",
    fieldName: "আপনার নাম",
    fieldPhone: "ফোন",
    fieldOutlet: "Pump বা কোম্পানি (না দিলেও চলবে)",
    submit: "ফিরতি ফোনের অনুরোধ করুন",
    alreadyLabel: "আগেই চালু করেছেন?",
    openPump: "Pump app খুলুন",
    openTransporter: "Transporter app খুলুন",
  },
};
