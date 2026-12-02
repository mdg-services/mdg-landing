import type { StatId } from "../../data/content";

/** The words beside one counter. */
type StatCopy = {
  label: string;
  /**
   * A small Devanagari gloss printed next to an English label. It exists to
   * put a familiar word in front of a Hindi-first reader who is on the
   * English page, so the Hindi page sets it to `undefined` throughout.
   */
  hi?: string;
  note: string;
};

/* Keyed by the id in content.ts rather than by position, so re-ordering the
   counters can never silently re-label one. */
const stats: Record<StatId, StatCopy> = {
  matched: {
    label: "Dealer సొంత పుస్తకంతో సరిపడిన లెక్కలు",
    hi: "లెక్కలు",
    note: "Dealers సొంత పుస్తకాలతో 557 లెక్కలు పోల్చి చూశాం. తేడా ఉన్నవి మీకు చూపిస్తాం.",
  },
  items: {
    label: "గడువు చూస్తున్న compliance పనులు",
    hi: "పనులు",
    note: "ఒక్కో outlet కు 9 రకాల గడువులు. రోజువారీ పని నుంచి రెండేళ్లకొకసారి చేసే పని వరకు",
  },
  cycles: {
    label: "మళ్లీ వచ్చే పనుల గడువులు",
    /* This counter has never carried a gloss. The key is spelled out anyway
       so both languages hold the same set of keys. */
    hi: undefined,
    note: "రోజువారీ తనిఖీ నుంచి రెండేళ్లకొకసారి వచ్చే licence వరకు",
  },
  languages: {
    label: "అంతటా అందుబాటులో ఉన్న భాషలు",
    hi: "భాషలు",
    note: "ప్రతి screen, ప్రతి report, ప్రతి శిక్షణ వీడియో హిందీ, ఇంగ్లీషులో",
  },
};

export const numbers = {
  /** The accessible name of the section, not printed on the page. */
  ariaLabel: "లెక్కల్లో",
  eyebrow: "లెక్కల్లో",
  /* The headline breaks on a <br />, so each line is its own key and the
     break can fall somewhere else in another language. */
  headingLine1: "ఈ లెక్కలకు",
  headingLine2: "ఆధారం అడగండి.",
  stats,
};
