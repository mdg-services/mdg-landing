import { cards, facts, note, p } from "../doc";
import type { about as EN } from "../en/about";

/* /bn/about. Company facts (name, CIN, address) stay in Latin letters, as on the company's papers. */
export const about: typeof EN = {
  pageTitle: "আমাদের সম্পর্কে · MDG Services",
  metaDescription:
    "VRUOOM PRIVATE LIMITED ভারতের গুরুগ্রামের একটি কোম্পানি, আর MDG Services তাদের brand। আমরা Dealer's Kavach বানাই যাঁরা petrol pump dealer তাঁদের জন্য, আর Khata Kavach বানাই সেই pump-এর জন্য, যে transporter-দের ধারে তেল দেয়।",
  eyebrow: "আমাদের সম্পর্কে",
  eyebrowDeva: undefined,
  heading: "ভারতের petrol pump যাঁরা চালান, তাঁদের জন্য software।",
  intro:
    "MDG Services হল {legalName}-এর brand, হরিয়ানার গুরুগ্রামের একটি private limited কোম্পানি। আমরা হিন্দি ও ইংরেজিতে দুটি app তৈরি করি: petrol pump dealer-দের জন্য Dealer's Kavach, আর যে pump নিজের transporter-দের ধারে তেল দেয়, তার জন্য Khata Kavach।",
  updated: "23 অক্টোবর 2026",
  legal: false,
  sections: [
    {
      id: "company",
      heading: "কোম্পানি",
      blocks: [
        p("এই সবই প্রকাশ্য record-এ আছে, যাচাই করে দেখা যায়।"),
        facts([
          ["Registered নাম", "{legalName}"],
          ["CIN", "{cin}"],
          ["প্রতিষ্ঠিত", "13 অক্টোবর 2021"],
          ["Registrar", "RoC দিল্লি"],
          ["Registered office", "{office}"],
          ["Brand", "MDG Services, {site}-এ"],
          ["Email", "[{email}](mailto:{email})"],
          ["ফোন", "[{tollFree}]({tollFreeHref}), toll-free, {hours}"],
        ]),
      ],
    },
    {
      id: "apps",
      heading: "আমরা কী তৈরি করি",
      blocks: [
        cards([
          {
            kicker: "petrol pump dealer-দের জন্য",
            title: "Dealer's Kavach",
            body: "তেল কোম্পানি আর কর্তৃপক্ষকে একজন dealer-কে যে filing, renewal, inspection আর প্রতিদিনের report দিতে হয়, সবই এক app-এ ঠিক সময়ে থাকে, আর কোথাও আটকে গেলে ফোন করার জন্য একজন মানুষ আছেন।",
            link: { label: "দাম দেখুন", href: "route:/pricing" },
          },
          {
            kicker: "যে pump ধারে তেল দেয়, তার জন্য",
            title: "Khata Kavach",
            body: "একটি pump আর তার transporter-দের জন্য একটাই যৌথ হিসেবের খাতা। দুই পক্ষই প্রতিটি fill দেখতে পায়, আর pump নম্বর দেওয়া bill বানায়। এটা শুধু record রাখে: কখনও টাকা ঋণ দেয় না, আর কারও টাকা রাখে না, এক জায়গা থেকে অন্য জায়গায় পাঠায়ও না।",
            link: { label: "Khata Kavach সম্পর্কে", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "independent",
      heading: "তেল কোম্পানি থেকে আলাদা",
      blocks: [
        note(
          "MDG Services IndianOil, BPCL বা HPCL, কোনোটিরই অংশ নয়, আর তাদের কেউই আমাদের সমর্থন করে না। এই website-এ তাদের নাম শুধু এটুকু বলতে ব্যবহার করা হয়েছে যে আমরা কোন dealer-দের পরিষেবা দিই।",
        ),
      ],
    },
    {
      id: "reach",
      heading: "আমাদের সঙ্গে কথা বলুন",
      blocks: [
        p(
          "ফোন একজন মানুষ ধরেন, হিন্দি বা ইংরেজিতে। বিস্তারিত [যোগাযোগ করুন](route:/contact) পেজে আছে, আর অভিযোগ [অভিযোগের পেজে](route:/grievance) জানানো যায়।",
        ),
      ],
    },
  ],
};
