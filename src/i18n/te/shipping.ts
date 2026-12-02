import { p, steps, table, ul, type DocPage } from "../doc";
export const shipping: DocPage = {
  pageTitle: "సరుకు పంపడం, అందించడం · MDG Services",
  metaDescription:
    "Dealer's Kavach, Khata Kavach రెండూ online software. సరుకు పంపడం ఉండదు, అందించడానికి charge లేదు. మీ outlet సిద్ధమయ్యాక వాడటం మొదలుపెట్టవచ్చు.",
  eyebrow: "సరుకు పంపడం, అందించడం",
  eyebrowDeva: undefined,
  heading: "పంపాల్సిన సరుకు లేదు. వాడకం online లో మొదలవుతుంది.",
  intro:
    "Dealer's Kavach, Khata Kavach రెండూ online software. చేతికి అందించే product ఉండదు, కొరియర్ ఉండదు, అందించడానికి charge లేదు.",
  updated: "23 అక్టోబర్ 2026",
  legal: true,
  sections: [
    {
      id: "access",
      heading: "ఎలా వాడటం మొదలవుతుంది",
      blocks: [
        table(
          ["App", "మీరు ఎప్పుడు వాడవచ్చు", "అందించడానికి charge"],
          [
            [
              "Dealer's Kavach",
              "ఏర్పాటుకు రాతపూర్వకంగా అంగీకరించిన రోజు నుంచి ఏడు రోజుల్లో మీ outlet సిద్ధమవుతుంది.",
              "లేదు",
            ],
            [
              "Khata Kavach",
              "వెంటనే: Khata Kavach Pump app లో దాదాపు ఒక్క నిమిషంలో మీ pump ను సిద్ధం చేసుకోండి. ఆ తర్వాత మీ transporters ను WhatsApp లో చేర్చండి.",
              "లేదు",
            ],
          ],
        ),
      ],
    },
    {
      id: "steps",
      heading: "ఏం జరుగుతుంది",
      blocks: [
        steps([
          ["మీరు sign up చేస్తారు", "హిందీలో లేదా ఇంగ్లీషులో, ఈ సైట్లో లేదా app లో మీ outlet ను register చేయండి."],
          [
            "మేము మీ కోసం సిద్ధం చేస్తాం",
            "Dealer's Kavach కోసం మీ outlet ను సిద్ధం చేసి సరిచూస్తాం. ఆ తర్వాతే తదుపరి outlet పని మొదలవుతుంది. Khata Kavach కోసం మా వైపు నుంచి ఏర్పాటు అవసరం లేదు.",
          ],
          [
            "మీరు వాడటం మొదలుపెడతారు",
            "మీ phone లో లేదా web browser లో sign in చేయండి. మొదటి నెల మీకు నచ్చకపోతే ఆ నెల చెల్లింపు మీకు తిరిగి వస్తుంది.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "తెలుసుకోవాల్సినవి",
      blocks: [
        ul([
          "Internet connection ఉంటే భారతదేశంలో ఎక్కడైనా వాడవచ్చు.",
          "పంపడానికి, కొరియర్కు, సరుకు అందించడానికి చేసే ఏర్పాట్లకు charge లేదు. [ధరలు](route:/pricing) పేజీలో చూపిన subscription ధర మాత్రమే చెల్లించాలి.",
          "మేము చెప్పిన సమయానికి వాడకం మొదలవకపోతే [{tollFree}]({tollFreeHref}) కు call చేయండి లేదా [{email}](mailto:{email}) కు రాయండి. సమస్యను సరిచేస్తాం.",
        ]),
        p(
          "[ఫిర్యాదు పేజీలో](route:/grievance) ఫిర్యాదు చేయవచ్చు. రద్దు, refund వివరాలు [refund, రద్దు నియమాల్లో](route:/refund-policy) ఉన్నాయి.",
        ),
      ],
    },
  ],
};
