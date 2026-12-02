import type { ExtraId } from "../../data/content";

/** The navy "More services?" band that sits under the nine core services. */
export const extras = {
  sectionAria: "మరిన్ని సేవలు",
  eyebrow: "ఇంకా సేవలు కావాలా?",
  heading: "ఆ తొమ్మిది కాకుండా ఇవీ చూస్తాం:",
  intro:
    "మీ outlet కు తగ్గట్టు subscription ఉంటుంది. మీ dealership పెరిగే కొద్దీ తీసుకునే సేవలను పెంచుకోవచ్చు.",
  /* Keyed by id, not by position: the component zips these onto EXTRAS. */
  items: {
    payments: {
      title: "Digital చెల్లింపుల లెక్కలు సరిపోల్చడం",
      note: "UPI, card, wallet రసీదుల లెక్కలు రోజూ సరిపోల్చడం",
    },
    safety: {
      title: "భద్రత సమస్యకు వెంటనే స్పందన",
      note: "ఏదైనా ఘటన జరిగితే అప్పుడే చూసుకోవడం",
    },
    accounts: {
      title: "Account సహాయం",
      note: "Statements, చిన్న follow-ups చూసుకోవడం",
    },
    cyber: {
      title: "Cyber భద్రత",
      note: "మీ dealership data, logins రక్షణ",
    },
  } satisfies Record<ExtraId, { title: string; note: string }>,
};
