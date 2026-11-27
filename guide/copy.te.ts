/**
 * Every fixed word on a guide page, in Telugu: the chrome around the content,
 * the notice, the disclaimer, the topic cards, the video titles and the
 * Dealer Kavach box.
 *
 * It says exactly what the English says (see copy.ts); the legal points are
 * not softened or added to. The Dealer Kavach app works in Hindi and English
 * only today, so the box says that and does not claim Telugu.
 */
import type { MdgCopy } from "./copy-types.ts";
import { CIN, COMPANY, EMAIL, TOLL_FREE } from "./copy.js";

const ui: Record<string, string> = {
  locale: "te_IN",
  brand: "MDG Services",
  guide: "మార్గదర్శి",
  home: "మొదటి పేజీ",
  register: "Dealer Kavach app-ను తీసుకోండి",
  call: `ఫోన్ చేయండి ${TOLL_FREE.display}`,
  other: "ఇంగ్లీషులో చదవండి",
  shortAnswer: "సంక్షిప్త సమాధానం",
  inSection: "ఈ విభాగంలో",
  related: "సంబంధిత పేజీలు",
  faq: "dealer-లు అడిగే ప్రశ్నలు",
  watch: "ఒక నిమిషం వివరణ వీడియో చూడండి",
  video: "వీడియో",
  topics: "అంశాలు",
  tools: "సాధనాలు",
  toolsAndReference: "సాధనాలు మరియు ఆధార సమాచారం",
  pages: "పేజీలు",
  page: "పేజీ",
  checked: "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 నుండి అమలు) పత్రంతో పోల్చి సరిచూసిన తేదీ:",
  published: "MDG Services ప్రచురించిన తేదీ:",
  officialTitle: "అధికారిక పాఠాన్ని చదవండి",
  officialBpcl: "Marketing Discipline Guidelines 2024 (Bharat Petroleum వెబ్సైటులో PDF)",
  officialAlso: "iocl.com-లో కూడా ప్రచురితమైంది",
  ctaTitle: "Dealer Kavach గురించి (ప్రకటన)",
  cta: "Dealer Kavach అనేది MDG Services అందించే app. ఇది మీ outlet-కు సంబంధించిన దాఖలు చేయాల్సినవి, పునరుద్ధరణలు, తనిఖీలు, రోజువారీ report-ల లెక్క చూసుకుంటుంది, గడువులకు ముందు మీకు గుర్తు చేస్తుంది. ఇది హిందీ మరియు ఇంగ్లీషులో ఉంటుంది.",
  disclaimerLink: "పూర్తి నిరాకరణ",
  privacy: "గోప్యత",
  updates: "తాజా మార్పులు మరియు అధికారిక PDF",
  company: `MDG Services అనేది ${COMPANY} వాణిజ్య నామం. ఈ కంపెనీ భారతదేశంలో నమోదు అయింది (CIN ${CIN}).`,
  report: "తప్పును తెలియజేయండి లేదా చట్టపరమైన నోటీసు పంపండి",
  english: "ఇంగ్లీష్",
};

/** The notice at the top of every page. */
const notice =
  "Marketing Discipline Guidelines 2024 (MDG 2024) అనేవి చమురు కంపెనీలు తమ dealer-ల కోసం రూపొందించిన నియమాలు; ఇవి dealership ఒప్పందం ద్వారా dealer-లపై వర్తిస్తాయి. ఈ పేజీ MDG Services (VRUOOM Private Limited వాణిజ్య నామం) అందించిన సరళమైన భాషలోని వివరణ. ఇది అధికారిక పాఠం కాదు; IndianOil, BPCL, HPCL లేదా ఏ ప్రభుత్వ సంస్థతోనూ దీనికి సంబంధం లేదు, వీటి ఆమోదం కూడా లేదు. కాబట్టి ఏదైనా చర్య తీసుకునే ముందు చమురు కంపెనీల సొంత వెబ్సైటులలో తాజా మార్గదర్శకాలు, సర్క్యులరులు చూడండి, మీ చమురు కంపెనీ అధికారిని కూడా అడగండి.";

