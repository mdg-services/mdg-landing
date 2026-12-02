/* ─────────────────────────────────────────────────────────────
   The assistant widget.

   Every visible string in `src/components/assist/**` comes from
   here. The widget answers a dealer who is standing on a
   forecourt with one hand on a phone, so the sentences are short
   and the buttons say what happens next.

   One rule runs through all of it: this assistant exists so that
   fewer people have to ring the office, so it never offers the
   toll-free number while it is answering. A dead end offers a
   callback, which still keeps the call off the inbound line. The
   number appears only where nothing else can work: the assistant
   is unreachable, it could not answer at all, or every live line
   is taken. Even there it comes second, under the callback.

   `{n}`, `{mobile}` and `{time}` are filled in where
   they are used, so each language can put them where the
   sentence wants them.
   ───────────────────────────────────────────────────────────── */

export const assist = {
  /** The floating button. The only assistant string a visitor sees
      before they tap it, so it says what it does. */
  launcher: {
    aria: "MDG ను ప్రశ్న అడగండి",
    close: "ఈ గడిని మూసేయండి",
    /** Beside the button on a phone, where the panel does not open itself. */
    invite: "మమ్మల్ని ఏదైనా అడగండి",
  },

  panel: {
    title: "MDG ను అడగండి",
    subtitle: "రాయండి, మాట్లాడి పంపండి లేదా మాతో నేరుగా మాట్లాడండి.",
    close: "మూసేయండి",
    langAria: "జవాబు వచ్చే భాష",
    loading: "తెరుస్తున్నాం",
    /** Shown above the first message, so nobody has to guess what to ask. */
    greeting:
      "Marketing guidelines గురించి లేదా MDG Services చేసే పనుల గురించి అడగండి. హిందీ లేదా ఇంగ్లీషులో జవాబు దొరుకుతుంది.",
    /** The three ways in, spelled out under the greeting. */
    hint: "కింద రాయండి, mic నొక్కి మాట్లాడండి లేదా నేరుగా మాట్లాడటానికి ఆ బటన్ నొక్కండి.",
  },

  chat: {
    /** Above a spoken question, so a misheard word is obvious straight away. */
    heard: "మాకు వినిపించినది",
    heardNote: "మీరు చెప్పింది ఇలా కాదా? అయితే కింద రాయండి.",
    /* ── The spoken answer, played as a voice note ── */
    voicePlay: "జవాబు వినండి",
    voicePause: "ఆపండి",
    voiceSeek: "వినిపించే జవాబులో ముందు లేదా వెనక్కి వెళ్లండి",
    /** The player takes itself away rather than sitting there dead. */
    voiceFailed: "జవాబు వినిపించలేదు. అదే జవాబు పైన రాసి ఉంది.",
    thinking: "ఒక్క క్షణం",
    /** The live region while nothing is happening. */
    ready: "సిద్ధం",
  },

  composer: {
    placeholder: "మీ ప్రశ్న రాయండి",
    /** Types itself into the empty box, so nobody has to guess what to ask. */
    typedHint: "mdgservices అంటే ఏమిటి?",
    aria: "మీ ప్రశ్న",
    sendAria: "ప్రశ్న పంపండి",
    /** Only appears once they are near the limit. */
    charsLeft: "ఇంకా {n}",
    tooLong: "600 అక్షరాల్లోపు రాయండి.",
  },

  voice: {
    tap: "మాట్లాడటానికి నొక్కండి",
    tapAria: "మీ ప్రశ్న చెప్పడానికి నొక్కండి",
    preparing: "Microphone సిద్ధం చేస్తున్నాం",
    recording: "చెప్పండి. పంపడానికి మళ్లీ నొక్కండి.",
    /** Sits in the composer while the microphone is open. */
    listening: "వింటున్నాం…",
    secondsLeft: "ఇంకా {n}s",
    stopAria: "ఆపి పంపండి",
    tooShort: "చెప్పింది మరీ తక్కువగా ఉంది. Microphone నొక్కి మాట్లాడండి.",
    silent: "ఏమీ వినిపించలేదు. Microphone చూసి మళ్లీ ప్రయత్నించండి.",
  },

  /* ── Microphone permission. Never a file picker, never the camera. ── */
  mic: {
    deniedTitle: "Browser నుంచి microphone కు అనుమతి లేదు",
    deniedBody:
      "ఈ పేజీకి microphone వాడే అనుమతి మీ browser ఇవ్వలేదు. Browser site settings లో అనుమతి ఇచ్చి మళ్లీ ప్రయత్నించండి లేదా మీ ప్రశ్న ఇక్కడ రాయండి.",
    missingTitle: "Microphone కనిపించలేదు",
    missingBody: "ఈ పరికరంలో microphone ఉన్నట్టు లేదు. మీ ప్రశ్న ఇక్కడ రాయండి.",
    unsupportedTitle: "ఈ browser లో record చేయలేం",
    unsupportedBody:
      "ఈ browser పేజీ నుంచి శబ్దాన్ని record చేయనివ్వదు. మీ ప్రశ్న ఇక్కడ రాయండి.",
    busyTitle: "Microphone వాడుకలో ఉంది",
    busyBody:
      "మరో app microphone వాడుతున్నట్టు ఉంది. దాన్ని మూసి మళ్లీ ప్రయత్నించండి లేదా మీ ప్రశ్న ఇక్కడ రాయండి.",
    typeInstead: "బదులుగా రాయండి",
  },

  /* ── The live call ── */
  call: {
    /** This is the browser call, not our phone number. It has been mistaken
        for the latter, hence the wording and the waveform glyph. */
    start: "నేరుగా మాట్లాడండి",
    startAria: "గొంతుతో ప్రశ్న అడగండి",
    /** The chip that sits on the call for the whole of it. The assistant also
        says the recording notice out loud the moment the call connects, so
        there is nothing to tap through and nothing hidden. */
    recording: "మాటలు record అవుతున్నాయి",

    connecting: "కలుపుతున్నాం…",
    listening: "వింటున్నాం…",
    thinking: "ఒక్క క్షణం…",
    speaking: "మాట్లాడుతున్నాం",
    ended: "Call ముగిసింది",

    /** Under the status, while the line is quiet and waiting. */
    justTalk: "మాట్లాడండి. ఏ బటన్ పట్టుకోనక్కర్లేదు.",
    elapsedAria: "ఈ call సమయం",

    mute: "శబ్దం ఆపండి",
    unmute: "శబ్దం తిరిగి పెట్టండి",
    muteAria: "Microphone ఆపండి",
    unmuteAria: "Microphone మళ్లీ మొదలుపెట్టండి",
    muted: "Microphone ఆగి ఉంది",

    /** Hands free is the call. Holding a button is the way out of a noisy
        forecourt, offered quietly and never in the way. */
    trouble: "మీ మాటలు సరిగా వినిపించడం లేదా? నొక్కి పట్టుకుని మాట్లాడండి",
    handsFree: "నొక్కకుండా మళ్లీ మాట్లాడండి",
    talk: "నొక్కి పట్టుకుని మాట్లాడండి",
    talkAria: "ఈ బటన్ నొక్కి పట్టుకుని మాట్లాడండి",
    release: "మాట్లాడటం పూర్తయ్యాక వదలండి",
    /** Shown only in the last three minutes. */
    remaining: "ఇంకా {time}",
    end: "Call ముగించండి",
    endAria: "Call ముగించండి",

    /** Handshake refusals, each one distinct. */
    refusedUnauthorized:
      "ఈ సంభాషణకు ఇచ్చిన సమయం ముగిసింది. ఈ గడి మూసి మళ్లీ తెరిస్తే కొత్తగా మొదలవుతుంది.",
    refusedBlocked:
      "Call కలవలేదు. మీ నంబరు ఇవ్వండి. మా team లో ఒకరు తిరిగి call చేస్తారు.",
    refusedCapacity: "ప్రస్తుతం మా lines అన్నీ busy గా ఉన్నాయి.",
    refusedCapacityBody:
      "ఒకేసారి కొన్ని calls మాత్రమే చేయవచ్చు. మీ నంబరు ఇవ్వండి. మా team లో ఒకరు తిరిగి call చేస్తారు.",
    refusedDisabled:
      "ప్రస్తుతం నేరుగా మాట్లాడే calls అందుబాటులో లేవు. మీ ప్రశ్న ఇక్కడ రాయండి లేదా తిరిగి call చేయడానికి మీ నంబరు ఇవ్వండి.",
    refusedGeneric:
      "Call కలవలేదు. మీ ప్రశ్న ఇక్కడ రాయండి లేదా మీ నంబరు ఇవ్వండి. మా team లో ఒకరు తిరిగి call చేస్తారు.",
    lost: "Connection తెగింది. మళ్లీ కలపడానికి చూస్తున్నాం.",
    /** After the retries have run out. Shown on the "call ended" card. */
    lostForGood: "మళ్లీ కలపలేకపోయాం. Call ముగిసింది.",

    endedTitle: "Call ముగిసింది",
    /** Plain words for every reason the server can give. */
    reasons: {
      visitorLeft: "మీరు call ముగించారు.",
      inactivity: "కొంతసేపు శబ్దం లేకపోవడంతో call ముగిసింది.",
      maxDuration: "ఒక్క call కు ఇచ్చిన సమయం ముగిసింది.",
      maxTurns: "ఈ call లో చాలా విషయాలు మాట్లాడాం.",
      speechBudget: "ఒక్క call కు ఉన్న పరిమితి పూర్తయింది.",
      abuse: "Call ముగిసింది.",
      blocked: "Call ముగిసింది.",
      error: "ఏదో సమస్య వచ్చి call ఆగింది.",
      capacity: "ఈ line మరో call కు అవసరమైంది.",
      shutdown: "మా system మళ్లీ మొదలవుతోంది.",
    },
  },

  /* ── Lead capture and escalation ── */
  lead: {
    open: "తిరిగి call చేయమని అడగండి",
    openAria: "తిరిగి call చేయడానికి మీ నంబరు ఇవ్వండి",
    title: "మేము తిరిగి call చేయాలా?",
    intro: "మీ నంబరు ఇవ్వండి. ఉదయం 9 నుంచి రాత్రి 9 వరకు మా team లో ఒకరు గంటలోపు తిరిగి call చేస్తారు.",
    name: "మీ పేరు",
    namePlaceholder: "Ramesh Kumar",
    place: "మీ ఊరు",
    placePlaceholder: "Aligarh",
    mobile: "Mobile number",
    mobilePlaceholder: "9XXXXXXXXX",
    mobileHint: "6, 7, 8 లేదా 9 తో మొదలయ్యే 10 అంకెలు.",
    mobileInvalid: "6, 7, 8 లేదా 9 తో మొదలయ్యే 10 అంకెల mobile number ఇవ్వండి.",
    nameRequired: "దయచేసి మీ పేరు రాయండి.",
    submit: "పంపండి",
    sending: "పంపుతున్నాం",
    cancel: "ఇప్పుడు వద్దు",
    privacy: "మీ నంబరు ఎవరికీ ఇవ్వం.",

    /** The number is read back before anything is promised. */
    confirmTitle: "ఈ నంబరు సరైనదేనా?",
    confirmBody: "{mobile} కు మేము call చేస్తాం.",
    confirmYes: "అవును, ఆ నంబరుకే call చేయండి",
    confirmEdit: "నంబరు మార్చండి",

    savedTitle: "అందింది",
    savedBody: "ధన్యవాదాలు. మా team లో ఒకరు త్వరలో call చేస్తారు.",
    savedBodyLead: "ధన్యవాదాలు. వివరాలు నమోదు అయ్యాయి.",
    failed: "పంపలేకపోయాం. కాసేపటికి మళ్లీ ప్రయత్నించండి.",
  },

  /* ── A complaint about MDG itself, registered as a grievance ──
     The name, mobile number and the "something went wrong" lines are the
     lead form's own, so each reads the same in both places. No time is
     promised for the call: the team decides that, not this page. */
  grievance: {
    /** In the welcome box, for the visitor who came here to complain and
        said nothing the assistant could catch. */
    linkLead: "మా గురించి ఫిర్యాదు ఉందా?",
    linkAction: "మాకు చెప్పండి",
    linkAria: "MDG Services గురించి ఫిర్యాదు చేయండి",

    /** Under a reply, when the visitor sounded like they were complaining. */
    offerTitle: "దీన్ని ఫిర్యాదుగా నమోదు చేయాలా?",
    offerBody: "మా team విషయం చూస్తుంది. మీకు ఫిర్యాదు నంబరు వస్తుంది.",
    offerAction: "ఫిర్యాదు నమోదు చేయండి",

    title: "ఫిర్యాదు నమోదు చేయండి",
    intro: "ఏం సమస్య వచ్చిందో చెప్పండి. మా team లో ఒకరు విషయం చూస్తారు.",
    email: "Email (ఇవ్వాలనుకుంటే)",
    emailPlaceholder: "name@example.com",
    emailHint: "మా team మీకు తిరిగి రాయడానికి మాత్రమే.",
    emailInvalid: "Email చిరునామా సరిగా ఉన్నట్టు లేదు. చూసుకోండి లేదా ఖాళీగా వదిలేయండి.",
    category: "దేని గురించి",
    categoryChoose: "ఒకటి ఎంచుకోండి",
    categoryRequired: "దేని గురించో ఎంచుకోండి.",
    message: "ఏం జరిగింది",
    messagePlaceholder: "ఏం సమస్య వచ్చింది, ఎప్పుడు వచ్చిందో చెప్పండి.",
    /** `{n}` is what is written so far, `{max}` the most the form takes. */
    messageCount: "{n} / {max}",
    messageShort: "కాస్త వివరంగా రాయండి. కనీసం 10 అక్షరాలు ఉండాలి.",
    submit: "ఫిర్యాదు నమోదు చేయండి",
    sending: "పంపుతున్నాం",
    cancel: "ఇప్పుడు వద్దు",
    privacy: "ఈ విషయం చూడటానికి, మిమ్మల్ని సంప్రదించడానికి మాత్రమే మీ వివరాలు వాడతాం.",

    /** The number is the whole point of the card, so it is set large. */
    numberLabel: "మీ ఫిర్యాదు నంబరు",
    numbersLabel: "మీ ఫిర్యాదు నంబర్లు",
    filedNote: "రాసిపెట్టుకోండి. మా team విషయం చూస్తుంది.",
    /** If the server's own confirmation ever arrives empty. `{ref}` is the number. */
    filedFallback: "మీ ఫిర్యాదు నంబరు {ref}.",

    /** The two ways it can fail. Both end on the website's own page. */
    limit: "ప్రస్తుతం మీ నుంచి మరో ఫిర్యాదు తీసుకోలేం.",
    failed: "ఇప్పుడు నమోదు చేయలేకపోయాం.",
    websiteLead: "మా website లో కూడా ఫిర్యాదు చేయవచ్చు.",
    websiteLink: "ఫిర్యాదు పేజీ తెరవండి",
  },

  /* ── When the assistant cannot help, a person still can ── */
  fallback: {
    title: "మా team లో ఒకరు విషయం చూస్తారు",
    body: "మీ నంబరు ఇవ్వండి. మా team లో ఒకరు సాధారణంగా గంటలోపు తిరిగి call చేస్తారు.",
    /** Under the callback offer, never above it, and never on a good answer. */
    callLead: "లేదా మా team తో మాట్లాడండి",
    callAction: "ఇప్పుడే మాకు call చేయండి",
    hours: "ప్రతిరోజూ ఉదయం 9 నుంచి రాత్రి 9 వరకు",
    callAria: "ఈ పేజీ నుంచి MDG Services కు ఉచితంగా call చేయండి",
  },

  /* ── Under a reply that sends the visitor to the app (ADR 0058 §8) ── */
  appPromo: {
    /** Someone planning a pump: what to choose once the app is open. */
    newPump: "Dealer Kavach app తీసుకుని “I want to open a petrol pump” ఎంచుకోండి. Kavach Shuruaat లో పూర్తి జవాబు దొరుకుతుంది.",
    /** Someone who already runs a pump. */
    dealer: "Dealer Kavach app తీసుకోండి. మీ pump కు సంబంధించిన పూర్తి జవాబు అందులో దొరుకుతుంది.",
    appStoreAria: "App Store లో Dealer Kavach app తీసుకోండి",
    playAria: "Google Play లో Dealer Kavach app తీసుకోండి",
  },

  errors: {
    rateLimited: "ఒక్క క్షణం. ప్రశ్నలు త్వరగా వచ్చాయి. కొన్ని సెకన్ల తర్వాత మళ్లీ ప్రయత్నించండి.",
    turnLimit: "ఇక్కడ చాలా విషయాలు మాట్లాడాం. మా team నుంచి ఎవరైనా మీకు call చేయాలా?",
    disabled:
      "ప్రస్తుతం ఇక్కడ మాట్లాడే వీలు లేదు. మీ నంబరు ఇవ్వండి. మేము తిరిగి call చేస్తాం.",
    blocked: "ఇక్కడ జవాబు ఇవ్వలేకపోయాం. మీ నంబరు ఇవ్వండి. మేము తిరిగి call చేస్తాం.",
    callCapacity: "ప్రస్తుతం మా lines అన్నీ busy గా ఉన్నాయి.",
    tooLarge: "Record చేసిన మాటలు పంపడానికి మరీ పొడవుగా ఉన్నాయి. ఒక నిమిషంలోపు చెప్పండి.",
    /** The old conversation was closed and a fresh one could not be opened either. */
    conversationEnded: "ఆ సంభాషణ ముగిసింది. మళ్లీ అడగండి. కొత్తగా మొదలుపెడదాం.",
    network:
      "మా system కు connection కలవలేదు. మీ connection చూసి మళ్లీ ప్రయత్నించండి లేదా మీ నంబరు ఇవ్వండి. మేము తిరిగి call చేస్తాం.",
    generic:
      "ఏదో సమస్య వచ్చింది. మళ్లీ ప్రయత్నించండి లేదా మీ నంబరు ఇవ్వండి. మేము తిరిగి call చేస్తాం.",
  },
};
