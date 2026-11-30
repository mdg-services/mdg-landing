import type { docs as EN } from "../en/docs";

/* The words every company page shares. The company name, the CIN and the
   e-mail address stay as they are on the company's papers. */
export const docs: typeof EN = {
  backToHome: "મુખ્ય પાના પર પાછા",
  updatedLabel: "છેલ્લો ફેરફાર",
  legalLine: "MDG Services, **{legalName}** ની brand છે · CIN {cin}",
  onThisPage: "આ પાનામાં",
  questions:
    "આ પાના વિશે કોઈ સવાલ? [{email}](mailto:{email}) પર લખો અથવા [{tollFree}]({tollFreeHref}) પર ફોન કરો, {hours}.",
  bindingNotice: "આ ગુજરાતી અનુવાદ ફક્ત તમારી સગવડ માટે છે. કાયદાની રીતે અંગ્રેજી લખાણ જ માન્ય રહેશે.",
  readEnglish: "અંગ્રેજી મૂળ વાંચો",
};