/** The full disclaimer. [heading, text] pairs, in the same order as the English. */
const disclaimer: [string, string][] = [
  ["ఈ పేజీ గురించి", `ఈ పేజీ MDG Services (${COMPANY} వాణిజ్య నామం; CIN ${CIN}) ప్రచురించిన సరళమైన భాషలోని వివరణ. ఇది సాధారణ సమాచారం, దీనిని ఉచితంగా అందిస్తున్నాం. ఇది ఏ నియమానికీ అధికారిక పాఠం కాదు.`],
  ["చమురు కంపెనీలతో లేదా ప్రభుత్వంతో సంబంధం లేదు", `MDG Services ఒక ప్రైవేటు కంపెనీ. Indian Oil Corporation Limited (IndianOil), Bharat Petroleum Corporation Limited (BPCL), Hindustan Petroleum Corporation Limited (HPCL), లేదా ఏ ప్రభుత్వ సంస్థతో గానీ ఈ కంపెనీకి సంబంధం లేదు. వీటిలో ఏదీ దీనిని ఆమోదించలేదు, సమర్థించలేదు; మేము వీటిలో దేని తరఫునా పని చేయడం లేదు. మా పేరులోని "MDG" అక్షరాలే, చమురు కంపెనీలు తమ Marketing Discipline Guidelines కోసం వాడే సంక్షిప్త రూపం కూడా. అంటే వాటితో ఏ సంబంధమూ ఉన్నట్టు కాదు.`],
  ["పేర్లు మరియు చిహ్నాలు", "IndianOil, BPCL, HPCL పేర్లు, వాటి పత్రాల పేర్లు వాటి యజమానులకు చెందినవి. ఎవరి నియమాలను వివరిస్తున్నామో చెప్పడానికి మాత్రమే వాటిని రాస్తున్నాం."],
  ["అధికారిక మూలాన్ని చూడండి", "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024 నుండి అమలు), సంబంధిత సర్క్యులరులను చమురు కంపెనీలు జారీ చేస్తాయి. నియమాలు, మొత్తాలు, తేదీలు మారవచ్చు; సవరణలు బహిరంగంగా ప్రకటించకుండా నేరుగా dealer-లకు చేరవచ్చు. ఏదైనా చర్య తీసుకునే ముందు, చమురు కంపెనీల సొంత వెబ్సైటులలో (iocl.com, bharatpetroleum.in, hindustanpetroleum.com) తాజా పత్రాలను చదవండి, మీ చమురు కంపెనీ అధికారిని అడగండి. ఈ పేజీకి, అధికారిక పత్రానికి మధ్య తేడా ఉంటే, అధికారిక పత్రాన్నే అనుసరించండి."],
  ["మొత్తాల అర్థం", "మార్గదర్శకాల్లో ఉన్న మొత్తాలు తీసుకునే కనీస చర్య. చమురు కంపెనీ దీనికంటే ఎక్కువ చర్య తీసుకోవచ్చు, dealership రద్దు చేయడం వరకు కూడా వెళ్లవచ్చు. ఇక్కడ చూపిన ఏ మొత్తాన్నీ మీరు ఎదుర్కొనే పూర్తి నష్టంగా భావించకండి."],
  ["న్యాయస్థానం మరియు పార్లమెంటు అంశాలు", "మేము న్యాయస్థానం ఉత్తర్వును లేదా పార్లమెంటులో చేసిన ప్రకటనను ప్రస్తావించిన చోట, చూపిన తేదీన ఏమి చెప్పారో మాత్రమే తెలియజేస్తున్నాం. అది మీ outlet-కు వర్తించే నియమం కాదు, అప్పటి నుండి పరిస్థితి మారి ఉండవచ్చు. మీ dealership ఒప్పందం, చమురు కంపెనీ తాజా మార్గదర్శకాలే నిర్ణయిస్తాయి."],
  ["చట్టపరమైన సలహా కాదు", "ఇది సాధారణ సమాచారం, చట్టపరమైన సలహా కాదు. మీ నోటీసు, సమాధానం లేదా అప్పీలు కోసం న్యాయవాదితో లేదా మీ చమురు కంపెనీతో మాట్లాడండి. ఉదాహరణలలో ఉపయోగించిన outlet-లు కల్పితం."],
  ["చివరిగా సరిచూసిన తేదీ", `"సరిచూసిన తేదీ" అంటే, ఈ పేజీని అధికారిక పత్రాలతో చివరిగా పోల్చి చూసిన రోజు. ఆ తర్వాత ఏమీ మారలేదని దీని అర్థం కాదు.`],
  ["తప్పును తెలియజేయండి లేదా చట్టపరమైన నోటీసు పంపండి", `ఏదైనా తప్పు కనిపించినా, మాకు నోటీసు పంపాల్సి వచ్చినా ${EMAIL} చిరునామాకు రాయండి. మేము ప్రతి సందేశాన్ని చదివి, సరిచూసి, పేజీని సరిదిద్దుతాం లేదా తొలగిస్తాం.`],
  ["మా బాధ్యత పరిమితులు", `ఈ పేజీని సరిగ్గా ఉంచడానికి మేము తగిన జాగ్రత్త తీసుకుంటాం. చట్టం అనుమతించిన మేరకు, అధికారిక పత్రాలను చూడకుండా ఈ పేజీపైనే ఆధారపడడం వల్ల కలిగే నష్టానికి MDG Services, ${COMPANY} బాధ్యత వహించవు. చట్టం పరిమితం చేయడానికి అనుమతించని వాటిని ఇది పరిమితం చేయదు; మోసం విషయంలో బాధ్యత, మాకు తెలిసి కూడా సరిదిద్దని తప్పు విషయంలో బాధ్యత దీనికి ఉదాహరణలు. మీ చట్టపరమైన హక్కులపై దీని ప్రభావం ఉండదు.`],
  ["ప్రకటన", `"Dealer Kavach గురించి" అనే శీర్షికతో ఉన్న పెట్టె, Kavach Shuruaat గురించి "ప్రకటన" అని గుర్తించిన భాగం MDG Services అందించే రుసుముతో కూడిన సేవల ప్రకటనలు. ఈ వివరణ ఉచితం; దీనిని చదవడానికి నమోదు చేసుకోవడం గానీ, ఏదైనా కొనడం గానీ అవసరం లేదు.`],
  ["తెలుగు పేజీలు", "తెలుగు పేజీలు సులభంగా చదవడం కోసం రాశాం. తెలుగు పేజీకి, అధికారిక ఇంగ్లీష్ పత్రానికి మధ్య తేడా ఉంటే, అధికారిక ఇంగ్లీష్ పత్రాన్నే అనుసరించండి."],
];

