import type { NewPumpQuestionGroup, NewPumpQuestionId } from "../../data/newPumpQuestions";

/* /new-pump/questions: the questions people ask before opening a petrol pump,
   each answered in a few plain lines (ADR 0059 §6), with a link to the
   Petrol pump guide page that answers it in full.

   Rules for these words, the same as the Petrol pump guide's:
   - Every figure comes from a public source and says which: the oil
     companies' June 2023 dealer selection brochure (published on the Bharat
     Petroleum and Hindustan Petroleum sites), the Petroleum Rules 2002, the
     highway ministry's (MoRTH) norms of 26 June 2020, PPAC's commission table.
     No figure from a document that is not public, and none from memory.
   - Never promise or hint at a dealership, a licence or an income. MDG
     Services does not sell, allot or arrange dealerships.
   - Prices of Kavach Shuruaat come in as {facts}, never typed here.
   - The order of the questions and the page each links to live in
     src/data/newPumpQuestions.ts, once for every language. */

type QA = { q: string; a: string };

export const newPumpQuestions = {
  meta: {
    /* at most 50 characters, like a guide page's search title */
    title: "Petrol pump dealership గురించి ప్రశ్నలు",
    description:
      "Petrol pump తెరవడానికి ముందు అర్హత, స్థలం, ఖర్చు, licences, dealer ఎంపిక గురించి వచ్చే ప్రశ్నలకు అందరికీ అందుబాటులో ఉన్న పత్రాల ఆధారంగా జవాబులు.",
  },
  /** The last step of the breadcrumb. */
  crumb: "ప్రశ్నలు",

  hero: {
    eyebrow: "Petrol pump తెరవడం",
    heading: "Petrol pump తెరవడానికి ముందు అడిగే ప్రశ్నలు",
    intro:
      "అందరికీ అందుబాటులో ఉన్న పత్రాల నుంచి చిన్న జవాబులు. ఆయిల్ కంపెనీల dealer ఎంపిక పుస్తకం, Petroleum Rules, రహదారుల మంత్రిత్వ శాఖ నియమాలు, పెట్రోలియం మంత్రిత్వ శాఖ విశ్లేషణ విభాగం PPAC ఇచ్చిన commission పట్టిక వీటికి ఆధారం. ప్రతి జవాబుతో దాని ఆధారం ఉంది. పూర్తి జవాబు, వివరాలు చూసిన తేదీ guide పేజీలో ఉన్నాయి.",
  },

  groups: {
    who: "ఎవరు దరఖాస్తు చేయవచ్చు",
    land: "భూమి, స్థలం",
    money: "డబ్బు, పత్రాలు",
    licences: "Licences, అనుమతులు",
    selection: "ఎంపిక, తర్వాతి దశలు",
  } satisfies Record<NewPumpQuestionGroup, string>,
  /** The same groups, short enough for the navbar. */
  groupsShort: {
    who: "ఎవరు",
    land: "భూమి",
    money: "డబ్బు",
    licences: "Licences",
    selection: "ఎంపిక",
  } satisfies Record<NewPumpQuestionGroup, string>,

  questions: {
    "who-can-apply": {
      q: "Petrol pump dealership కోసం ఎవరు దరఖాస్తు చేయవచ్చు?",
      a: "ఆయిల్ కంపెనీల జూన్ 2023 ఎంపిక పుస్తకం ప్రకారం, వ్యక్తిగతంగా దరఖాస్తు చేసేవారు భారత పౌరులై, భారతదేశంలో నివసిస్తూ, చెల్లుబాటులో ఉన్న PAN కలిగి ఉండాలి. సొంత భూమి, కనీసం 19 సంవత్సరాల 11 నెలల lease భూమి లేదా భూమి ఇచ్చేందుకు ఖచ్చితమైన ప్రతిపాదన ఉండాలి. SC/ST వర్గం కోసం ప్రకటించిన చోట మాత్రం భూమి లేకున్నా దరఖాస్తు చేయవచ్చు (Group 3). ఒక్కో ప్రకటనలో ఆ స్థలానికి సంబంధించిన షరతులు కూడా ఉంటాయి.",
    },
    "age-and-education": {
      q: "వయసు ఎంత ఉండాలి? ఎంతవరకు చదివి ఉండాలి?",
      a: "దరఖాస్తు చేసిన తేదీకి వయసు 21 నుంచి 60 సంవత్సరాల మధ్య ఉండాలి. కనీసం 10వ తరగతి పాసై ఉండాలి. CC2 వర్గంలో దరఖాస్తు చేసే స్వాతంత్ర్య సమరయోధులకు ఈ రెండు షరతుల నుంచి మినహాయింపు ఉంది. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "with-a-job": {
      q: "ఉద్యోగం చేసేవారు petrol pump కోసం దరఖాస్తు చేయవచ్చా?",
      a: "ఎంపికైన dealer ఉద్యోగంలో ఉండకూడదు. ఉద్యోగం చేసేవారు నియామక పత్రం ఇచ్చేలోపు రాజీనామా చేయాలి. Indian Oil, Bharat Petroleum లేదా Hindustan Petroleum ఉద్యోగి కుటుంబం దరఖాస్తు చేయకూడదు. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "company-or-firm": {
      q: "Company, partnership firm లేదా trust దరఖాస్తు చేయవచ్చా?",
      a: "కొన్ని రకాల సంస్థలు చేయవచ్చు. Partnership firm లో ప్రతి భాగస్వామి వ్యక్తులకు వర్తించే షరతులు పాటించాలి. నమోదైన సంఘాలు, ధార్మిక trusts, కంపెనీలు Open వర్గంలో మాత్రమే దరఖాస్తు చేయాలి. అవి నమోదై కనీసం 3 సంవత్సరాలు అయి ఉండాలి. Hindu Undivided Family దరఖాస్తు చేయకూడదు. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "reserved-categories": {
      q: "SC, ST, OBC, మహిళలు, ఇతరుల్లో ఎవరికి చోటు కేటాయిస్తారు?",
      a: "ప్రకటించిన ప్రతి స్థలం ఒక వర్గానికి కేటాయిస్తారు. చాలా రాష్ట్రాల్లో 22.50% స్థలాలు SC/ST, 27% OBC, 50.50% Open వర్గానికి. వీటిలో రక్షణ, ప్రభుత్వ సిబ్బంది, దివ్యాంగులు, ఇతరులకు చిన్న వాటాలు ఉన్నాయి. పట్టికలో మహిళలకు ప్రత్యేక వర్గం లేదు. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "ex-servicemen": {
      q: "మాజీ సైనికులకు ప్రత్యేక మార్గం ఉందా?",
      a: "వారికి కేటాయించిన వాటా ఉంది. విడిగా dealership ఇచ్చే పద్ధతి లేదు. చాలా రాష్ట్రాల్లో 8% స్థలాలు Combined Category 1 (CC1) లో ఉంటాయి. అందులో రక్షణ సిబ్బంది కూడా ఉంటారు. అర్హత ఉన్నవారూ ఆయిల్ కంపెనీ చీట్ల ఎంపిక లేదా bidding లో పాల్గొనాలి. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "private-brand": {
      q: "సొంత brand తో private petrol pump తెరవవచ్చా?",
      a: "మీ సొంత brand తో petrol, diesel అమ్మాలంటే fuel retailer గా ప్రభుత్వ అనుమతి కావాలి. కేవలం retail అమ్మకాలకు అనుమతి అడిగే సంస్థ కనీస నికర ఆస్తుల విలువ ₹250 కోట్లు ఉండాలని పెట్రోలియం మంత్రిత్వ శాఖ 2019 నియమాలు చెబుతున్నాయి. వ్యక్తులు సాధారణంగా ఆ అనుమతి ఉన్న ఆయిల్ కంపెనీ dealership కోసం దరఖాస్తు చేస్తారు.",
    },

    "land-size": {
      q: "Petrol pump కు ఎంత భూమి కావాలి?",
      a: "ఒక్కో pump కు కొలతలు వేరు. రోడ్డు వైపు కనీస వెడల్పు, విస్తీర్ణం, లోతు ఆయిల్ కంపెనీ ప్రకటనలో ఉంటాయి. జాతీయ రహదారిపై మైదాన ప్రాంతంలోని గ్రామీణ భాగంలో కనీస స్థలం 35 m × 35 m, పట్టణ భాగంలో 30 m × 30 m, కొండ ప్రాంతంలో 20 m × 20 m. ఆధారం: 26 జూన్ 2020 MoRTH నియమాలు.",
    },
    "without-land": {
      q: "సొంత భూమి లేకుండా petrol pump పొందవచ్చా?",
      a: "SC/ST వర్గం కోసం ప్రకటించిన స్థలాల్లో మాత్రమే. భూమి ఉన్న వారెవరూ ఎంపిక కాకపోతేనే, భూమి చూపించని వారికి (Group 3) 90 రోజుల్లో భూమి చూపించమని అడుగుతారు. మిగతా చోట్ల సొంత భూమి, lease భూమి లేదా భూమి ఇచ్చేందుకు ఖచ్చితమైన ప్రతిపాదన ఉండాలి. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "land-groups": {
      q: "దరఖాస్తులో Group 1, Group 2 భూమి అంటే ఏమిటి?",
      a: "ప్రకటించిన ప్రాంతంలో మీ సొంత భూమి లేదా దీర్ఘకాల lease భూమి Group 1 (కనీసం 19 సంవత్సరాల 11 నెలలు లేదా ప్రకటనలో చెప్పిన గడువు). కుటుంబ సభ్యుల భూమి అయితే వారి సమ్మతి affidavit కావాలి. ఆ భూమిని కొనడానికి లేదా lease కు తీసుకోవడానికి ఖచ్చితమైన ప్రతిపాదన Group 2. చీట్ల ఎంపిక లేదా bidding మొదట Group 1 కు జరుగుతుంది. Group 1 లో అర్హులైన దరఖాస్తుదారులు లేకపోతేనే Group 2 కు జరుగుతుంది.",
    },
    "agricultural-land": {
      q: "వ్యవసాయ భూమిలో petrol pump కట్టవచ్చా?",
      a: "ముందుగా భూమి వాడకం మార్చాలి. Hindustan Petroleum, Bharat Petroleum భూమి ప్రకటనల ప్రకారం, యజమాని తన ఖర్చుతో వ్యవసాయ భూమిని వ్యవసాయేతర వాడకానికి మార్చాలి. నియమాలు, fees రాష్ట్రానివి. మీ రాష్ట్ర రెవెన్యూ కార్యాలయంలో అడగండి.",
    },
    "land-lease": {
      q: "భూమి lease లో ఏం ఉండాలి? ఎన్ని సంవత్సరాలకు ఉండాలి?",
      a: "కనీసం 19 సంవత్సరాల 11 నెలలు లేదా ప్రకటనలో చెప్పిన గడువు. ఆయిల్ కంపెనీ outlet కడితే, ఆ భూమిని మళ్లీ lease కు ఇచ్చేందుకు ఒప్పందం వీలు కల్పించాలి. ఆయిల్ కంపెనీ ఇచ్చే lease నమూనాను సంతకం చేసే ముందు న్యాయవాదికి చూపించండి. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "highway-permission": {
      q: "జాతీయ రహదారిపై pump కు MoRTH లేదా NHAI అనుమతి కావాలా?",
      a: "అవును. జాతీయ రహదారిపై fuel station కు రోడ్డుపై నుంచి రాకపోకలకు అనుమతి కావాలి. ఆ రోడ్డు భాగాన్ని చూసే MoRTH లేదా NHAI అధికారికి online లో దరఖాస్తు చేయాలి. తుది అనుమతి వచ్చేవరకు station తెరవకూడదు. ఆధారం: 26 జూన్ 2020 MoRTH నియమాలు.",
    },
    "offer-land": {
      q: "Petrol pump కోసం నా భూమిని ఆయిల్ కంపెనీకి ఇవ్వవచ్చా?",
      a: "Outlet కోసం భూమిని కొనడానికి లేదా lease కు తీసుకోవడానికి ఆయిల్ కంపెనీలు ప్రకటనలు ఇస్తాయి. ఇవి కేవలం భూమి కోసమేనని, dealership కోసం కాదని Hindustan Petroleum చెబుతోంది. వ్యవసాయ భూమిని ఇస్తే, యజమాని ఖర్చుతో దాన్ని వ్యవసాయేతర వాడకానికి మార్చాలి.",
    },

    cost: {
      q: "Petrol pump తెరవడానికి ఎంత ఖర్చు అవుతుంది?",
      a: "జూన్ 2023 పుస్తకంలో అందరికీ ఒకే మొత్తం లేదు. రోజువారీ నిర్వహణకు, నిర్మాణానికి ఎంత డబ్బు అవసరమో ఒక్కో స్థలం ప్రకటనలో ఉంటుంది. దరఖాస్తు fee ₹2,500 నుంచి ₹10,000. తిరిగి ఇచ్చే security deposit ₹2 లక్షల నుంచి ₹5 లక్షల వరకు. కొన్ని రకాల స్థలాలకు అదనంగా నిర్ణీత fee లేదా కనీస bid ఉంటుంది.",
    },
    documents: {
      q: "దరఖాస్తు చేయడానికి ఏ పత్రాలు కావాలి?",
      a: "Register చేసి దరఖాస్తు చేయడానికి చెల్లుబాటులో ఉన్న PAN కావాలి. తాత్కాలికంగా ఎంపికైన తర్వాత notarised affidavit, వయసు రుజువు, 10వ తరగతి పాసైన రుజువు, భూమి పత్రాలు, స్థలం గీతల పటం కావాలి. కేటాయించిన వర్గంలో దరఖాస్తు చేస్తే ఆ వర్గం certificate కూడా కావాలి. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "application-form": {
      q: "దరఖాస్తు form, affidavit ఎలా పూరించాలి?",
      a: "చెల్లుబాటులో ఉన్న PAN తో ఆయిల్ కంపెనీల portal petrolpumpdealerchayan.in లో register చేయండి. ప్రకటించిన స్థలానికి online లో form నింపి అక్కడే fee చెల్లించండి. ఒక స్థలానికి ఒకే దరఖాస్తు పంపవచ్చు. తాత్కాలిక ఎంపిక తర్వాత పుస్తకంలో ఉన్న నమూనాలో notarised affidavit ఇవ్వాలి.",
    },
    "loan-or-subsidy": {
      q: "Petrol pump కోసం ప్రభుత్వ loan లేదా subsidy ఉందా?",
      a: "ఎంపిక పుస్తకంలో ఒక పథకం ఉంది. SC/ST వర్గానికి Corpus Fund స్థలాల్లో ఆయిల్ కంపెనీ సొంత ఖర్చుతో outlet కట్టి, దాదాపు 7 రోజుల అమ్మకాలకు సరిపడా నిర్వహణ డబ్బును అప్పుగా ఇస్తుంది. Bank loan గురించి bank నిర్ణయం తీసుకుంటుంది. మీ bank లో అడగండి.",
    },
    "dealer-commission": {
      q: "Dealer కు ఆదాయం ఎలా వస్తుంది? Dealer commission ఎంత?",
      a: "అమ్మిన ప్రతి కిలోలీటర్ కు ఆయిల్ కంపెనీ commission ఇస్తుంది. అందులో నిర్ణీత మొత్తం, ధరలో కొంత శాతం ఉంటాయి. 1 డిసెంబర్ 2024 నుంచి PPAC పట్టిక ప్రకారం, petrol కు KL కు ₹3,144.03 తో పాటు 0.870%, diesel కు KL కు ₹2,332.51 తో పాటు 0.266%. Pump ఖర్చులు కూడా అందులోంచే పోతాయి. మొత్తం commission లాభం కాదు.",
    },

    "licences-and-nocs": {
      q: "Petrol pump కు ఏ licences, NOCs కావాలి?",
      a: "జిల్లా అధికారి నుంచి No Objection Certificate కావాలి. Petrol, diesel నిల్వ చేయడానికి Form XIV లో PESO licence కావాలి (Petroleum Rules 2002, నియమం 144). కాలుష్య అనుమతి, అగ్నిమాపక శాఖ అనుమతి, Legal Metrology తనిఖీలు మీ రాష్ట్రాన్ని బట్టి ఉంటాయి.",
    },
    "peso-licence": {
      q: "PESO licence అంటే ఏమిటి? దానికి ఎలా దరఖాస్తు చేయాలి?",
      a: "Pump tanks లో petrol, diesel నిల్వ చేయడానికి Petroleum Rules 2002 లోని Form XIV licence ఇది. ముందు స్థలం పథకానికి ఆమోదం తీసుకోవాలి. నిర్మాణం తర్వాత జిల్లా అధికారి NOC తో National Single Window System, PESO site ద్వారా online లో దరఖాస్తు చేయాలి.",
    },
    "cng-pump": {
      q: "CNG pump dealership ఎలా పొందాలి?",
      a: "CNG ను నగర gas network ద్వారా అమ్ముతారు. ఆయా ప్రాంతాలకు నియంత్రణ సంస్థ PNGRB అనుమతి ఇస్తుంది. CNG station కు Gas Cylinders Rules 2016 ప్రకారం Form G లో PESO licence కావాలి. మీ ప్రాంతానికి అనుమతి ఉన్న gas కంపెనీని dealer ఎంపిక ఎలా చేస్తారో అడగండి.",
    },
    "mini-pump": {
      q: "‘Mini petrol pump’ కు అనుమతి ఉందా?",
      a: "ఆయిల్ కంపెనీల జూన్ 2023 ఎంపిక పుస్తకంలో సాధారణ, గ్రామీణ outlets గురించి ఉంది. ‘Mini petrol pump’ గురించి ఎవరైనా చెబితే, petrolpumpdealerchayan.in లోని ప్రకటనలతో పోల్చి చూడండి. దరఖాస్తుదారులను డబ్బు అడిగే అధికారం ఏ agent కూ లేదని ఆయిల్ కంపెనీలు చెబుతున్నాయి.",
    },

    "reading-the-advertisement": {
      q: "Petrol pump dealership ప్రకటనలో ఏం చూడాలి?",
      a: "ప్రతి స్థలం గురించి పత్రికల్లో ప్రకటన ఇస్తారు. స్థలం, జిల్లా, రాష్ట్రం, వర్గం వివరాలు petrolpumpdealerchayan.in లో ఉంటాయి. స్థలం రకం, కనీస భూమి కొలత, మీరు సమకూర్చాల్సిన డబ్బు, dealer ఎంపిక పద్ధతి, చివరి తేదీ కూడా ప్రకటనలో ఉంటాయి. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "draw-or-bidding": {
      q: "Dealer ను చీట్ల ద్వారా ఎంచుకుంటారా, bidding ద్వారానా?",
      a: "అది స్థలం రకంపై ఆధారపడుతుంది. Dealer సొంత స్థలాలు, Corpus Fund స్థలాలకు computer ద్వారా చీట్ల ఎంపిక జరుగుతుంది. మిగతా కంపెనీ సొంత స్థలాలకు bidding ఉంటుంది. ఒకే bid వస్తే చీట్ల ద్వారా ఎంచుకుంటారు. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    interview: {
      q: "Petrol pump dealership కు interview ఉంటుందా?",
      a: "జూన్ 2023 పుస్తకం ప్రకారం, అర్హత ఉన్నవారిలో ప్రధానంగా చీట్ల ద్వారా లేదా bidding ద్వారా ఎంపిక చేస్తారు. ఎంపిక తర్వాత భూమిని పరిశీలిస్తారు. పత్రాల తనిఖీలో (FVC) అసలు పత్రాలను చూపించాలి.",
    },
    "draw-result": {
      q: "చీట్ల ఎంపిక ఫలితం ఎక్కడ పెడతారు?",
      a: "ఒక్కో స్థలానికి అర్హత ఉన్నవారి జాబితా petrolpumpdealerchayan.in లో పెడతారు. వీలైనంత వరకు District Collector లేదా District Magistrate కార్యాలయంలో online ద్వారా చీట్ల ఎంపిక, bids తెరవడం జరుగుతాయి. ఎంపిక తర్వాత portal లో స్థలం దగ్గర “Results of draw declared” అని, List Of Applicants లో ఎంపికైన వారి దగ్గర “Selected” అని చూపిస్తారు. ఎంపికైన వారికి SMS లేదా email ద్వారా కూడా చెబుతారు. Register చేసేటప్పుడు ఇచ్చిన mobile number, email కు మాత్రమే సందేశాలు వస్తాయి.",
    },
    "letter-of-intent": {
      q: "Letter of Intent (LOI) అంటే ఏమిటి?",
      a: "భూమి, పత్రాల తనిఖీ తర్వాత, ఫలితం వచ్చిన కనీసం 30 రోజులకు ఆయిల్ కంపెనీ ఎంపికైన వారికి ఇచ్చే పత్రం. దరఖాస్తు సరిగ్గా ఉంటేనే, ఎంపికపై ఏ ఫిర్యాదూ లేదా న్యాయస్థానంలో ఏ కేసూ పెండింగులో లేకపోతేనే ఈ పత్రం ఇస్తారు. ఆధారం: జూన్ 2023 ఎంపిక పుస్తకం.",
    },
    "after-the-loi": {
      q: "LOI వచ్చాక pump తెరిచే రోజు వరకు ఏం జరుగుతుంది?",
      a: "LOI వచ్చినవారు Group 1 అయితే 2 నెలల్లో, Group 2 అయితే 4 నెలల్లో భూమిని అందుబాటులో ఉంచాలి. ఆయిల్ కంపెనీ స్థలం పథకాలు, అనుమతుల దరఖాస్తులు సిద్ధం చేస్తుంది. తర్వాత pump నిర్మాణం జరుగుతుంది. Pump ప్రారంభానికి ముందు కంపెనీ సంతకం చేసిన dealership ఒప్పందంతో పాటు నియామక పత్రం ఇస్తుంది.",
    },
    "how-long": {
      q: "దరఖాస్తు నుంచి pump తెరిచే వరకు ఎంత సమయం పడుతుంది?",
      a: "పుస్తకంలో ఒక్కో దశకు గడువు ఉంది. మొత్తం గడువు లేదు. పత్రాలు upload చేయడానికి 10 రోజులు, గుర్తుచేశాక మరో 10 రోజులు. ఒక్కో తనిఖీకి 10 రోజుల ముందు సమాచారం ఇస్తారు. ఫలితం వచ్చిన కనీసం 30 రోజులకు LOI ఇస్తారు. ఆ తర్వాత అనుమతులు, నిర్మాణం ఉంటాయి. వీటన్నిటికీ కలిపి నిర్ణీత గడువు లేదు.",
    },
    "pay-an-agent": {
      q: "Dealership కోసం agent కు డబ్బు ఇవ్వాలా?",
      a: "వద్దు. Dealer ఎంపికకు ఏ సంస్థనూ, వ్యక్తినీ నియమించలేదని ఆయిల్ కంపెనీలు చెబుతున్నాయి. ఎవరూ దరఖాస్తుదారులను డబ్బు అడగకూడదు. Fees, deposits petrolpumpdealerchayan.in లో మాత్రమే చెల్లించాలి. ఎవరైనా డబ్బు అడిగితే ఆయిల్ కంపెనీకి లేదా పోలీసులకు చెప్పండి.",
    },
  } satisfies Record<NewPumpQuestionId, QA>,

  /** The link under each answer. */
  readMore: "పూర్తి జవాబు చదవండి",
  /** Beside that link when the full answer exists only in English. */
  inEnglish: "(ఇంగ్లీషులో)",

  /* The Kavach Shuruaat block, at the top and at the end of the page. */
  funnel: {
    kicker: "Kavach Shuruaat · Dealer Kavach app లో",
    topTitle: "మీ స్థలం లేదా మీ పరిస్థితి గురించి ప్రశ్న ఉందా?",
    topText: "Kavach Shuruaat లో హిందీ లేదా ఇంగ్లీషులో ఎప్పుడైనా అడగండి.",
    endTitle: "మీ ప్రశ్న ఇక్కడ లేదా?",
    endText:
      "Kavach Shuruaat లో అడగండి. అధికారిక నియమాల పుస్తకాల ఆధారంగా హిందీ లేదా ఇంగ్లీషులో ఎప్పుడైనా జవాబు దొరుకుతుంది. నెలకు {newPumpPrice} + GST. ఇది నియమాలను వివరిస్తుంది. Dealer ను ఆయిల్ కంపెనీ ఎంచుకుంటుంది.",
    button: "మీ ప్రశ్నను Kavach Shuruaat లో అడగండి",
    about: "Kavach Shuruaat అంటే ఏమిటి",
    phoneLine: "Computer లో చూస్తున్నారా? మీ phone లో mdgservices.in/new-pump తెరవండి లేదా మీ phone app store లో “Dealer Kavach” అని వెతకండి.",
  },

  /** The line at the foot of the page, as on the Petrol pump guide. */
  disclaimer:
    "ఈ పేజీలో అందరికీ అందుబాటులో ఉన్న పత్రాల ఆధారంగా సాధారణ సమాచారం ఉంది. ఇది న్యాయ, పన్ను లేదా ఆర్థిక సలహా కాదు. నియమాలు, fees, మార్గదర్శకాలు మారుతుంటాయి. ఆయిల్ కంపెనీ, రాష్ట్రాన్ని బట్టి కూడా వేరుగా ఉంటాయి. ఏదైనా చేసే ముందు ఆయిల్ కంపెనీ లేదా అధికారిని అడిగి తెలుసుకోండి. MDG Services Dealer Kavach app తయారు చేస్తుంది. Dealerships లేదా licences అమ్మదు, కేటాయించదు, ఇప్పించదు.",
  disclaimerLink: "ఈ పేజీల గురించి, వివరాలను ఎలా సరిచూస్తామో తెలుసుకోండి",
};
