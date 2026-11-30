import type { docs as EN } from "../en/docs";

/* The words every company page shares. The company name and the CIN stay in Latin
   letters, as on the company's papers. */
export const docs: typeof EN = {
  backToHome: "ہوم پر واپس",
  updatedLabel: "آخری تبدیلی",
  legalLine: "MDG Services، **{legalName}** کا ایک برانڈ ہے · CIN {cin}",
  onThisPage: "اس صفحے پر",
  questions:
    "اس صفحے کے بارے میں کوئی سوال؟ [{email}](mailto:{email}) پر لکھیے یا [{tollFree}]({tollFreeHref}) پر فون کیجیے، {hours}۔",
  bindingNotice: "یہ اردو ترجمہ صرف آپ کی سہولت کے لیے ہے۔ قانونی طور پر انگریزی متن ہی مانا جائے گا۔",
  readEnglish: "انگریزی اصل پڑھیے",
};
