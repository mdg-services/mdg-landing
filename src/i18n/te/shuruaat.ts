/* The Kavach Shuruaat blocks on pages that are about something else (ADR 0059
   §6): the guides, the tools, the hubs, home, pricing, about, contact and the
   Khata Kavach page. One component draws them (components/ShuruaatBlock.tsx);
   these are its words.

   Rules, because many of these sit on the Petrol pump guide, which is held to
   its own forbidden words (pump-guide/README.md) and labels every sales line an
   advertisement:
   - Never promise or imply a dealership, a licence, an approval or an income.
     The oil company selects dealers; say so where there is room.
   - The sale (owner, 2 Dec 2026) is said as "free for a limited time" (src/i18n/sale.ts), never as a free month (ADR 0058 §13.2).
   - No figure is typed here: the usual price shows only where a page strikes it through.
   - Plain words, and nothing that assumes who the reader is. */
export const shuruaat = {
  /** The label on every block inside a guide page. */
  ad: "ప్రకటన",

  /** One line after the first section of every Petrol pump guide page. */
  strip: {
    text: "దీని గురించి ప్రశ్న ఉందా? Dealer Kavach app లోని Kavach Shuruaat లో అడగండి.",
    link: "మీ ప్రశ్న అడగండి",
  },

  /** Near the end of the MDG guides, the tools and the density pages. */
  box: {
    title: "కొత్త petrol pump తెరవాలనుకుంటున్నారా? అలా అనుకుంటున్నవారు మీకు తెలుసా?",
    text: "Petrol pump తెరవడం గురించి అడిగితే, Dealer Kavach app లోని Kavach Shuruaat అధికారిక నియమాల పుస్తకాల నుంచి హిందీ లేదా ఇంగ్లీషులో జవాబిస్తుంది. కొంతకాలం ఉచితం. ఇది నియమాలను వివరిస్తుంది. Dealer ను ఆయిల్ కంపెనీ ఎంచుకుంటుంది.",
    link: "Kavach Shuruaat లో అడగండి",
  },

  /** One line near the end of the Khata Kavach pages. */
  line: {
    text: "కొత్త petrol pump తెరవాలనుకుంటున్నారా?",
    link: "మీ ప్రశ్నలను Kavach Shuruaat లో అడగండి",
  },

  /** A card on home, pricing, about, contact, the Khata Kavach page, the guide hubs. */
  card: {
    kicker: "Petrol pump తెరవాలనుకునేవారి కోసం",
    title: "Petrol pump తెరవడం గురించి ప్రశ్నలున్నాయా? Kavach Shuruaat లో అడగండి.",
    text: "భూమి, జాతీయ రహదారిపై పాటించాల్సిన దూరాలు, licences, dealer ఎంపిక, pump నిర్మాణం గురించి Dealer Kavach app లోని Kavach Shuruaat అధికారిక నియమాల పుస్తకాల నుంచి హిందీ లేదా ఇంగ్లీషులో జవాబిస్తుంది. కొంతకాలం ఉచితం. ఇది ఎవరికీ dealership ఇప్పించదు. Dealers ను ఆయిల్ కంపెనీ ఎంచుకుంటుంది.",
    link: "Kavach Shuruaat లో అడగండి",
    more: "ఇది ఏంటి? ధర ఎంత?",
  },

  /** llms.txt: the questions page (/new-pump/questions). */
  llms: {
    questionsTitle: "Petrol pump తెరవడానికి ముందు అడిగే ప్రశ్నలు",
    questionsText:
      "భారతదేశంలో petrol pump తెరవడం గురించి దాదాపు 30 చిన్న జవాబులు. ఎవరు దరఖాస్తు చేయవచ్చు, భూమి, స్థలం, డబ్బు, పత్రాలు, licences, అనుమతులు, ఎంపిక, ఆ తర్వాతి దశల గురించి. ప్రతి జవాబులో పూర్తి వివరాలున్న మార్గదర్శక పేజీకి లింక్ ఉంది. ఇంకా ఏదైనా తెలుసుకోవాలంటే Kavach Shuruaat లో అడగండి.",
  },
};