/** One short line for each topic's card on the guides hub. */
const blurb: Record<string, string> = {
  penalties: "తీవ్రమైన, పెద్ద, చిన్న ఉల్లంఘనలు, అమ్మకాలను నిలిపివేసే ప్రధాన మార్గాలు.",
  inspection: "బంకును ఎవరు తనిఖీ చేయవచ్చు, సందర్శనలో ఏమి చూస్తారు, లోపం గుర్తిస్తే తర్వాత ఏమి జరుగుతుంది.",
  density: "15°C వద్ద density: ఎప్పుడు కొలవాలి, density register, density బోర్డు.",
  stock: "tank stock-లో 4% పరిమితి, ఇతర అనుమతించిన నష్టాలు, పరిమితి దాటితే తీసుకునే చర్యలు.",
  quantity: "seal-లు, nozzle సరిచూడడం, 5 litre కొలత పాత్ర, ఇంధనం ఇవ్వడానికి ముందు సున్నా.",
  tanker: "invoice-ను సరిపోల్చడం నుండి density నమోదు చేయడం వరకు 14 దశలు.",
  sampling: "మూడు sample-లు, ప్రతిదాన్ని ఎవరు తీస్తారు, ఎవరు భద్రపరుస్తారు, ఎంత కాలం.",
  service: "గాలి, మరుగుదొడ్డి, ఫోన్, ప్రథమ చికిత్స పెట్టె, తాగునీరు మరియు ఫిర్యాదుల పుస్తకం.",
  automation: "ఆటోమేషన్ ఉన్న outlet-లలో లోపాలను తెలియజేయడం, చేతితో నడిపే విధానానికి రాతపూర్వక అనుమతి.",
  company: "MDG 2024 ప్రకారం చమురు కంపెనీ ఏమి చేయాలి: సరఫరా కేంద్రాల తనిఖీ నుండి శిక్షణ వరకు.",
  sko: "PDS కిరోసిన్ (SKO) టోకు dealer-ల బాధ్యతలు, ఉల్లంఘనలు మరియు జరిమానాలు.",
};

