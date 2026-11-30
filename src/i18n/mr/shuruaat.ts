import type { shuruaat as EN } from "../en/shuruaat";

/* The Kavach Shuruaat blocks on pages about something else, in Marathi. The same
   rules as the English file: no promise of a dealership, a licence, an approval
   or an income; no free month; the price comes in as {newPumpPrice}. */
export const shuruaat: typeof EN = {
  /** The label on every block inside a guide page. */
  ad: "जाहिरात",

  /** One line after the first section of every Petrol pump guide page. */
  strip: {
    text: "याबद्दल प्रश्न आहे का? Dealer Kavach app मधील Kavach Shuruaat मध्ये विचारा.",
    link: "आपला प्रश्न विचारा",
  },

  /** Near the end of the MDG guides, the tools and the density pages. */
  box: {
    title: "नवीन petrol pump सुरू करायचा विचार आहे, किंवा तसा विचार करणारे कोणी माहीत आहे का?",
    text: "Dealer Kavach app मधील Kavach Shuruaat, petrol pump सुरू करण्याबद्दलच्या प्रश्नांची उत्तरे अधिकृत नियमपुस्तकांवरून देते, हिंदी किंवा इंग्रजीमध्ये, दरमहा {newPumpPrice} + GST साठी. हे नियम समजावून सांगते; dealer कोण होणार, हे तेल कंपनी ठरवते.",
    link: "Kavach Shuruaat मध्ये विचारा",
  },

  /** One line near the end of the Khata Kavach pages. */
  line: {
    text: "नवीन petrol pump सुरू करायचा विचार आहे का?",
    link: "आपले प्रश्न Kavach Shuruaat मध्ये विचारा",
  },

  /** A card on home, pricing, about, contact, the Khata Kavach page, the guide hubs. */
  card: {
    kicker: "petrol pump चा विचार करणाऱ्या प्रत्येकासाठी",
    title: "petrol pump सुरू करण्याबद्दल प्रश्न आहेत? Kavach Shuruaat मध्ये विचारा.",
    text: "जमीन, महामार्गावरील अंतरे, licence, dealer निवड, pump चे बांधकाम: Dealer Kavach app मधील Kavach Shuruaat अधिकृत नियमपुस्तकांवरून उत्तरे देते, हिंदी किंवा इंग्रजीमध्ये. दरमहा {newPumpPrice} + GST. हे कोणालाही dealership मिळवून देत नाही; dealer ची निवड तेल कंपनी करते.",
    link: "Kavach Shuruaat मध्ये विचारा",
    more: "ते काय आहे आणि किंमत किती",
  },

  /** llms.txt: the questions page (/new-pump/questions). */
  llms: {
    questionsTitle: "petrol pump सुरू करण्यापूर्वी लोक विचारतात ते प्रश्न",
    questionsText:
      "भारतात petrol pump सुरू करण्याबद्दल सुमारे 30 छोटी उत्तरे (कोणाला अर्ज करता येतो, जमीन आणि जागा, पैसे आणि कागदपत्रे, licence आणि परवानग्या, निवड आणि त्यानंतर), प्रत्येक उत्तर त्याचे पूर्ण उत्तर देणाऱ्या guide च्या पानाशी जोडलेले. आणखी काही विचारायचे असल्यास Kavach Shuruaat मध्ये विचारा.",
  },
};
