import type { assist as EN } from "../en/assist";

/* The assistant widget, in Malayalam. Buttons say what happens when they are pressed.
   The toll-free number appears only where nothing else can work, and then after the callback. */

export const assist: typeof EN = {
  launcher: {
    aria: "MDG-യോട് ഒരു ചോദ്യം ചോദിക്കുക",
    close: "സഹായി അടയ്ക്കുക",
    invite: "എന്തും ചോദിക്കൂ",
  },

  panel: {
    title: "MDG-യോട് ചോദിക്കുക",
    subtitle: "എഴുതാം, പറയാം, അല്ലെങ്കിൽ ഞങ്ങളോട് നേരിട്ട് സംസാരിക്കാം.",
    close: "അടയ്ക്കുക",
    langAria: "ഉത്തരത്തിന്റെ ഭാഷ",
    loading: "തുറക്കുന്നു",
    greeting:
      "marketing guidelines-നെക്കുറിച്ചോ MDG Services എന്താണ് ചെയ്യുന്നത് എന്നതിനെക്കുറിച്ചോ എന്തും ചോദിക്കൂ. ഞാൻ ഹിന്ദിയിലോ ഇംഗ്ലീഷിലോ ഉത്തരം നൽകും.",
    hint: "താഴെ എഴുതുക, mic അമർത്തി സംസാരിക്കുക, അല്ലെങ്കിൽ നേരിട്ടുള്ള സംഭാഷണത്തിന് Talk live അമർത്തുക.",
  },

  chat: {
    heard: "ഞങ്ങൾ കേട്ടത്",
    heardNote: "നിങ്ങൾ പറഞ്ഞത് ഇതല്ലേ? പകരം താഴെ എഴുതുക.",
    voicePlay: "ഉത്തരം ശബ്ദത്തിൽ കേൾക്കുക",
    voicePause: "താൽക്കാലികമായി നിർത്തുക",
    voiceSeek: "ശബ്ദ ഉത്തരത്തിൽ മുന്നോട്ടും പിന്നോട്ടും നീങ്ങുക",
    voiceFailed: "ശബ്ദ ഉത്തരം കേൾപ്പിക്കാനായില്ല. മുകളിലെ വാക്കുകളിൽ അതേ കാര്യം തന്നെയുണ്ട്.",
    thinking: "ആലോചിക്കുന്നു",
    ready: "തയ്യാർ",
  },

  composer: {
    placeholder: "നിങ്ങളുടെ ചോദ്യം എഴുതുക",
    typedHint: "mdgservices എന്താണ്?",
    aria: "നിങ്ങളുടെ ചോദ്യം",
    sendAria: "ചോദ്യം അയയ്ക്കുക",
    charsLeft: "{n} ബാക്കി",
    tooLong: "ദയവായി 600 അക്ഷരത്തിൽ താഴെ മാത്രം എഴുതുക.",
  },

  voice: {
    tap: "സംസാരിക്കാൻ അമർത്തുക",
    tapAria: "ചോദ്യം പറയാൻ അമർത്തുക",
    preparing: "microphone ഒരുക്കുന്നു",
    recording: "കേൾക്കുന്നു. അയയ്ക്കാൻ വീണ്ടും അമർത്തുക.",
    listening: "കേൾക്കുന്നു…",
    secondsLeft: "{n}s ബാക്കി",
    stopAria: "നിർത്തി അയയ്ക്കുക",
    tooShort: "വളരെ ചെറുതായിപ്പോയി. microphone അമർത്തി സംസാരിക്കുക.",
    silent: "ഞങ്ങൾക്ക് ഒന്നും കേൾക്കാനായില്ല. microphone പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.",
  },

  mic: {
    deniedTitle: "browser microphone തടഞ്ഞു",
    deniedBody:
      "ഈ page microphone ഉപയോഗിക്കുന്നത് നിങ്ങളുടെ browser അനുവദിച്ചില്ല. browser-ലെ site settings-ൽ അത് അനുവദിച്ച് വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ ചോദ്യം ഇവിടെ എഴുതുക.",
    missingTitle: "microphone കണ്ടില്ല",
    missingBody: "ഈ device-ൽ microphone ഇല്ലെന്ന് തോന്നുന്നു. പകരം ചോദ്യം ഇവിടെ എഴുതുക.",
    unsupportedTitle: "ഈ browser-ന് record ചെയ്യാനാകില്ല",
    unsupportedBody:
      "ഈ browser, ഒരു web page-നെ ശബ്ദം record ചെയ്യാൻ അനുവദിക്കുന്നില്ല. പകരം ചോദ്യം ഇവിടെ എഴുതുക.",
    busyTitle: "microphone ഉപയോഗത്തിലാണ്",
    busyBody:
      "മറ്റൊരു app microphone ഉപയോഗിക്കുന്നതായി തോന്നുന്നു. അത് അടച്ച് വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ ചോദ്യം ഇവിടെ എഴുതുക.",
    typeInstead: "പകരം എഴുതുക",
  },

  call: {
    start: "Talk live",
    startAria: "സഹായിയോട് ഉറക്കെ സംസാരിക്കുക",
    recording: "Recording",

    connecting: "ബന്ധിപ്പിക്കുന്നു…",
    listening: "കേൾക്കുന്നു…",
    thinking: "ആലോചിക്കുന്നു…",
    speaking: "സംസാരിക്കുന്നു",
    ended: "call അവസാനിച്ചു",

    justTalk: "സംസാരിച്ചാൽ മതി. അമർത്തിപ്പിടിക്കാൻ button ഇല്ല.",
    elapsedAria: "ഈ call-ൽ ചെലവഴിച്ച സമയം",

    mute: "mic നിർത്തുക",
    unmute: "mic തുടങ്ങുക",
    muteAria: "microphone നിർത്തുക",
    unmuteAria: "microphone വീണ്ടും തുടങ്ങുക",
    muted: "mic നിർത്തി",

    trouble: "നിങ്ങളെ കേൾക്കാൻ ബുദ്ധിമുട്ടുണ്ടോ? അമർത്തിപ്പിടിച്ച് സംസാരിക്കുക",
    handsFree: "വീണ്ടും കൈ ഉപയോഗിക്കാതെയുള്ള രീതിയിലേക്ക്",
    talk: "അമർത്തിപ്പിടിച്ച് സംസാരിക്കുക",
    talkAria: "ഈ button അമർത്തിപ്പിടിച്ച് സംസാരിക്കുക",
    release: "പറഞ്ഞു കഴിഞ്ഞാൽ വിടുക",
    remaining: "{time} ബാക്കി",
    end: "call അവസാനിപ്പിക്കുക",
    endAria: "call അവസാനിപ്പിക്കുക",

    refusedUnauthorized:
      "ഈ സംഭാഷണത്തിന്റെ സമയം കഴിഞ്ഞു. പുതിയത് തുടങ്ങാൻ window അടച്ച് വീണ്ടും തുറക്കുക.",
    refusedBlocked:
      "ആ call ബന്ധിപ്പിക്കാനായില്ല. നിങ്ങളുടെ number നൽകുക, ഒരാൾ തിരികെ വിളിക്കും.",
    refusedCapacity: "ഞങ്ങളുടെ എല്ലാ line-ഉം ഇപ്പോൾ തിരക്കിലാണ്.",
    refusedCapacityBody:
      "ഒരേ സമയം കുറച്ച് call മാത്രമേ നടത്താനാകൂ. നിങ്ങളുടെ number നൽകുക, ഒരാൾ തിരികെ വിളിക്കും.",
    refusedDisabled:
      "ഇപ്പോൾ live call നിർത്തി വച്ചിരിക്കുന്നു. ചോദ്യം ഇവിടെ എഴുതുക, അല്ലെങ്കിൽ തിരികെ വിളിക്കാൻ നിങ്ങളുടെ number നൽകുക.",
    refusedGeneric:
      "call ബന്ധിപ്പിക്കാനായില്ല. ചോദ്യം ഇവിടെ എഴുതുക, അല്ലെങ്കിൽ number നൽകുക; ഒരാൾ തിരികെ വിളിക്കും.",
    lost: "connection മുറിഞ്ഞു. വീണ്ടും ബന്ധപ്പെടാൻ ശ്രമിക്കുന്നു.",
    lostForGood: "connection തിരികെ കിട്ടിയില്ല, അതിനാൽ call അവസാനിച്ചു.",

    endedTitle: "call അവസാനിച്ചു",
    reasons: {
      visitorLeft: "നിങ്ങൾ call അവസാനിപ്പിച്ചു.",
      inactivity: "കുറച്ചുനേരം ശബ്ദമൊന്നും ഇല്ലാത്തതിനാൽ call അവസാനിച്ചു.",
      maxDuration: "ഒരു call-ന്റെ സമയപരിധി എത്തി.",
      maxTurns: "ആ call-ൽ ഒരുപാട് കാര്യങ്ങൾ സംസാരിച്ചു.",
      speechBudget: "ഒരു call-ന് അനുവദിച്ച പരിധി എത്തി.",
      abuse: "call അവസാനിപ്പിച്ചു.",
      blocked: "call അവസാനിപ്പിച്ചു.",
      error: "എന്തോ കുഴപ്പം സംഭവിച്ചു, call നിലച്ചു.",
      capacity: "line വേറെ ആവശ്യത്തിന് വേണ്ടിവന്നു.",
      shutdown: "ഞങ്ങളുടെ system വീണ്ടും തുടങ്ങുകയാണ്.",
    },
  },

  lead: {
    open: "തിരികെ വിളിക്കാൻ ആവശ്യപ്പെടുക",
    openAria: "തിരികെ വിളിക്കാൻ നിങ്ങളുടെ number നൽകുക",
    title: "ഞങ്ങൾ തിരികെ വിളിക്കട്ടെ?",
    intro:
      "നിങ്ങളുടെ number നൽകുക; രാവിലെ 9 മുതൽ രാത്രി 9 വരെയുള്ള സമയത്ത് ഒരു മണിക്കൂറിനുള്ളിൽ ഞങ്ങളുടെ team-ലെ ഒരാൾ തിരികെ വിളിക്കും.",
    name: "നിങ്ങളുടെ പേര്",
    namePlaceholder: "രമേഷ് കുമാർ",
    place: "നിങ്ങളുടെ സ്ഥലം",
    placePlaceholder: "അലിഗഢ്",
    mobile: "Mobile number",
    mobilePlaceholder: "9XXXXXXXXX",
    mobileHint: "10 അക്കം, 6, 7, 8 അല്ലെങ്കിൽ 9-ൽ തുടങ്ങുന്നത്.",
    mobileInvalid: "ദയവായി 6, 7, 8 അല്ലെങ്കിൽ 9-ൽ തുടങ്ങുന്ന 10 അക്ക mobile number നൽകുക.",
    nameRequired: "ദയവായി നിങ്ങളുടെ പേര് എഴുതുക.",
    submit: "അയയ്ക്കുക",
    sending: "അയയ്ക്കുന്നു",
    cancel: "ഇപ്പോൾ വേണ്ട",
    privacy: "നിങ്ങളുടെ number ഞങ്ങൾ ആരുമായും പങ്കിടില്ല.",

    confirmTitle: "ഈ number ശരിയാണോ?",
    confirmBody: "{mobile} എന്ന number-ൽ ഞങ്ങൾ വിളിക്കും.",
    confirmYes: "അതെ, ആ number-ൽ വിളിക്കുക",
    confirmEdit: "number മാറ്റുക",

    savedTitle: "ലഭിച്ചു",
    savedBody: "നന്ദി. ഞങ്ങളുടെ team-ലെ ഒരാൾ ഉടൻ വിളിക്കും.",
    savedBodyLead: "നന്ദി. വിവരങ്ങൾ സൂക്ഷിച്ചിട്ടുണ്ട്.",
    failed: "അത് അയയ്ക്കാനായില്ല. ദയവായി അൽപ്പം കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.",
  },

  /* A complaint about MDG itself, registered as a grievance. No time is promised for the call. */
  grievance: {
    linkLead: "ഞങ്ങളെക്കുറിച്ച് പരാതിയുണ്ടോ?",
    linkAction: "അറിയിക്കുക",
    linkAria: "MDG Services-നെക്കുറിച്ചുള്ള പരാതി അറിയിക്കുക",

    offerTitle: "ഇത് ഒരു പരാതിയായി register ചെയ്യട്ടെ?",
    offerBody: "ഞങ്ങളുടെ team പരിശോധിക്കും, നിങ്ങൾക്ക് ഒരു പരാതി number ലഭിക്കും.",
    offerAction: "പരാതി register ചെയ്യുക",

    title: "പരാതി register ചെയ്യുക",
    intro: "എന്താണ് തെറ്റിയതെന്ന് ഞങ്ങളെ അറിയിക്കുക. ഞങ്ങളുടെ team-ലെ ഒരാൾ ഇത് പരിശോധിക്കും.",
    email: "Email (വേണമെങ്കിൽ)",
    emailPlaceholder: "name@example.com",
    emailHint: "ഞങ്ങളുടെ team-ന് നിങ്ങൾക്ക് മറുപടി എഴുതാൻ വേണ്ടി മാത്രം.",
    emailInvalid: "ആ email വിലാസം ശരിയല്ലെന്ന് തോന്നുന്നു. ദയവായി പരിശോധിക്കുക, അല്ലെങ്കിൽ ഒഴിച്ചിടുക.",
    category: "എന്തിനെക്കുറിച്ചാണ്",
    categoryChoose: "ഒന്ന് തിരഞ്ഞെടുക്കുക",
    categoryRequired: "ദയവായി എന്തിനെക്കുറിച്ചാണെന്ന് തിരഞ്ഞെടുക്കുക.",
    message: "എന്താണ് സംഭവിച്ചത്",
    messagePlaceholder: "എന്താണ് തെറ്റിയതെന്നും എപ്പോഴാണെന്നും പറയുക.",
    messageCount: "{n} / {max}",
    messageShort: "ദയവായി കുറച്ചുകൂടി എഴുതുക, ചുരുങ്ങിയത് 10 അക്ഷരം.",
    submit: "പരാതി register ചെയ്യുക",
    sending: "അയയ്ക്കുന്നു",
    cancel: "ഇപ്പോൾ വേണ്ട",
    privacy: "നിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങൾ ഇത് പരിശോധിക്കാനും നിങ്ങളെ ബന്ധപ്പെടാനും മാത്രം ഉപയോഗിക്കും.",

    numberLabel: "നിങ്ങളുടെ പരാതി number",
    numbersLabel: "നിങ്ങളുടെ പരാതി number-കൾ",
    filedNote: "ഇത് എഴുതി വയ്ക്കുക. ഞങ്ങളുടെ team പരിശോധിക്കും.",
    filedFallback: "നിങ്ങളുടെ പരാതി number {ref} ആണ്.",

    limit: "ഇപ്പോൾ നിങ്ങളിൽ നിന്ന് മറ്റൊരു പരാതി സ്വീകരിക്കാനാകില്ല.",
    failed: "ഇപ്പോൾ അത് register ചെയ്യാനായില്ല.",
    websiteLead: "ഞങ്ങളുടെ website-ലും ഇത് അറിയിക്കാം.",
    websiteLink: "പരാതി page തുറക്കുക",
  },

  fallback: {
    title: "ഒരാളെ ഇതിനായി ഏർപ്പാടാക്കാം",
    body: "നിങ്ങളുടെ number നൽകുക, ആരെങ്കിലും തിരികെ വിളിക്കും, സാധാരണയായി ഒരു മണിക്കൂറിനുള്ളിൽ.",
    callLead: "അല്ലെങ്കിൽ ഒരാളോട് സംസാരിക്കൂ",
    callAction: "ഇപ്പോൾ വിളിക്കൂ",
    hours: "രാവിലെ 9 മുതൽ രാത്രി 9 വരെ, എല്ലാ ദിവസവും",
    callAria: "ഈ page-ൽ നിന്ന് MDG Services-നെ സൗജന്യമായി വിളിക്കുക",
  },

  /* Under a reply that sends the visitor to the app. The quoted phrase is the app's own button, which reads English. */
  appPromo: {
    newPump:
      "Dealer Kavach app download ചെയ്ത് “I want to open a petrol pump” തിരഞ്ഞെടുക്കുക. Kavach Shuruaat ഇതിന് പൂർണമായി ഉത്തരം നൽകും.",
    dealer: "Dealer Kavach app download ചെയ്യുക: ഇതിന് നിങ്ങളുടെ pump-ന് അനുസരിച്ച് പൂർണമായ ഉത്തരം അതിൽ ലഭിക്കും.",
    appStoreAria: "App Store-ൽ നിന്ന് Dealer Kavach app download ചെയ്യുക",
    playAria: "Google Play-യിൽ നിന്ന് Dealer Kavach app download ചെയ്യുക",
  },

  errors: {
    rateLimited: "ഒരു നിമിഷം. അത് ഞങ്ങൾക്ക് അൽപ്പം വേഗത്തിലായിപ്പോയി. ദയവായി ചില സെക്കൻഡുകൾക്ക് ശേഷം വീണ്ടും ശ്രമിക്കുക.",
    turnLimit: "ഇവിടെ ഒരുപാട് കാര്യങ്ങൾ സംസാരിച്ചു. ഒരാൾ നിങ്ങളെ വിളിക്കട്ടെ?",
    disabled:
      "സഹായി ഇപ്പോൾ വിശ്രമത്തിലാണ്. നിങ്ങളുടെ number നൽകുക, ഞങ്ങൾ തിരികെ വിളിക്കും.",
    blocked: "ഇതിന് ഇവിടെ ഉത്തരം നൽകാനായില്ല. നിങ്ങളുടെ number നൽകുക, ഞങ്ങൾ തിരികെ വിളിക്കും.",
    callCapacity: "ഞങ്ങളുടെ എല്ലാ line-ഉം ഇപ്പോൾ തിരക്കിലാണ്.",
    tooLarge: "ആ recording അയയ്ക്കാൻ കഴിയാത്തത്ര നീണ്ടുപോയി. ദയവായി ഒരു മിനിറ്റിൽ താഴെ മാത്രം സംസാരിക്കുക.",
    conversationEnded: "ആ സംഭാഷണം അവസാനിച്ചു. വീണ്ടും ചോദിക്കൂ, ഞങ്ങൾ പുതിയത് തുടങ്ങാം.",
    network:
      "ഞങ്ങളുടെ system-ൽ എത്താനായില്ല. connection പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ നിങ്ങളുടെ number നൽകുക, ഞങ്ങൾ തിരികെ വിളിക്കും.",
    generic:
      "എന്തോ കുഴപ്പം സംഭവിച്ചു. ദയവായി വീണ്ടും ശ്രമിക്കുക, അല്ലെങ്കിൽ നിങ്ങളുടെ number നൽകുക, ഞങ്ങൾ തിരികെ വിളിക്കും.",
  },
};
