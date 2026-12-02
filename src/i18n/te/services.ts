import type { ServiceId } from "../../data/content";

/**
 * One card in the nine-card grid.
 *
 * `covers` are chips, so every entry has to stay chip-short. The portal,
 * scheme and instrument names inside them (SDMS, DSR, DAR, Dhruva, MDT,
 * QRC, AAC, DOD, XTRA) belong to other people's systems and stay in Latin
 * script in every language, because that is how a dealer sees them on the
 * screens they already use.
 */
type ServiceCard = {
  title: string;
  blurb: string;
  covers: string[];
  metric: string;
};

export const services = {
  eyebrow: "App లో ఏముంది",

  /* The headline runs on into a navy tail, so it is two keys rather than one
     sentence with a marker in it: the point where the colour starts moves
     with the language. The trailing space on the lead is deliberate; it is
     the gap before the coloured half. */
  headingLead: "ఈ తొమ్మిది పనులూ",
  headingAccent: "app సమయానికి చూసుకుంటుంది.",

  intro: "మీ pump కు కావాల్సినవి మొదలుపెట్టండి. మిగతావి వద్దనుకుంటే వదిలేయండి.",

  /* The section's own name, set twice at the foot of the header: the
     Devanagari word, then its Latin gloss. On the Hindi page the pair would
     say the same thing twice, so Hindi leaves `labelLatin` as `undefined`
     and the component drops that span. Write `undefined` there, not an
     empty string, or the development parity check will call it a hole. */
  labelDeva: "సేవలు",
  labelLatin: "సేవలు" as string | undefined,

  /* Keyed by id, not by position: the component looks each card up by
     `s.id`, so the order of SERVICES in content.ts can change freely. */
  items: {
    sdms: {
      title: "SDMS compliance",
      blurb: "ప్రతి SDMS entry ని file చేసి, update చేసి, పని పూర్తయ్యే వరకు చూస్తాం. మీ dealership కు ఇబ్బంది రాకుండా చూసుకుంటాం.",
      covers: ["Subsidy", "Work permit", "భద్రత, Swachhta", "నెల జీతాలు", "Declaration", "DAR automation"],
      metric: "File చేయాల్సినవి ఏవీ మిగలవు",
    },
    mdg: {
      title: "MDG compliance",
      blurb: "Stock, density రోజూ చూస్తాం. తేడా వల్ల notice రాకముందే గుర్తిస్తాం.",
      covers: ["Stock తేడాల monitoring", "DSR", "Density తనిఖీ", "మరుగుదొడ్డి సంరక్షణ", "Sample inspection"],
      metric: "తేడా ముందే తెలుస్తుంది",
    },
    inspection: {
      title: "Inspection compliance",
      blurb: "ఏడాది పొడవునా records, logs, samples ను inspection కు సిద్ధంగా ఉంచుతాం. Team వచ్చేసరికి ఏమీ లోటు ఉండదు.",
      covers: ["Dhruva", "MDT", "QRC", "AAC", "Mobile lab", "DO team"],
      metric: "ఎప్పుడూ inspection కు సిద్ధం",
    },
    reminder: {
      title: "పత్రాల గడువుల గుర్తు",
      blurb: "ప్రతి licence, renewal, filing గడువు చూస్తాం. గడువు ముగిసే ముందే స్పష్టంగా గుర్తుచేస్తాం.",
      covers: ["Licences", "Renewals", "Fire NOC", "Weights & measures", "పేలుడు పదార్థాలు"],
      metric: "22 పనుల గడువులు చూస్తాం",
    },
    automation: {
      title: "Automation సహాయం",
      blurb: "ఆదివారం రాత్రి automation ఆగినా వెంటనే గుర్తుపెట్టి, మళ్లీ పనిచేసేవరకు చూస్తాం.",
      covers: ["లోపం ఎక్కడో తెలుసుకోవడం", "Vendor తో మాట్లాడి పని చేయించడం", "నియమాలకు తగ్గ config", "పనిచేస్తున్న సమయం చూడడం"],
      metric: "Automation ఆగిన వెంటనే తెలుస్తుంది",
    },
    webportal: {
      title: "Web portal సహాయం",
      blurb: "Nozzle, tank, pipeline దేనిలో సమస్య వచ్చినా సరైన portal లో ఫిర్యాదు చేసి, పరిష్కారం అయ్యేవరకు చూస్తాం. Drills, fillups నమోదు చేస్తాం.",
      covers: ["ఫిర్యాదు నమోదు", "Nozzle / tank / pipeline", "Mock drill", "ATR fillups"],
      metric: "ఫిర్యాదు నుంచి పరిష్కారం వరకు చూసుకుంటాం",
    },
    xtra: {
      title: "XTRA campaign సహాయం",
      blurb: "XTRA Rewards నమోదు, OMC ప్రచార కార్యక్రమాలు చూసుకుంటాం. నమోదు, campaign ఎంతవరకు వచ్చిందో ఒకే చోట కనిపిస్తుంది.",
      covers: ["Customer నమోదు", "ప్రచార కార్యక్రమం", "లక్ష్యం చేరే వరకు చూసుకోవడం", "Campaign report"],
      metric: "నమోదు, పని ఎంతవరకు వచ్చిందో ఒకే చోట",
    },
    dod: {
      title: "D.O.D, stock సమయపాలన",
      blurb: "DOD సదుపాయం, చేతిలో ఉన్న stock చూస్తాం. Deliveries సమయానికి రావడానికి గుర్తుచేస్తాం.",
      covers: ["DOD సదుపాయం నిర్వహణ", "Stock monitoring", "Delivery గడువు గుర్తు", "లెక్కలు సరిపోల్చడం"],
      metric: "నిన్నటి లెక్కలు ఉదయానికల్లా సరిపోలుస్తాం",
    },
    preparepro: {
      title: "Pro Manager ను తయారు చేయడం",
      blurb: "Pump బాగా నడపడానికి కావాల్సిన రంగ అనుభవం, నాయకత్వం, నిర్వహణ, నిర్ణయాలు తీసుకునే నేర్పు మీ team కు అందిస్తాం.",
      covers: ["ఈ రంగంలో అనుభవం", "నాయకత్వం నేర్పడం", "Team నిర్వహణ", "నిర్ణయాలు తీసుకోవడం"],
      metric: "మీ team లోనే ఈ నేర్పు",
    },
  } satisfies Record<ServiceId, ServiceCard>,
};
