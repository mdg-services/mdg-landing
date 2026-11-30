import type { services as EN } from "../en/services";

/* The `covers` entries are chips, so each one stays short. Portal and scheme
   names (SDMS, DSR, DAR, Dhruva, MDT, QRC, AAC, DOD, XTRA) stay in Latin letters. */
export const services: typeof EN = {
  eyebrow: "app ਦੇ ਅੰਦਰ",

  /* The trailing space on the lead is the gap before the coloured half. */
  headingLead: "ਨੌਂ ਕੰਮ, ਜੋ app ",
  headingAccent: "ਤੁਹਾਡੇ ਲਈ ਸੰਭਾਲਦਾ ਹੈ।",

  intro: "ਜੋ ਤੁਹਾਡੇ pump ਨੂੰ ਚਾਹੀਦਾ ਹੈ, ਉਹ ਚਾਲੂ ਕਰੋ। ਬਾਕੀ ਬੰਦ ਰਹਿਣ ਦਿਓ।",

  labelDeva: "ਸੇਵਾਵਾਂ",
  labelLatin: undefined,

  items: {
    sdms: {
      title: "SDMS compliance",
      blurb: "SDMS ਦੀ ਹਰ entry ਭਰੀ ਜਾਂਦੀ ਹੈ, update ਹੁੰਦੀ ਹੈ ਅਤੇ ਉਸ ਦਾ follow-up ਵੀ ਹੁੰਦਾ ਹੈ, ਤਾਂ ਜੋ ਤੁਹਾਡੀ dealership ਦਾ record ਸਾਫ਼ ਰਹੇ।",
      covers: ["Subsidy", "Work permit", "Safety & Swachhta", "ਮਹੀਨੇ ਦੀ ਮਜ਼ਦੂਰੀ", "Declaration", "DAR automation"],
      metric: "ਕੋਈ filing ਬਾਕੀ ਨਹੀਂ",
    },
    mdg: {
      title: "MDG compliance",
      blurb: "stock ਅਤੇ density 'ਤੇ ਰੋਜ਼ ਨਜ਼ਰ। notice ਬਣਨ ਤੋਂ ਪਹਿਲਾਂ ਹੀ variation ਦਾ ਪਤਾ ਲੱਗ ਜਾਂਦਾ ਹੈ।",
      covers: ["stock variation ਦੀ ਨਿਗਰਾਨੀ", "DSR", "density ਦੀ ਜਾਂਚ", "toilet ਦੀ ਸਾਂਭ-ਸੰਭਾਲ", "sample inspection"],
      metric: "variation ਦਾ ਪਹਿਲਾਂ ਹੀ ਪਤਾ",
    },
    inspection: {
      title: "Inspection compliance",
      blurb: "Records, logs ਅਤੇ samples ਸਾਰਾ ਸਾਲ inspection ਲਈ ਤਿਆਰ ਰਹਿੰਦੇ ਹਨ। team ਆਵੇ ਤਾਂ ਕੁਝ ਵੀ ਘੱਟ ਨਹੀਂ ਨਿਕਲਦਾ।",
      covers: ["Dhruva", "MDT", "QRC", "AAC", "Mobile lab", "DO team"],
      metric: "ਹਮੇਸ਼ਾ inspection ਲਈ ਤਿਆਰ",
    },
    reminder: {
      title: "ਕਾਗ਼ਜ਼ਾਂ ਦੇ reminders",
      blurb: "ਹਰ licence, renewal ਅਤੇ filing ਦੀ ਤਾਰੀਖ਼ 'ਤੇ ਨਜ਼ਰ। ਕਿਸੇ ਦੀ ਵੀ ਮਿਆਦ ਪੁੱਗਣ ਤੋਂ ਪਹਿਲਾਂ ਸਾਫ਼ reminder ਮਿਲਦਾ ਹੈ।",
      covers: ["Licences", "Renewals", "Fire NOC", "Weights & measures", "Explosives"],
      metric: "22 ਤਾਰੀਖ਼ਾਂ 'ਤੇ ਨਜ਼ਰ",
    },
    automation: {
      title: "Automation support",
      blurb: "ਐਤਵਾਰ ਦੀ ਰਾਤ ਨੂੰ automation ਬੰਦ ਹੋ ਜਾਵੇ, ਤਾਂ ਉਸੇ ਵੇਲੇ ਪਤਾ ਲੱਗ ਜਾਂਦਾ ਹੈ ਅਤੇ ਮੁੜ ਚਾਲੂ ਹੋਣ ਤੱਕ ਉਸ ਦਾ ਪਿੱਛਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।",
      covers: ["ਖ਼ਰਾਬੀ ਦੀ ਪਛਾਣ", "vendor ਨਾਲ ਤਾਲਮੇਲ", "ਨਿਯਮਾਂ ਮੁਤਾਬਕ config", "ਚਾਲੂ ਰਹਿਣ 'ਤੇ ਨਜ਼ਰ"],
      metric: "ਖ਼ਰਾਬੀ ਦੱਸੀ ਜਾਂਦੀ ਹੈ, ਲੱਭਣੀ ਨਹੀਂ ਪੈਂਦੀ",
    },
    webportal: {
      title: "Web portal support",
      blurb: "nozzle, tank ਜਾਂ pipeline, ਹਰ ਸ਼ਿਕਾਇਤ ਸਹੀ portal 'ਤੇ ਦਰਜ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਹੱਲ ਹੋਣ ਤੱਕ ਉਸ ਦਾ ਪਿੱਛਾ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। Drills ਅਤੇ fillups ਵੀ ਦਰਜ ਹੁੰਦੇ ਹਨ।",
      covers: ["ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰਨਾ", "Nozzle / tank / pipeline", "Mock drill", "ATR fillups"],
      metric: "ਦਰਜ ਹੋਣ ਤੋਂ ਹੱਲ ਹੋਣ ਤੱਕ ਨਜ਼ਰ",
    },
    xtra: {
      title: "XTRA campaign support",
      blurb: "XTRA Rewards ਦਾ enrolment ਅਤੇ OMC ਦੀਆਂ promotional ਮੁਹਿੰਮਾਂ। Enrolment ਅਤੇ campaign ਦੀ progress ਇੱਕੋ ਥਾਂ ਦਿਸਦੀ ਹੈ।",
      covers: ["ਗਾਹਕਾਂ ਦਾ enrolment", "promotional ਕੰਮ", "target ਦਾ ਪਿੱਛਾ", "campaign report"],
      metric: "Enrolment ਅਤੇ progress ਇੱਕੋ ਥਾਂ",
    },
    dod: {
      title: "D.O.D ਅਤੇ ਸਮੇਂ ਸਿਰ stock",
      blurb: "DOD facility ਸੰਭਾਲੀ ਜਾਂਦੀ ਹੈ, ਹੱਥ ਵਿੱਚ ਮੌਜੂਦ stock 'ਤੇ ਨਜ਼ਰ ਰਹਿੰਦੀ ਹੈ, ਅਤੇ deliveries ਸਮੇਂ ਸਿਰ ਆਉਣ ਲਈ reminders ਮਿਲਦੇ ਹਨ।",
      covers: ["DOD facility ਦੀ ਸੰਭਾਲ", "stock ਦੀ ਨਿਗਰਾਨੀ", "delivery reminders", "ਹਿਸਾਬ ਦਾ ਮਿਲਾਨ"],
      metric: "ਕੱਲ੍ਹ ਦਾ ਹਿਸਾਬ ਸਵੇਰ ਤੱਕ ਮਿਲਾਇਆ ਜਾਂਦਾ ਹੈ",
    },
    preparepro: {
      title: "Prepare Pro Manager",
      blurb: "ਇਸ ਕਾਰੋਬਾਰ ਦਾ ਤਜਰਬਾ ਤੁਹਾਡੀ team ਦੇ ਅੰਦਰ ਹੀ ਬਣ ਜਾਂਦਾ ਹੈ: ਅਗਵਾਈ, ਸੰਭਾਲਣ ਦਾ ਹੁਨਰ, ਅਤੇ ਉਹ ਫ਼ੈਸਲੇ ਜਿਨ੍ਹਾਂ ਨਾਲ pump ਚੰਗਾ ਚੱਲਦਾ ਹੈ।",
      covers: ["ਕਾਰੋਬਾਰ ਦਾ ਤਜਰਬਾ", "ਅਗਵਾਈ ਦਾ ਹੁਨਰ ਵਧਾਉਣਾ", "team ਸੰਭਾਲਣਾ", "ਫ਼ੈਸਲੇ ਲੈਣਾ"],
      metric: "team ਦੇ ਅੰਦਰ ਹੀ ਬਣਦਾ ਹੈ",
    },
  },
};
