/**
 * Every fixed word on a guide page, in Bengali: the chrome around the content,
 * the notice, the disclaimer, the topic cards and the Petrol pump guide box.
 *
 * It says exactly what the English says (see copy.ts); the legal points are
 * not softened or added to.
 */
import type { MdgCopy } from "./copy-types.ts";
import { CIN, COMPANY, EMAIL, TOLL_FREE } from "./copy.js";

const ui: Record<string, string> = {
  locale: "bn_IN",
  brand: "MDG Services",
  guide: "গাইড",
  home: "হোম",
  register: "Dealer Kavach app নিন",
  call: `কল করুন ${TOLL_FREE.display}`,
  other: "ইংরেজিতে পড়ুন",
  shortAnswer: "সংক্ষেপে",
  inSection: "এই অংশের পেজ",
  related: "সম্পর্কিত পেজ",
  faq: "dealer-দের প্রশ্ন",
  watch: "এক মিনিটের ভিডিও দেখুন",
  video: "ভিডিও",
  topics: "বিষয়",
  tools: "টুল",
  toolsAndReference: "টুল ও তথ্যসূত্র",
  pages: "পেজ",
  page: "পেজ",
  checked: "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 থেকে কার্যকর) মিলিয়ে যাচাই করা হয়েছে:",
  published: "প্রকাশক: MDG Services। প্রকাশের তারিখ:",
  officialTitle: "অফিসিয়াল নথি পড়ুন",
  officialBpcl: "Marketing Discipline Guidelines 2024 (Bharat Petroleum-এর ওয়েবসাইটে PDF)",
  officialAlso: "এটি iocl.com-এও প্রকাশিত",
  ctaTitle: "Dealer Kavach সম্পর্কে (বিজ্ঞাপন)",
  cta: "Dealer Kavach হল MDG Services-এর একটি app, যা আপনার outlet-এর কাগজপত্র জমা, নবীকরণ, পরিদর্শন ও প্রতিদিনের report-এর হিসাব রাখে এবং শেষ তারিখের আগে মনে করিয়ে দেয়, হিন্দি ও ইংরেজিতে।",
  disclaimerLink: "সম্পূর্ণ দাবিত্যাগ",
  privacy: "গোপনীয়তা",
  updates: "আপডেট ও অফিসিয়াল PDF",
  company: `MDG Services, ভারতে নিবন্ধিত কোম্পানি ${COMPANY}-এর একটি ব্র্যান্ড (CIN ${CIN})।`,
  report: "ভুল জানান বা আইনি নোটিস পাঠান",
  english: "ইংরেজিতে",
};

/** The notice at the top of every page. */
const notice =
  "Marketing Discipline Guidelines 2024 (MDG 2024) হল তেল কোম্পানিগুলোর নিজেদের dealer-দের জন্য নিয়ম, যা dealership চুক্তির মাধ্যমে dealer-দের উপর প্রযোজ্য। এই পেজে সহজ ভাষায় ব্যাখ্যা দিয়েছে MDG Services (VRUOOM Private Limited-এর ব্র্যান্ড)। এটি অফিসিয়াল পাঠ নয়, এবং IndianOil, BPCL, HPCL বা কোনও সরকারি সংস্থার সঙ্গে এর কোনও সম্পর্ক বা অনুমোদন নেই; তাই কোনও পদক্ষেপ নেওয়ার আগে তেল কোম্পানিগুলোর নিজস্ব ওয়েবসাইটে সর্বশেষ নির্দেশিকা ও সার্কুলার দেখে নিন এবং আপনার তেল কোম্পানির অফিসারকে জিজ্ঞাসা করুন।";

