import type { PillarId } from "../../data/content";

export const why = {
  eyebrow: "మమ్మల్ని ఎందుకు ఎంచుకోవాలి",
  /** The headline carries a navy tail, so it is split to let the accent
      land on a different part of the sentence in Hindi. */
  headingLead: "Dealers తమ paperwork",
  headingAccent: "మాకు ఎందుకు అప్పగిస్తారు.",
  intro:
    "ఒకే product, ఒకే subscription. అటూ ఇటూ తిరగాల్సిన పని లేదు. ప్రతి dealer compliance app నుంచి కోరుకునే నాలుగు విషయాలు.",
  /** Keyed by PillarId, so a tile never depends on the order of PILLARS. */
  pillars: {
    deadline: {
      title: "గడువు తప్పదు",
      body: "ప్రతి renewal, filing గడువు గమనించి, సమయానికి పూర్తి చేస్తాం.",
    },
    monitoring: {
      title: "నిరంతర monitoring",
      body: "Stock, density, portals ను మూడు నెలలకు ఒకసారి కాకుండా రోజూ చూస్తాం.",
    },
    portals: {
      title: "OMC portals పని మొత్తం",
      body: "SDMS, Dhruva, AAC, QRC, మిగతావన్నీ మేమే చూసుకుంటాం.",
    },
    person: {
      title: "నేరుగా మా team తో మాట",
      body: "ప్రతిరోజూ ఉదయం 9 నుంచి రాత్రి 9 వరకు హిందీ లేదా ఇంగ్లీషులో. ప్రతిసారీ అదే team.",
    },
  } satisfies Record<PillarId, { title: string; body: string }>,
};
