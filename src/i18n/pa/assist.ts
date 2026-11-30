import type { assist as EN } from "../en/assist";

/* The assistant widget. The buttons say what happens next. The toll-free number appears
   only where nothing else can work, and always second, under the callback. `{n}`,
   `{mobile}`, `{time}`, `{max}` and `{ref}` are filled in where they are used. */
export const assist: typeof EN = {
  launcher: {
    aria: "MDG ਨੂੰ ਸਵਾਲ ਪੁੱਛੋ",
    close: "assistant ਬੰਦ ਕਰੋ",
    invite: "ਸਾਡੇ ਤੋਂ ਕੁਝ ਵੀ ਪੁੱਛੋ",
  },

  panel: {
    title: "MDG ਨੂੰ ਪੁੱਛੋ",
    subtitle: "ਲਿਖੋ, ਬੋਲੋ, ਜਾਂ ਸਾਡੇ ਨਾਲ live ਗੱਲ ਕਰੋ।",
    close: "ਬੰਦ ਕਰੋ",
    langAria: "ਜਵਾਬ ਦੀ ਭਾਸ਼ਾ",
    loading: "ਖੁੱਲ੍ਹ ਰਿਹਾ ਹੈ",
    greeting:
      "marketing guidelines ਬਾਰੇ, ਜਾਂ MDG Services ਦਾ ਕੰਮ ਕੀ ਹੈ, ਇਸ ਬਾਰੇ ਮੈਨੂੰ ਕੁਝ ਵੀ ਪੁੱਛੋ। ਮੇਰੇ ਜਵਾਬ ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਹੁੰਦੇ ਹਨ।",
    hint: "ਹੇਠਾਂ ਲਿਖੋ, mic ਦਬਾ ਕੇ ਬੋਲੋ, ਜਾਂ ਅਸਲੀ ਗੱਲਬਾਤ ਲਈ Talk live ਦਬਾਓ।",
  },

  chat: {
    heard: "ਅਸੀਂ ਇਹ ਸੁਣਿਆ",
    heardNote: "ਇਹ ਉਹ ਨਹੀਂ ਜੋ ਤੁਸੀਂ ਕਿਹਾ? ਤਾਂ ਇਸ ਦੀ ਥਾਂ ਹੇਠਾਂ ਲਿਖ ਦਿਓ।",
    voicePlay: "ਬੋਲਿਆ ਹੋਇਆ ਜਵਾਬ ਚਲਾਓ",
    voicePause: "ਰੋਕੋ",
    voiceSeek: "ਬੋਲੇ ਹੋਏ ਜਵਾਬ ਵਿੱਚ ਅੱਗੇ-ਪਿੱਛੇ ਜਾਓ",
    voiceFailed: "ਬੋਲਿਆ ਹੋਇਆ ਜਵਾਬ ਚੱਲ ਨਹੀਂ ਸਕਿਆ। ਉੱਪਰ ਲਿਖੇ ਸ਼ਬਦ ਵੀ ਇਹੀ ਕਹਿੰਦੇ ਹਨ।",
    thinking: "ਸੋਚ ਰਹੇ ਹਾਂ",
    ready: "ਤਿਆਰ",
  },

  composer: {
    placeholder: "ਆਪਣਾ ਸਵਾਲ ਲਿਖੋ",
    typedHint: "mdgservices ਕੀ ਹੈ?",
    aria: "ਤੁਹਾਡਾ ਸਵਾਲ",
    sendAria: "ਸਵਾਲ ਭੇਜੋ",
    charsLeft: "{n} ਬਾਕੀ",
    tooLong: "ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਨੂੰ 600 ਅੱਖਰਾਂ ਤੋਂ ਘੱਟ ਰੱਖੋ।",
  },

  voice: {
    tap: "ਬੋਲਣ ਲਈ ਦਬਾਓ",
    tapAria: "ਆਪਣਾ ਸਵਾਲ ਬੋਲਣ ਲਈ ਦਬਾਓ",
    preparing: "mic ਤਿਆਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ",
    recording: "ਸੁਣ ਰਹੇ ਹਾਂ। ਭੇਜਣ ਲਈ ਦੁਬਾਰਾ ਦਬਾਓ।",
    listening: "ਸੁਣ ਰਹੇ ਹਾਂ…",
    secondsLeft: "{n} ਸਕਿੰਟ ਬਾਕੀ",
    stopAria: "ਰੋਕੋ ਅਤੇ ਭੇਜੋ",
    tooShort: "ਇਹ ਬਹੁਤ ਛੋਟਾ ਸੀ। mic ਦਬਾਓ ਅਤੇ ਬੋਲੋ।",
    silent: "ਸਾਨੂੰ ਕੁਝ ਵੀ ਸੁਣਾਈ ਨਹੀਂ ਦਿੱਤਾ। mic ਦੀ ਜਾਂਚ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  },

  mic: {
    deniedTitle: "browser ਨੇ mic ਰੋਕ ਦਿੱਤਾ",
    deniedBody:
      "ਤੁਹਾਡੇ browser ਨੇ ਇਸ ਪੰਨੇ ਨੂੰ mic ਵਰਤਣ ਨਹੀਂ ਦਿੱਤਾ। browser ਦੀਆਂ site settings ਵਿੱਚ ਇਸ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਹੀ ਲਿਖ ਦਿਓ।",
    missingTitle: "ਕੋਈ mic ਨਹੀਂ ਮਿਲਿਆ",
    missingBody: "ਲੱਗਦਾ ਹੈ ਇਸ device ਵਿੱਚ mic ਨਹੀਂ ਹੈ। ਇਸ ਦੀ ਥਾਂ ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ।",
    unsupportedTitle: "ਇਹ browser record ਨਹੀਂ ਕਰ ਸਕਦਾ",
    unsupportedBody:
      "ਇਹ browser ਕਿਸੇ web ਪੰਨੇ ਨੂੰ ਆਵਾਜ਼ record ਕਰਨ ਨਹੀਂ ਦਿੰਦਾ। ਇਸ ਦੀ ਥਾਂ ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ।",
    busyTitle: "mic ਵਰਤੋਂ ਵਿੱਚ ਹੈ",
    busyBody:
      "ਲੱਗਦਾ ਹੈ ਕੋਈ ਹੋਰ app mic ਨੂੰ ਵਰਤ ਰਿਹਾ ਹੈ। ਉਸ ਨੂੰ ਬੰਦ ਕਰੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ।",
    typeInstead: "ਇਸ ਦੀ ਥਾਂ ਲਿਖੋ",
  },

  call: {
    start: "Talk live",
    startAria: "assistant ਨਾਲ ਬੋਲ ਕੇ ਗੱਲ ਕਰੋ",
    recording: "Recording",

    connecting: "ਜੁੜ ਰਹੇ ਹਾਂ…",
    listening: "ਸੁਣ ਰਹੇ ਹਾਂ…",
    thinking: "ਸੋਚ ਰਹੇ ਹਾਂ…",
    speaking: "ਬੋਲ ਰਹੇ ਹਾਂ",
    ended: "call ਖ਼ਤਮ ਹੋ ਗਈ ਹੈ",

    justTalk: "ਬੱਸ ਗੱਲ ਕਰੋ। ਕੋਈ button ਦਬਾ ਕੇ ਨਹੀਂ ਰੱਖਣਾ।",
    elapsedAria: "ਇਸ call 'ਤੇ ਲੱਗਿਆ ਸਮਾਂ",

    mute: "mic ਬੰਦ",
    unmute: "mic ਚਾਲੂ",
    muteAria: "mic ਬੰਦ ਕਰੋ",
    unmuteAria: "mic ਦੁਬਾਰਾ ਚਾਲੂ ਕਰੋ",
    muted: "mic ਬੰਦ ਹੈ",

    trouble: "ਸੁਣਨ ਵਿੱਚ ਦਿੱਕਤ ਆ ਰਹੀ ਹੈ? ਦਬਾ ਕੇ ਬੋਲੋ",
    handsFree: "ਵਾਪਸ hands free 'ਤੇ",
    talk: "ਦਬਾ ਕੇ ਬੋਲੋ",
    talkAria: "ਇਸ button ਨੂੰ ਦਬਾ ਕੇ ਰੱਖੋ ਅਤੇ ਬੋਲੋ",
    release: "ਗੱਲ ਪੂਰੀ ਹੋਣ 'ਤੇ ਛੱਡ ਦਿਓ",
    remaining: "{time} ਬਾਕੀ",
    end: "call ਖ਼ਤਮ ਕਰੋ",
    endAria: "call ਖ਼ਤਮ ਕਰੋ",

    refusedUnauthorized:
      "ਇਸ ਗੱਲਬਾਤ ਦਾ ਸਮਾਂ ਮੁੱਕ ਗਿਆ ਹੈ। ਨਵੀਂ ਸ਼ੁਰੂ ਕਰਨ ਲਈ window ਬੰਦ ਕਰਕੇ ਦੁਬਾਰਾ ਖੋਲ੍ਹੋ।",
    refusedBlocked:
      "ਅਸੀਂ ਉਹ call ਜੋੜ ਨਹੀਂ ਸਕੇ। ਆਪਣਾ number ਛੱਡ ਦਿਓ, ਕੋਈ ਇਨਸਾਨ ਤੁਹਾਨੂੰ ਵਾਪਸ call ਕਰੇਗਾ।",
    refusedCapacity: "ਸਾਡੀਆਂ ਸਾਰੀਆਂ lines ਇਸ ਵੇਲੇ ਰੁੱਝੀਆਂ ਹਨ।",
    refusedCapacityBody:
      "ਇੱਕੋ ਵੇਲੇ ਸਿਰਫ਼ ਕੁਝ ਹੀ calls ਚੱਲ ਸਕਦੀਆਂ ਹਨ। ਆਪਣਾ number ਛੱਡ ਦਿਓ, ਕੋਈ ਇਨਸਾਨ ਤੁਹਾਨੂੰ ਵਾਪਸ call ਕਰੇਗਾ।",
    refusedDisabled:
      "Live calls ਇਸ ਵੇਲੇ ਬੰਦ ਹਨ। ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ, ਜਾਂ call back ਲਈ ਆਪਣਾ number ਛੱਡ ਦਿਓ।",
    refusedGeneric:
      "ਅਸੀਂ call ਜੋੜ ਨਹੀਂ ਸਕੇ। ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ, ਜਾਂ ਆਪਣਾ number ਛੱਡ ਦਿਓ, ਕੋਈ ਇਨਸਾਨ ਤੁਹਾਨੂੰ ਵਾਪਸ call ਕਰੇਗਾ।",
    lost: "connection ਟੁੱਟ ਗਿਆ। ਦੁਬਾਰਾ ਜੁੜਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।",
    lostForGood: "ਅਸੀਂ connection ਵਾਪਸ ਨਹੀਂ ਲਿਆ ਸਕੇ, ਇਸ ਲਈ call ਖ਼ਤਮ ਹੋ ਗਈ ਹੈ।",

    endedTitle: "call ਖ਼ਤਮ ਹੋ ਗਈ",
    reasons: {
      visitorLeft: "ਤੁਸੀਂ call ਖ਼ਤਮ ਕੀਤੀ।",
      inactivity: "ਕੁਝ ਦੇਰ ਕੋਈ ਆਵਾਜ਼ ਨਾ ਆਉਣ ਕਰਕੇ call ਖ਼ਤਮ ਹੋ ਗਈ।",
      maxDuration: "ਇੱਕ call ਲਈ ਸਮੇਂ ਦੀ ਹੱਦ ਪੂਰੀ ਹੋ ਗਈ।",
      maxTurns: "ਉਸ call ਵਿੱਚ ਅਸੀਂ ਬਹੁਤ ਗੱਲਾਂ ਕਰ ਲਈਆਂ।",
      speechBudget: "ਇੱਕ call ਦੀ ਹੱਦ ਪੂਰੀ ਹੋ ਗਈ।",
      abuse: "call ਖ਼ਤਮ ਕਰ ਦਿੱਤੀ ਗਈ।",
      blocked: "call ਖ਼ਤਮ ਕਰ ਦਿੱਤੀ ਗਈ।",
      error: "ਕੁਝ ਗੜਬੜ ਹੋ ਗਈ ਅਤੇ call ਰੁਕ ਗਈ।",
      capacity: "line ਦੀ ਲੋੜ ਕਿਸੇ ਹੋਰ ਥਾਂ ਪੈ ਗਈ।",
      shutdown: "ਸਾਡਾ system ਮੁੜ ਚਾਲੂ ਹੋ ਰਿਹਾ ਹੈ।",
    },
  },

  lead: {
    open: "call back ਮੰਗੋ",
    openAria: "call back ਲਈ ਆਪਣਾ number ਛੱਡੋ",
    title: "ਕੀ ਅਸੀਂ ਤੁਹਾਨੂੰ ਵਾਪਸ call ਕਰੀਏ?",
    intro: "ਆਪਣਾ number ਛੱਡੋ, ਸਾਡੀ team ਵਿੱਚੋਂ ਕੋਈ ਇੱਕ ਘੰਟੇ ਦੇ ਅੰਦਰ call back ਕਰਦਾ ਹੈ, ਸਵੇਰੇ 9 ਤੋਂ ਰਾਤ 9 ਵਜੇ ਤੱਕ।",
    name: "ਤੁਹਾਡਾ ਨਾਮ",
    namePlaceholder: "ਗੁਰਪ੍ਰੀਤ ਸਿੰਘ",
    place: "ਤੁਹਾਡੀ ਥਾਂ",
    placePlaceholder: "ਲੁਧਿਆਣਾ",
    mobile: "mobile number",
    mobilePlaceholder: "9XXXXXXXXX",
    mobileHint: "10 ਅੰਕ, 6, 7, 8 ਜਾਂ 9 ਤੋਂ ਸ਼ੁਰੂ।",
    mobileInvalid: "ਕਿਰਪਾ ਕਰਕੇ 6, 7, 8 ਜਾਂ 9 ਤੋਂ ਸ਼ੁਰੂ ਹੋਣ ਵਾਲਾ 10 ਅੰਕਾਂ ਦਾ mobile number ਭਰੋ।",
    nameRequired: "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ ਲਿਖੋ।",
    submit: "ਭੇਜੋ",
    sending: "ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ",
    cancel: "ਹੁਣ ਨਹੀਂ",
    privacy: "ਅਸੀਂ ਤੁਹਾਡਾ number ਕਿਸੇ ਨਾਲ ਕਦੇ ਸਾਂਝਾ ਨਹੀਂ ਕਰਾਂਗੇ।",

    confirmTitle: "ਕੀ ਇਹ number ਠੀਕ ਹੈ?",
    confirmBody: "ਅਸੀਂ ਤੁਹਾਨੂੰ {mobile} 'ਤੇ call ਕਰਾਂਗੇ।",
    confirmYes: "ਹਾਂ, ਇਸੇ 'ਤੇ call ਕਰੋ",
    confirmEdit: "number ਬਦਲੋ",

    savedTitle: "ਸਮਝ ਗਏ",
    savedBody: "ਧੰਨਵਾਦ। ਸਾਡੀ team ਵਿੱਚੋਂ ਕੋਈ ਛੇਤੀ ਹੀ ਤੁਹਾਨੂੰ call ਕਰੇਗਾ।",
    savedBodyLead: "ਧੰਨਵਾਦ। ਇਹ ਦਰਜ ਹੋ ਗਿਆ ਹੈ।",
    failed: "ਅਸੀਂ ਇਹ ਭੇਜ ਨਹੀਂ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹੀ ਦੇਰ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
  },

  grievance: {
    linkLead: "ਸਾਡੇ ਬਾਰੇ ਕੋਈ ਸ਼ਿਕਾਇਤ ਹੈ?",
    linkAction: "ਦਰਜ ਕਰੋ",
    linkAria: "MDG Services ਬਾਰੇ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ",

    offerTitle: "ਕੀ ਇਸ ਨੂੰ ਸ਼ਿਕਾਇਤ ਵਜੋਂ ਦਰਜ ਕਰ ਦੇਈਏ?",
    offerBody: "ਸਾਡੀ team ਇਸ ਨੂੰ ਵੇਖੇਗੀ, ਅਤੇ ਤੁਹਾਨੂੰ ਸ਼ਿਕਾਇਤ number ਮਿਲੇਗਾ।",
    offerAction: "ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ",

    title: "ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ",
    intro: "ਸਾਨੂੰ ਦੱਸੋ ਕੀ ਗ਼ਲਤ ਹੋਇਆ। ਸਾਡੀ team ਦਾ ਕੋਈ ਇਨਸਾਨ ਇਸ ਨੂੰ ਵੇਖੇਗਾ।",
    email: "email (ਜ਼ਰੂਰੀ ਨਹੀਂ)",
    emailPlaceholder: "name@example.com",
    emailHint: "ਸਿਰਫ਼ ਇਸ ਲਈ ਕਿ ਸਾਡੀ team ਤੁਹਾਨੂੰ ਜਵਾਬ ਲਿਖ ਸਕੇ।",
    emailInvalid: "ਇਹ email address ਸਹੀ ਨਹੀਂ ਲੱਗ ਰਿਹਾ। ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਨੂੰ ਵੇਖ ਲਓ, ਜਾਂ ਖ਼ਾਲੀ ਛੱਡ ਦਿਓ।",
    category: "ਇਹ ਕਿਸ ਬਾਰੇ ਹੈ",
    categoryChoose: "ਇੱਕ ਚੁਣੋ",
    categoryRequired: "ਕਿਰਪਾ ਕਰਕੇ ਚੁਣੋ ਕਿ ਇਹ ਕਿਸ ਬਾਰੇ ਹੈ।",
    message: "ਕੀ ਹੋਇਆ",
    messagePlaceholder: "ਸਾਨੂੰ ਦੱਸੋ ਕੀ ਗ਼ਲਤ ਹੋਇਆ ਅਤੇ ਕਦੋਂ।",
    messageCount: "{n} / {max}",
    messageShort: "ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹਾ ਹੋਰ ਲਿਖੋ, ਘੱਟੋ-ਘੱਟ 10 ਅੱਖਰ।",
    submit: "ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ",
    sending: "ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ",
    cancel: "ਹੁਣ ਨਹੀਂ",
    privacy: "ਅਸੀਂ ਤੁਹਾਡਾ ਵੇਰਵਾ ਸਿਰਫ਼ ਇਸ ਨੂੰ ਵੇਖਣ ਅਤੇ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰਨ ਲਈ ਵਰਤਦੇ ਹਾਂ।",

    numberLabel: "ਤੁਹਾਡਾ ਸ਼ਿਕਾਇਤ number",
    numbersLabel: "ਤੁਹਾਡੇ ਸ਼ਿਕਾਇਤ numbers",
    filedNote: "ਇਸ ਨੂੰ ਲਿਖ ਲਓ। ਸਾਡੀ team ਇਸ ਨੂੰ ਵੇਖੇਗੀ।",
    filedFallback: "ਤੁਹਾਡਾ ਸ਼ਿਕਾਇਤ number {ref} ਹੈ।",

    limit: "ਅਸੀਂ ਇਸ ਵੇਲੇ ਤੁਹਾਡੀ ਇੱਕ ਹੋਰ ਸ਼ਿਕਾਇਤ ਨਹੀਂ ਲੈ ਸਕਦੇ।",
    failed: "ਅਸੀਂ ਇਸ ਵੇਲੇ ਇਹ ਦਰਜ ਨਹੀਂ ਕਰ ਸਕੇ।",
    websiteLead: "ਇਸ ਨੂੰ ਸਾਡੀ website 'ਤੇ ਵੀ ਦਰਜ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।",
    websiteLink: "ਸ਼ਿਕਾਇਤ ਵਾਲਾ ਪੰਨਾ ਖੋਲ੍ਹੋ",
  },

  fallback: {
    title: "ਇਸ 'ਤੇ ਕਿਸੇ ਇਨਸਾਨ ਨੂੰ ਲਗਾ ਦਿੰਦੇ ਹਾਂ",
    body: "ਆਪਣਾ number ਛੱਡੋ, ਕੋਈ ਤੁਹਾਨੂੰ ਵਾਪਸ call ਕਰੇਗਾ, ਆਮ ਤੌਰ 'ਤੇ ਇੱਕ ਘੰਟੇ ਦੇ ਅੰਦਰ।",
    callLead: "ਜਾਂ ਕਿਸੇ ਨਾਲ ਗੱਲ ਕਰੋ",
    callAction: "ਸਾਨੂੰ ਹੁਣੇ call ਕਰੋ",
    hours: "ਸਵੇਰੇ 9 ਤੋਂ ਰਾਤ 9 ਵਜੇ ਤੱਕ, ਹਰ ਰੋਜ਼",
    callAria: "ਇਸ ਪੰਨੇ ਤੋਂ MDG Services ਨੂੰ call ਕਰੋ, ਮੁਫ਼ਤ",
  },

  appPromo: {
    newPump: "Dealer Kavach app ਲਓ ਅਤੇ “ਮੈਨੂੰ petrol pump ਖੋਲ੍ਹਣਾ ਹੈ” ਚੁਣੋ। Kavach Shuruaat ਇਸ ਦਾ ਪੂਰਾ ਜਵਾਬ ਦਿੰਦਾ ਹੈ।",
    dealer: "Dealer Kavach app ਲਓ: ਇਹ ਤੁਹਾਡੇ pump ਲਈ ਇਸ ਦਾ ਪੂਰਾ ਜਵਾਬ ਦਿੰਦਾ ਹੈ।",
    appStoreAria: "App Store 'ਤੇ Dealer Kavach app ਲਓ",
    playAria: "Google Play 'ਤੇ Dealer Kavach app ਲਓ",
  },

  errors: {
    rateLimited: "ਇੱਕ ਪਲ। ਇਹ ਸਾਡੇ ਲਈ ਥੋੜ੍ਹਾ ਤੇਜ਼ ਹੋ ਗਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਕੁਝ ਸਕਿੰਟਾਂ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    turnLimit: "ਅਸੀਂ ਇੱਥੇ ਬਹੁਤ ਗੱਲਾਂ ਕਰ ਲਈਆਂ ਹਨ। ਕੀ ਅਸੀਂ ਕਿਸੇ ਨੂੰ ਤੁਹਾਨੂੰ call ਕਰਨ ਲਈ ਕਹੀਏ?",
    disabled:
      "assistant ਇਸ ਵੇਲੇ ਆਰਾਮ ਕਰ ਰਿਹਾ ਹੈ। ਆਪਣਾ number ਛੱਡੋ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਵਾਪਸ call ਕਰਾਂਗੇ।",
    blocked: "ਅਸੀਂ ਇੱਥੇ ਇਸ ਦਾ ਜਵਾਬ ਨਹੀਂ ਦੇ ਸਕੇ। ਆਪਣਾ number ਛੱਡੋ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਵਾਪਸ call ਕਰਾਂਗੇ।",
    callCapacity: "ਸਾਡੀਆਂ ਸਾਰੀਆਂ lines ਇਸ ਵੇਲੇ ਰੁੱਝੀਆਂ ਹਨ।",
    tooLarge: "ਉਹ recording ਭੇਜਣ ਲਈ ਬਹੁਤ ਲੰਮੀ ਸੀ। ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਨੂੰ ਇੱਕ ਮਿੰਟ ਤੋਂ ਘੱਟ ਰੱਖੋ।",
    conversationEnded: "ਉਹ ਗੱਲਬਾਤ ਖ਼ਤਮ ਹੋ ਗਈ ਹੈ। ਦੁਬਾਰਾ ਪੁੱਛੋ, ਅਸੀਂ ਨਵੀਂ ਸ਼ੁਰੂ ਕਰ ਦੇਵਾਂਗੇ।",
    network:
      "ਅਸੀਂ ਆਪਣੇ system ਤੱਕ ਨਹੀਂ ਪਹੁੰਚ ਸਕੇ। ਆਪਣਾ connection ਵੇਖੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ ਆਪਣਾ number ਛੱਡੋ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਵਾਪਸ call ਕਰਾਂਗੇ।",
    generic:
      "ਕੁਝ ਗੜਬੜ ਹੋ ਗਈ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ, ਜਾਂ ਆਪਣਾ number ਛੱਡੋ, ਅਸੀਂ ਤੁਹਾਨੂੰ ਵਾਪਸ call ਕਰਾਂਗੇ।",
  },
};