/** The full disclaimer. [heading, text] pairs, in the same order as the English. */
const disclaimer: [string, string][] = [
  ["এই পেজ সম্পর্কে", `এই পেজ সহজ ভাষায় দেওয়া একটি ব্যাখ্যা, যা প্রকাশ করেছে MDG Services, ${COMPANY}-এর একটি ব্র্যান্ড (CIN: ${CIN})। এটি সাধারণ তথ্য, যা আমরা বিনামূল্যে দিই। এটি কোনও নিয়মের অফিসিয়াল পাঠ নয়।`],
  ["তেল কোম্পানি বা সরকারের সঙ্গে কোনও সম্পর্ক নেই", `MDG Services একটি বেসরকারি কোম্পানি। Indian Oil Corporation Limited (IndianOil), Bharat Petroleum Corporation Limited (BPCL), Hindustan Petroleum Corporation Limited (HPCL) বা কোনও সরকারি সংস্থার সঙ্গে এর কোনও সম্পর্ক নেই, এগুলোর তরফে এটি অনুমোদিত বা সমর্থিতও নয়, এবং আমরা এগুলোর হয়ে কাজ করি না। আমাদের নামের অক্ষরগুলো “MDG” সংক্ষিপ্ত রূপের সঙ্গে মেলে, যা তেল কোম্পানিগুলো তাদের Marketing Discipline Guidelines-এর জন্য ব্যবহার করে। এর অর্থ এই নয় যে তাদের সঙ্গে আমাদের কোনও যোগ আছে।`],
  ["নাম ও চিহ্ন", "IndianOil, BPCL, HPCL এবং তাদের নথির নাম তাদের নিজ নিজ মালিকের। আমরা এই নামগুলো শুধু এটুকু বলার জন্য লিখি যে আমরা কার নিয়ম ব্যাখ্যা করছি।"],
  ["অফিসিয়াল উৎস দেখে নিন", "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 থেকে কার্যকর) এবং এর সঙ্গে সম্পর্কিত সার্কুলার তেল কোম্পানিগুলো জারি করে। নিয়ম, টাকার অঙ্ক ও তারিখ বদলাতে পারে, এবং সংশোধনী অনেক সময় সরাসরি dealer-দের কাছে পৌঁছে যায়, প্রকাশ্যে আসে না। কোনও পদক্ষেপ নেওয়ার আগে তেল কোম্পানিগুলোর নিজস্ব ওয়েবসাইটে (iocl.com, bharatpetroleum.in, hindustanpetroleum.com) সর্বশেষ নথি পড়ুন এবং আপনার তেল কোম্পানির অফিসারকে জিজ্ঞাসা করুন। এই পেজ এবং অফিসিয়াল নথিতে ফারাক থাকলে অফিসিয়াল নথির কথাই মানুন।"],
  ["টাকার অঙ্কের অর্থ", "নির্দেশিকায় দেওয়া টাকার অঙ্ক হল ন্যূনতম ব্যবস্থা। তেল কোম্পানি এর চেয়ে কড়া ব্যবস্থাও নিতে পারে, এমনকি dealership বাতিল পর্যন্ত করতে পারে। তাই এখানে দেখানো কোনও টাকার অঙ্ককে আপনার পুরো ঝুঁকি বলে ধরবেন না।"],
  ["কোর্ট ও সংসদ সংক্রান্ত বিষয়", "আমরা যেখানে কোনও কোর্টের আদেশ বা সংসদে বলা কোনও কথার উল্লেখ করেছি, সেখানে দেখানো তারিখে কী বলা হয়েছিল, শুধু সেটাই জানাই। এটি আপনার outlet-এর নিয়ম নয়, এবং তারপর পরিস্থিতি বদলে থাকতে পারে। আপনার dealership চুক্তি এবং তেল কোম্পানির সর্বশেষ নির্দেশিকাই ঠিক করে।"],
  ["আইনি পরামর্শ নয়", "এটি সাধারণ তথ্য, আইনি পরামর্শ নয়। নিজের নোটিস, জবাব বা আপিলের জন্য কোনও আইনজীবী বা আপনার তেল কোম্পানির সঙ্গে কথা বলুন। উদাহরণে কাল্পনিক outlet ব্যবহার করা হয়েছে।"],
  ["সর্বশেষ যাচাই", "পেজে লেখা “যাচাই করা হয়েছে” তারিখ হল সেই দিন, যেদিন আমরা শেষবার এই পেজ অফিসিয়াল নথির সঙ্গে মিলিয়ে দেখেছি। এর মানে এই নয় যে তারপর কিছু বদলায়নি।"],
  ["ভুল জানান বা আইনি নোটিস পাঠান", `কোনও ভুল চোখে পড়লে, বা আমাদের কোনও নোটিস পাঠাতে হলে, ${EMAIL} ঠিকানায় লিখুন। আমরা প্রতিটি মেসেজ পড়ি, যাচাই করি, এবং পেজটি সংশোধন করি বা সরিয়ে দিই।`],
  ["আমাদের দায়িত্বের সীমা", `পেজটি ঠিক রাখতে আমরা যুক্তিসঙ্গত যত্ন নিই। আইন যতটা অনুমতি দেয়, ততটা পর্যন্ত MDG Services এবং ${COMPANY} অফিসিয়াল নথি না দেখে শুধু এই পেজের উপর ভরসা করার ফলে হওয়া ক্ষতির জন্য দায়ী নয়। আইন যা সীমিত করতে দেয় না, এটি তা সীমিত করে না, যেমন প্রতারণা, বা এমন কোনও ভুল যার কথা আমরা জানতাম অথচ শুধরে নিইনি। আপনার আইনি অধিকার যেমন আছে তেমনই থাকে।`],
  ["বিজ্ঞাপন", "“Dealer Kavach সম্পর্কে” শিরোনামের বাক্স এবং Kavach Shuruaat সম্পর্কে “বিজ্ঞাপন” চিহ্নিত অংশ MDG Services-এর টাকার বিনিময়ে দেওয়া পরিষেবার বিজ্ঞাপন। এই ব্যাখ্যা বিনামূল্যে, এটি পড়ার জন্য সাইন-আপ বা কেনাকাটার দরকার নেই।"],
  ["বাংলা পেজ", "বাংলা পেজগুলো সহজে পড়ার জন্য লেখা হয়েছে। বাংলা পেজ এবং মূল ইংরেজি অফিসিয়াল নথিতে ফারাক থাকলে মূল ইংরেজি অফিসিয়াল নথির কথাই মানুন।"],
];

