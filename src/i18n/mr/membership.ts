import type { membership as EN } from "../en/membership";

/* The pricing band. The phone number, the "Get started" link target and the
   four tile numerals live in the component or in `src/data/content.ts`. */
export const membership: typeof EN = {
  badge: "subscription सुरू · नवीन dealer चे स्वागत",

  headingLead: "फक्त तेवढेच पैसे भरा, जेवढे",
  headingAccent: "आपल्या pump ला हवे.",

  intro:
    "दरमहा एकच subscription, आपण सुरू केलेल्या module नुसार, आणि किंमत सुरू करण्याआधी लेखी ठरलेली.",

  ctaPrimary: "सुरू करा",
  ctaSecondary: "बोलण्यासाठी कॉल करा",
  pricesLink: "किंमत आणि भरण्याची पद्धत पाहा",

  promises: [
    {
      title: "हवे तेवढेच",
      body: "आपल्या pump ला जे module हवेत, तेच आपण सुरू करता. आपले subscription प्रत्यक्ष वापरल्या जाणाऱ्या गोष्टींसाठीच असते.",
    },
    {
      title: "ठरलेली किंमत",
      body: "आम्ही सुरू करण्याआधी किंमत लिहून ठरते. अचानक लागणारी फी नाही, वर्षाच्या मध्यात दरवाढ नाही.",
    },
    {
      title: "नीट तपासलेले",
      body: "प्रत्येक outlet नीट सुरू करून तपासले जाते, मगच पुढचे सुरू होते.",
    },
    {
      title: "लगेच फरक",
      body: "सात दिवसांच्या आत onboarding. पहिल्याच चक्रात फरक जाणवतो.",
    },
  ],
};
