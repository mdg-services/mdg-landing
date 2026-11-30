import type { services as EN } from "../en/services";

export const services: typeof EN = {
  eyebrow: "app-এর ভেতরে",

  /* The trailing space on the lead is the only gap between the two halves. */
  headingLead: "নয়টি কাজ, যা app ",
  headingAccent: "আপনার হয়ে ঠিকঠাক সামলে রাখে।",

  intro: "আপনার pump-এর যেটুকু দরকার, সেটুকু চালু করুন। বাকিগুলো বন্ধ থাকুক।",

  labelDeva: "পরিষেবা",
  /* `undefined`, not "", as on the Hindi page: the Latin gloss would repeat the word. */
  labelLatin: undefined,

  items: {
    sdms: {
      title: "SDMS Compliance",
      blurb: "SDMS-এর প্রতিটি entry জমা দেওয়া হয়, update করা হয় আর follow-up করা হয়, যাতে আপনার dealership ভালো অবস্থানে থাকে।",
      covers: ["Subsidy", "Work permit", "Safety & Swachhta", "মাসিক মজুরি", "Declaration", "DAR automation"],
      metric: "কোনো filing বাকি নেই",
    },
    mdg: {
      title: "MDG Compliance",
      blurb: "Stock আর density প্রতিদিন নজরে রাখা হয়; variation notice হয়ে ওঠার আগেই ধরা পড়ে।",
      covers: ["Stock variation-এর নজরদারি", "DSR", "Density যাচাই", "Toilet-এর দেখভাল", "Sample inspection"],
      metric: "Variation আগেভাগেই ধরা পড়ে",
    },
    inspection: {
      title: "Inspection Compliance",
      blurb: "Record, log আর sample সারা বছর inspection-এর জন্য তৈরি থাকে। inspection-এর টিম এলে কিছুই কম পড়ে না।",
      covers: ["Dhruva", "MDT", "QRC", "AAC", "Mobile lab", "DO team"],
      metric: "সব সময় inspection-এর জন্য তৈরি",
    },
    reminder: {
      title: "কাগজপত্রের reminder",
      blurb: "প্রতিটি licence, renewal আর filing-এর সময়সীমা নজরে থাকে। কিছুর মেয়াদ শেষ হওয়ার আগে পরিষ্কার reminder আসে।",
      covers: ["Licence", "Renewal", "Fire NOC", "Weights & measures", "Explosives"],
      metric: "22টি সময়সীমা নজরে রাখা",
    },
    automation: {
      title: "Automation Support",
      blurb: "রবিবার রাতে automation বন্ধ হয়ে গেলে সঙ্গে সঙ্গে তা ধরা পড়ে, আর আবার চালু না হওয়া পর্যন্ত নজরে রাখা হয়।",
      covers: ["সমস্যার কারণ খোঁজা", "Vendor-এর সঙ্গে যোগাযোগ", "নিয়ম মেনে config", "চালু থাকার উপর নজর"],
      metric: "Downtime জানিয়ে দেওয়া হয়, আপনাকে খুঁজতে হয় না",
    },
    webportal: {
      title: "Web Portal Support",
      blurb: "nozzle, tank বা pipeline, যেটারই হোক, অভিযোগ ঠিক portal-এ জানানো হয় আর তার পিছনে লেগে থাকা হয়। Drill আর fillup log করা হয়।",
      covers: ["অভিযোগ জানানো", "Nozzle / tank / pipeline", "Mock drill", "ATR fillups"],
      metric: "জানানো থেকে সমাধান হওয়া পর্যন্ত নজরে রাখা",
    },
    xtra: {
      title: "XTRA Campaign Support",
      blurb: "XTRA Rewards-এ enrolment আর OMC-র promotional drive, সঙ্গে enrolment আর campaign কতটা এগোল, সবই এক জায়গায় দেখা যায়।",
      covers: ["গ্রাহক enrolment", "Promotion-এর কাজ", "Target-এর follow-up", "Campaign report"],
      metric: "Enrolment আর progress এক জায়গায়",
    },
    dod: {
      title: "D.O.D ও সময়মতো Stock",
      blurb: "DOD facility সামলানো হয়, হাতে থাকা stock-এর উপর নজর রাখা হয়, আর delivery যাতে সময়মতো আসে সেজন্য reminder দেওয়া হয়।",
      covers: ["DOD facility সামলানো", "Stock-এর নজরদারি", "Delivery-র reminder", "হিসেব মেলানো"],
      metric: "গতকালের হিসেব সকালের মধ্যে মেলানো",
    },
    preparepro: {
      /* The module's own name, so it stays Latin the way a dealer sees it in the app. */
      title: "Prepare Pro Manager",
      blurb: "এই ব্যবসার অভিজ্ঞতা আপনার টিমের ভেতরেই গড়ে তোলা হয়: নেতৃত্ব, পরিচালনা, আর যেসব সিদ্ধান্তে pump ভালো চলে।",
      covers: ["ব্যবসার অভিজ্ঞতা", "নেতৃত্ব গড়ে তোলা", "টিম পরিচালনা", "সিদ্ধান্ত নেওয়া"],
      metric: "টিমের ভেতরেই গড়া",
    },
  },
};
