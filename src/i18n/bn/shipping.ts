import { p, steps, table, ul } from "../doc";
import type { shipping as EN } from "../en/shipping";

export const shipping: typeof EN = {
  pageTitle: "Shipping ও delivery · MDG Services",
  metaDescription:
    "Dealer's Kavach আর Khata Kavach online software। কিছু পাঠানো হয় না, delivery-র কোনো খরচও নেই। আপনার outlet চালু হওয়া মাত্রই ব্যবহার শুরু হয়।",
  eyebrow: "Shipping ও delivery",
  eyebrowDeva: undefined,
  heading: "পাঠানোর কিছু নেই। ব্যবহার শুরু হয় online-এ।",
  intro:
    "Dealer's Kavach আর Khata Kavach online software। হাতে পাওয়ার মতো কোনো জিনিস নেই, courier নেই, delivery-র কোনো খরচও নেই।",
  updated: "23 অক্টোবর 2026",
  legal: true,
  sections: [
    {
      id: "access",
      heading: "ব্যবহার কবে শুরু হয়",
      blocks: [
        table(
          ["App", "কবে ব্যবহার শুরু করতে পারবেন", "Delivery-র খরচ"],
          [
            [
              "Dealer's Kavach",
              "লিখিতভাবে ব্যবস্থাটি ঠিক হওয়ার সাত দিনের মধ্যে আপনার outlet চালু করে দেওয়া হয়।",
              "কিছু নেই",
            ],
            [
              "Khata Kavach",
              "সঙ্গে সঙ্গে: Khata Kavach Pump app-এ প্রায় এক মিনিটে আপনার pump চালু করুন, তারপর WhatsApp দিয়ে আপনার transporter-দের যোগ করুন।",
              "কিছু নেই",
            ],
          ],
        ),
      ],
    },
    {
      id: "steps",
      heading: "কী হয়",
      blocks: [
        steps([
          ["আপনি register করেন", "এই website-এ বা app-এ আপনার outlet register করুন, হিন্দি বা ইংরেজিতে।"],
          [
            "আমরা চালু করে দিই",
            "Dealer's Kavach-এ আমরা আপনার outlet চালু করি, আর পরেরটি শুরু করার আগে সেটা যাচাই করে নিই। Khata Kavach চালু করতে আমাদের তরফে কিছু লাগে না।",
          ],
          [
            "আপনি ব্যবহার শুরু করেন",
            "আপনার ফোনে বা web browser-এ sign in করুন। প্রথম মাস পছন্দ না হলে সেই মাসের payment ফেরত পাবেন।",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "জেনে রাখুন",
      blocks: [
        ul([
          "ভারতের যে কোনো জায়গায়, যেখানে internet আছে।",
          "delivery, courier বা handling-এর কোনো খরচ নেই। একমাত্র খরচ subscription-এর দাম, যা [দাম](route:/pricing) পেজে আছে।",
          "আমরা যখন বলেছিলাম তখন আপনার ব্যবহার শুরু না হলে, [{tollFree}]({tollFreeHref}) নম্বরে ফোন করুন বা [{email}](mailto:{email}) ঠিকানায় লিখুন, আমরা তা মিটিয়ে দেব।",
        ]),
        p(
          "অভিযোগ [অভিযোগের পেজে](route:/grievance) জানানো যায়। বাতিল করা আর টাকা ফেরতের কথা [টাকা ফেরত ও বাতিলের নীতিতে](route:/refund-policy) আছে।",
        ),
      ],
    },
  ],
};
