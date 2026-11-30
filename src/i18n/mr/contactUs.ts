import { cards, facts, p } from "../doc";
import type { contactUs as EN } from "../en/contactUs";

/* /mr/contact. The phone number, hours and email are the same as on the home page. */
export const contactUs: typeof EN = {
  pageTitle: "संपर्क · MDG Services",
  metaDescription:
    "toll-free number वर कॉल करा, आम्हाला लिहा, किंवा आपला mobile number द्या आणि आम्ही आपल्याला परत कॉल करू. MDG Services हा गुरुग्राम, हरियाणा येथील VRUOOM PRIVATE LIMITED चा ब्रँड आहे.",
  eyebrow: "संपर्क",
  eyebrowDeva: undefined,
  heading: "एका माणसाशी बोला.",
  intro:
    "आम्हाला कॉल करा, लिहा, किंवा आपला mobile number द्या आणि आम्ही आपल्याला परत कॉल करू. हिंदी किंवा इंग्रजीत खराखुरा माणूस उत्तर देतो.",
  updated: "23 ऑक्टोबर 2026",
  legal: false,
  sections: [
    {
      id: "ways",
      heading: "आमच्याशी संपर्क साधण्याचे मार्ग",
      blocks: [
        cards([
          {
            kicker: "कॉल, toll-free",
            title: "{tollFree}",
            body: "आमची लाइन {hours} सुरू असते. कॉल मोफत आहे.",
            link: { label: "आता कॉल करा", href: "{tollFreeHref}" },
          },
          {
            kicker: "आम्हाला लिहा",
            title: "{email}",
            body: "प्रश्न, बिलिंग आणि भरणा, तसेच जे काही आपल्याला लेखी हवे असेल त्यासाठी. भरण्याबद्दल लिहिताना पावतीवरील संदर्भ क्रमांक द्या.",
            link: { label: "email पाठवा", href: "mailto:{email}" },
          },
          {
            kicker: "परत कॉल हवा आहे?",
            title: "आपला mobile number द्या",
            body: "आपले नाव आणि mobile number द्या, आणि आमच्या टीममधील एक सदस्य तासाभरात आपल्याला परत कॉल करतो, {hours}.",
            link: { label: "परत कॉल मागवा", href: "home:contact" },
          },
        ]),
      ],
    },
    {
      id: "office",
      heading: "नोंदणीकृत कार्यालय",
      blocks: [
        facts([
          ["कंपनी", "{legalName}"],
          ["CIN", "{cin}"],
          ["ब्रँड", "MDG Services, {site} वर"],
          ["पत्ता", "{office}"],
          ["फोन", "[{tollFree}]({tollFreeHref}), toll-free"],
          ["कामाची वेळ", "{hours}"],
          ["Email", "[{email}](mailto:{email})"],
        ]),
        p(
          "आमची सेवा ऑनलाइन आणि फोनवर दिली जाते. कामाच्या वेळेनंतर आलेला कोणताही संदेश दुसऱ्या दिवशी सकाळी सर्वप्रथम पाहिला जातो.",
        ),
      ],
    },
    {
      id: "grievance",
      heading: "काही चुकले आहे का?",
      blocks: [
        p(
          "आपण आमची सेवा, app, बिलिंग, आमचे कर्मचारी किंवा आम्ही आपली माहिती कशी हाताळतो याबद्दल समाधानी नसल्यास, [तक्रार पानावर](route:/grievance) नोंदवा. आपल्याला लगेच तक्रार क्रमांक दिला जातो, आणि आमच्या टीममधील एक व्यक्ती ती तपासून आपल्याला उत्तर देते.",
        ),
      ],
    },
  ],
};
