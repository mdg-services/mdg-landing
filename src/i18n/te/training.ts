/** The video library band (the explainers at /videos), and the four figures beside it. */
export const training = {
  sectionAria: "శిక్షణ",
  /* Not rendered today: the section carries no eyebrow on purpose. Kept so
     the copy exists in both languages if the design ever asks for one. */
  eyebrow: "హిందీలో నేర్చుకోండి",
  heading: "ఇరవై ఆరు చిన్న వీడియోలు. ఇరవై నిమిషాల్లో నియమాలు అర్థమవుతాయి",
  body: "మూడు రోజుల deposit గడువు, stock తేడా, tanker నుంచి fuel దించడం, invoice పై density. ఒక్కోటి దాదాపు ఒక నిమిషం. హిందీ, ఇంగ్లీషులో, తెరపై మాటలతో సహా. Internet నెమ్మదిగా ఉన్న phone లోనూ చూడవచ్చు. ఒక్కో భాషలో మొత్తం వీడియోల చిన్న version 9 MB.",
  cta: "వీడియోలు చూడండి",
  /* `figure` is the big gold number, `label` the line under it. Both are
     translatable: the unit travels with the figure ("20 min", "9 MB"). The
     minutes are per language, because the English cuts run shorter than the
     Hindi ones (20.2 against 22.3); scripts/videos.check.ts holds both. */
  facts: [
    { figure: "26", label: "వీడియోలు" },
    { figure: "20 నిమి", label: "మొత్తం" },
    { figure: "241", label: "నేరుగా చూడగల భాగాలు" },
    { figure: "9 MB", label: "ఒక భాషలోని మొత్తం వీడియోలకు, 2G లో కూడా" },
  ],
};