/** One short line for each topic's card on the guides hub. */
const blurb: Record<string, string> = {
  penalties: "অতি গুরুতর, গুরুতর ও সামান্য অনিয়ম, এবং বিক্রি বন্ধ হওয়ার প্রধান উপায়।",
  inspection: "পাম্পে কে পরিদর্শন করতে পারেন, এক পরিদর্শনে কী কী দেখা হয়, এবং কিছু ধরা পড়লে তারপর কী হয়।",
  density: "15°C-এ density: কখন মাপতে হবে, density register ও density-র বোর্ড।",
  stock: "tank stock-এর 4% সীমা, অন্য ছাড়, এবং সীমার বাইরে গেলে ব্যবস্থা।",
  quantity: "seal, nozzle যাচাই, 5 litre মাপার পাত্র এবং তেল দেওয়ার আগে শূন্য।",
  tanker: "invoice মেলানো থেকে density লেখা পর্যন্ত 14টি ধাপ।",
  sampling: "তিনটি sample, প্রতিটি কে তোলে ও রাখে, এবং কত দিন রাখা হয়।",
  service: "হাওয়া, টয়লেট, ফোন, প্রাথমিক চিকিৎসার বাক্স, পানীয় জল ও অভিযোগের খাতা।",
  automation: "স্বয়ংক্রিয় outlet-এ খারাপির কথা জানানো এবং হাতে চালানোর ব্যবস্থার লিখিত অনুমতি।",
  company: "MDG 2024 তেল কোম্পানির কাছে কী চায়: ডিপোর পরীক্ষা থেকে ট্রেনিং পর্যন্ত।",
  sko: "PDS কেরোসিন (SKO) পাইকারি dealer-দের দায়িত্ব, অনিয়ম ও শাস্তি।",
};

