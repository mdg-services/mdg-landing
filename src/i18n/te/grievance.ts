import type { grievance as EN } from "../en/grievance";
import type { GrievanceCategory } from "../../data/content";
export const grievance: typeof EN = {
  pageTitle: "ఫిర్యాదు చేయండి · MDG Services",

  backToHome: "మొదటి పేజీకి తిరిగి వెళ్లండి",

  eyebrow: "ఫిర్యాదులు",
  eyebrowDeva: undefined,
  heading: "ఏదైనా సమస్య వచ్చిందా? మాకు చెప్పండి.",
  intro:
    "మా సేవ, Dealer Kavach app, bill లేదా చెల్లింపు, మా staff, లేదా మీ సమాచారాన్ని మేము చూసుకునే తీరు గురించి ఫిర్యాదు చేయండి. ఏం జరిగిందో రాయండి. మా team నుంచి ఒకరు వివరాలు చూసి మీకు సమాధానం ఇస్తారు.",
  metaDescription:
    "మా సేవ, Dealer Kavach app, bill, మా staff లేదా మీ సమాచారాన్ని మేము చూసుకునే తీరు గురించి ఫిర్యాదు చేయండి. మా team నుంచి ఒకరు చూసి సమాధానం ఇస్తారు.",
  callLead: "ఎవరితోనైనా మాట్లాడాలనుకుంటున్నారా?",
  callLink: "మాకు call చేయండి",
  callEnd: ".",

  sectionAria: "ఫిర్యాదు నమోదు",
  formAria: "ఫిర్యాదు చేయండి",
  requiredLead: "ఏ గడికి",
  requiredTail: "గుర్తు ఉందో దాన్ని తప్పక నింపాలి.",
  fields: {
    name: { label: "మీ పేరు", placeholder: "రమేష్ కుమార్" },
    mobile: { label: "మీ mobile", placeholder: "మీ mobile number" },
    email: {
      label: "మీ email",
      placeholder: "మీ email రాయండి",
      hint: "మీ ఫిర్యాదు number ఈ చిరునామాకు వస్తుంది.",
    },
    outlet: {
      label: "Pump పేరు లేదా SAP code",
      placeholder: "Sai Petroleums, అలీగఢ్",
      hint: "మీరు pump నడుపుతుంటే.",
    },
    message: {
      label: "ఏం జరిగింది",
      placeholder:
        "ఏం సమస్య వచ్చిందో, ఎప్పుడు వచ్చిందో చెప్పండి. ఎంత వివరంగా రాస్తే అంత సులువుగా సహాయం చేయగలం.",
    },
  },
  categoryLegend: "దేని గురించి",
  categories: {
    service: "మా సేవ",
    app: "Dealer Kavach app",
    billing: "Bill లేదా చెల్లింపు",
    staff: "మా staff",
    privacy: "గోప్యత లేదా మీ సమాచారం",
    other: "వేరే విషయం",
  } satisfies Record<GrievanceCategory, string>,

  messageCount: "{n} / {max}",
  messageShort: "మరో కొంచెం రాయండి. కనీసం 10 అక్షరాలు ఉండాలి.",

  errorGeneric: "మీ ఫిర్యాదు పంపలేకపోయాం. మళ్లీ ప్రయత్నించండి.",
  errorBusy: "ప్రస్తుతం మీ నుంచి మరో ఫిర్యాదు తీసుకోలేం. కాసేపయ్యాక మళ్లీ ప్రయత్నించండి.",
  errorCallLink: "లేదా ఇప్పుడే మాకు call చేయండి",
  errorEnd: ".",
  errorField: {
    email: "Email చిరునామా సరిగ్గా ఉన్నట్టు లేదు. సరిచూడండి.",
    mobile: "Mobile number సరిగ్గా ఉన్నట్టు లేదు. సరిచూడండి.",
    message: "“ఏం జరిగింది” అనే గడిలో రాసినది సరిచూడండి.",
  },
  privacy: "ఈ విషయం చూసి మీకు సమాధానం ఇవ్వడానికి మాత్రమే మీ వివరాలు వాడతాం.",
  submit: "ఫిర్యాదు పంపండి",
  submitting: "పంపుతున్నాం…",

  success: {
    badge: "ఫిర్యాదు అందింది",
    heading: "ధన్యవాదాలు. మీ ఫిర్యాదు మాకు అందింది.",
    numberLabel: "మీ ఫిర్యాదు number",
    emailed:
      "మీ ఫిర్యాదు number ను {email} కు email చేశాం. కనిపించకపోతే spam ఫోల్డర్లో చూడండి.",
    notEmailed: "ఈ number రాసిపెట్టుకోండి. {email} కు email రాకపోతే ఈ number ఒక్కటే చాలు.",
    keep: "దీని గురించి call చేసినా, రాసినా ఈ number చెప్పండి.",
    bodyLead: "మా team నుంచి ఒకరు వివరాలు చూసి మీకు సమాధానం ఇస్తారు. అంతవరకు ఆగలేరా?",
    callLink: "మాకు నేరుగా call చేయండి",
    bodyEnd: ".",
  },
};
