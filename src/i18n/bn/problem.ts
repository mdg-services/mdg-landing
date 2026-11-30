import type { problem as EN } from "../en/problem";

export const problem: typeof EN = {
  sectionAria: "যে সমস্যা আমরা মেটাই",
  eyebrow: "সমস্যা",
  headingLead: "নয়টি portal। কয়েক ডজন শেষ তারিখ।",
  headingAccent: "আপনি একা।",
  intro:
    "বেশিরভাগ dealer প্রতি সপ্তাহে কয়েক ঘণ্টা হারান এমন compliance-এর কাজে, যা তাঁদের কেউ শেখায়নি। আর একটি সময়সীমা ফসকালেই notice আসতে পারে। कवच এই পুরো বোঝাটাই নিজের কাঁধে নেয়।",

  aloneLabel: "একা আপনি",
  aloneBadge: "≈ 11 ঘণ্টা / সপ্তাহ",
  chaos: [
    "SDMS-এর subsidy entry-র শেষ তারিখ পেরিয়ে গেছে",
    "audit-এর জন্য density log পাওয়া যাচ্ছে না",
    "3 দিনে Fire NOC-র মেয়াদ শেষ",
    "Automation বন্ধ। Vendor কোথায়?",
  ],

  /* The gold कवच keeps its own span, so the label reads "Dealer's कवच-এর সঙ্গে". */
  withLabelBefore: "Dealer's ",
  withLabelAfter: "-এর সঙ্গে",
  withBadge: "ফসকেছে 0টি",
  handled: [
    "সকাল 11টার cut-off-এর আগেই SDMS-এ জমা হয়ে গেছে",
    "Log সারা বছর inspection-এর জন্য তৈরি থাকে",
    "Fire NOC 9 দিন আগেই renew করা হয়েছে",
    "22 মিনিটে Automation আবার online",
  ],
};