/** The name of each topic (pillar of guide/inventory.ts) in Bengali. */
const pillarNames: Record<string, string> = {
  hub: "গাইড",
  penalties: "শাস্তি",
  inspection: "পরিদর্শন ও নোটিস",
  density: "density ও মান",
  stock: "stock-এর ফারাক",
  quantity: "meter ও seal",
  tanker: "tanker থেকে তেল নেওয়া",
  sampling: "sample ও lab",
  service: "গ্রাহকের সুবিধা",
  automation: "স্বয়ংক্রিয় outlet",
  company: "তেল কোম্পানির দায়িত্ব",
  sko: "কেরোসিন dealer",
  tools: "টুল",
};

/** The block of links to the petrol pump guide (same four paths as PUMP_CROSS). */
const pumpCross: MdgCopy["pumpCross"] = {
  heading: "MDG Services-এর কাছ থেকে আরও: পেট্রোল পাম্প গাইড",
  cards: [
    { path: "/petrol-pump/", title: "ভারতের পেট্রোল পাম্প গাইড", description: "পাম্প খোলা, লাইসেন্স নেওয়া ও চালানো: নয়টি বিষয়, প্রতিটি তথ্যের সঙ্গে অফিসিয়াল উৎস ও তারিখ।" },
    { path: "/petrol-pump/dealership/", title: "ভারতে পেট্রোল পাম্প কীভাবে খুলবেন", description: "তেল কোম্পানির মাধ্যমে যাওয়ার রাস্তা: কে আবেদন করতে পারেন এবং dealer কীভাবে বাছাই করা হয়।" },
    { path: "/petrol-pump/licences/", title: "পেট্রোল পাম্পের জন্য দরকারি লাইসেন্স ও অনাপত্তিপত্র (NOC)", description: "PESO, দূষণ নিয়ন্ত্রণের সম্মতি, দমকলের অনুমতি ও আরও কিছু, এবং প্রতিটি কে দেয়।" },
    { path: "/petrol-pump/equipment/", title: "পেট্রোল পাম্প কীভাবে কাজ করে: tank ও dispenser", description: "tank, dispenser, nozzle ও বাষ্প পুনরুদ্ধার, এবং প্রতিটি কীভাবে পরীক্ষা করা হয়।" },
  ],
};

/** The title of each explainer video card. */
const videos: Record<string, string> = {
  "gen-daily-books": "10 AM-এর মধ্যে তিনটি খাতা",
  "gen-density-15": "invoice-এ লেখা density",
  "gen-stock-variation": "ছাড় একটি নয়, দুটি",
  "gen-plus-vs-minus": "বেশি আর কম",
  "gen-inspection-window": "গোনা আবার শুরু",
  "gen-cumulative-column": "এই মাসের বিক্রি",
  "gen-tanker-day": "tanker কোন দিনের?",
  "gen-testing-litres": "পরীক্ষার তেল",
  "gen-du-seals": "seal ও সার্টিফিকেট",
  "gen-prove-the-meter": "স্লিপ দিয়ে প্রমাণ করুন",
  "gen-decantation": "tanker-এর তেল ঠিকভাবে নামান",
  "gen-dip-settle": "tank-কে থিতিয়ে যেতে দিন",
  "gen-invoice-vs-decant": "invoice-এর litre, dip-এর litre",
  "gen-water-dip": "জলের dip",
  "gen-wall-papers": "খাতার আগে দেওয়াল",
};

export const COPY_MDG: MdgCopy = { ui, notice, disclaimer, blurb, pillarNames, pumpCross, videos };
