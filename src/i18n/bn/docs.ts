import type { docs as EN } from "../en/docs";

/* The words every company page shares. The company name, the CIN and the address stay in
   Latin script: that is how they are on the company's papers. */
export const docs: typeof EN = {
  backToHome: "Home-এ ফিরে যান",
  updatedLabel: "শেষ update",
  legalLine: "MDG Services, **{legalName}**-এর একটি brand · CIN {cin}",
  onThisPage: "এই পেজে",
  questions:
    "এই পেজ নিয়ে কোনো প্রশ্ন? [{email}](mailto:{email}) ঠিকানায় লিখুন অথবা [{tollFree}]({tollFreeHref}) নম্বরে ফোন করুন, {hours}।",
  /* The same notice the enrolment page puts on its agreement. */
  bindingNotice: "এই বাংলা অনুবাদ শুধু আপনার সুবিধার জন্য। আইনত ইংরেজি লেখাটিই মান্য হবে।",
  readEnglish: "ইংরেজি মূল পড়ুন",
};
