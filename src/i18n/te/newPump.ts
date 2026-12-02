/* /new-pump: Kavach Shuruaat (ADR 0058; called New Pump Guide while it was
   built), the rule-book chat inside the Dealer Kavach app for someone planning
   a petrol pump.

   Rules for these words, because the reader is about to spend money on a
   dream:
   - Never promise, or let a sentence imply, that anyone will get a dealership,
     a licence or an approval. The oil company, PESO and the highway authority
     decide; we say so more than once.
   - The sample answers (ADR 0059 §6) are short and correct, from public
     documents only, and each names its source and date: the highway
     ministry's (MoRTH) norms of 26 June 2020, the oil companies' June 2023
     dealer selection brochure, the Petroleum Rules 2002. Never a figure from
     a document that is not public.
   - Prices come in as {facts} (lib/docText.ts docFacts), never typed here.
   - No pay button and no "pay in the app": payment is a link on WhatsApp or
     SMS (Play's payments policy, ADR 0022 §1).
   - Nobody is named "Sir". Plain words; one idea per sentence.
   - Refunds (ADR 0058 §13.2): no first-month money-back, no refund of a
     started month, and a refund question in the chat goes to the team. */
export const newPump = {
  meta: {
    title: "Kavach Shuruaat: petrol pump తెరవడం గురించి అడగండి · MDG Services",
    description:
      "Petrol pump తెరవాలనుకుంటున్నారా? Dealer Kavach app లోని Kavach Shuruaat అధికారిక నియమాల పుస్తకాల ఆధారంగా హిందీ లేదా ఇంగ్లీషులో జవాబిస్తుంది. నెలకు {newPumpPrice} + GST.",
    ogTitle: "Kavach Shuruaat: petrol pump తెరవడం గురించి అడగండి",
  },
  /** The product's name, as the app and the menu say it. */
  name: "Kavach Shuruaat",

  hero: {
    eyebrow: "Dealer Kavach app లో",
    heading: "Petrol pump తెరవాలనుకుంటున్నారా? మీ ప్రశ్న అడగండి.",
    intro:
      "Petrol pump తెరవడం, నడపడం గురించి Kavach Shuruaat అధికారిక నియమాల పుస్తకాల ఆధారంగా సులువైన హిందీ లేదా ఇంగ్లీషులో జవాబిస్తుంది. భూమి, దూరాలు, licences, dealer ఎంపిక, నిర్మాణం, ప్రారంభం గురించి తెలిసిన స్నేహితుడిని ఎలా అడుగుతారో అలాగే అడగండి.",
    price: "నెలకు {newPumpPrice} + {newPumpGstPercent} GST",
    priceNote: "Autopay ద్వారా నెలకు మొత్తం {newPumpTotal}. మొదటి payment పూర్తయ్యాక మొదలవుతుంది.",
    storeLead: "ఉచిత Dealer Kavach app తీసుకోండి. అందులో “I want to open a petrol pump” ఎంచుకోండి.",
    appStoreAria: "Kavach Shuruaat కోసం App Store లో Dealer Kavach app తీసుకోండి",
    playAria: "Kavach Shuruaat కోసం Google Play లో Dealer Kavach app తీసుకోండి",
    /** The funnel link (ADR 0059 §2): on a phone it opens the app, or its store. */
    askLink: "మీ ప్రశ్నను Kavach Shuruaat లో అడగండి",
    /** For a computer, where the funnel link comes back to this page. */
    phoneLine: "Computer లో చూస్తున్నారా? మీ phone లో mdgservices.in/new-pump తెరవండి లేదా మీ phone app store లో “Dealer Kavach” అని వెతకండి.",
    /** A tag on the hero's list of what it covers. */
    topicsAria: "మీరు వేటి గురించి అడగవచ్చు",
    topics: ["భూమి, స్థలం", "జాతీయ రహదారిపై దూరాలు", "Licences, అనుమతులు", "Dealer ఎంపిక", "Pump నిర్మాణం", "ప్రారంభ రోజు"],
  },

  forWho: {
    heading: "ఇది ఎవరి కోసం",
    items: [
      "Petrol pump తెరవాలనే ఆలోచన ఉంది. ఖర్చు చేయకముందే నియమాలు తెలుసుకోవాలనుకుంటున్నారు.",
      "ఆయిల్ కంపెనీకి దరఖాస్తు చేశారు లేదా ఎంపికయ్యారు. తర్వాత ఏం చేయాలో తెలుసుకోవాలనుకుంటున్నారు.",
      "Pump కడుతున్నారు. అనుమతులు, స్థలం పథకం, పరికరాలు, ప్రారంభం గురించి తెలుసుకోవాలి.",
    ],
    /** What it is not, said as plainly as what it is. */
    not: "ఇది dealership ఇప్పించదు. ఆయిల్ కంపెనీ dealers ను ఎంచుకుంటుంది. PESO, రహదారి అధికారి, ఇతర కార్యాలయాలు అనుమతులు ఇస్తాయి. వారి నియమాలు అర్థం చేసుకోవడానికి Kavach Shuruaat సహాయపడుతుంది.",
  },

  examples: {
    heading: "మీరు అడగగల ప్రశ్నలు",
    intro: "చాలామంది అడిగే ఆరు ప్రశ్నలు, అందరికీ అందుబాటులో ఉన్న పత్రాల నుంచి చిన్న జవాబులు. App లో మీ స్థలం, మీ పరిస్థితి గురించి అడగవచ్చు. దానిపై మళ్లీ ప్రశ్నలు అడగవచ్చు.",
    items: [
      {
        q: "జాతీయ రహదారిపై కూడలి నుంచి pump ఎంత దూరంలో ఉండాలి?",
        a: "గ్రామీణ భాగంలో కూడలి లేదా రోడ్డు మధ్య విభజనలోని ఖాళీ నుంచి కనీసం 300 m. పట్టణ లేదా కొండ ప్రాంతంలో 100 m. ఆధారం: రహదారుల మంత్రిత్వ శాఖ (MoRTH) 26 జూన్ 2020 నియమాలు.",
      },
      {
        q: "జాతీయ రహదారిపై pump కు ఎంత భూమి కావాలి?",
        a: "మైదాన ప్రాంతంలోని గ్రామీణ భాగంలో కనీసం 35 m × 35 m, పట్టణ భాగంలో 30 m × 30 m, కొండ ప్రాంతంలో 20 m × 20 m (MoRTH నియమాలు, 26 జూన్ 2020). మిగతా చోట్ల ఆయిల్ కంపెనీ ప్రకటనలో ఒక్కో స్థలానికి కొలతలు ఉంటాయి.",
      },
      {
        q: "Dealership కోసం ఎవరు దరఖాస్తు చేయవచ్చు?",
        a: "ఆయిల్ కంపెనీల జూన్ 2023 ఎంపిక పుస్తకం ప్రకారం, భారత పౌరులై భారతదేశంలో నివసిస్తూ, చెల్లుబాటులో ఉన్న PAN కలిగి ఉండాలి. వయసు 21 నుంచి 60 మధ్య ఉండాలి. 10వ తరగతి పాసై ఉండాలి. ఆ స్థలానికి భూమి షరతులు ఆయా ప్రకటనల్లో ఉంటాయి.",
      },
      {
        q: "ఆయిల్ కంపెనీ dealer ను ఎలా ఎంచుకుంటుంది?",
        a: "స్థలం రకాన్ని బట్టి అర్హుల మధ్య computer ద్వారా చీట్ల ఎంపిక లేదా bidding జరుగుతుంది. తర్వాత భూమి, పత్రాలు తనిఖీ చేస్తారు (జూన్ 2023 ఎంపిక పుస్తకం).",
      },
      {
        q: "కొత్త pump కు ఏ licences కావాలి?",
        a: "Petrol, diesel నిల్వ చేయడానికి Form XIV లో PESO licence, జిల్లా అధికారి నుంచి No Objection Certificate కావాలి (Petroleum Rules 2002, నియమం 144). మిగతా అనుమతులు రాష్ట్రాన్ని బట్టి మారతాయి.",
      },
      {
        q: "దరఖాస్తు చేయడానికి ఎంత ఖర్చు?",
        a: "వర్గం, outlet రకం బట్టి GST తో దరఖాస్తు fee ₹2,500 నుంచి ₹10,000 వరకు. తర్వాత తిరిగి ఇచ్చే security deposit ₹2 లక్షల నుంచి ₹5 లక్షల వరకు (జూన్ 2023 ఎంపిక పుస్తకం). నిర్మాణానికి అవసరమైన మొత్తం ఆయా స్థలం ప్రకటనలో ఉంటుంది.",
      },
    ],
    note: "ప్రతి జవాబు అధికారిక పత్రాల ఆధారంగా ఇచ్చే సాధారణ మార్గదర్శకమే. అది న్యాయ సలహా లేదా అనుమతి కాదు. ఆయిల్ కంపెనీ, PESO, రహదారి అధికారి నిర్ణయం తీసుకుంటారు.",
    /** The link to the questions hub, /new-pump/questions. */
    more: "తరచూ అడిగే మరికొన్ని ప్రశ్నలకు జవాబులు",
  },

  sources: {
    heading: "జవాబులకు ఆధారం",
    intro: "Kavach Shuruaat జవాబులు మా దగ్గర ఉన్న పత్రాల ఆధారంగానే ఉంటాయి. ఊహించి చెప్పవు.",
    items: [
      "Marketing Discipline Guidelines 2024: outlet నడపడానికి ఆయిల్ కంపెనీల నియమాలు.",
      "జాతీయ రహదారులపై fuel stations కోసం రహదారుల మంత్రిత్వ శాఖ 2020 నియమాలు. రోడ్డు నుంచి రాకపోకలు, దూరాలు, స్థలం పథకం గురించి.",
      "Outlet లో display boards, ప్రథమ చికిత్సపై మార్గదర్శకాలు.",
      "Petrol pump తెరవడం, నడపడం గురించి సులువైన మాటల్లో మా మార్గదర్శకాలు.",
    ],
    unsettled:
      "పుస్తకాల్లో మీ ప్రశ్నకు స్పష్టమైన జవాబు లేకపోతే, ఆ మాట చెప్పి ఎక్కడ అడగాలో సూచిస్తుంది. ఆయిల్ కంపెనీ area sales office, dealer ఎంపిక portal, రహదారి అధికారి లేదా మీ రాష్ట్ర PESO కార్యాలయం.",
    noPerson: "Chat లో ఎప్పుడైనా జవాబు దొరుకుతుంది. Refund గురించి ప్రశ్న మాత్రమే మా team కు వెళ్తుంది.",
  },

  price: {
    heading: "ధర ఎంత",
    rows: [
      ["Kavach Shuruaat, ఒక నెల", "{newPumpPrice}"],
      ["GST {newPumpGstPercent}", "{newPumpGst}"],
      ["**నెలకు మీరు చెల్లించేది**", "**{newPumpTotal}**"],
    ] as [string, string][],
    headLabel: "ఒక నెలకు",
    headAmount: "మొత్తం",
    points: [
      "WhatsApp లేదా SMS లో పంపే లింక్ ద్వారా autopay తో చెల్లించండి. App లో చెల్లింపు లేదు.",
      "మొదటి payment పూర్తయ్యాక plan మొదలవుతుంది. నెలనెలా కొనసాగుతుంది.",
      "ఎప్పుడైనా రద్దు చేయవచ్చు. మీరు చెల్లించిన నెల చివరి వరకు వాడుకోవచ్చు.",
      "నెల మొదలైతే refund ఉండదు. మొదటి నెల డబ్బు తిరిగి ఇచ్చే పద్ధతి కూడా లేదు. Refund అభ్యర్థనను మా team చూసుకుంటుంది. పూర్తి నియమాలు [Refund విధానం](route:/refund-policy), [షరతుల్లో](route:/terms) ఉన్నాయి.",
    ],
  },

  /* How it works (ADR 0059 §6): the same four steps the app takes a reader through. */
  steps: {
    heading: "ఎలా పనిచేస్తుంది",
    items: [
      {
        title: "“I want to open a petrol pump” ఎంచుకోండి",
        body: "Google Play, App Store లో ఉచితంగా దొరికే Dealer Kavach app లో.",
      },
      { title: "ఒక నిమిషంలో register చేయండి", body: "మీ పేరు, mobile number, password, రాష్ట్రం ఇవ్వండి." },
      {
        title: "WhatsApp, SMS లో చెల్లింపు వివరాలు పొందండి",
        body: "నెలకు {newPumpTotal} autopay లింక్ WhatsApp, SMS లో వస్తుంది. App లో చెల్లింపు లేదు.",
      },
      {
        title: "మీ ప్రశ్న అడగండి",
        body: "మొదటి payment పూర్తయ్యాక chat లో హిందీ, హింగ్లీషు లేదా ఇంగ్లీషులో ఎప్పుడైనా అడగండి.",
      },
    ],
  },

  opens: {
    heading: "మీ pump తెరిచాక",
    body: "Pump తెరిచినట్టు app లో చెప్పండి. దాని SAP code, పేరు ఇవ్వండి. మీ account అక్కడే Dealer Kavach account గా మారుతుంది.",
    points: [
      "అదే login, అదే chat. మీ ప్రశ్నలు, జవాబులు అలాగే ఉంటాయి.",
      "Kavach Shuruaat ఆగుతుంది. దాని autopay కూడా ఆగుతుంది.",
      "Dealer Kavach setup chat లో మొదలవుతుంది. నెలకు {standard} + GST. మీకు నచ్చకపోతే మొదటి నెల డబ్బు తిరిగి వస్తుంది.",
    ],
  },

  faq: {
    heading: "ప్రశ్నలు",
    items: [
      {
        q: "Kavach Shuruaat నాకు dealership ఇప్పిస్తుందా?",
        a: "లేదు. మీరు ముందుగా సిద్ధం కావడానికి, సరైన కార్యాలయంలో అడగడానికి నియమాలను వివరిస్తుంది. Dealers ను ఆయిల్ కంపెనీ ఎంచుకుంటుంది. MDG Services dealerships లేదా licences అమ్మదు, కేటాయించదు, ఇప్పించదు.",
      },
      {
        q: "నా ప్రశ్నలకు జవాబు ఎలా వస్తుంది?",
        a: "ఎప్పుడైనా chat లో నియమాల పుస్తకాల ఆధారంగా జవాబు దొరుకుతుంది. Call కోసం ఆగాల్సిన పని లేదు. Refund గురించి ప్రశ్న మాత్రమే మా team కు వెళ్తుంది. దాని గురించి మా team మీతో మాట్లాడుతుంది.",
      },
      {
        q: "జవాబు న్యాయ సలహా లేదా అనుమతిగా తీసుకోవచ్చా?",
        a: "లేదు. అది అధికారిక పత్రాల ఆధారంగా ఇచ్చే సాధారణ మార్గదర్శకం. భూమి కొనేముందు, సంతకం చేసేముందు లేదా నిర్మాణం మొదలుపెట్టేముందు ఆయిల్ కంపెనీని లేదా సంబంధిత కార్యాలయాన్ని అడిగి తెలుసుకోండి.",
      },
      {
        q: "ఏ భాషల్లో అడగవచ్చు?",
        a: "హిందీ, హింగ్లీషు లేదా ఇంగ్లీషు. App లో మీరు వాడిన భాషలోనే జవాబు వస్తుంది.",
      },
      {
        q: "App లో ఎందుకు చెల్లించలేను?",
        a: "WhatsApp లేదా SMS లో వచ్చే సురక్షిత లింక్ ద్వారా చెల్లించాలి. లింక్ కనిపించకపోతే app లో మళ్లీ అడగండి. WhatsApp, SMS లో మళ్లీ వస్తుంది.",
      },
      {
        q: "లింక్ ద్వారా చెల్లించకపోతే ఏమవుతుంది?",
        a: "డబ్బు తీసుకోరు. 7 రోజుల తర్వాత bill మూసేస్తారు. Plan మొదలవదు. మొదలుపెట్టాలనుకున్నప్పుడు app లో చెల్లింపు వివరాలు మళ్లీ అడగండి. WhatsApp, SMS లో వస్తాయి.",
      },
      {
        q: "ఎలా రద్దు చేయాలి?",
        a: "మాకు email లేదా call చేయండి. లేదా మీ UPI app లేదా bank నుంచి autopay ఆపండి. మీరు చెల్లించిన నెల చివరి వరకు వాడుకోవచ్చు. నెల మొదలైతే refund ఉండదు.",
      },
      {
        q: "నేను ఇప్పటికే petrol pump నడుపుతున్నాను. ఇది నా కోసమేనా?",
        a: "మీ కోసం Dealer Kavach ఉంది. మీ filings, renewals, reports గడువులోగా చూసుకుంటుంది. నియమాల గురించి అడిగితే అదే పుస్తకాల నుంచి జవాబిస్తుంది.",
      },
    ],
  },

  /** The line at the foot of the page. */
  disclaimer:
    "Kavach Shuruaat అధికారిక పత్రాల నుంచి సాధారణ సమాచారం ఇస్తుంది. ఇది న్యాయ సలహా లేదా అనుమతి కాదు. నియమాలు మారుతాయి. ఆయిల్ కంపెనీ, రాష్ట్రాన్ని బట్టి వేరుగా ఉంటాయి. MDG Services స్వతంత్ర సంస్థ. IndianOil, BPCL లేదా HPCL లో భాగం కాదు.",

  /* ── The card that offers Kavach Shuruaat elsewhere (the home page's products) ── */
  card: {
    kicker: "Dealer Kavach app లో కొత్తగా",
    title: "Petrol pump తెరవాలనుకుంటున్నారా?",
    body: "Pump తెరవడం గురించి ఏ ప్రశ్నకైనా Kavach Shuruaat అధికారిక నియమాల పుస్తకాల ఆధారంగా హిందీ లేదా ఇంగ్లీషులో జవాబిస్తుంది.",
    price: "నెలకు {newPumpPrice} + GST",
    link: "Kavach Shuruaat చూడండి",
  },

  navItems: {
    examples: "ప్రశ్నలు",
    price: "ధర",
    start: "మొదలుపెట్టండి",
    faq: "తరచుగా అడిగే ప్రశ్నలు",
  },
};
