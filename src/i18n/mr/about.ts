import { cards, facts, note, p } from "../doc";
import type { about as EN } from "../en/about";

/* /mr/about. The company's name, CIN and address stay as they are on the
   company's papers. The apps are described as they are: Hindi and English. */
export const about: typeof EN = {
  pageTitle: "आमच्याबद्दल · MDG Services",
  metaDescription:
    "MDG Services हा गुरुग्राम, भारत येथील VRUOOM PRIVATE LIMITED कंपनीचा ब्रँड आहे. आम्ही petrol pump dealer साठी Dealer's Kavach आणि transporter ना उधारीवर इंधन देणाऱ्या pump साठी Khata Kavach बनवतो.",
  eyebrow: "आमच्याबद्दल",
  eyebrowDeva: undefined,
  heading: "भारतातील petrol pump चालवणाऱ्या लोकांसाठी सॉफ्टवेअर.",
  intro:
    "MDG Services हा गुरुग्राम, हरियाणा येथील private limited कंपनी {legalName} चा ब्रँड आहे. आम्ही हिंदी आणि इंग्रजीत दोन app बनवतो: petrol pump dealer साठी Dealer's Kavach, आणि आपल्या transporter ना उधारीवर इंधन देणाऱ्या pump साठी Khata Kavach.",
  updated: "23 ऑक्टोबर 2026",
  legal: false,
  sections: [
    {
      id: "company",
      heading: "कंपनी",
      blocks: [
        p("हे सर्व सार्वजनिक नोंदीत आहे आणि तपासता येते."),
        facts([
          ["नोंदणीकृत नाव", "{legalName}"],
          ["CIN", "{cin}"],
          ["स्थापना", "13 ऑक्टोबर 2021"],
          ["रजिस्ट्रार", "RoC दिल्ली"],
          ["नोंदणीकृत कार्यालय", "{office}"],
          ["ब्रँड", "MDG Services, {site} वर"],
          ["Email", "[{email}](mailto:{email})"],
          ["फोन", "[{tollFree}]({tollFreeHref}), toll-free, {hours}"],
        ]),
      ],
    },
    {
      id: "apps",
      heading: "आम्ही काय बनवतो",
      blocks: [
        cards([
          {
            kicker: "petrol pump dealer साठी",
            title: "Dealer's Kavach",
            body: "dealer ला तेल कंपनीला आणि प्राधिकरणांना द्यावे लागणारे filing, नूतनीकरण, inspection आणि रोजचे report, वेळेवर एकाच app मध्ये सांभाळले जातात, आणि काही अडल्यास फोन करायला एक माणूस असतो.",
            link: { label: "किंमत पाहा", href: "route:/pricing" },
          },
          {
            kicker: "उधारीवर इंधन देणाऱ्या pump साठी",
            title: "Khata Kavach",
            body: "pump आणि त्याचे transporter यांच्यासाठी एकच सामायिक खातेवही. दोन्ही बाजूंना इंधन भरल्याची प्रत्येक नोंद दिसते, आणि pump क्रमांक असलेली बिले बनवतो. त्यात फक्त नोंदी ठेवल्या जातात: कर्ज कधीही दिले जात नाही, आणि पैसे कधीही स्वतःकडे ठेवले किंवा हलवले जात नाहीत.",
            link: { label: "Khata Kavach बद्दल", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "independent",
      heading: "तेल कंपन्यांपासून स्वतंत्र",
      blocks: [
        note(
          "MDG Services हा IndianOil, BPCL किंवा HPCL यांचा भाग नाही, आणि त्यांपैकी कोणीही आमचे समर्थन करत नाही. आम्ही कोणत्या dealer ना सेवा देतो हे सांगण्यासाठीच त्यांची नावे या site वर वापरली आहेत.",
        ),
      ],
    },
    {
      id: "reach",
      heading: "आमच्याशी बोला",
      blocks: [
        p(
          "फोन एक माणूस उचलतो, हिंदी किंवा इंग्रजीत. तपशील [संपर्क](route:/contact) पानावर आहेत, आणि तक्रार [तक्रार पानावर](route:/grievance) नोंदवता येते.",
        ),
      ],
    },
  ],
};
