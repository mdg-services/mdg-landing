import type { docs as EN } from "../en/docs";

/* The words every company page shares. `{name}` and the other braces are facts
   filled in when the page renders. */
export const docs: typeof EN = {
  backToHome: "मुख्य पानावर परत",
  updatedLabel: "शेवटचा बदल",
  legalLine: "MDG Services हा **{legalName}** चा ब्रँड आहे · CIN {cin}",
  onThisPage: "या पानावर",
  questions:
    "या पानाबद्दल प्रश्न आहेत? [{email}](mailto:{email}) वर लिहा किंवा [{tollFree}]({tollFreeHref}) वर कॉल करा, {hours}.",
  bindingNotice: "हे मराठी भाषांतर केवळ आपल्या सोयीसाठी आहे. कायदेशीर बाबतीत इंग्रजी मजकूरच बंधनकारक आहे.",
  readEnglish: "इंग्रजी मूळ मजकूर वाचा",
};
