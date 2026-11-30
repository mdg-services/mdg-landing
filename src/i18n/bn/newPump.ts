import type { newPump as EN } from "../en/newPump";

/* /bn/new-pump: Kavach Shuruaat. The English file's rules hold here: no
   promise of a dealership, a licence or an approval; the sample answers keep
   the same public figures and sources; prices come from {facts}; nothing is
   paid inside the app.

   The app itself speaks Hindi, Hinglish and English only, so the button a
   reader must tap is quoted as the app prints it: in English, with the Hindi
   beside it. Terms follow GLOSSARY.md. */
export const newPump: typeof EN = {
  meta: {
    title: "Kavach Shuruaat: petrol pump খোলা নিয়ে যা জানতে চান, জিজ্ঞেস করুন · MDG Services",
    description:
      "petrol pump খোলার পরিকল্পনা করছেন? Dealer Kavach app-এর Kavach Shuruaat আপনার প্রশ্নের উত্তর দেয় official নিয়মের বই থেকে, হিন্দি বা ইংরেজিতে। মাসে {newPumpPrice} + GST।",
    ogTitle: "Kavach Shuruaat: petrol pump খোলা নিয়ে যা জানতে চান, জিজ্ঞেস করুন",
  },
  name: "Kavach Shuruaat",

  hero: {
    eyebrow: "Dealer Kavach app-এ",
    heading: "petrol pump খোলার পরিকল্পনা করছেন? যা জানতে চান, জিজ্ঞেস করুন।",
    intro:
      "Kavach Shuruaat petrol pump খোলা ও চালানো নিয়ে আপনার প্রশ্নের উত্তর দেয়, সহজ হিন্দি বা ইংরেজিতে, official নিয়মের বই থেকে। জমি, দূরত্ব, licence, dealer বাছাই, pump তৈরি আর চালু করা: যিনি জানেন এমন কোনো বন্ধুকে যেভাবে জিজ্ঞেস করতেন, সেভাবেই জিজ্ঞেস করুন।",
    price: "মাসে {newPumpPrice} + {newPumpGstPercent} GST",
    priceNote: "মোট মাসে {newPumpTotal}, autopay-এ। প্রথম payment হয়ে গেলে এটি শুরু হয়।",
    storeLead:
      "বিনামূল্যের Dealer Kavach app নিন, তারপর “I want to open a petrol pump” (হিন্দিতে “मुझे पेट्रोल पंप खोलना है”) বেছে নিন।",
    appStoreAria: "Kavach Shuruaat-এর জন্য App Store থেকে Dealer Kavach app নিন",
    playAria: "Kavach Shuruaat-এর জন্য Google Play থেকে Dealer Kavach app নিন",
    askLink: "Kavach Shuruaat-এ আপনার প্রশ্ন জিজ্ঞেস করুন",
    phoneLine:
      "computer-এ আছেন? আপনার ফোনে mdgservices.in/bn/new-pump খুলুন, অথবা ফোনের app store-এ “Dealer Kavach” খুঁজুন।",
    topicsAria: "আপনি কী কী বিষয়ে জিজ্ঞেস করতে পারেন",
    topics: ["জমি ও জায়গা", "Highway-এ দূরত্ব", "Licence ও অনুমোদন", "Dealer বাছাই", "Pump তৈরি", "চালুর দিন"],
  },

  forWho: {
    heading: "কাদের জন্য",
    items: [
      "আপনি petrol pump খোলার কথা ভাবছেন এবং কোনো টাকা খরচ করার আগে নিয়মগুলো বুঝে নিতে চান।",
      "আপনি তেল কোম্পানিতে আবেদন করেছেন, বা বাছাই হয়ে গেছেন, এবং এরপর কী হবে জানতে চান।",
      "আপনি pump বানাচ্ছেন এবং অনুমোদন, নকশা, যন্ত্রপাতি আর চালু করা নিয়ে জানা দরকার।",
    ],
    not: "এর মাধ্যমে dealership পাওয়া যায় না। dealer বাছাই করে তেল কোম্পানি, আর অনুমোদন দেয় PESO, highway কর্তৃপক্ষ ও অন্যান্য অফিস। Kavach Shuruaat তাদের নিয়ম বুঝতে আপনাকে সাহায্য করে।",
  },

  examples: {
    heading: "যা যা জিজ্ঞেস করতে পারেন",
    intro:
      "লোকে যে ছয়টি প্রশ্ন করেন, প্রকাশ্য নথি থেকে ছোট উত্তর-সহ। app-এ আপনি নিজের জমি আর নিজের ক্ষেত্র নিয়ে জিজ্ঞেস করতে পারেন, আর পরের প্রশ্নও করতে পারেন।",
    items: [
      {
        q: "National Highway-তে junction থেকে pump কত দূরে হতে হবে?",
        a: "গ্রামীণ অংশে intersection বা median gap থেকে অন্তত 300 m; শহুরে বা পাহাড়ি অংশে 100 m। সূত্র: highway মন্ত্রকের (MoRTH) 26 জুন 2020-র নিয়ম।",
      },
      {
        q: "National Highway-তে pump-এর জন্য কতটা জমি লাগে?",
        a: "সমতলের গ্রামীণ অংশে অন্তত 35 m × 35 m, শহুরে অংশে 30 m × 30 m আর পাহাড়ি অঞ্চলে 20 m × 20 m (MoRTH-এর নিয়ম, 26 জুন 2020)। অন্য জায়গায় প্রতিটি জায়গার মাপ তেল কোম্পানির বিজ্ঞাপনে লেখা থাকে।",
      },
      {
        q: "dealership-এর জন্য কারা আবেদন করতে পারেন?",
        a: "তেল কোম্পানিগুলোর জুন 2023-এর dealer বাছাই brochure অনুযায়ী: যিনি ভারতের নাগরিক ও বাসিন্দা, যাঁর বৈধ PAN আছে, বয়স 21 থেকে 60, এবং যিনি 10ম শ্রেণি পাস করেছেন। প্রতিটি বিজ্ঞাপনে নিজের জায়গার জন্য জমির শর্ত আলাদা করে যোগ করা থাকে।",
      },
      {
        q: "তেল কোম্পানি কীভাবে dealer বাছাই করে?",
        a: "জায়গার ধরন অনুযায়ী, যোগ্য আবেদনকারীদের মধ্যে computer-এর মাধ্যমে লটারি করে অথবা bidding-এর মাধ্যমে। এরপর জমি আর কাগজপত্র যাচাই করা হয় (জুন 2023-এর dealer বাছাই brochure)।",
      },
      {
        q: "নতুন pump-এর কী কী licence লাগে?",
        a: "petrol ও diesel রাখার জন্য PESO থেকে Form XIV licence, সঙ্গে District Authority-র No Objection Certificate (Petroleum Rules 2002, rule 144)। অন্য অনুমোদন প্রতিটি রাজ্যে আলাদা।",
      },
      {
        q: "আবেদন করতে কত খরচ?",
        a: "category আর outlet-এর ধরন অনুযায়ী GST-সহ ₹2,500 থেকে ₹10,000 আবেদন ফি, আর পরে ₹2 লাখ থেকে ₹5 লাখ ফেরতযোগ্য জামানত (জুন 2023-এর dealer বাছাই brochure)। বানানোর জন্য প্রয়োজনীয় টাকার অঙ্ক প্রতিটি জায়গার বিজ্ঞাপনে লেখা থাকে।",
      },
    ],
    note: "প্রতিটি উত্তর official নথি থেকে পড়ে দেওয়া সাধারণ দিকনির্দেশ। এটি আইনি পরামর্শ নয়, অনুমোদনও নয়: সিদ্ধান্ত নেয় তেল কোম্পানি, PESO আর highway কর্তৃপক্ষ।",
    more: "লোকে আরও যেসব প্রশ্ন করেন, তার উত্তর",
  },

  sources: {
    heading: "এটি যা পড়ে উত্তর দেয়",
    intro: "Kavach Shuruaat শুধু আমাদের কাছে থাকা নথি থেকে উত্তর দেয়, আন্দাজে নয়:",
    items: [
      "Marketing Discipline Guidelines 2024: outlet চালানোর জন্য তেল কোম্পানিগুলোর নিয়ম।",
      "National Highway-এর fuel station নিয়ে highway মন্ত্রকের 2020-র নিয়ম: ঢোকা-বেরোনোর পথ, দূরত্ব আর নকশা।",
      "outlet-এ display board আর প্রাথমিক চিকিৎসা নিয়ে নির্দেশনা।",
      "petrol pump খোলা ও চালানো নিয়ে সহজ ভাষায় লেখা আমাদের নিজেদের guide।",
    ],
    unsettled:
      "বইয়ে কোনো প্রশ্নের স্পষ্ট উত্তর না থাকলে উত্তরেই সেটা বলা থাকে, আর কোথায় জিজ্ঞেস করতে হবে তাও বলে দেওয়া হয়: তেল কোম্পানির এলাকার sales office, dealer বাছাইয়ের portal, highway কর্তৃপক্ষ, অথবা আপনার রাজ্যের PESO অফিস।",
    noPerson:
      "কোনো মানুষ আপনার প্রশ্নের উত্তর দেন না: উত্তর পাবেন chat-এ, যে কোনো সময়। শুধু টাকা ফেরত নিয়ে প্রশ্ন আমাদের টিমের কাছে যায়।",
  },

  price: {
    heading: "খরচ কত",
    rows: [
      ["Kavach Shuruaat, এক মাস", "{newPumpPrice}"],
      ["{newPumpGstPercent} হারে GST", "{newPumpGst}"],
      ["**আপনি মাসে দেবেন**", "**{newPumpTotal}**"],
    ],
    headLabel: "এক মাসের জন্য",
    headAmount: "টাকার অঙ্ক",
    points: [
      "WhatsApp বা SMS-এ আমরা যে link পাঠাই, তা থেকে autopay করে টাকা দেবেন। app-এর ভেতরে কোনো payment নেই।",
      "প্রথম payment হয়ে গেলে plan শুরু হয়, আর তা মাসে মাসে চলে।",
      "যে কোনো সময় বাতিল করতে পারেন। যে মাসের টাকা দিয়েছেন, সেই মাস শেষ হওয়া পর্যন্ত ব্যবহার করতে পারবেন।",
      "যে মাস শুরু হয়ে গেছে, তার টাকা ফেরত দেওয়া হয় না, আর প্রথম মাসের টাকা ফেরতও নেই। টাকা ফেরতের যে কোনো অনুরোধ আমাদের টিম দেখে। পুরো নিয়ম আছে [টাকা ফেরতের নীতি](route:/refund-policy) আর [নিয়ম ও শর্ত](route:/terms) পেজে।",
    ],
  },

  steps: {
    heading: "কীভাবে কাজ করে",
    items: [
      {
        title: "“I want to open a petrol pump” বেছে নিন",
        body: "Dealer Kavach app-এ (হিন্দিতে “मुझे पेट्रोल पंप खोलना है”), যা Google Play আর App Store-এ বিনামূল্যে।",
      },
      { title: "এক মিনিটে যুক্ত হোন", body: "আপনার নাম, মোবাইল নম্বর, একটি password আর রাজ্য দিন।" },
      {
        title: "WhatsApp আর SMS-এ payment-এর বিবরণ পান",
        body: "autopay link (মাসে {newPumpTotal}) WhatsApp আর SMS-এ আসে। app-এর ভেতরে কোনো payment নেই।",
      },
      {
        title: "যা জানতে চান জিজ্ঞেস করুন",
        body: "প্রথম payment হয়ে গেলে chat-এ জিজ্ঞেস করুন, হিন্দি, Hinglish বা ইংরেজিতে, যে কোনো সময়।",
      },
    ],
  },

  opens: {
    heading: "আপনার pump চালু হলে",
    body: "app-কে জানান যে আপনার pump চালু হয়েছে, সঙ্গে তার SAP code আর নাম দিন। আপনার account সেখানেই Dealer Kavach account হয়ে যায়।",
    points: [
      "একই login, একই chat। আপনার প্রশ্ন আর উত্তর থেকে যায়।",
      "Kavach Shuruaat বন্ধ হয়ে যায়, তার autopay-ও।",
      "Dealer Kavach চালু করার কাজ chat-এই শুরু হয়। এর দাম মাসে {standard} + GST, আর প্রথম মাস পছন্দ না হলে সেই মাসের টাকা ফেরত পাবেন।",
    ],
  },

  faq: {
    heading: "প্রশ্ন",
    items: [
      {
        q: "Kavach Shuruaat কি dealership পেতে আমাকে সাহায্য করবে?",
        a: "না। এটি নিয়ম বুঝিয়ে দেয়, যাতে আপনি ভালোভাবে পরিকল্পনা করতে পারেন আর সঠিক অফিসে জিজ্ঞেস করতে পারেন। dealer বাছাই করে তেল কোম্পানি। MDG Services dealership বা licence বিক্রি করে না, বরাদ্দ করে না, জোগাড় করেও দেয় না।",
      },
      {
        q: "আমার প্রশ্নের উত্তর কে দেয়?",
        a: "উত্তর নিয়মের বই থেকে লেখা হয় এবং chat-এ আসে, যে কোনো সময়। কোনো মানুষ এগুলো পড়েন না বা উত্তর দেন না, তাই ফোনের অপেক্ষায় থাকতে হয় না। শুধু টাকা ফেরত নিয়ে প্রশ্ন আমাদের টিমের কাছে যায়, তাঁরা আপনার সঙ্গে সে বিষয়ে কথা বলেন।",
      },
      {
        q: "উত্তরটি কি আইনি পরামর্শ বা অনুমোদন?",
        a: "না। এটি official নথি থেকে সাধারণ দিকনির্দেশ। জমি কেনা, কিছুতে সই করা বা বানানো শুরুর আগে তেল কোম্পানি বা সংশ্লিষ্ট অফিসে যাচাই করে নিন।",
      },
      {
        q: "কোন কোন ভাষায় জিজ্ঞেস করতে পারি?",
        a: "হিন্দি, Hinglish বা ইংরেজিতে। app-এ আপনি যে ভাষা ব্যবহার করেন, উত্তর সেই ভাষাতেই আসে।",
      },
      {
        q: "app-এর ভেতরে টাকা দেওয়া যায় না কেন?",
        a: "WhatsApp বা SMS-এ আসা একটি নিরাপদ link দিয়ে payment হয়। link হারিয়ে ফেললে app-এ আবার চান, সেটি আবার WhatsApp আর SMS, দুই জায়গাতেই আসবে।",
      },
      {
        q: "link-এ টাকা না দিলে কী হবে?",
        a: "কোনো টাকা কেটে নেওয়া হয় না। 7 দিন পরে bill বন্ধ হয়ে যায় আর plan অপেক্ষা করে। শুরু করতে চাইলে app-এ আবার payment-এর বিবরণ চান, সেগুলো WhatsApp আর SMS, দুই জায়গাতেই আসবে।",
      },
      {
        q: "কীভাবে বাতিল করব?",
        a: "আমাদের email করুন বা ফোন করুন, অথবা আপনার UPI app বা ব্যাংক থেকে autopay বন্ধ করে দিন। যে মাসের টাকা দিয়েছেন, সেই মাস শেষ হওয়া পর্যন্ত ব্যবহার করতে পারবেন। শুরু হয়ে যাওয়া মাসের টাকা ফেরত দেওয়া হয় না।",
      },
      {
        q: "আমি আগে থেকেই petrol pump চালাই। এটা কি আমার জন্য?",
        a: "আপনার জন্য Dealer Kavach নিজেই আছে: এতে আপনার filing, renewal আর report সময়মতো হয়ে যায়, আর একই বইগুলো থেকে নিয়মের প্রশ্নেরও উত্তর পাওয়া যায়।",
      },
    ],
  },

  disclaimer:
    "Kavach Shuruaat official নথি থেকে সাধারণ তথ্য দেয়। এটি আইনি পরামর্শ নয়, অনুমোদনও নয়। নিয়ম বদলায়, আর তেল কোম্পানি ও রাজ্যভেদে আলাদা হয়। MDG Services একটি স্বতন্ত্র কোম্পানি, IndianOil, BPCL বা HPCL-এর অংশ নয়।",

  card: {
    kicker: "Dealer Kavach app-এ নতুন",
    title: "petrol pump খোলার পরিকল্পনা করছেন?",
    body: "Kavach Shuruaat pump খোলা নিয়ে যে কোনো প্রশ্নের উত্তর দেয়, official নিয়মের বই থেকে, হিন্দি বা ইংরেজিতে।",
    price: "মাসে {newPumpPrice} + GST",
    link: "Kavach Shuruaat দেখুন",
  },

  navItems: {
    examples: "প্রশ্ন",
    price: "দাম",
    start: "শুরু",
    faq: "সাধারণ প্রশ্ন",
  },
};
