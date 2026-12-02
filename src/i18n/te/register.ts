import type { SiteType } from "../../data/content";
import type { register as EN } from "../en/register";

export const register: typeof EN = {
  pageTitle: "Dealer Kavach app పొందండి · MDG Services",

  backToHome: "మొదటి పేజీకి తిరిగి వెళ్లండి",

  eyebrow: "App పొందండి",
  eyebrowDeva: undefined,
  heading: "Dealer Kavach app లో register చేయండి.",
  intro:
    "App Store లేదా Google Play నుంచి app download చేయండి. అందులో మీ mobile number తో register చేయండి. అది పూర్తవగానే sign in అవుతారు. అక్కడే మీ సేవలను ఎంచుకుంటారు.",

  appLead: "మొదలుపెట్టే ముందు ఏమైనా ప్రశ్న ఉందా? ప్రతిరోజూ ఉదయం 9 నుంచి రాత్రి 9 వరకు toll-free number కు call చేయండి.",
  appLink: "మాకు call చేయండి",
  appStoreAria: "App Store లో Dealer Kavach app download చేయండి",
  playAria: "Google Play లో Dealer Kavach app పొందండి",
  stepsHeading: "మూడు దశలు",
  steps: [
    { title: "App download చేయండి", body: "iPhone లో App Store button నొక్కండి. Android phone లో Google Play నొక్కండి. App ఉచితం." },
    { title: "App లోనే register చేయండి", body: "మీ పేరు, mobile number, pump వివరాలు ఇవ్వండి. ఈ website లో ఏమీ నింపాల్సిన పని లేదు." },
    { title: "మీ సేవలు ఎంచుకోండి", body: "మీకు కావాల్సినవి ఎంచుకోండి. మేము పని మొదలుపెట్టే ముందే మీ ధరను రాతపూర్వకంగా నిర్ధారిస్తాం." },
  ],
  computerNote: "Computer లో చూస్తున్నారా? ఈ పేజీని మీ phone లో తెరవండి లేదా మీ phone లోని స్టోర్లో Dealer Kavach కోసం వెతకండి.",

  sectionAria: "నమోదు కోసం వివరాలు",
  formAria: "Dealer నమోదు",
  requiredLead: "ఏ గడికి",
  requiredTail: "గుర్తు ఉందో దాన్ని తప్పక నింపాలి.",
  fields: {
    name: { label: "మీ పేరు", placeholder: "రమేష్ కుమార్" },
    mobile: { label: "మీ mobile", placeholder: "మీ mobile number" },
    email: { label: "మీ email", placeholder: "మీ email రాయండి" },
    pumpName: { label: "Pump పేరు", placeholder: "మీ pump పేరు" },
    sapCode: { label: "SAP Code", placeholder: "మీ SAP code" },
    password: {
      label: "Password ఎంచుకోండి",
      placeholder: "కనీసం 8 అక్షరాలు",
      hint: "మీ mobile number, ఈ password తో Dealer Kavach app లో sign in చేస్తారు. దీన్ని MDG లో ఎవరూ చూడలేరు.",
    },
    passwordConfirm: { label: "Password మళ్లీ రాయండి", placeholder: "అదే password మళ్లీ రాయండి" },
  },

  passwordShow: "చూపించండి",
  passwordHide: "దాచండి",
  passwordShowAria: "Password చూపించండి",
  passwordHideAria: "Password దాచండి",
  passwordShort: "కనీసం 8 అక్షరాలు వాడండి.",
  passwordMismatch: "రెండు passwords ఒకేలా లేవు.",
  siteTypeLegend: "Site రకం",
  siteTypes: {
    "Type A": "Type A",
    "Type B": "Type B",
  } satisfies Record<SiteType, string>,

  agreeLead: "నేను",
  termsLink: "నియమాలు, షరతులు",
  agreeTail: " చదివి అంగీకరిస్తున్నాను. నా account గురించి WhatsApp లో సందేశాలు అందుకోవడానికీ అంగీకరిస్తున్నాను.",
  agreeAria: "నియమాలు, షరతులకు, నా account గురించి WhatsApp లో సందేశాలు అందుకోవడానికి అంగీకరిస్తున్నాను",

  errorGeneric: "మీ నమోదు పూర్తి చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి, లేదా",
  errorBusy: "ప్రస్తుతం మీ నుంచి మరో నమోదు తీసుకోలేం. కాసేపయ్యాక మళ్లీ ప్రయత్నించండి, లేదా",
  errorCallLink: "ఇప్పుడే మాకు call చేయండి",
  errorEnd: ".",
  privacy: "మీ వివరాలను ఎప్పుడూ ఇతరులకు ఇవ్వం.",
  submit: "పంపండి",
  submitting: "పంపుతున్నాం…",

  hours: "ప్రతిరోజూ ఉదయం 9 నుంచి రాత్రి 9 వరకు",

  success: {
    ready: {
      badge: "Account సిద్ధమైంది",
      heading: "మీ Dealer Kavach account సిద్ధమైంది.",
      promise: "Dealer Kavach app పొందండి. మీ mobile number, ఇక్కడ ఎంచుకున్న password తో sign in చేయండి.",
      next: "App లోని chat తర్వాతి దశలను చూపిస్తుంది. MDG team అక్కడే మీ ప్రశ్నలకు సమాధానం ఇస్తుంది.",
    },
    existing: {
      badge: "ఇప్పటికే register అయింది",
      heading: "ఈ mobile number తో ఇప్పటికే Dealer Kavach account ఉంది.",
      promise: "ఈ number తో Dealer Kavach app లో sign in చేయండి. Password మరిచారా? Sign-in screen లో “Forgot your password?” నొక్కండి.",
      next: "ఇది మీ మరో pump అయితే, దాన్ని మీ account కు చేర్చడానికి MDG team మిమ్మల్ని సంప్రదిస్తుంది.",
    },
    waiting: {
      badge: "నమోదు అందింది",
      heading: "ధన్యవాదాలు. మీ నమోదు వివరాలు మాకు అందాయి.",
      promise: "MDG team త్వరలో మిమ్మల్ని సంప్రదిస్తుంది.",
      next: "మీ account సిద్ధమయ్యాక WhatsApp లో సందేశం వస్తుంది. అప్పుడు మీ mobile number, ఇక్కడ ఎంచుకున్న password తో Dealer Kavach app లో sign in చేయండి.",
    },
    appButton: "Dealer Kavach app పొందండి",
    bodyLead: "ఆగలేరా? {hours} మేము అందుబాటులో ఉంటాం.",
    callLink: "మాకు నేరుగా call చేయండి",
    bodyEnd: ".",
  },

  termsEyebrow: "ఒప్పందం",
  termsTitle: "నియమాలు, షరతులు",
  close: "మూసేయండి",
  agreeContinue: "అంగీకరిస్తున్నాను, కొనసాగించండి",

  annexureLead: "సేవలు, rates వివరాలు",
  annexureTail:
    " లో ఉన్నాయి. అందులో లేనివి ఇరు పక్షాలు మాట్లాడుకుని నిర్ణయిస్తాయి. సంతకం చేసే ముందు ఏమైనా ప్రశ్న ఉందా?",
  annexureCallLink: "మాకు call చేయండి",
  annexureEnd: ".",

  bindingNotice: "ఈ తెలుగు అనువాదం మీరు దేనికి అంగీకరిస్తున్నారో అర్థం చేసుకోవడానికి, మీ సౌలభ్యం కోసం మాత్రమే. చట్టపరంగా ఇంగ్లీషు పాఠమే చెల్లుతుంది.",
  showEnglish: "ఇంగ్లీషు మూలం చదవండి",
  showHindi: "తెలుగులో చదవండి",

  terms: [
    "ఇరు పక్షాలు అంగీకరించిన ప్రకారం సేవలు అందించడానికి dealer తన User ID, Password ను సేవా ప్రదాతకు (Service Provider) ఇవ్వాలి. Dealer కు సేవా ప్రదాత అందించే సేవలు, వాటి charge లేదా rate వివరాలు Annexure-I లో ఉన్నాయి. Annexure-I పరిధిలో లేని సేవ ఏదైనా ఇరు పక్షాలు మాట్లాడుకుని నిర్ణయించాలి.",
    "ఒకరికొకరు తెలిపిన data, సమాచారాన్ని గోప్యంగా ఉంచడానికి ఇరు పక్షాలు అంగీకరిస్తాయి. గోప్యమైన సమాచారం అందుకున్న పక్షం, ఆ సమాచారం ఇచ్చిన పక్షం నుంచి ముందుగా రాతపూర్వక అనుమతి లేకుండా దాన్ని ఎవరికీ వెల్లడించకూడదు.",
    "సేవా ప్రదాత dealer కు అన్ని సేవలనూ online లో మాత్రమే అందిస్తారు. అయితే dealer అత్యవసరంగా కోరితే, సిబ్బంది అందుబాటులో ఉండి dealer location కు వెళ్లగలిగినప్పుడు సేవా ప్రదాత అక్కడికి వచ్చి సేవలు అందిస్తారు. Location కు వెళ్లి సేవలు అందించే ఖర్చును ఇరు పక్షాలు మాట్లాడుకుని నిర్ణయిస్తాయి.",
    "సేవలు అందించడానికి అవసరమైన data, సమాచారం, పత్రాల కోసం సేవా ప్రదాత పూర్తిగా dealer పైనే ఆధారపడతారని dealer అంగీకరిస్తున్నారు, నిర్ధారిస్తున్నారు. అవి అసలైనవా, సరైనవా అని సరిచూడడానికి సేవా ప్రదాత దగ్గర పద్ధతి లేదని కూడా dealer అంగీకరిస్తున్నారు, నిర్ధారిస్తున్నారు. అందువల్ల dealer ఇచ్చిన తప్పు data, సమాచారం లేదా పత్రాల వల్ల సేవలో లోపం వస్తే సేవా ప్రదాత బాధ్యులు కారు.",
    "సేవా ప్రదాత సేవలు online లో అందిస్తారని ఇరు పక్షాలు అంగీకరిస్తాయి. Internet network సరిగా లేకపోవడం, dealer సహకరించకపోవడం, విడిభాగాలు దొరక్కపోవడం లేదా వరద, సమ్మె, లాక్డౌన్, భూకంపం, ప్రభుత్వ సెలవులు, అల్లర్లు వంటి ఇతర అనివార్య పరిస్థితుల (FORCE MAJEURE) వల్ల సేవలో ఆలస్యం లేదా లోపం రావచ్చు. అటువంటి సందర్భాల్లో PESO/OMC/ప్రభుత్వ నియమాలు లేదా guidelines పాటించకపోవడం, ఆలస్యంగా పాటించడం లేదా పాటించలేకపోవడం వల్ల dealer కు వేసే జరిమానాలకు సేవా ప్రదాత బాధ్యులు కారు.",
    "సేవా ప్రదాత అందించే సేవలన్నీ dealer కోసం, dealer తరఫున చేస్తారని, సేవా ప్రదాత స్వతంత్ర సలహాదారుగా పనిచేస్తారని dealer అంగీకరిస్తున్నారు, నిర్ధారిస్తున్నారు. కాబట్టి dealer చేసే పనులకు లేదా PESO/OMC/ప్రభుత్వ నియమాలు, guidelines పాటించకపోవడానికి సేవా ప్రదాత బాధ్యులు కారు.",
    "Dealer అన్ని చెల్లింపులను బ్యాంకు బదిలీ ద్వారా, UPI బదిలీ ద్వారా లేదా ఇరు పక్షాలు అంగీకరించిన పద్ధతిలో సేవా ప్రదాతకు చేయాలి. సేవా ప్రదాత వర్తించే GST కలిపి dealer పేరు మీద invoice ఇస్తారు. Invoice అందిన 10 రోజుల్లో చెల్లించాలి. ఆ గడువు దాటితే సేవా ప్రదాత సంవత్సరానికి 18% చొప్పున వడ్డీ తీసుకోవచ్చు.",
    "OMC/PESO/ప్రభుత్వ అధికార సంస్థలు ఎప్పటికప్పుడు ప్రకటించే నియమాలు లేదా చట్టపరమైన guidelines ను dealer పాటించకపోతే వచ్చే దావాలు, చర్యలు, జరిమానాలు, బాధ్యతలన్నింటి నుంచి సేవా ప్రదాతను కాపాడటానికి, నష్టపరిహారం చెల్లించడానికి dealer అంగీకరిస్తారు.",
    "ఈ ఒప్పందం సంతకం చేసిన తేదీ నుంచి 1 సంవత్సరం చెల్లుతుంది. ఒక పక్షం మరో పక్షానికి 30 రోజుల ముందు రాతపూర్వక notice ఇచ్చి ఒప్పందాన్ని ముగించకపోతే, ఆ తర్వాత వరుసగా ఒక్కోసారి 1 (ఒక) సంవత్సరానికి renew చేసుకోవచ్చు. అయితే invoice లో చెప్పిన గడువులో చెల్లింపు అందకపోతే సేవా ప్రదాత ఈ ఒప్పందాన్ని వెంటనే ముగించవచ్చు.",
    "ఈ ఒప్పందం కింద సేవా ప్రదాత అందించే సేవల గురించి వచ్చే వివాదాలన్నీ ఢిల్లీ న్యాయస్థానాల పరిధిలోకి మాత్రమే వస్తాయని ఇరు పక్షాలు అంగీకరిస్తాయి.",
  ],

  plannerTerms: [
    "Kavach Shuruaat నెలకు ₹199, అదనంగా 18% GST (మొత్తం ₹234.82). WhatsApp లేదా SMS లో పంపే link నుంచి Razorpay ద్వారా autopay తో చెల్లిస్తారు. App లోపల చెల్లింపు ఉండదు.",
    "మొదటి చెల్లింపు పూర్తయినప్పుడు plan మొదలవుతుంది. రద్దు చేసే వరకు లేదా autopay ఆగే వరకు ప్రతి నెలా renewal అవుతుంది.",
    "ఎప్పుడైనా రద్దు చేయవచ్చు. ఇప్పటికే డబ్బు చెల్లించిన నెల చివరి వరకు వాడవచ్చు. మొదలైన నెలకు refund లేదు. మొదటి నెల డబ్బు తిరిగి ఇచ్చే అవకాశం లేదు. Dealer's Kavach లోని మొదటి నెల డబ్బు తిరిగి ఇచ్చే అవకాశం Kavach Shuruaat కు వర్తించదు.",
    "Bill పంపిన 7 రోజుల్లో చెల్లించకపోతే ఆ bill మూసేస్తాం. Plan నిలిచే ఉంటుంది. App లోని chat లో లేదా మమ్మల్ని చెల్లింపు వివరాలు ఎప్పుడైనా మళ్లీ అడగవచ్చు. అవి WhatsApp, SMS రెండింటిలో వస్తాయి.",
    "సమాధానాలు అధికారిక పత్రాల నుంచి తీసుకున్న సాధారణ సమాచారం. అవి చట్టపరమైన సలహా కావు, ఆమోదం కావు. Oil company, PESO, highway అధికార సంస్థ, సంబంధిత ఇతర కార్యాలయాలు నిర్ణయిస్తాయి.",
    "MDG Services dealership, licence లేదా ఆమోదం ఇస్తామని హామీ ఇవ్వదు. వాటిని అమ్మడం, కేటాయించడం, ఏర్పాటు చేయడం చేయదు.",
    "Pump ప్రారంభమై account Dealer's Kavach కు మారినప్పుడు Kavach Shuruaat, దాని autopay రెండూ ఆగుతాయి. అప్పటి నుంచి Dealer's Kavach ధర, నియమాలు వర్తిస్తాయి.",
    "mdgservices.in లో ప్రచురించిన నియమాలు, షరతులు అలాగే refund, రద్దు నియమాలు కూడా వర్తిస్తాయి.",
  ],
};
