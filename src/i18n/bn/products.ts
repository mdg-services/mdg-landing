import type { products as EN } from "../en/products";

export const products: typeof EN = {
  sectionAria: "আমাদের দুটি app",
  heading: "আপনার pump-এর জন্য দুটি Kavach app।",
  intro: "Dealer's Kavach কাগজের কাজ সামলায়। আপনি transporter-দের যে ধারে তেল দেন, তা সামলায় Khata Kavach।",
  dealer: {
    name: "Dealer's Kavach",
    tagline: "কাগজের কাজ, আমাদের দায়িত্বে।",
    points: [
      "Portal-এর filing আর renewal সময়মতো হয়",
      "Inspection আর প্রতিদিনের report তৈরি থাকে",
      "ফোনে আসল মানুষ, সকাল 9টা থেকে রাত 9টা",
    ],
    link: "Dealer's Kavach দেখুন",
  },
  khata: {
    name: "Khata Kavach",
    tagline: "ধারে তেল, কাগজের coupon ছাড়া।",
    points: [
      "প্রতিটি fill এক লাইনে, দুই পক্ষই দেখতে পান; আপনি ছবি যোগ করলে সেটিও থাকে",
      "প্রতিটি transporter-এর জন্য ধারের সীমা",
      "WhatsApp-এ নম্বর দেওয়া bill, আর কী মেটানো হয়েছে ও কী বাকি",
    ],
    link: "Khata Kavach দেখুন",
    imageAlt: "Phone-এ Khata Kavach Pump: আজ যা ধারে দেওয়া হয়েছে, bill-এ যা বাকি, আর এই মাসের ধার।",
  },
  note: "যে pump ধারে diesel আর petrol দেয়, আর যে transporter-রা তা কেনেন, তাঁদের জন্য।",
};
