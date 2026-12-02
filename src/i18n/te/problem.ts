export const problem = {
  sectionAria: "మేము తీర్చే ఇబ్బంది",
  eyebrow: "ఇబ్బంది",
  /** The tail of the headline is coloured navy, so it is a key of its own:
      the split point can then move to wherever the language needs it. */
  headingLead: "తొమ్మిది portals. పదుల కొద్దీ గడువులు.",
  headingAccent: "మీరు ఒక్కరే.",
  intro:
    "ఎవరూ నేర్పని compliance పనులకు చాలామంది dealers వారానికి గంటల సమయం వెచ్చిస్తారు. ఒక్క గడువు తప్పినా notice రావచ్చు. ఆ పని మొత్తాన్ని कवच చూసుకుంటుంది.",

  /* ── The left-hand panel: the dealer carrying it alone ── */
  aloneLabel: "మీరే చేసుకుంటే",
  aloneBadge: "≈ వారానికి 11 గంటలు",
  /** Four worries, scattered as loose cards. The order matters: the tilt and
      position of each card live in Problem.tsx and are matched by index. */
  chaos: [
    "SDMS subsidy entry గడువు దాటింది",
    "Audit కు density log లేదు",
    "Fire NOC గడువు 3 రోజుల్లో ముగుస్తుంది",
    "Automation ఆగింది. Vendor ఎక్కడ?",
  ],

  /* ── The right-hand panel: the same four, handled ── */
  /** The gold कवच is its own span, so the label is written around it rather
      than as one string: English puts its words before the brand mark,
      Hindi puts "के साथ" after it. Either half may be empty. */
  withLabelBefore: "Dealer's ",
  withLabelAfter: " తో",
  withBadge: "తప్పిన గడువులు: 0",
  handled: [
    "ఉదయం 11 గడువులోపు SDMS filing పూర్తి",
    "ఏడాది పొడవునా inspection కు logs సిద్ధం",
    "Fire NOC ను గడువుకు 9 రోజుల ముందే renew చేశాం",
    "22 నిమిషాల్లో automation మళ్లీ పనిచేసింది",
  ],
};
