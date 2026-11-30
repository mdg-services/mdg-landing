import { cards, p, steps, table, ul } from "../doc";
import type { pricing as EN } from "../en/pricing";

/* /bn/pricing. The figures are the same as the English page; both come from PRICING (data/content.ts). */
export const pricing: typeof EN = {
  pageTitle: "দাম · MDG Services",
  metaDescription:
    "Dealer's Kavach-এর দাম মাসে {standard} আর তার সঙ্গে {gstPercent} GST; প্রথম মাস পছন্দ না হলে সেই মাসের টাকা ফেরত। দাম টাকায়, আর online-এ Razorpay দিয়ে UPI, card, netbanking বা wallet দিয়ে মেটানো যায়।",
  eyebrow: "দাম",
  eyebrowDeva: undefined,
  heading: "সহজ মাসিক দাম, টাকায়।",
  intro:
    "Dealer's Kavach একটি মাসিক subscription, আর প্রথম মাস আপনার পছন্দ না হলে সেই মাসের payment ফেরত পাবেন। দাম ভারতীয় টাকায়, তার সঙ্গে GST যোগ হয়, আর আমরা যা ঠিক করি তা শুরুর আগেই লিখে রাখা হয়।",
  updated: "26 নভেম্বর 2026",
  legal: true,
  sections: [
    {
      id: "plans",
      heading: "Plan",
      blocks: [
        cards([
          {
            kicker: "Dealer's Kavach",
            title: "Standard পরিষেবা",
            price: "{standard}",
            priceNote: "মাসে, সঙ্গে {gstPercent} GST (সব মিলিয়ে {standardTotal})",
            body: "একটি outlet-এর জন্য নয়টি standard পরিষেবা। প্রথম মাস পছন্দ না হলে সেই মাসের payment ফেরত পাবেন।",
            items: [
              "SDMS, MDG ও inspection compliance",
              "কাগজপত্র আর renewal-এর reminder",
              "automation, web portal আর XTRA campaign support",
              "DOD ও stock ঠিক সময়ে",
              "Prepare Pro Manager",
            ],
          },
          {
            kicker: "Dealer's Kavach",
            title: "সবকিছু, premium পরিষেবা-সহ",
            price: "প্রায় {everythingAround}",
            priceNote: "মাসে, সঙ্গে GST, কাজ অনুযায়ী ঠিক হয়",
            body: "Standard পরিষেবার সঙ্গে চারটি premium পরিষেবা। আপনার outlet-এর ঠিক অঙ্কটা শুরুর আগে লিখিতভাবে ঠিক করা হয়।",
            items: ["নিরাপত্তার জন্য দ্রুত সাড়া", "Digital payment-এর হিসেব মেলানো", "Account support", "Cyber security"],
          },
          {
            kicker: "Khata Kavach",
            title: "নতুন থাকা পর্যন্ত বিনামূল্যে",
            price: "₹0",
            priceNote: "মাসে, যতদিন Khata Kavach নতুন",
            body: "app থেকে যুক্ত হয়ে বিনা খরচে ব্যবহার করুন। কখনও এটা বদলালে, কোনো টাকা নেওয়ার অনেক আগেই আমরা আপনাকে জানিয়ে দেব।",
            link: { label: "Khata Kavach সম্পর্কে", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "new-pump",
      heading: "Kavach Shuruaat, যাঁরা pump খোলার পরিকল্পনা করছেন তাঁদের জন্য",
      blocks: [
        cards([
          {
            kicker: "Dealer Kavach app-এ",
            title: "Kavach Shuruaat",
            price: "{newPumpPrice}",
            priceNote: "মাসে, সঙ্গে {newPumpGstPercent} GST (সব মিলিয়ে {newPumpTotal})",
            body: "petrol pump খোলা আর চালানো নিয়ে আপনার প্রশ্নের উত্তর, official নিয়মের বই থেকে। WhatsApp বা SMS-এর link থেকে autopay-এ টাকা দেওয়া হয়; প্রথম payment হলেই শুরু।",
            items: [
              "যে কোনো সময় বাতিল করা যায়; যে মাসের টাকা দিয়েছেন তার শেষ পর্যন্ত ব্যবহার করা যায়",
              "যে মাস শুরু হয়ে গেছে তার টাকা ফেরত হয় না (প্রথম মাসের টাকা ফেরত শুধু Dealer's Kavach-এর জন্য)",
              "আপনার pump খুললে এবং আপনি Dealer's Kavach-এ গেলে এটা নিজে থেকেই বন্ধ হয়ে যায়",
              "সাধারণ দিকনির্দেশ, আইনি পরামর্শ নয়; এর মাধ্যমে dealership পাওয়া যায় না",
            ],
            link: { label: "Kavach Shuruaat সম্পর্কে", href: "route:/new-pump" },
          },
        ]),
      ],
    },
    {
      id: "example",
      heading: "এক মাসে আপনি কত দেবেন",
      blocks: [
        p("একটি outlet-এর standard পরিষেবার জন্য:"),
        table(
          ["একটি outlet, এক মাসে", "টাকার অঙ্ক"],
          [
            ["Dealer's Kavach, standard পরিষেবা", "{standard}"],
            ["{gstPercent} GST", "{gst}"],
            ["**আপনি দেবেন**", "**{standardTotal}**"],
          ],
        ),
        p(
          "প্রথম মাসের জন্য আপনি {standardTotal} দেবেন। যে কোনো কারণে পছন্দ না হলে সেই মাস শেষ হওয়ার মধ্যে আমাদের জানান, আমরা পুরো {standardTotal} ফেরত দেব। এটা প্রতিটি dealer-এর জন্য শুধু একবার, শুধু প্রথম মাসের ক্ষেত্রে।",
        ),
      ],
    },
    {
      id: "pay",
      heading: "কীভাবে টাকা দেবেন",
      blocks: [
        steps([
          [
            "আপনি একটি payment link পান",
            "SMS, email বা WhatsApp-এ তা আসে, সঙ্গে থাকে টাকার অঙ্ক আর কীসের জন্য। web browser-এ আপনার account থেকেও টাকা দিতে পারেন।",
          ],
          [
            "যেভাবে সুবিধা সেভাবে টাকা দিন",
            "Razorpay-এর নিরাপদ পেজে UPI, debit বা credit card, netbanking কিংবা wallet দিয়ে। আপনার card নম্বর, UPI PIN বা ব্যাংকের login আমরা কখনও দেখি না, রাখিও না।",
          ],
          [
            "রসিদ পান",
            "Razorpay আমাদের payment-এর খবর নিশ্চিত করে, আর আপনি payment-এর নিশ্চিতি এবং ওই টাকার GST invoice পান।",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "জেনে রাখুন",
      blocks: [
        ul([
          "সব দাম ভারতীয় টাকায় (INR)। তার ওপর {gstPercent} GST যোগ হয়।",
          "Dealer's Kavach-এর প্রথম মাস যে কোনো কারণে পছন্দ হয়নি? সেই মাস শেষ হওয়ার মধ্যে আমাদের জানান, আমরা GST মিলিয়ে সেই মাসের পুরো টাকা ফেরত দেব। প্রতিটি dealer-এর জন্য একবার, শুধু প্রথম মাস।",
          "শুরুর আগেই দাম লিখে রাখা হয়, আর আমরা যা ঠিক করেছি তার মাঝপথে দাম বাড়ে না। হঠাৎ কোনো ফি নেই।",
          "আপনি যে কোনো সময় বাতিল করতে পারেন। Kavach Shuruaat-এ প্রথম মাসের টাকা ফেরত নেই, আর যে মাস শুরু হয়ে গেছে তার টাকা ফেরত হয় না। টাকা ফেরতের প্রতিটি request আমাদের টিম দেখে; [টাকা ফেরত ও বাতিলের নীতি](route:/refund-policy) দেখুন।",
          "subscription মানে online-এ পাওয়া software। পাঠানোর মতো কিছু নেই; [Shipping ও delivery](route:/shipping) দেখুন।",
          "প্রতিটি subscription-এর ক্ষেত্রে আমাদের [নিয়ম ও শর্ত](route:/terms) প্রযোজ্য।",
        ]),
      ],
    },
  ],
};
