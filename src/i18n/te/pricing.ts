import { cards, p, steps, table, ul, type DocPage } from "../doc";
export const pricing: DocPage = {
  pageTitle: "ధరలు · MDG Services",
  metaDescription:
    "Dealer's Kavach నెలకు {standard}, దానికి {gstPercent} GST అదనం. మొదటి నెల నచ్చకపోతే ఆ నెల డబ్బు తిరిగి వస్తుంది. ధరలు రూపాయల్లో. Razorpay ద్వారా UPI, card, netbanking లేదా wallet తో online లో చెల్లించండి.",
  eyebrow: "ధరలు",
  eyebrowDeva: undefined,
  heading: "నెలకు ఎంత చెల్లించాలో రూపాయల్లో చూడండి.",
  intro:
    "Dealer's Kavach నెలవారీ subscription. మొదటి నెల మీకు నచ్చకపోతే ఆ నెల చెల్లింపు తిరిగి వస్తుంది. ధరలు భారతీయ రూపాయల్లో ఉంటాయి. GST అదనం. మీరు మొదలుపెట్టే ముందే మనం అంగీకరించిన వివరాలను రాసి ఇస్తాం.",
  updated: "26 నవంబర్ 2026",
  legal: true,
  sections: [
    {
      id: "plans",
      heading: "ఎంచుకోగల Plans",
      blocks: [
        cards([
          {
            kicker: "Dealer's Kavach",
            title: "ప్రామాణిక సేవలు",
            price: "{standard}",
            priceNote: "నెలకు, అదనంగా {gstPercent} GST (మొత్తం {standardTotal})",
            body: "ఒక outlet కు తొమ్మిది ప్రామాణిక సేవలు. మొదటి నెల నచ్చలేదా? ఆ నెల చెల్లింపు తిరిగి వస్తుంది.",
            items: [
              "SDMS, MDG, inspection నియమాలు పాటించడానికి సహాయం",
              "పత్రాలు, renewal కోసం reminders",
              "Automation, web portal, XTRA campaign కోసం support",
              "DOD, stock పనులు సమయానికి",
              "Prepare Pro Manager",
            ],
          },
          {
            kicker: "Dealer's Kavach",
            title: "Premium సేవలతో సహా అన్నీ",
            price: "దాదాపు {everythingAround}",
            priceNote: "నెలకు, GST అదనం. పనిని బట్టి ధర చెబుతాం.",
            body: "ప్రామాణిక సేవలతో పాటు నాలుగు premium సేవలు. మీరు మొదలుపెట్టే ముందే మీ outlet కు ఎంత అవుతుందో రాతపూర్వకంగా అంగీకరిస్తాం.",
            items: ["భద్రత సమస్యలకు త్వరగా స్పందన", "డిజిటల్ చెల్లింపుల లెక్కలు సరిచూడటం", "Account కు సహాయం", "ఆన్లైన్ భద్రత"],
          },
          {
            kicker: "Khata Kavach",
            title: "కొత్తగా ఉన్నంత వరకు ఉచితం",
            price: "₹0",
            priceNote: "Khata Kavach కొత్తగా ఉన్నంత వరకు నెలకు",
            body: "App నుంచి sign up చేసి ఉచితంగా వాడండి. ఈ ధర ఎప్పుడైనా మారితే, charge చేసే చాలా ముందే మీకు చెబుతాం.",
            link: { label: "Khata Kavach గురించి", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "new-pump",
      heading: "Pump పెట్టాలనుకునే వారి కోసం Kavach Shuruaat",
      blocks: [
        cards([
          {
            kicker: "Dealer Kavach app లో",
            title: "Kavach Shuruaat",
            price: "{newPumpPrice}",
            priceNote: "నెలకు, అదనంగా {newPumpGstPercent} GST (మొత్తం {newPumpTotal})",
            body: "Petrol pump పెట్టడం, నడపడం గురించి మీ ప్రశ్నలకు అధికారిక నియమాల పుస్తకాల నుంచి సమాధానాలు. WhatsApp లేదా SMS లో వచ్చే link ద్వారా autopay తో చెల్లిస్తారు. మొదటి చెల్లింపు పూర్తయినప్పుడు సేవ మొదలవుతుంది.",
            items: [
              "ఎప్పుడైనా రద్దు చేయవచ్చు. డబ్బు చెల్లించిన నెల చివరి వరకు వాడవచ్చు.",
              "మొదలైన నెలకు refund లేదు. మొదటి నెల డబ్బు తిరిగి ఇచ్చే అవకాశం Dealer's Kavach కు మాత్రమే.",
              "మీ pump తెరిచి Dealer's Kavach కు మారినప్పుడు ఇది దానంతట అదే ఆగుతుంది.",
              "ఇవి సాధారణ సూచనలు. న్యాయ సలహా కాదు. దీని వల్ల dealership రాదు.",
            ],
            link: { label: "Kavach Shuruaat గురించి", href: "route:/new-pump" },
          },
        ]),
      ],
    },
    {
      id: "example",
      heading: "నెలకు మీరు చెల్లించేది",
      blocks: [
        p("ఒక outlet ప్రామాణిక సేవల కోసం:"),
        table(
          ["ఒక outlet కు, నెలకు", "మొత్తం"],
          [
            ["Dealer's Kavach, ప్రామాణిక సేవలు", "{standard}"],
            ["{gstPercent} GST", "{gst}"],
            ["**మీరు చెల్లించేది**", "**{standardTotal}**"],
          ],
        ),
        p(
          "మొదటి నెలకు {standardTotal} చెల్లిస్తారు. ఏ కారణంతోనైనా నచ్చకపోతే ఆ నెల ముగిసేలోపు మాకు చెప్పండి. పూర్తి {standardTotal} తిరిగి ఇస్తాం. ఇది ఒక్కో dealer కు ఒక్కసారి, మొదటి నెలకు మాత్రమే.",
        ),
      ],
    },
    {
      id: "pay",
      heading: "చెల్లింపు ఎలా చేయాలి",
      blocks: [
        steps([
          [
            "చెల్లింపు link మీకు వస్తుంది",
            "ఎంత చెల్లించాలి, దేనికి చెల్లించాలి అనే వివరాలతో SMS, email లేదా WhatsApp లో వస్తుంది. Web browser లో మీ account నుంచి కూడా చెల్లించవచ్చు.",
          ],
          [
            "మీకు నచ్చిన పద్ధతిలో చెల్లించండి",
            "Razorpay సురక్షిత పేజీలో UPI, డెబిట్ లేదా క్రెడిట్ card, netbanking లేదా wallet తో చెల్లించండి. మీ card number, UPI PIN లేదా బ్యాంకు login వివరాలను మేము ఎప్పుడూ చూడం, దాచుకోం.",
          ],
          [
            "రసీదు అందుతుంది",
            "చెల్లింపు పూర్తయిందని Razorpay మాకు చెబుతుంది. మీకు చెల్లింపు నిర్ధారణతో పాటు ఆ మొత్తానికి GST invoice వస్తుంది.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "తెలుసుకోవాల్సినవి",
      blocks: [
        ul([
          "ధరలన్నీ భారతీయ రూపాయల్లో (INR). అదనంగా {gstPercent} GST కలుస్తుంది.",
          "ఏ కారణంతోనైనా Dealer's Kavach మొదటి నెల నచ్చలేదా? ఆ నెల ముగిసేలోపు మాకు చెప్పండి. GST తో సహా ఆ నెల చెల్లింపు మొత్తం తిరిగి ఇస్తాం. ఒక్కో dealer కు ఒక్కసారి, మొదటి నెలకు మాత్రమే.",
          "మీరు మొదలుపెట్టే ముందే ధర రాసి ఇస్తాం. అంగీకరించిన కాలం మధ్యలో ధర పెరగదు. చెప్పకుండా fees వేయం.",
          "ఎప్పుడైనా రద్దు చేయవచ్చు. Kavach Shuruaat లో మొదటి నెల డబ్బు తిరిగి ఇచ్చే అవకాశం లేదు. మొదలైన నెలకు refund లేదు. ప్రతి refund request ను మా team చూసుకుంటుంది. [Refund, రద్దు నియమాలు](route:/refund-policy) చూడండి.",
          "Subscription ద్వారా software ను online లో అందిస్తాం. పంపాల్సిన సరుకు లేదు. [సరుకు పంపడం, అందించడం](route:/shipping) చూడండి.",
          "ప్రతి subscription కు మా [నియమాలు, షరతులు](route:/terms) వర్తిస్తాయి.",
        ]),
      ],
    },
  ],
};