/** The name of each topic (pillar of guide/inventory.ts) in Telugu. */
const pillarNames: Record<string, string> = {
  hub: "మార్గదర్శి",
  penalties: "జరిమానాలు",
  inspection: "తనిఖీలు మరియు నోటీసులు",
  density: "density మరియు నాణ్యత",
  stock: "stock తేడా",
  quantity: "meter-లు మరియు seal-లు",
  tanker: "tanker-ను దించడం",
  sampling: "sample-లు మరియు lab-లు",
  service: "వినియోగదారుల సౌకర్యాలు",
  automation: "ఆటోమేషన్ ఉన్న outlet-లు",
  company: "చమురు కంపెనీ బాధ్యతలు",
  sko: "కిరోసిన్ dealer-లు",
  tools: "సాధనాలు",
};

/** The block of links to the petrol pump guide, in Telugu (same four paths as PUMP_CROSS). */
const pumpCross: MdgCopy["pumpCross"] = {
  heading: "MDG Services నుండి మరిన్ని: పెట్రోల్ బంక్ మార్గదర్శి",
  cards: [
    { path: "/petrol-pump/", title: "భారతదేశంలో పెట్రోల్ బంక్ మార్గదర్శి", description: "బంక్ మొదలుపెట్టడం, లైసెన్సులు పొందడం, నడపడం: తొమ్మిది అంశాలు, ప్రతి వివరం దాని అధికారిక మూలం, తేదీతో పాటు." },
    { path: "/petrol-pump/dealership/", title: "భారతదేశంలో పెట్రోల్ బంక్ ఎలా పెట్టాలి", description: "చమురు కంపెనీల ద్వారా వెళ్లే మార్గం: ఎవరు దరఖాస్తు చేయవచ్చు, dealer-ను ఎలా ఎంపిక చేస్తారు." },
    { path: "/petrol-pump/licences/", title: "పెట్రోల్ బంకుకు కావాల్సిన లైసెన్సులు, NOC-లు", description: "PESO, కాలుష్య నియంత్రణ అనుమతి, అగ్నిమాపక శాఖ అనుమతి ఇంకా ఇతరాలు; ఒక్కొక్కటి ఎవరు ఇస్తారు." },
    { path: "/petrol-pump/equipment/", title: "పెట్రోల్ బంక్ ఎలా పనిచేస్తుంది: tank-లు మరియు dispenser-లు", description: "tank-లు, dispenser-లు, nozzle-లు మరియు ఆవిరి తిరిగి సేకరించే వ్యవస్థ; ప్రతిదాన్ని ఎలా తనిఖీ చేస్తారు." },
  ],
};

/** The title of each explainer video card (VIDEOS of guide/inventory.ts). */
const videos: Record<string, string> = {
  "gen-daily-books": "10 AM లోపు మూడు పుస్తకాలు",
  "gen-density-15": "invoice-పై ఉన్న density",
  "gen-stock-variation": "అనుమతించిన నష్టం ఒకటి కాదు, రెండు",
  "gen-plus-vs-minus": "ఎక్కువ, తక్కువ",
  "gen-inspection-window": "లెక్క మళ్లీ మొదలవుతుంది",
  "gen-cumulative-column": "ఈ నెల అమ్మకాలు",
  "gen-tanker-day": "tanker ఏ రోజుకు చెందుతుంది?",
  "gen-testing-litres": "పరీక్ష కోసం వాడే ఇంధనం",
  "gen-du-seals": "seal-లు మరియు ధ్రువపత్రం",
  "gen-prove-the-meter": "రసీదుతో నిరూపించండి",
  "gen-decantation": "tanker-ను సరిగ్గా tank-లోకి దించండి",
  "gen-dip-settle": "tank-ను స్థిరపడనివ్వండి",
  "gen-invoice-vs-decant": "invoice-లోని litre, dip-లోని litre",
  "gen-water-dip": "నీటి dip",
  "gen-wall-papers": "పుస్తకాలకు ముందు గోడ",
};

export const COPY_MDG: MdgCopy = { ui, notice, disclaimer, blurb, pillarNames, pumpCross, videos };
