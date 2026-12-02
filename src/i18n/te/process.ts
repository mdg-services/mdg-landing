import type { StepId } from "../../data/content";

export const process = {
  eyebrow: "ఎలా పనిచేస్తుంది",
  /** The headline carries a navy tail, so it is split to let the accent
      land on a different part of the sentence in Hindi. */
  headingLead: "మొదటి call నుంచి మొదటి విడత పనులు పూర్తయ్యే వరకు",
  headingAccent: "రెండు వారాల్లోపే.",
  intro:
    "మూడు దశలు, సులువైన మాటల్లో. ఏవి తీసుకోవాలో మీరే నిర్ణయిస్తారు. మొదలుపెట్టే ముందు ధర రాతపూర్వకంగా ఖరారు చేస్తాం.",
  /** Keyed by StepId, so a step never depends on the order of STEPS.
      `when` is the day range above the title; the numeral beside it comes
      from content.ts and is the same in both languages. */
  steps: {
    call: {
      when: "రోజు 1",
      title: "ఒక call, సూటిగా మాట",
      body: "Phone లో మీ pump గురించి హిందీ లేదా ఇంగ్లీషులో చెప్పండి. Forms లేవు. అర్థం కాని మాటలు లేవు.",
    },
    pick: {
      when: "రోజు 2 నుంచి 3",
      title: "మీకు కావాల్సినవి మీరే ఎంచుకోండి",
      body: "మీ dealership కు సరిపోయే modules మొదలుపెట్టండి. ఏవి కావాలో మీరే నిర్ణయిస్తారు. ధర రాతపూర్వకంగా ఖరారవుతుంది.",
    },
    live: {
      when: "రోజు 4 నుంచి 7",
      title: "అదే వారం పని మొదలు",
      body: "ఏడు రోజుల్లో onboarding పూర్తి. మీ outlet అదే వారం app లో పని మొదలుపెడుతుంది.",
    },
  } satisfies Record<StepId, { when: string; title: string; body: string }>,
};
