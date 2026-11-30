import { p, steps, table, ul } from "../doc";
import type { shipping as EN } from "../en/shipping";

/* /mr/shipping. A translation of the English page. The English text is the
   binding one, and the page says so through docs.bindingNotice. */
export const shipping: typeof EN = {
  pageTitle: "Shipping आणि delivery · MDG Services",
  metaDescription:
    "Dealer's Kavach आणि Khata Kavach हे ऑनलाइन सॉफ्टवेअर आहे. काहीही पाठवले जात नाही आणि delivery चे कोणतेही शुल्क नाही. आपला outlet सेट अप झाल्यावर वापर सुरू होतो.",
  eyebrow: "Shipping आणि delivery",
  eyebrowDeva: undefined,
  heading: "पाठवण्यासारखे काही नाही. वापर ऑनलाइन सुरू होतो.",
  intro:
    "Dealer's Kavach आणि Khata Kavach हे ऑनलाइन सॉफ्टवेअर आहे. कोणतीही प्रत्यक्ष वस्तू, कुरिअर किंवा delivery चे शुल्क नाही.",
  updated: "23 ऑक्टोबर 2026",
  legal: true,
  sections: [
    {
      id: "access",
      heading: "वापर कसा सुरू होतो",
      blocks: [
        table(
          ["app", "वापर कधी मिळतो", "Delivery शुल्क"],
          [
            [
              "Dealer's Kavach",
              "आपली व्यवस्था लेखी ठरल्यापासून सात दिवसांत आपला outlet सेट अप केला जातो.",
              "काही नाही",
            ],
            [
              "Khata Kavach",
              "लगेच: Khata Kavach Pump app मध्ये सुमारे एका मिनिटात आपला pump सेट अप करा, मग WhatsApp वर आपले transporter जोडा.",
              "काही नाही",
            ],
          ],
        ),
      ],
    },
    {
      id: "steps",
      heading: "काय होते",
      blocks: [
        steps([
          ["आपण नोंदणी करता", "आपल्या outlet ची नोंदणी करा, हिंदी किंवा इंग्रजीत, या site वर किंवा app मध्ये."],
          [
            "आम्ही आपल्यासाठी सेट अप करतो",
            "Dealer's Kavach साठी आम्ही आपला outlet सेट अप करतो आणि पुढचा सेट अप सुरू करण्यापूर्वी तो तपासतो. Khata Kavach साठी आमच्याकडून कोणत्याही सेट अपची गरज नाही.",
          ],
          [
            "आपण वापरायला सुरुवात करता",
            "आपल्या फोनवर किंवा browser मध्ये login करा. पहिला महिना आपल्याला योग्य वाटला नाही तर त्या महिन्याचे पैसे परत मिळतात.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "हे जाणून घ्या",
      blocks: [
        ul([
          "इंटरनेट असलेल्या भारतातील कोणत्याही ठिकाणी.",
          "delivery, कुरिअर किंवा हाताळणीचे कोणतेही शुल्क नाही. एकमेव शुल्क म्हणजे [किंमत](route:/pricing) पानावरील subscription ची किंमत.",
          "आपला वापर आम्ही सांगितल्या वेळी सुरू झाला नसल्यास, [{tollFree}]({tollFreeHref}) वर कॉल करा किंवा [{email}](mailto:{email}) वर लिहा, आम्ही ते मार्गी लावू.",
        ]),
        p(
          "तक्रार [तक्रार पानावर](route:/grievance) नोंदवता येते. रद्द करणे आणि पैसे परत मिळणे [परतावा आणि रद्द करण्याचे धोरण](route:/refund-policy) यात दिले आहे.",
        ),
      ],
    },
  ],
};
