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
    aria: "MDG ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ",
    close: "ಸಹಾಯದ ಕಿಟಕಿ ಮುಚ್ಚಿ",
    /** Beside the button on a phone, where the panel does not open itself. */
    invite: "ನಮ್ಮನ್ನು ಏನು ಬೇಕಾದರೂ ಕೇಳಿ",
  },

  panel: {
    title: "MDG ಗೆ ಕೇಳಿ",
    subtitle: "ಬರೆಯಿರಿ, ಹೇಳಿ ಅಥವಾ ನಮ್ಮ ಜೊತೆ ನೇರವಾಗಿ ಮಾತನಾಡಿ.",
    close: "ಮುಚ್ಚಿ",
    langAria: "ಉತ್ತರದ ಭಾಷೆ",
    loading: "ತೆರೆಯುತ್ತಿದೆ",
    /** Shown above the first message, so nobody has to guess what to ask. */
    greeting:
      "Marketing Discipline Guidelines ಬಗ್ಗೆ ಅಥವಾ MDG Services ಏನು ಮಾಡುತ್ತದೆ ಎಂದು ಕೇಳಿ. ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಉತ್ತರ ಕೊಡುತ್ತೇನೆ.",
    /** The three ways in, spelled out under the greeting. */
    hint: "ಕೆಳಗೆ ಬರೆಯಿರಿ, mic ಒತ್ತಿ ಹೇಳಿ ಅಥವಾ ನೇರವಾಗಿ ಮಾತನಾಡಲು Talk live ಒತ್ತಿ.",
  },

  chat: {
    /** Above a spoken question, so a misheard word is obvious straight away. */
    heard: "ನಮಗೆ ಕೇಳಿಸಿದ್ದು",
    heardNote: "ನೀವು ಹೇಳಿದ್ದು ಇದಲ್ಲವೇ? ಕೆಳಗೆ ಬರೆಯಿರಿ.",
    /* ── The spoken answer, played as a voice note ── */
    voicePlay: "ಮಾತಿನ ಉತ್ತರ ಕೇಳಿ",
    voicePause: "ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲಿಸಿ",
    voiceSeek: "ಮಾತಿನ ಉತ್ತರದ ಬೇರೆ ಭಾಗಕ್ಕೆ ಹೋಗಿ",
    /** The player takes itself away rather than sitting there dead. */
    voiceFailed: "ಮಾತಿನ ಉತ್ತರ ಕೇಳಲು ಆಗಲಿಲ್ಲ. ಮೇಲಿನ ಬರಹದಲ್ಲೂ ಅದೇ ಇದೆ.",
    thinking: "ಉತ್ತರ ಸಿದ್ಧವಾಗುತ್ತಿದೆ",
    /** The live region while nothing is happening. */
    ready: "ಸಿದ್ಧವಾಗಿದೆ",
  },

  composer: {
    placeholder: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ",
    /** Types itself into the empty box, so nobody has to guess what to ask. */
    typedHint: "mdgservices ಎಂದರೇನು?",
    aria: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ",
    sendAria: "ಪ್ರಶ್ನೆ ಕಳುಹಿಸಿ",
    /** Only appears once they are near the limit. */
    charsLeft: "ಇನ್ನೂ {n} ಬರೆಯಬಹುದು",
    tooLong: "ದಯವಿಟ್ಟು 600 ಅಕ್ಷರಕ್ಕಿಂತ ಕಡಿಮೆ ಬರೆಯಿರಿ.",
  },

  voice: {
    tap: "ಮಾತನಾಡಲು ಒತ್ತಿ",
    tapAria: "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಹೇಳಲು ಒತ್ತಿ",
    preparing: "mic ಸಿದ್ಧವಾಗುತ್ತಿದೆ",
    recording: "ಕೇಳುತ್ತಿದ್ದೇವೆ. ಕಳುಹಿಸಲು ಮತ್ತೆ ಒತ್ತಿ.",
    /** Sits in the composer while the microphone is open. */
    listening: "ಕೇಳುತ್ತಿದ್ದೇವೆ…",
    secondsLeft: "ಇನ್ನೂ {n} ಸೆಕೆಂಡು ಇದೆ",
    stopAria: "ನಿಲ್ಲಿಸಿ ಕಳುಹಿಸಿ",
    tooShort: "ತುಂಬಾ ಚಿಕ್ಕದಾಯಿತು. mic ಒತ್ತಿ ಮಾತನಾಡಿ.",
    silent: "ಏನೂ ಕೇಳಿಸಲಿಲ್ಲ. mic ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  },

  /* ── Microphone permission. Never a file picker, never the camera. ── */
  mic: {
    deniedTitle: "browser mic ಬಳಸಲು ಬಿಡಲಿಲ್ಲ",
    deniedBody:
      "ಈ ಪುಟ mic ಬಳಸಲು ನಿಮ್ಮ browser ಅನುಮತಿ ಕೊಡಲಿಲ್ಲ. browser ನ site settings ನಲ್ಲಿ ಅನುಮತಿ ಕೊಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಇಲ್ಲೇ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ.",
    missingTitle: "mic ಸಿಗಲಿಲ್ಲ",
    missingBody: "ಈ ಸಾಧನದಲ್ಲಿ mic ಇದ್ದಂತೆ ಕಾಣುವುದಿಲ್ಲ. ಬದಲಿಗೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಇಲ್ಲೇ ಬರೆಯಿರಿ.",
    unsupportedTitle: "ಈ browser ನಲ್ಲಿ ಧ್ವನಿ ಉಳಿಸಲು ಆಗುವುದಿಲ್ಲ",
    unsupportedBody:
      "ಈ browser ವೆಬ್ ಪುಟದಲ್ಲಿ ಧ್ವನಿ ಉಳಿಸಲು ಬಿಡುವುದಿಲ್ಲ. ಬದಲಿಗೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಇಲ್ಲೇ ಬರೆಯಿರಿ.",
    busyTitle: "mic ಬಳಕೆಯಲ್ಲಿದೆ",
    busyBody:
      "ಬೇರೆ app mic ಬಳಸುತ್ತಿರುವಂತೆ ಕಾಣುತ್ತದೆ. ಅದನ್ನು ಮುಚ್ಚಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಇಲ್ಲೇ ಬರೆಯಿರಿ.",
    typeInstead: "ಬದಲಿಗೆ ಬರೆಯಿರಿ",
  },

  /* ── The live call ── */
  call: {
    /** This is the browser call, not our phone number. It has been mistaken
        for the latter, hence the wording and the waveform glyph. */
    start: "Talk live",
    startAria: "ಸಹಾಯಕ್ಕಾಗಿ ಮಾತನಾಡಿ",
    /** The chip that sits on the call for the whole of it. The assistant also
        says the recording notice out loud the moment the call connects, so
        there is nothing to tap through and nothing hidden. */
    recording: "ಧ್ವನಿ ಉಳಿಸಲಾಗುತ್ತಿದೆ",

    connecting: "ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇವೆ…",
    listening: "ಕೇಳುತ್ತಿದ್ದೇವೆ…",
    thinking: "ಉತ್ತರ ಸಿದ್ಧವಾಗುತ್ತಿದೆ…",
    speaking: "ಮಾತನಾಡುತ್ತಿದ್ದೇವೆ",
    ended: "ಕರೆ ಮುಗಿದಿದೆ",

    /** Under the status, while the line is quiet and waiting. */
    justTalk: "ನೇರವಾಗಿ ಮಾತನಾಡಿ. button ಒತ್ತಿ ಹಿಡಿಯಬೇಕಿಲ್ಲ.",
    elapsedAria: "ಈ ಕರೆಯ ಅವಧಿ",

    mute: "mic ಆಫ್ ಮಾಡಿ",
    unmute: "mic ಆನ್ ಮಾಡಿ",
    muteAria: "mic ಆಫ್ ಮಾಡಿ",
    unmuteAria: "mic ಮತ್ತೆ ಆನ್ ಮಾಡಿ",
    muted: "mic ಆಫ್ ಆಗಿದೆ",

    /** Hands free is the call. Holding a button is the way out of a noisy
        forecourt, offered quietly and never in the way. */
    trouble: "ನಿಮ್ಮ ಧ್ವನಿ ಕೇಳಿಸುತ್ತಿಲ್ಲವೇ? ಒತ್ತಿ ಹಿಡಿದು ಮಾತನಾಡಿ",
    handsFree: "ಒತ್ತದೆ ಮಾತನಾಡಲು ಹಿಂತಿರುಗಿ",
    talk: "ಒತ್ತಿ ಹಿಡಿದು ಮಾತನಾಡಿ",
    talkAria: "ಈ button ಒತ್ತಿ ಹಿಡಿದು ಮಾತನಾಡಿ",
    release: "ಮಾತು ಮುಗಿದ ಮೇಲೆ ಬಿಡಿ",
    /** Shown only in the last three minutes. */
    remaining: "ಇನ್ನೂ {time} ಇದೆ",
    end: "ಕರೆ ಮುಗಿಸಿ",
    endAria: "ಕರೆ ಮುಗಿಸಿ",

    /** Handshake refusals, each one distinct. */
    refusedUnauthorized:
      "ಈ ಮಾತುಕತೆಯ ಸಮಯ ಮುಗಿದಿದೆ. ಹೊಸದಾಗಿ ಆರಂಭಿಸಲು ಕಿಟಕಿ ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ.",
    refusedBlocked:
      "ಕರೆ ಜೋಡಿಸಲು ಆಗಲಿಲ್ಲ. ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ, ನಮ್ಮ ತಂಡದವರು ಮತ್ತೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
    refusedCapacity: "ಈಗ ನಮ್ಮ ಎಲ್ಲ ಲೈನ್‌ಗಳು ಕಾರ್ಯನಿರತವಾಗಿವೆ.",
    refusedCapacityBody:
      "ಒಂದೇ ಸಮಯಕ್ಕೆ ಕೆಲವು ಕರೆಗಳನ್ನು ಮಾತ್ರ ತೆಗೆದುಕೊಳ್ಳಬಹುದು. ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ, ನಮ್ಮ ತಂಡದವರು ಮತ್ತೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
    refusedDisabled:
      "ನೇರ ಕರೆಗಳು ಸದ್ಯಕ್ಕೆ ಲಭ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಇಲ್ಲೇ ಬರೆಯಿರಿ ಅಥವಾ ಮತ್ತೆ ಕರೆ ಮಾಡಲು ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ.",
    refusedGeneric:
      "ಕರೆ ಜೋಡಿಸಲು ಆಗಲಿಲ್ಲ. ಪ್ರಶ್ನೆ ಇಲ್ಲೇ ಬರೆಯಿರಿ ಅಥವಾ ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ, ನಮ್ಮ ತಂಡದವರು ಮತ್ತೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
    lost: "ಸಂಪರ್ಕ ಕಡಿತವಾಯಿತು. ಮತ್ತೆ ಜೋಡಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದೇವೆ.",
    /** After the retries have run out. Shown on the "call ended" card. */
    lostForGood: "ಸಂಪರ್ಕ ಮತ್ತೆ ಜೋಡಿಸಲು ಆಗಲಿಲ್ಲ. ಕರೆ ಮುಗಿದಿದೆ.",

    endedTitle: "ಕರೆ ಮುಗಿದಿದೆ",
    /** Plain words for every reason the server can give. */
    reasons: {
      visitorLeft: "ನೀವು ಕರೆ ಮುಗಿಸಿದಿರಿ.",
      inactivity: "ಸ್ವಲ್ಪ ಹೊತ್ತು ಧ್ವನಿ ಕೇಳಿಸದ ಕಾರಣ ಕರೆ ಮುಗಿಯಿತು.",
      maxDuration: "ಒಂದು ಕರೆಯ ಸಮಯದ ಮಿತಿ ತಲುಪಿದೆವು.",
      maxTurns: "ಈ ಕರೆಯಲ್ಲಿ ಸಾಕಷ್ಟು ವಿಷಯ ಮಾತಾಡಿದೆವು.",
      speechBudget: "ಒಂದು ಕರೆಯ ಮಿತಿ ತಲುಪಿದೆವು.",
      abuse: "ಕರೆ ಮುಗಿಸಲಾಗಿದೆ.",
      blocked: "ಕರೆ ಮುಗಿಸಲಾಗಿದೆ.",
      error: "ತೊಂದರೆಯಾಗಿ ಕರೆ ನಿಂತಿತು.",
      capacity: "ಇನ್ನೊಂದು ಕಡೆ ಈ ಲೈನ್ ಬೇಕಾಯಿತು.",
      shutdown: "ಸೇವೆ ಮತ್ತೆ ಆರಂಭವಾಗುತ್ತಿದೆ.",
    },
  },

  /* ── Lead capture and escalation ── */
  lead: {
    open: "ಮತ್ತೆ ಕರೆ ಮಾಡಲು ಕೇಳಿ",
    openAria: "ಮತ್ತೆ ಕರೆ ಮಾಡಲು ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ",
    title: "ನಾವು ಮತ್ತೆ ಕರೆ ಮಾಡಬೇಕೇ?",
    intro: "ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ. ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ ನಮ್ಮ ತಂಡದವರು ಒಂದು ಗಂಟೆಯೊಳಗೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
    name: "ನಿಮ್ಮ ಹೆಸರು",
    namePlaceholder: "Ramesh Kumar",
    place: "ನಿಮ್ಮ ಊರು",
    placePlaceholder: "Aligarh",
    mobile: "mobile ಸಂಖ್ಯೆ",
    mobilePlaceholder: "9XXXXXXXXX",
    mobileHint: "6, 7, 8 ಅಥವಾ 9ರಿಂದ ಆರಂಭವಾಗುವ 10 ಅಂಕಿಗಳು.",
    mobileInvalid: "ದಯವಿಟ್ಟು 6, 7, 8 ಅಥವಾ 9ರಿಂದ ಆರಂಭವಾಗುವ 10 ಅಂಕಿಯ mobile ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
    nameRequired: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ.",
    submit: "ಕಳುಹಿಸಿ",
    sending: "ಕಳುಹಿಸುತ್ತಿದ್ದೇವೆ",
    cancel: "ಈಗ ಬೇಡ",
    privacy: "ನಿಮ್ಮ ಸಂಖ್ಯೆಯನ್ನು ನಾವು ಯಾರಿಗೂ ಕೊಡುವುದಿಲ್ಲ.",

    /** The number is read back before anything is promised. */
    confirmTitle: "ಈ ಸಂಖ್ಯೆ ಸರಿಯೇ?",
    confirmBody: "{mobile} ಸಂಖ್ಯೆಗೆ ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ.",
    confirmYes: "ಹೌದು, ಅದಕ್ಕೇ ಕರೆ ಮಾಡಿ",
    confirmEdit: "ಸಂಖ್ಯೆ ಬದಲಾಯಿಸಿ",

    savedTitle: "ತಲುಪಿದೆ",
    savedBody: "ಧನ್ಯವಾದಗಳು. ನಮ್ಮ ತಂಡದವರು ಬೇಗ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
    savedBodyLead: "ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಮಾಹಿತಿ ಉಳಿಸಿದ್ದೇವೆ.",
    failed: "ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  },

  /* ── A complaint about MDG itself, registered as a grievance ──
     The name, mobile number and the "something went wrong" lines are the
     lead form's own, so each reads the same in both places. No time is
     promised for the call: the team decides that, not this page. */
  grievance: {
    /** In the welcome box, for the visitor who came here to complain and
        said nothing the assistant could catch. */
    linkLead: "ನಮ್ಮ ಬಗ್ಗೆ ದೂರು ಇದೆಯೇ?",
    linkAction: "ದೂರು ನೀಡಿ",
    linkAria: "MDG Services ಬಗ್ಗೆ ದೂರು ನೀಡಿ",

    /** Under a reply, when the visitor sounded like they were complaining. */
    offerTitle: "ಇದನ್ನು ದೂರಾಗಿ ದಾಖಲಿಸಬೇಕೇ?",
    offerBody: "ನಮ್ಮ ತಂಡ ಪರಿಶೀಲಿಸುತ್ತದೆ. ನಿಮಗೆ ದೂರು ಸಂಖ್ಯೆ ಸಿಗುತ್ತದೆ.",
    offerAction: "ದೂರು ದಾಖಲಿಸಿ",

    title: "ದೂರು ದಾಖಲಿಸಿ",
    intro: "ಏನು ತೊಂದರೆಯಾಯಿತು ಎಂದು ಹೇಳಿ. ನಮ್ಮ ತಂಡದವರು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.",
    email: "email (ಕೊಡಬಹುದು)",
    emailPlaceholder: "name@example.com",
    emailHint: "ನಮ್ಮ ತಂಡ ಉತ್ತರ ಬರೆಯಲು ಮಾತ್ರ.",
    emailInvalid: "email ವಿಳಾಸ ಸರಿಯಿದ್ದಂತೆ ಕಾಣುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಖಾಲಿ ಬಿಡಿ.",
    category: "ಯಾವ ವಿಷಯದ ಬಗ್ಗೆ",
    categoryChoose: "ಒಂದನ್ನು ಆರಿಸಿ",
    categoryRequired: "ದಯವಿಟ್ಟು ವಿಷಯ ಆರಿಸಿ.",
    message: "ಏನಾಯಿತು",
    messagePlaceholder: "ಏನು ತೊಂದರೆಯಾಯಿತು, ಯಾವಾಗ ಎಂದು ಹೇಳಿ.",
    /** `{n}` is what is written so far, `{max}` the most the form takes. */
    messageCount: "{n} / {max}",
    messageShort: "ದಯವಿಟ್ಟು ಇನ್ನೂ ಸ್ವಲ್ಪ ಬರೆಯಿರಿ, ಕನಿಷ್ಠ 10 ಅಕ್ಷರ.",
    submit: "ದೂರು ದಾಖಲಿಸಿ",
    sending: "ಕಳುಹಿಸುತ್ತಿದ್ದೇವೆ",
    cancel: "ಈಗ ಬೇಡ",
    privacy: "ಇದನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲು ಮಾತ್ರ ನಿಮ್ಮ ವಿವರ ಬಳಸುತ್ತೇವೆ.",

    /** The number is the whole point of the card, so it is set large. */
    numberLabel: "ನಿಮ್ಮ ದೂರು ಸಂಖ್ಯೆ",
    numbersLabel: "ನಿಮ್ಮ ದೂರು ಸಂಖ್ಯೆಗಳು",
    filedNote: "ಬರೆದುಕೊಳ್ಳಿ. ನಮ್ಮ ತಂಡ ಪರಿಶೀಲಿಸುತ್ತದೆ.",
    /** If the server's own confirmation ever arrives empty. `{ref}` is the number. */
    filedFallback: "ನಿಮ್ಮ ದೂರು ಸಂಖ್ಯೆ {ref}.",

    /** The two ways it can fail. Both end on the website's own page. */
    limit: "ಈ ಕ್ಷಣ ನಿಮ್ಮಿಂದ ಇನ್ನೊಂದು ದೂರು ತೆಗೆದುಕೊಳ್ಳಲು ಆಗುವುದಿಲ್ಲ.",
    failed: "ಈಗ ದೂರು ದಾಖಲಿಸಲು ಆಗಲಿಲ್ಲ.",
    websiteLead: "ನಮ್ಮ website ನಲ್ಲೂ ದೂರು ಕೊಡಬಹುದು.",
    websiteLink: "ದೂರಿನ ಪುಟ ತೆರೆಯಿರಿ",
  },

  /* ── When the assistant cannot help, a person still can ── */
  fallback: {
    title: "ನಮ್ಮ ತಂಡದವರು ಇದನ್ನು ನೋಡಲಿ",
    body: "ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ. ನಮ್ಮ ತಂಡದವರು ಸಾಮಾನ್ಯವಾಗಿ ಒಂದು ಗಂಟೆಯೊಳಗೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.",
    /** Under the callback offer, never above it, and never on a good answer. */
    callLead: "ಅಥವಾ ನಮ್ಮ ತಂಡದವರ ಜೊತೆ ಮಾತನಾಡಿ",
    callAction: "ಈಗಲೇ ಕರೆ ಮಾಡಿ",
    hours: "ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರಿಂದ ರಾತ್ರಿ 9ರವರೆಗೆ",
    callAria: "ಈ ಪುಟದಿಂದ MDG Services ಗೆ ಉಚಿತ ಕರೆ ಮಾಡಿ",
  },

  /* ── Under a reply that sends the visitor to the app (ADR 0058 §8) ── */
  appPromo: {
    /** Someone planning a pump: what to choose once the app is open. */
    newPump: "Dealer Kavach app ಪಡೆದು “I want to open a petrol pump” ಆಯ್ಕೆ ಮಾಡಿ. Kavach Shuruaat ನಲ್ಲಿ ಇದಕ್ಕೆ ಪೂರ್ಣ ಉತ್ತರ ಸಿಗುತ್ತದೆ.",
    /** Someone who already runs a pump. */
    dealer: "Dealer Kavach app ಪಡೆಯಿರಿ. ನಿಮ್ಮ pump ಗೆ ಸಂಬಂಧಿಸಿದ ಪೂರ್ಣ ಉತ್ತರ ಅದರಲ್ಲಿ ಸಿಗುತ್ತದೆ.",
    appStoreAria: "App Store ನಲ್ಲಿ Dealer Kavach app ಪಡೆಯಿರಿ",
    playAria: "Google Play ನಲ್ಲಿ Dealer Kavach app ಪಡೆಯಿರಿ",
  },

  errors: {
    rateLimited: "ಒಂದು ಕ್ಷಣ. ಇನ್ನೊಂದು ಪ್ರಶ್ನೆ ಬೇಗ ಬಂತು. ದಯವಿಟ್ಟು ಕೆಲವು ಸೆಕೆಂಡು ಬಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    turnLimit: "ಇಲ್ಲಿ ಸಾಕಷ್ಟು ವಿಷಯ ಮಾತಾಡಿದೆವು. ನಮ್ಮ ತಂಡದವರಿಂದ ಕರೆ ಮಾಡಿಸಲೇ?",
    disabled:
      "ಸಹಾಯದ ಸೇವೆ ಈಗ ಲಭ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ, ನಾವು ಮತ್ತೆ ಕರೆ ಮಾಡುತ್ತೇವೆ.",
    blocked: "ಇಲ್ಲಿ ಉತ್ತರ ಕೊಡಲು ಆಗಲಿಲ್ಲ. ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ, ನಾವು ಮತ್ತೆ ಕರೆ ಮಾಡುತ್ತೇವೆ.",
    callCapacity: "ಈಗ ನಮ್ಮ ಎಲ್ಲ ಲೈನ್‌ಗಳು ಕಾರ್ಯನಿರತವಾಗಿವೆ.",
    tooLarge: "ಧ್ವನಿ ಸಂದೇಶ ತುಂಬಾ ಉದ್ದವಿದ್ದುದರಿಂದ ಕಳುಹಿಸಲು ಆಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಒಂದು ನಿಮಿಷಕ್ಕಿಂತ ಕಡಿಮೆ ಮಾತನಾಡಿ.",
    /** The old conversation was closed and a fresh one could not be opened either. */
    conversationEnded: "ಆ ಮಾತುಕತೆ ಮುಗಿದಿದೆ. ಮತ್ತೆ ಕೇಳಿ, ಹೊಸದಾಗಿ ಆರಂಭಿಸೋಣ.",
    network:
      "ಸೇವೆಯ ಸಂಪರ್ಕ ಸಿಗಲಿಲ್ಲ. ನಿಮ್ಮ ಸಂಪರ್ಕ ನೋಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ, ನಾವು ಮತ್ತೆ ಕರೆ ಮಾಡುತ್ತೇವೆ.",
    generic:
      "ಏನೋ ತೊಂದರೆಯಾಯಿತು. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಸಂಖ್ಯೆ ಕೊಡಿ, ನಾವು ಮತ್ತೆ ಕರೆ ಮಾಡುತ್ತೇವೆ.",
  },
};
