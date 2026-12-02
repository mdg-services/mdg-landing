import type { shuruaat as EN } from "../en/shuruaat";

/* Kavach Shuruaat blocks (see the English file for the rules). Nothing here
   promises a dealership, a licence, an approval or an income, and no sentence
   names a free month (only the sale, free for a limited time). The reader is never addressed with a title. */
export const shuruaat: typeof EN = {
  ad: "বিজ্ঞাপন",

  strip: {
    text: "এ নিয়ে কোনো প্রশ্ন আছে? Dealer Kavach app-এর Kavach Shuruaat-এ জিজ্ঞেস করুন।",
    link: "আপনার প্রশ্ন জিজ্ঞেস করুন",
  },

  box: {
    title: "নতুন petrol pump খোলার পরিকল্পনা করছেন, বা এমন কাউকে চেনেন?",
    text: "Dealer Kavach app-এর Kavach Shuruaat petrol pump খোলা নিয়ে আপনার প্রশ্নের উত্তর দেয় official নিয়মের বই থেকে, হিন্দি বা ইংরেজিতে। কিছু সময়ের জন্য বিনামূল্যে। এটি নিয়ম বুঝিয়ে দেয়; কে dealer হবেন, তা ঠিক করে তেল কোম্পানি।",
    link: "Kavach Shuruaat-এ জিজ্ঞেস করুন",
  },

  line: {
    text: "নতুন petrol pump খোলার পরিকল্পনা করছেন?",
    link: "Kavach Shuruaat-এ আপনার প্রশ্ন জিজ্ঞেস করুন",
  },

  card: {
    kicker: "petrol pump খোলার পরিকল্পনা যাঁদের আছে, তাঁদের জন্য",
    title: "petrol pump খোলা নিয়ে প্রশ্ন আছে? Kavach Shuruaat-এ জিজ্ঞেস করুন।",
    text: "জমি, highway-এ দূরত্ব, licence, dealer বাছাই, pump তৈরি: Dealer Kavach app-এর Kavach Shuruaat উত্তর দেয় official নিয়মের বই থেকে, হিন্দি বা ইংরেজিতে। কিছু সময়ের জন্য বিনামূল্যে। এর মাধ্যমে dealership পাওয়া যায় না; dealer বাছাই করে তেল কোম্পানি।",
    link: "Kavach Shuruaat-এ জিজ্ঞেস করুন",
    more: "এটি কী আর এর খরচ কত",
  },

  llms: {
    questionsTitle: "petrol pump খোলার আগে লোকে যেসব প্রশ্ন করেন",
    questionsText:
      "ভারতে petrol pump খোলা নিয়ে প্রায় 30টি ছোট উত্তর (কারা আবেদন করতে পারেন, জমি ও জায়গা, টাকা ও কাগজপত্র, licence ও অনুমতি, বাছাই ও তার পরে), প্রতিটির সঙ্গে সেই guide পেজের link, যেখানে পুরো উত্তর আছে। আরও কিছু জানার থাকলে Kavach Shuruaat-এ জিজ্ঞেস করুন।",
  },
};
