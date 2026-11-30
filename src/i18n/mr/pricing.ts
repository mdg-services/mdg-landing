import { cards, p, steps, table, ul } from "../doc";
import type { pricing as EN } from "../en/pricing";

/* /mr/pricing. The figures are the same as on the English page; both come from
   PRICING (data/content.ts). The English text is the binding one. */
export const pricing: typeof EN = {
  pageTitle: "किंमत · MDG Services",
  metaDescription:
    "Dealer's Kavach ची किंमत दरमहा {standard} + {gstPercent} GST, आणि समाधानी नसल्यास पहिल्या महिन्याचे पैसे परत. किंमत रुपयांत, भरणा Razorpay च्या मार्फत ऑनलाइन: UPI, card, netbanking किंवा wallet ने.",
  eyebrow: "किंमत",
  eyebrowDeva: undefined,
  heading: "सोपी मासिक किंमत, रुपयांत.",
  intro:
    "Dealer's Kavach हे मासिक subscription आहे, आणि पहिला महिना आपल्याला योग्य वाटला नाही तर त्या महिन्याचे पैसे परत मिळतात. किंमत भारतीय रुपयांत आहे, त्यावर GST लागतो, आणि आम्ही जे ठरवतो ते आपण सुरू करण्यापूर्वी लिहून दिले जाते.",
  updated: "26 नोव्हेंबर 2026",
  legal: true,
  sections: [
    {
      id: "plans",
      heading: "Plan",
      blocks: [
        cards([
          {
            kicker: "Dealer's Kavach",
            title: "Standard सेवा",
            price: "{standard}",
            priceNote: "दरमहा, + {gstPercent} GST (एकूण {standardTotal})",
            body: "एका outlet साठी नऊ standard सेवा. पहिल्या महिन्याबद्दल समाधानी नसल्यास त्या महिन्याचे पैसे परत मिळतात.",
            items: [
              "SDMS, MDG आणि inspection compliance",
              "कागदपत्रे आणि नूतनीकरण यांच्या आठवणी",
              "Automation, web portal आणि XTRA मोहिमेसाठी मदत",
              "DOD आणि stock ची कामे वेळेवर",
              "Prepare Pro Manager",
            ],
          },
          {
            kicker: "Dealer's Kavach",
            title: "सर्व काही, premium सेवांसह",
            price: "सुमारे {everythingAround}",
            priceNote: "दरमहा, + GST, कामानुसार किंमत सांगितली जाते",
            body: "Standard सेवा आणि चार premium सेवा. आपल्या outlet साठीची नेमकी किंमत सुरू करण्यापूर्वी लेखी ठरवली जाते.",
            items: ["सुरक्षेसाठी जलद प्रतिसाद", "डिजिटल भरण्याचा ताळमेळ", "खात्यासंबंधी मदत", "सायबर सुरक्षा"],
          },
          {
            kicker: "Khata Kavach",
            title: "नवीन असेपर्यंत मोफत",
            price: "₹0",
            priceNote: "दरमहा, Khata Kavach नवीन असेपर्यंत",
            body: "app मधून नोंदणी करा आणि कोणतेही पैसे न देता वापरा. हे कधी बदलले तर, काहीही आकारण्याच्या खूप आधी आम्ही आपल्याला कळवू.",
            link: { label: "Khata Kavach बद्दल", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "new-pump",
      heading: "Kavach Shuruaat, pump सुरू करण्याचा विचार करणाऱ्यांसाठी",
      blocks: [
        cards([
          {
            kicker: "Dealer Kavach app मध्ये",
            title: "Kavach Shuruaat",
            price: "{newPumpPrice}",
            priceNote: "दरमहा, + {newPumpGstPercent} GST (एकूण {newPumpTotal})",
            body: "petrol pump उघडण्याबद्दल आणि चालवण्याबद्दलच्या आपल्या प्रश्नांची उत्तरे, अधिकृत नियमपुस्तकांमधून. WhatsApp किंवा SMS वरील link वरून autopay ने भरणा केला जातो; पहिला भरणा झाल्यावर सुरुवात होते.",
            items: [
              "कधीही रद्द करा; आपण भरलेल्या महिन्याच्या अखेरपर्यंत वापर सुरू राहतो",
              "सुरू झालेल्या महिन्याचे पैसे परत केले जात नाहीत (पहिल्या महिन्याचे पैसे परत देण्याची सोय फक्त Dealer's Kavach साठी आहे)",
              "आपला pump सुरू झाल्यावर आणि आपण Dealer's Kavach वर गेल्यावर ते आपोआप थांबते",
              "सर्वसाधारण मार्गदर्शन, कायदेशीर सल्ला नाही; त्यातून dealership मिळत नाही",
            ],
            link: { label: "Kavach Shuruaat बद्दल", href: "route:/new-pump" },
          },
        ]),
      ],
    },
    {
      id: "example",
      heading: "आपण महिन्याला किती भरता",
      blocks: [
        p("एका outlet च्या standard सेवांसाठी:"),
        table(
          ["एका outlet साठी, एका महिन्यात", "रक्कम"],
          [
            ["Dealer's Kavach, standard सेवा", "{standard}"],
            ["{gstPercent} दराने GST", "{gst}"],
            ["**आपण भरता**", "**{standardTotal}**"],
          ],
        ),
        p(
          "आपण पहिल्या महिन्यासाठी {standardTotal} भरता. त्याबद्दल आपण कोणत्याही कारणाने समाधानी नसल्यास, त्या महिन्याच्या अखेरपर्यंत आम्हाला कळवा, आणि आम्ही पूर्ण {standardTotal} परत करू. हे प्रत्येक dealer साठी फक्त एकदा, फक्त पहिल्या महिन्यासाठी आहे.",
        ),
      ],
    },
    {
      id: "pay",
      heading: "आपण कसे भरता",
      blocks: [
        steps([
          [
            "आपल्याला भरणा link मिळते",
            "ती SMS, email किंवा WhatsApp वर येते, त्यात रक्कम आणि ती कशासाठी आहे ते असते. आपण browser मध्ये आपल्या खात्यातूनही भरू शकता.",
          ],
          [
            "आपल्याला आवडेल तसे भरा",
            "UPI, debit किंवा credit card, netbanking किंवा wallet, Razorpay च्या सुरक्षित पानावर. आपला card number, UPI PIN किंवा बँक login आम्ही कधीही पाहत नाही आणि ठेवतही नाही.",
          ],
          [
            "आपली पावती मिळवा",
            "Razorpay आम्हाला भरणा झाल्याचे कळवते, आणि आपल्याला त्या रकमेची पुष्टी आणि GST invoice मिळते.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "हे जाणून घ्या",
      blocks: [
        ul([
          "सर्व किंमती भारतीय रुपयांत (INR) आहेत. त्यावर {gstPercent} GST लागतो.",
          "Dealer's Kavach चा पहिला महिना कोणत्याही कारणाने समाधानकारक वाटला नाही? त्या महिन्याच्या अखेरपर्यंत आम्हाला कळवा, आणि आम्ही तो महिना GST सह पूर्ण परत करू. प्रत्येक dealer साठी फक्त एकदा, फक्त पहिला महिना.",
          "किंमत आपण सुरू करण्यापूर्वी लिहून दिली जाते आणि जे ठरले आहे त्याच्या मध्येच वाढत नाही. अचानक लागणारे कोणतेही शुल्क नाही.",
          "आपण कधीही रद्द करू शकता. Kavach Shuruaat मध्ये पहिल्या महिन्याचे पैसे परत मिळण्याची सोय नाही, आणि सुरू झालेल्या महिन्याचे पैसे परत केले जात नाहीत. पैसे परत मागण्याची प्रत्येक विनंती आमची टीम हाताळते; पाहा [परतावा आणि रद्द करण्याचे धोरण](route:/refund-policy).",
          "Subscription म्हणजे ऑनलाइन दिले जाणारे सॉफ्टवेअर. पाठवण्यासारखी कोणतीही वस्तू नाही; पाहा [Shipping आणि delivery](route:/shipping).",
          "आमच्या [अटी व शर्ती](route:/terms) प्रत्येक subscription ला लागू होतात.",
        ]),
      ],
    },
  ],
};
