import type { membership as EN } from "../en/membership";

export const membership: typeof EN = {
  badge: "Subscription খোলা আছে · নতুন dealer-দের স্বাগত",

  headingLead: "শুধু সেটুকুর জন্যই টাকা দিন,",
  headingAccent: "যেটুকু আপনার pump-এর দরকার।",

  intro:
    "একটি মাসিক subscription, আপনি যত module চালু করবেন সেই মাপে, শুরুর আগেই লিখিতভাবে ঠিক করা দামে।",

  ctaPrimary: "শুরু করুন",
  ctaSecondary: "ফোন করে কথা বলুন",
  pricesLink: "দাম আর টাকা দেওয়ার উপায় দেখুন",

  promises: [
    {
      title: "Module অনুযায়ী",
      body: "আপনার pump-এর যে module-গুলো দরকার, আপনি সেগুলো চালু করেন। আপনার subscription শুধু সেটুকুই ধরে, যা আপনার pump সত্যিই ব্যবহার করে।",
    },
    {
      title: "আগে থেকে ঠিক",
      body: "শুরুর আগেই দাম লিখে রাখা হয়। আচমকা কোনো ফি নেই, বছরের মাঝখানে দাম বাড়ানোও নেই।",
    },
    {
      title: "যাচাই করা",
      body: "প্রতিটি outlet ঠিকঠাক চালু করে যাচাই করা হয়, তারপর পরের outlet শুরু হয়।",
    },
    {
      title: "বোঝা হালকা",
      body: "সাত দিনের মধ্যে onboarding। প্রথম চক্রেই তফাত চোখে পড়ে।",
    },
  ],
};
