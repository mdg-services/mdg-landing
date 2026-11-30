import { cards, facts, p } from "../doc";
import type { contactUs as EN } from "../en/contactUs";

/* /bn/contact. The phone number, the hours and the email are the same as on the home page. */
export const contactUs: typeof EN = {
  pageTitle: "যোগাযোগ করুন · MDG Services",
  metaDescription:
    "Toll-free নম্বরে ফোন করুন, আমাদের লিখুন, অথবা আপনার নম্বর রেখে যান, আমরা ফিরতি ফোন করব। MDG Services, গুরুগ্রাম, হরিয়ানার VRUOOM PRIVATE LIMITED-এর brand।",
  eyebrow: "যোগাযোগ করুন",
  eyebrowDeva: undefined,
  heading: "একজন মানুষের সঙ্গে কথা বলুন।",
  intro:
    "আমাদের ফোন করুন, লিখুন, অথবা একটি নম্বর রেখে যান, আমরা ফিরতি ফোন করব। একজন আসল মানুষ উত্তর দেন, হিন্দি বা ইংরেজিতে।",
  updated: "23 অক্টোবর 2026",
  legal: false,
  sections: [
    {
      id: "ways",
      heading: "আমাদের কাছে পৌঁছনোর উপায়",
      blocks: [
        cards([
          {
            kicker: "ফোন, toll-free",
            title: "{tollFree}",
            body: "{hours} খোলা থাকে। ফোন করা বিনামূল্যে।",
            link: { label: "এখনই ফোন করুন", href: "{tollFreeHref}" },
          },
          {
            kicker: "আমাদের লিখুন",
            title: "{email}",
            body: "প্রশ্ন, billing আর payment-এর জন্য, আর যা কিছু আপনি লিখিতভাবে রাখতে চান তার জন্য। payment নিয়ে লিখলে রসিদ থেকে reference সঙ্গে দিন।",
            link: { label: "email পাঠান", href: "mailto:{email}" },
          },
          {
            kicker: "ফিরতি ফোন চান?",
            title: "আপনার নম্বর রেখে যান",
            body: "আপনার নাম আর মোবাইল নম্বর দিন, এক ঘণ্টার মধ্যে আমাদের টিমের একজন ফিরতি ফোন করেন, {hours}।",
            link: { label: "ফিরতি ফোন চান", href: "home:contact" },
          },
        ]),
      ],
    },
    {
      id: "office",
      heading: "Registered office",
      blocks: [
        facts([
          ["কোম্পানি", "{legalName}"],
          ["CIN", "{cin}"],
          ["Brand", "MDG Services, {site}-এ"],
          ["ঠিকানা", "{office}"],
          ["ফোন", "[{tollFree}]({tollFreeHref}), toll-free"],
          ["সময়", "{hours}"],
          ["Email", "[{email}](mailto:{email})"],
        ]),
        p(
          "আমাদের পরিষেবা online আর ফোনে দেওয়া হয়। সময়ের পরে যা কিছু আসে, তা পরদিন সকালে সবার আগে দেখা হয়।",
        ),
      ],
    },
    {
      id: "grievance",
      heading: "কিছু একটা সমস্যা হয়েছে?",
      blocks: [
        p(
          "আমাদের পরিষেবা, app, billing, staff বা আপনার তথ্য আমরা যেভাবে সামলাই, তাতে আপনি খুশি না হলে [অভিযোগের পেজে](route:/grievance) জানান। আপনি সঙ্গে সঙ্গে একটি অভিযোগের নম্বর পান, আর আমাদের টিমের একজন তা দেখে উত্তর দেন।",
        ),
      ],
    },
  ],
};
