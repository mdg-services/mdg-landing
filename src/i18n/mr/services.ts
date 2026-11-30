import type { services as EN } from "../en/services";

export const services: typeof EN = {
  eyebrow: "app च्या आत",

  /* The trailing space on the lead is the only gap between the two halves. */
  headingLead: "नऊ कामे, जी app ",
  headingAccent: "आपल्यासाठी वेळेवर सांभाळते.",

  intro: "आपल्या pump ला जे हवे ते सुरू करा, बाकी बंद राहू द्या.",

  labelDeva: "सेवा",
  /* The Latin gloss would say the same thing twice, so it is `undefined`. */
  labelLatin: undefined,

  items: {
    sdms: {
      title: "SDMS चे compliance",
      blurb: "SDMS ची प्रत्येक नोंद भरली जाते, update केली जाते आणि तिचा पाठपुरावा होतो, म्हणजे आपली dealership चांगल्या स्थितीत राहते.",
      covers: ["Subsidy", "Work permit", "Safety & Swachhta", "मासिक पगार", "Declaration", "DAR automation"],
      metric: "एकही filing बाकी नाही",
    },
    mdg: {
      title: "MDG चे compliance",
      blurb: "stock आणि density वर रोज लक्ष; stock variation वर notice येण्याआधीच आमचे लक्ष जाते.",
      covers: ["stock variation वर देखरेख", "DSR", "density तपासणी", "स्वच्छतागृहाची निगा", "Sample inspection"],
      metric: "variation वर लवकर लक्ष",
    },
    inspection: {
      title: "inspection चे compliance",
      blurb: "नोंदी, नोंदवह्या आणि sample वर्षभर inspection साठी तयार असतात. टीम आली, तरी काहीही कमी पडत नाही.",
      covers: ["Dhruva", "MDT", "QRC", "AAC", "Mobile lab", "DO team"],
      metric: "inspection साठी नेहमी तयार",
    },
    reminder: {
      title: "कागदपत्रांची आठवण",
      blurb: "प्रत्येक licence, नूतनीकरण आणि filing यांच्या शेवटच्या तारखांवर लक्ष. काहीही संपण्याआधी स्पष्ट आठवण मिळते.",
      covers: ["Licence", "नूतनीकरण", "Fire NOC", "Weights & measures", "स्फोटके"],
      metric: "22 शेवटच्या तारखांवर लक्ष",
    },
    automation: {
      title: "Automation साठी मदत",
      blurb: "रविवारी रात्री automation बंद पडले, तर ते लगेच नोंदवले जाते आणि पुन्हा सुरू होईपर्यंत त्याचा पाठपुरावा केला जातो.",
      covers: ["बिघाड शोधणे", "vendor शी समन्वय", "नियमांनुसार config", "Uptime वर लक्ष"],
      metric: "बंद पडले की लगेच कळते",
    },
    webportal: {
      title: "Web portal साठी मदत",
      blurb: "nozzle, tank किंवा pipeline ची तक्रार असो, ती योग्य portal वर नोंदवली जाते आणि तिचा पाठपुरावा केला जातो. drill आणि fillup च्या नोंदी ठेवल्या जातात.",
      covers: ["तक्रार नोंदवणे", "Nozzle / tank / pipeline", "Mock drill", "ATR fillup"],
      metric: "तक्रार नोंदवण्यापासून निकाली निघेपर्यंत पाठपुरावा",
    },
    xtra: {
      title: "XTRA मोहिमेसाठी मदत",
      blurb: "XTRA Rewards ची नोंदणी आणि OMC च्या प्रचार मोहिमा; नोंदणी आणि मोहिमेची प्रगती एकाच ठिकाणी दिसते.",
      covers: ["ग्राहक नोंदणी", "प्रचार उपक्रम", "लक्ष्याचा पाठपुरावा", "मोहिमेचा report"],
      metric: "नोंदणी आणि प्रगती एकाच ठिकाणी",
    },
    dod: {
      title: "D.O.D आणि stock वेळेवर",
      blurb: "DOD सुविधा सांभाळली जाते, हातातील stock वर लक्ष ठेवले जाते, आणि delivery वेळेवर येण्यासाठी आठवण दिली जाते.",
      covers: ["DOD सुविधा सांभाळणे", "stock वर देखरेख", "delivery ची आठवण", "ताळमेळ"],
      metric: "कालचा ताळमेळ सकाळपर्यंत तयार",
    },
    preparepro: {
      /* The module's own name, so it stays Latin the way a dealer sees it in the app. */
      title: "Prepare Pro Manager",
      blurb: "उद्योगातील अनुभव आपल्या टीममध्येच: नेतृत्व, व्यवस्थापन आणि pump नीट चालवणारे निर्णय.",
      covers: ["उद्योगातील कौशल्य", "नेतृत्व विकास", "टीमचे व्यवस्थापन", "निर्णय घेणे"],
      metric: "टीममध्येच सामावलेले",
    },
  },
};
