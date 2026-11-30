import type { grievance as EN } from "../en/grievance";

/* The grievance page at /bn/grievance. Product and document names (Dealer
   Kavach, SAP) keep their own spelling. */
export const grievance: typeof EN = {
  pageTitle: "অভিযোগ জানান · MDG Services",

  backToHome: "Home-এ ফিরে যান",

  eyebrow: "অভিযোগ",
  eyebrowDeva: undefined,
  heading: "কোনো সমস্যা হয়েছে? আমাদের জানান।",
  intro:
    "আমাদের পরিষেবা, Dealer Kavach app, bill বা payment, আমাদের staff, অথবা আপনার তথ্য আমরা কীভাবে সামলাই, এসব নিয়ে কোনো সমস্যা হলে জানান। কী হয়েছে লিখুন। আমাদের টিমের একজন বিষয়টি দেখবেন এবং আপনাকে জানাবেন।",
  metaDescription:
    "আমাদের পরিষেবা, Dealer Kavach app, bill, staff বা আপনার তথ্য সামলানো নিয়ে সমস্যা জানান। আমাদের টিমের কেউ বিষয়টি দেখে উত্তর দেবেন।",
  callLead: "কারও সঙ্গে কথা বলতে চান?",
  callLink: "ফোন করুন",
  callEnd: "।",

  sectionAria: "অভিযোগের ফর্ম",
  formAria: "অভিযোগ জানান",
  requiredLead: "যে ঘরগুলোয়",
  requiredTail: "চিহ্ন আছে, সেগুলো অবশ্যই দিতে হবে।",

  fields: {
    name: { label: "আপনার নাম", placeholder: "রমেশ কুমার" },
    mobile: { label: "আপনার মোবাইল", placeholder: "আপনার মোবাইল নম্বর" },
    email: {
      label: "আপনার email",
      placeholder: "আপনার email লিখুন",
      hint: "আপনার অভিযোগের নম্বর এই ঠিকানায় পাঠানো হবে।",
    },
    outlet: {
      label: "Pump-এর নাম বা SAP Code",
      placeholder: "Sai Petroleums, Aligarh",
      hint: "যদি আপনি pump চালান।",
    },
    message: {
      label: "কী হয়েছে",
      placeholder:
        "কী সমস্যা হয়েছে আর কবে, আমাদের লিখে জানান। যত বিস্তারিত লিখবেন, আমাদের পক্ষে সাহায্য করা তত সহজ হবে।",
    },
  },

  categoryLegend: "বিষয় কী",
  categories: {
    service: "আমাদের পরিষেবা",
    app: "Dealer Kavach app",
    billing: "Bill বা payment",
    staff: "আমাদের staff",
    privacy: "গোপনীয়তা বা আপনার তথ্য",
    other: "অন্য কিছু",
  },

  messageCount: "{n} / {max}",
  messageShort: "আর একটু লিখুন, অন্তত 10 অক্ষর।",

  errorGeneric: "আপনার অভিযোগ পাঠানো যায়নি। আবার চেষ্টা করুন।",
  errorBusy: "এখনই আপনার কাছ থেকে আরেকটি অভিযোগ নিতে পারছি না। পরে আবার চেষ্টা করুন।",
  errorCallLink: "অথবা এখনই ফোন করুন",
  errorEnd: "।",
  errorField: {
    email: "email ঠিকানাটি ঠিক মনে হচ্ছে না। আর একবার দেখে নিন।",
    mobile: "মোবাইল নম্বরটি ঠিক মনে হচ্ছে না। আর একবার দেখে নিন।",
    message: "“কী হয়েছে” ঘরে যা লিখেছেন, আর একবার দেখে নিন।",
  },

  privacy: "আপনার তথ্য আমরা শুধু এই বিষয়টি দেখতে আর আপনাকে উত্তর দিতে ব্যবহার করি।",
  submit: "অভিযোগ পাঠান",
  submitting: "পাঠানো হচ্ছে…",

  success: {
    badge: "অভিযোগ পাওয়া গেছে",
    heading: "ধন্যবাদ। আপনার অভিযোগ আমরা পেয়েছি।",
    numberLabel: "আপনার অভিযোগের নম্বর",
    emailed:
      "{email} ঠিকানায় আপনার অভিযোগের নম্বর email করে পাঠানো হয়েছে। দেখতে না পেলে spam folder দেখুন।",
    notEmailed: "এই নম্বরটি লিখে রাখুন। {email} ঠিকানায় কোনো email না পৌঁছলে, শুধু এই নম্বরটিই আপনার দরকার হবে।",
    keep: "এ নিয়ে যখনই ফোন করবেন বা লিখবেন, আমাদের এই নম্বরটি জানাবেন।",
    bodyLead: "আমাদের টিমের একজন বিষয়টি দেখবেন এবং আপনাকে জানাবেন। অপেক্ষা করতে পারছেন না?",
    callLink: "সরাসরি ফোন করুন",
    bodyEnd: "।",
  },
};
