/* Khata Kavach, MDG Services' second product: the page at /khata-kavach.

   It is for petrol pumps that give diesel and petrol on credit to their
   transporters and other regular customers who come in their own trucks, and
   for those transporters. The two apps are Khata Kavach Pump and Khata Kavach
   Transporter, and the keys and anchors below (pump, transporter) match them.

   Outcomes only. The product is the subject of every sentence ("Khata Kavach
   shows..."), and nothing here says how MDG builds or runs it. The name is
   "Khata Kavach" in English and खाता कवच in Hindi; Dealer Kavach stays
   "Dealer's Kavach" in English sentences. */
export const kk = {
  /* ── the head of the page ── */
  meta: {
    /** At most 50 characters (the site's rule for a search title). */
    title: "Khata Kavach: paper coupons లేకుండా credit fuel",
    description:
      "MDG Services అందించే Khata Kavach అనేది petrol pumps, వాటి transporters ఇద్దరికీ ఒకే లెక్కల పుస్తకం. Limits పెట్టండి, ఒక్కోసారి fuel నింపిన వివరాలు చూడండి, photo జోడించండి, నంబరు ఉన్న bills పంపండి.",
    ogTitle: "Khata Kavach · MDG Services",
    /** The one line the structured data gives for the app. */
    appDescription:
      "Petrol pump, దాని transporters ఇద్దరికీ ఒకే లెక్కల పుస్తకం. Pump ఒక్కొక్కరి credit limit పెడుతుంది. Transporter ఒక్కో truck కు request పంపుతారు. Fuel నింపిన ప్రతిసారీ వివరాలు ఇద్దరికీ కనిపిస్తాయి. నంబరు ఉన్న bills PDF గా WhatsApp లో వెళ్తాయి.",
  },
  /** Spoken name of the page in the navbar and breadcrumbs. */
  name: "Khata Kavach",
  /** The page's own navbar links (its sections, not the home page's). */
  navItems: { how: "ఎలా పనిచేస్తుంది", pump: "Pump యజమాని", transporter: "Transporter", faq: "ప్రశ్నలు" },
  lockupAlt: "Khata Kavach",

  /* ── the first screen ── */
  hero: {
    by: "MDG Services నుంచి",
    headlineLine1: "ప్రతి లీటర్ లెక్కా ఒకేసారి రాస్తారు.",
    headlineLine2: "ఇద్దరికీ కనిపిస్తుంది.",
    sub: "Khata Kavach అనేది petrol pump, దాని transporters ఇద్దరికీ ఒకే లెక్కల పుస్తకం. Paper coupons అవసరం లేదు.",
    ctaPump: "నా pump set up చేయండి",
    ctaTransporter: "నేను transporter ని",
    assurances: [
      "ముందు హిందీ కనిపిస్తుంది. ఒక్కసారి నొక్కితే ఇంగ్లీషు",
      "Pump దగ్గర signal లేకున్నా పనిచేస్తుంది",
      "అప్పు ఇవ్వదు. మీ డబ్బు దాచదు",
    ],
    phoneAlt:
      "Demo pump లో Khata Kavach Pump. Sharma Roadlines కు చెందిన UP00 SH 1001 truck కోసం fuel నింపే screen. ‘నింపవచ్చు’ అని చూపిస్తోంది. 200 L diesel, Rs 17,524 నమోదు చేశారు. Truck photo జోడించారు. Photo కూడా fuel నింపిన వివరాలతో వెళ్తుంది.",
    card: {
      heading: "అదే లెక్క",
      plate: "UP00 SH 1001",
      detail: "200 L diesel · ఉదయం 6:31",
      pump: "Pump చూసింది",
      transporter: "Transporter చూశారు",
    },
  },

  /* ── the paper coupon ── */
  problem: {
    heading: "Paper coupons వల్ల మాటామాటా వస్తుంది.",
    coupons: [
      "Pump వాళ్లు 200 లీటర్లు అంటారు. Driver 180 అంటారు.",
      "Coupon పోతుంది, చిరిగిపోతుంది లేదా రెండుసార్లు రాస్తారు.",
      "నెలాఖరుకు ఎవరు ఎంత బాకీ ఉన్నారో ఎవరికీ తెలియదు.",
    ],
    close: "Khata Kavach లో coupon బదులు ఇద్దరికీ కనిపించే లెక్కల పుస్తకంలో ఒకే లైను ఉంటుంది.",
  },

  /* ── one day, one shared line ── */
  flow: {
    heading: "ఒక రోజు, ఇద్దరికీ ఒకే లెక్క.",
    railLabel: "ఇద్దరికీ కనిపించే లెక్క",
    who: { transporter: "Transporter", pump: "Pump", both: "ఇద్దరూ" },
    steps: [
      {
        who: "transporter",
        text: "తన phone నుంచి ఒక్కో truck కు request పంపుతారు. లీటర్లలో, రూపాయల్లో లేదా tank నిండా.",
      },
      {
        who: "pump",
        text: "Nozzle దగ్గర nozzle man truck నంబరులో చివరి 4 అంకెలు నమోదు చేస్తారు. Screen పై light, మిగిలిన credit కనిపిస్తాయి.",
      },
      {
        who: "pump",
        text: "Fuel నింపి, dispenser పై ఉన్న రూపాయల మొత్తం రాస్తారు. ఈరోజు ధర ప్రకారం ఎన్ని లీటర్లో కనిపిస్తుంది. కావాలంటే photo జోడించి ‘పూర్తయింది’ నొక్కుతారు.",
      },
      {
        who: "both",
        text: "Phone online లోకి రాగానే రెండు phones లోనూ అదే లెక్క కనిపిస్తుంది.",
      },
    ],
  },

  /* ── for the pump owner ── */
  pump: {
    heading: "ఒక్కో transporter ఎంత బాకీ ఉన్నారు, ఎంత కట్టారో చూడండి.",
    rows: [
      "ఒక్కో transporter కు credit limit పెట్టండి.",
      "మీరు ఎంచుకున్న transporter కు request లేకున్నా manager PIN తో fuel నింపవచ్చు.",
      "ఈరోజు credit, ఈ నెల credit, వచ్చిన డబ్బు, bills లో బాకీ చూడండి.",
      "Limit దగ్గరికి వచ్చిన transporter లెక్క కనిపిస్తుంది. WhatsApp లో చెల్లించమని అడగడానికి ఒక్కసారి నొక్కండి.",
      "రోజూ ఉదయం 6 గంటల నుంచి ప్రతి fuel ధరను ఒకసారి నమోదు చేయండి. ఒక్కసారి నొక్కి నిన్నటి ధరనూ వాడవచ్చు.",
      "Pump లో ప్రతి ఒక్కరూ తమ సొంత 6 అంకెల PIN తో sign in చేస్తారు. యజమాని WhatsApp కు వచ్చే code తోనే కొత్త phone జోడించవచ్చు. ఏ phone నైనా ఆపవచ్చు. Manager PIN తో limit దాటి ఒకసారి fuel నింపవచ్చు.",
      "Fuel నింపిన ఏ లెక్కకైనా truck లేదా slip photo జోడించండి.",
      "ఒక్కసారి నొక్కి నంబరు ఉన్న bill తయారు చేయండి. మీ letterhead పై PDF సిద్ధమవుతుంది. మీ సొంత నంబరు నుంచి WhatsApp లో పంపవచ్చు.",
      "Bill కు డబ్బు అందితే చెల్లించినట్టు గుర్తు పడుతుంది. అంత credit మళ్లీ అందుబాటులోకి వస్తుంది.",
    ],
    cta: "App లో నా pump set up చేయండి",
    appLink: "Pump app (web) తెరవండి",
    alts: [
      "Demo pump లో Khata Kavach Pump ఈరోజు screen. ఈరోజు ఇచ్చిన credit, bills లో బాకీ, ఈ నెల credit.",
      "Demo pump లో Khata Kavach Pump లో ఒక transporter (Sharma Roadlines) పేజీ. Limit లో ఎంత బాకీ ఉంది, payment నమోదు బటన్, ఆ transporter bills కనిపిస్తాయి.",
    ],
  },

  /* ── for the transporter ── */
  transporter: {
    heading: "ఆ రోజు requests మీ phone నుంచి పంపండి. Fuel నింపిన ప్రతిసారీ వివరాలు, ప్రతి bill చూడండి.",
    rows: [
      "Trucks ఎంచుకోండి. ఒక్కోదానికి ఎంత కావాలో చెప్పండి. లీటర్లు, రూపాయలు లేదా tank నిండా, diesel లేదా petrol. కొన్ని సార్లు నొక్కితే పంపవచ్చు.",
      "Fuel నింపగానే truck, లీటర్లు, మొత్తం కనిపిస్తాయి. Nozzle man photo తీస్తే అది కూడా కనిపిస్తుంది.",
      "ఒక్కో pump కు మీ limit, బాకీ, మీరు కట్టిన మొత్తం చూడండి.",
      "ప్రతి pump నుంచి ప్రతి bill ఒకే చోట. బాకీ ఎంతుందో చూడవచ్చు, PDF తెరవవచ్చు.",
      "UPI తో bill చెల్లించండి. మొత్తం నిండిన మీ UPI app తెరుచుకుంటుంది. డబ్బు నేరుగా pump కు వెళ్తుంది.",
      "పొరపాటున పంపారా? Fuel నింపకముందే request వెనక్కి తీసుకోండి.",
      "మీ manager (munshi) ను జోడించండి. వారు తమ phone నుంచి తమ 6 అంకెల PIN తో requests పంపుతారు.",
      "మీ సొంత mobile number తో మీరే register చేయండి. WhatsApp లో code వస్తుంది. 6 అంకెల PIN పెట్టుకోండి. మీ pump మీ నంబరును జోడించగానే app లో కనిపిస్తుంది. దాని షరతులకు అంగీకరించండి. మీ pump WhatsApp లో లింక్ కూడా పంపవచ్చు.",
    ],
    appLink: "Transporter app (web) తెరవండి",
    alts: [
      "Khata Kavach Transporter లో request screen. లీటర్లు, రూపాయలు లేదా tank నిండా, diesel లేదా petrol. లీటర్ల మొత్తాన్ని త్వరగా ఎంచుకోవచ్చు.",
      "Khata Kavach Transporter లో bills tab. Bills లో బాకీ, చెల్లించని ఒక bill తో జాబితా.",
    ],
  },

  /* ── at the nozzle: the demo ── */
  nozzle: {
    heading: "Truck నంబరు నమోదు చేయండి. Light చూడండి.",
    intro: "Nozzle man కు మూడు lights లో ఒకటి కనిపిస్తుంది. దానికి కారణం, తర్వాత ఏం చేయాలో కూడా కనిపిస్తుంది.",
    label: "నమూనా trucks తో చూసి చూడండి",
    caption: "ఇవి నమూనా trucks, మొత్తాలు.",
    /** Each light says a word and the next step, so colour is never the only signal. */
    states: {
      go: { word: "నింపవచ్చు", line: "200 L నింపండి", sub: "Diesel", name: "Sharma Roadlines" },
      wait: { word: "Manager కు call చేయండి", line: "Credit limit దాటింది.", sub: "", name: "Gupta Transport" },
      stop: {
        word: "Credit లేదు",
        line: "ఈ truck కు ఈరోజు request లేదు.",
        sub: "నగదు తీసుకుని నింపవచ్చు.",
        name: "Sharma Roadlines",
      },
    },
    lightLabels: { go: "ఆకుపచ్చ light", wait: "పసుపు light", stop: "ఎరుపు light" },
  },

  /* ── trust ── */
  trust: {
    heading: "మేము అప్పు ఇవ్వం. లెక్కలు ఉంచుతాం.",
    blocks: [
      {
        lead: "Khata Kavach అప్పు ఇవ్వదు. మీ డబ్బు దాచదు.",
        rest: "Transporters pump కు నేరుగా చెల్లిస్తారు. అందిన మొత్తాన్ని pump రాసుకుంటుంది.",
      },
      {
        lead: "ఉన్న లెక్కను మార్చరు.",
        rest: "సరిచేయాలంటే కొత్త లైను రాస్తారు. పాత లెక్కలన్నీ అలాగే ఉంటాయి.",
      },
      {
        lead: "Pump దగ్గర signal లేదా?",
        rest: "Fuel నింపిన లెక్క phone లోనే దాచిపెట్టి తర్వాత పంపుతుంది. Photo కూడా తర్వాత వెళ్తుంది.",
      },
      {
        lead: "ఎవరి లెక్క వారికి మాత్రమే కనిపిస్తుంది.",
        rest: "Transporter కు తన లెక్క కనిపిస్తుంది. Pump కు తన transporters లెక్కలు కనిపిస్తాయి. Nozzle men కు transporter phone నంబరు కనిపించదు.",
      },
      {
        lead: "MDG Services team లో ఒకరు phone తీస్తారు,",
        rest: "ప్రతిరోజూ ఉదయం 9 నుంచి రాత్రి 9 వరకు.",
      },
    ],
  },

  /* ── questions ── */
  faq: {
    sectionAria: "Khata Kavach గురించి తరచుగా అడిగే ప్రశ్నలు",
    heading: "ప్రశ్నలకు సూటి జవాబులు.",
    items: [
      {
        q: "ఇది ఎవరి కోసం?",
        a: "తమ trucks, వాహనాల్లో వచ్చే transporters, fleet owners, ఇతర రెగ్యులర్ customers కు diesel, petrol credit మీద ఇచ్చే petrol pumps కోసం. వాటి నుంచి కొనేవారి కోసం కూడా. ఏ ఆయిల్ కంపెనీ pump అయినా వాడుకోవచ్చు. MDG Services కు ఏ ఆయిల్ కంపెనీతోనూ సంబంధం లేదు.",
      },
      {
        q: "ఏ fuels కు వాడవచ్చు?",
        a: "Pump అమ్మే నాలుగు రకాలు. Diesel, petrol, premium diesel, premium petrol. లీటర్ల లెక్కలో.",
      },
      {
        q: "Transporter request పంపకపోతే ఏం చేయాలి?",
        a: "ఎరుపు light తో “Credit లేదు” అని కనిపిస్తుంది. Nozzle man నగదు తీసుకుని fuel నింపవచ్చు. మీరు ఎంచుకున్న transporter కు request లేకున్నా manager PIN తో fuel నింపే వీలు ఇవ్వవచ్చు.",
      },
      {
        q: "Bills ఎలా తయారవుతాయి?",
        a: "ఇంకా bill వేయని fuel లెక్కలతో ఒక transporter కు pump నంబరు ఉన్న bill తయారు చేస్తుంది. Pump letterhead పై PDF వస్తుంది. అందులో మొత్తం అంకెల్లో, మాటల్లో, bank వివరాలు, UPI QR ఉంటాయి. Pump తన WhatsApp నుంచి పంపుతుంది. Transporter UPI తో చెల్లించవచ్చు. Pump చెల్లించినట్టు గుర్తు పెడుతుంది. ఇది నంబరు ఉన్న bill. GST tax invoice కాదు.",
      },
      {
        q: "అప్పు ఇస్తుందా? చెల్లింపులు తన దగ్గర ఉంచుతుందా?",
        a: "లేదు. అప్పు ఇవ్వదు. డబ్బు దాచదు. చెల్లింపులు నేరుగా pump కు వెళ్తాయి. Pump ఆ లెక్క రాసుకుంటుంది.",
      },
      {
        q: "Pump దగ్గర signal లేకపోతే?",
        a: "అయినా nozzle man fuel నింపి లెక్క రాయవచ్చు, photo పెట్టవచ్చు. Phone online లోకి వచ్చాక ఇద్దరికీ ఆ లెక్క కనిపిస్తుంది.",
      },
      {
        q: "Transporter తనంతట తానే register చేయవచ్చా?",
        a: "అవును. Transporter app తెరిచి సొంత mobile number ఇవ్వాలి. WhatsApp లో వచ్చిన code పెట్టి, పేరు ఇచ్చి, 6 అంకెల PIN పెట్టుకోవాలి. Pump ఆ నంబరు జోడించి, transporter దాని షరతులకు ఒప్పుకున్నాకే credit మొదలవుతుంది. Pump WhatsApp లో లింక్ కూడా పంపవచ్చు. Pump యజమానులు Pump app లో తమ pump ను దాదాపు ఒక నిమిషంలో set up చేసుకోవచ్చు.",
      },
      {
        q: "మా nozzle men కు శిక్షణ కావాలా?",
        a: "ఏం చేయాలో screen చూపిస్తుంది. Truck నంబరులో చివరి 4 అంకెలు, light, లీటర్లు, రూపాయలు, ‘పూర్తయింది’. మీ team కు మేము చూపిస్తాం.",
      },
      {
        q: "Android app ఉందా?",
        a: "ప్రస్తుతం రెండు apps phone browser లో తెరుచుకుంటాయి. Android apps త్వరలో Google Play లో వస్తాయి.",
      },
      {
        q: "ధర ఎంత?",
        a: "Khata Kavach కొత్తగా ఉన్నంతవరకు ఖర్చు లేదు. అది మారితే డబ్బు తీసుకునే చాలా ముందే మీకు చెబుతాం.",
      },
      {
        q: "Dealer's Kavach కూడా కావాలా?",
        a: "ఇవి వేర్వేరు apps. Dealer's Kavach petrol pump dealer paperwork చూసుకుంటుంది. Khata Kavach transporters కు ఇచ్చే credit fuel చూసుకుంటుంది. కావాల్సిన ఒకటి లేదా రెండూ వాడవచ్చు.",
      },
    ],
  },

  /* ── the guides: a few live pages on giving fuel on credit ── */
  guides: {
    sectionAria: "Credit మీద fuel ఇవ్వడం గురించి మార్గదర్శకాలు",
    heading: "Credit మీద fuel, సులువైన మాటల్లో.",
    intro: "Credit limits, డబ్బు అందుకోవడం, bills, Khata Kavach ఇతర పద్ధతులతో ఎలా పోలుస్తుందో చిన్న పేజీల్లో. హిందీ, ఇంగ్లీషులో.",
    all: "అన్ని మార్గదర్శకాలు చూడండి",
  },

  /* ── the way in ── */
  cta: {
    heading: "Paper coupons కు ఇక సెలవు.",
    sub: "దాదాపు ఒక నిమిషంలో Pump app లో మీ pump set up చేయండి. తర్వాత WhatsApp లో మీ transporters ను జోడించండి. ముందు మాట్లాడాలనుకుంటున్నారా? మాకు call చేయండి లేదా మీ నంబరు ఇవ్వండి.",
    startLabel: "App లో నా pump set up చేయండి",
    callLabel: "మాకు call చేయండి",
    formTitle: "మీ నంబరు ఇవ్వండి",
    roleLabel: "నేను",
    rolePump: "Pump యజమానిని",
    roleTransporter: "Transporter ని",
    roleTagPump: "Pump యజమాని",
    roleTagTransporter: "Transporter",
    fieldName: "మీ పేరు",
    fieldPhone: "Phone",
    fieldOutlet: "Pump లేదా కంపెనీ (ఇవ్వాలనుకుంటే)",
    submit: "తిరిగి call చేయమని అడగండి",
    alreadyLabel: "ఇప్పటికే set up చేశారా?",
    openPump: "Pump app తెరవండి",
    openTransporter: "Transporter app తెరవండి",
  },
};
