import type { numbers as EN } from "../en/numbers";

export const numbers: typeof EN = {
  ariaLabel: "সংখ্যায়",
  eyebrow: "সংখ্যায়",
  headingLine1: "যে সংখ্যার প্রমাণ",
  headingLine2: "আপনি আমাদের কাছে চাইতে পারেন।",
  stats: {
    /* `hi` stays undefined, as on the Hindi page: the small Devanagari gloss is only for a
       Hindi reader on the English page. */
    matched: {
      label: "যে সংখ্যা dealer-এর নিজের খাতার সঙ্গে মিলেছে",
      hi: undefined,
      note: "dealer-দের নিজের record-এর সঙ্গে মেলানো 557টির মধ্যে। যেগুলো মেলে না, সেগুলোও আমরা আপনাকে দেখাই।",
    },
    items: {
      label: "সময় ধরে নজরে রাখা compliance-এর কাজ",
      hi: undefined,
      note: "প্রতিটি outlet-এ, ফিরে ফিরে আসা 9টি আলাদা চক্র ধরে, প্রতিদিনের কাজ থেকে দুই বছরে একবারের কাজ পর্যন্ত",
    },
    cycles: {
      label: "নজরে রাখা, ফিরে ফিরে আসা চক্র",
      hi: undefined,
      note: "প্রতিদিনের একটি যাচাই থেকে দুই বছরে একবার ঘুরে আসা licence পর্যন্ত",
    },
    languages: {
      label: "ভাষা, সব জায়গায়",
      hi: undefined,
      note: "প্রতিটি screen, প্রতিটি report আর প্রতিটি training video, হিন্দি ও ইংরেজিতে",
    },
  },
};
