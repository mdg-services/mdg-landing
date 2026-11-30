import type { assist as EN } from "../en/assist";

/* The assistant widget, in Gujarati. `{n}`, `{mobile}`, `{time}`, `{max}` and `{ref}` are filled in where they are used. */
export const assist: typeof EN = {
  launcher: {
    aria: "MDG ને સવાલ પૂછો",
    close: "assistant બંધ કરો",
    invite: "અમને કંઈ પણ પૂછો",
  },

  panel: {
    title: "MDG ને પૂછો",
    subtitle: "લખો, બોલો, અથવા અમારી સાથે Talk live પર વાત કરો.",
    close: "બંધ કરો",
    langAria: "જવાબની ભાષા",
    loading: "ખોલી રહ્યા છીએ",
    greeting:
      "marketing guidelines વિશે અથવા MDG Services શું કરે છે તે વિશે મને કંઈ પણ પૂછો. હું હિન્દી કે અંગ્રેજીમાં જવાબ આપું છું.",
    hint: "નીચે લખો, mic દબાવીને બોલો, અથવા સીધી વાતચીત માટે Talk live દબાવો.",
  },

  chat: {
    heard: "અમે જે સાંભળ્યું",
    heardNote: "તમે જે કહ્યું તે નથી? તેના બદલે નીચે લખો.",
    voicePlay: "બોલેલો જવાબ વગાડો",
    voicePause: "અટકાવો",
    voiceSeek: "બોલેલા જવાબમાં આગળ-પાછળ જાઓ",
    voiceFailed: "બોલેલો જવાબ વાગ્યો નહીં. ઉપરના શબ્દોમાં એ જ વાત લખેલી છે.",
    thinking: "વિચારી રહ્યા છીએ",
    ready: "તૈયાર",
  },

  composer: {
    placeholder: "તમારો સવાલ લખો",
    typedHint: "mdgservices શું છે?",
    aria: "તમારો સવાલ",
    sendAria: "સવાલ મોકલો",
    charsLeft: "{n} બાકી",
    tooLong: "કૃપા કરીને 600 અક્ષરથી ઓછું રાખો.",
  },

  voice: {
    tap: "બોલવા માટે દબાવો",
    tapAria: "તમારો સવાલ બોલવા માટે દબાવો",
    preparing: "mic તૈયાર કરી રહ્યા છીએ",
    recording: "સાંભળી રહ્યા છીએ. મોકલવા માટે ફરી દબાવો.",
    listening: "સાંભળી રહ્યા છીએ…",
    secondsLeft: "{n} સેકંડ બાકી",
    stopAria: "અટકાવીને મોકલો",
    tooShort: "એ ઘણું ટૂંકું હતું. mic દબાવો અને બોલો.",
    silent: "અમને કંઈ સંભળાયું નહીં. mic તપાસો અને ફરી પ્રયત્ન કરો.",
  },

  mic: {
    deniedTitle: "Browser એ mic ની મંજૂરી આપી નથી",
    deniedBody:
      "તમારા browser એ આ પાનાને mic નો ઉપયોગ કરવા દીધો નથી. Browser ના site settings માં તેને મંજૂરી આપો અને ફરી પ્રયત્ન કરો, અથવા તમારો સવાલ અહીં જ લખો.",
    missingTitle: "કોઈ mic મળ્યું નથી",
    missingBody: "આ ફોન કે computer માં mic હોય તેમ લાગતું નથી. તેના બદલે તમારો સવાલ અહીં લખો.",
    unsupportedTitle: "આ browser અવાજ record કરી શકતું નથી",
    unsupportedBody:
      "આ browser website ના પાનાને અવાજ record કરવા દેતું નથી. તેના બદલે તમારો સવાલ અહીં લખો.",
    busyTitle: "mic વપરાશમાં છે",
    busyBody:
      "બીજી કોઈ app એ mic પકડી રાખ્યું હોય તેમ લાગે છે. તેને બંધ કરો અને ફરી પ્રયત્ન કરો, અથવા તમારો સવાલ અહીં લખો.",
    typeInstead: "તેના બદલે લખો",
  },

  call: {
    start: "Talk live",
    startAria: "assistant સાથે મોટેથી વાત કરો",
    recording: "Recording",

    connecting: "જોડાઈ રહ્યા છીએ…",
    listening: "સાંભળી રહ્યા છીએ…",
    thinking: "વિચારી રહ્યા છીએ…",
    speaking: "બોલી રહ્યા છીએ",
    ended: "ફોન પૂરો થયો",

    justTalk: "બસ વાત કરો. કોઈ button દબાવી રાખવાનું નથી.",
    elapsedAria: "આ ફોન પર વિતેલો સમય",

    mute: "mic બંધ",
    unmute: "mic ચાલુ",
    muteAria: "mic બંધ કરો",
    unmuteAria: "mic ફરી ચાલુ કરો",
    muted: "mic બંધ છે",

    trouble: "તમારો અવાજ સંભળાતો નથી? દબાવી રાખીને બોલો",
    handsFree: "Hands free પર પાછા",
    talk: "દબાવી રાખીને બોલો",
    talkAria: "આ button દબાવી રાખો અને બોલો",
    release: "પૂરું થાય ત્યારે છોડી દો",
    remaining: "{time} બાકી",
    end: "ફોન પૂરો કરો",
    endAria: "ફોન પૂરો કરો",

    refusedUnauthorized:
      "આ વાતચીતનો સમય પૂરો થઈ ગયો. તેને બંધ કરીને નવી વાતચીત માટે ફરી ખોલો.",
    refusedBlocked:
      "અમે એ ફોન જોડી શક્યા નહીં. તમારો નંબર આપો, કોઈ માણસ તમને પાછો ફોન કરશે.",
    refusedCapacity: "અત્યારે અમારા બધા ફોન વ્યસ્ત છે.",
    refusedCapacityBody:
      "એક સાથે થોડા જ ફોન ચાલી શકે છે. તમારો નંબર આપો, કોઈ માણસ તમને પાછો ફોન કરશે.",
    refusedDisabled:
      "Live ફોન હમણાં બંધ છે. તમારો સવાલ અહીં લખો, અથવા પાછા ફોન માટે તમારો નંબર આપો.",
    refusedGeneric:
      "અમે ફોન જોડી શક્યા નહીં. તમારો સવાલ અહીં લખો, અથવા તમારો નંબર આપો અને કોઈ માણસ તમને પાછો ફોન કરશે.",
    lost: "જોડાણ તૂટી ગયું. ફરી જોડવાનો પ્રયત્ન કરી રહ્યા છીએ.",
    lostForGood: "અમે જોડાણ પાછું મેળવી શક્યા નહીં, એટલે ફોન પૂરો થઈ ગયો.",

    endedTitle: "ફોન પૂરો થયો",
    reasons: {
      visitorLeft: "તમે ફોન પૂરો કર્યો.",
      inactivity: "થોડા સમય સુધી કોઈ અવાજ ન આવ્યો, એટલે ફોન પૂરો થઈ ગયો.",
      maxDuration: "એક ફોનની સમય મર્યાદા પૂરી થઈ ગઈ.",
      maxTurns: "એ ફોનમાં ઘણી બધી વાતો થઈ ગઈ.",
      speechBudget: "એક ફોન માટેની મર્યાદા પૂરી થઈ ગઈ.",
      abuse: "ફોન પૂરો કરી દેવાયો.",
      blocked: "ફોન પૂરો કરી દેવાયો.",
      error: "કંઈક ગરબડ થઈ અને ફોન અટકી ગયો.",
      capacity: "એ ફોનની જરૂર બીજી જગ્યાએ પડી.",
      shutdown: "અમારી system ફરી શરૂ થઈ રહી છે.",
    },
  },

  lead: {
    open: "પાછો ફોન માગો",
    openAria: "પાછા ફોન માટે તમારો નંબર આપો",
    title: "અમે તમને પાછો ફોન કરીએ?",
    intro: "તમારો નંબર આપો અને અમારી ટીમનો કોઈ સભ્ય એક કલાકમાં, સવારે 9 થી રાત્રે 9, પાછો ફોન કરશે.",
    name: "તમારું નામ",
    namePlaceholder: "રમેશ કુમાર",
    place: "તમારું ગામ કે શહેર",
    placePlaceholder: "અલીગઢ",
    mobile: "મોબાઇલ નંબર",
    mobilePlaceholder: "9XXXXXXXXX",
    mobileHint: "10 અંક, જે 6, 7, 8 અથવા 9 થી શરૂ થાય.",
    mobileInvalid: "કૃપા કરીને 6, 7, 8 અથવા 9 થી શરૂ થતો 10 અંકનો મોબાઇલ નંબર લખો.",
    nameRequired: "કૃપા કરીને તમારું નામ લખો.",
    submit: "મોકલો",
    sending: "મોકલી રહ્યા છીએ",
    cancel: "અત્યારે નહીં",
    privacy: "તમારો નંબર અમે ક્યારેય કોઈને આપીશું નહીં.",

    confirmTitle: "આ નંબર સાચો છે?",
    confirmBody: "અમે તમને {mobile} પર ફોન કરીશું.",
    confirmYes: "હા, એ નંબર પર ફોન કરો",
    confirmEdit: "નંબર બદલો",

    savedTitle: "મળી ગયું",
    savedBody: "આભાર. અમારી ટીમનો કોઈ સભ્ય તમને જલદી ફોન કરશે.",
    savedBodyLead: "આભાર. એ સચવાઈ ગયું છે.",
    failed: "અમે એ મોકલી શક્યા નહીં. કૃપા કરીને થોડી વારમાં ફરી પ્રયત્ન કરો.",
  },

  grievance: {
    linkLead: "અમારા વિશે કોઈ ફરિયાદ છે?",
    linkAction: "ફરિયાદ નોંધાવો",
    linkAria: "MDG Services વિશે ફરિયાદ નોંધાવો",

    offerTitle: "આને ફરિયાદ તરીકે નોંધાવીએ?",
    offerBody: "અમારી ટીમ તેની તપાસ કરશે, અને તમને ફરિયાદ નંબર મળશે.",
    offerAction: "ફરિયાદ નોંધાવો",

    title: "ફરિયાદ નોંધાવો",
    intro: "શું ખોટું થયું તે અમને જણાવો. અમારી ટીમનો કોઈ માણસ તેની તપાસ કરશે.",
    email: "Email (જરૂરી નથી)",
    emailPlaceholder: "name@example.com",
    emailHint: "ફક્ત એટલા માટે કે અમારી ટીમ તમને પાછું લખી શકે.",
    emailInvalid: "એ email સરનામું સાચું લાગતું નથી. કૃપા કરીને તપાસો, અથવા ખાલી રહેવા દો.",
    category: "તે શેના વિશે છે",
    categoryChoose: "એક પસંદ કરો",
    categoryRequired: "કૃપા કરીને પસંદ કરો કે તે શેના વિશે છે.",
    message: "શું થયું",
    messagePlaceholder: "શું ખોટું થયું અને ક્યારે, તે જણાવો.",
    messageCount: "{n} / {max}",
    messageShort: "કૃપા કરીને થોડું વધુ લખો, ઓછામાં ઓછા 10 અક્ષર.",
    submit: "ફરિયાદ નોંધાવો",
    sending: "મોકલી રહ્યા છીએ",
    cancel: "અત્યારે નહીં",
    privacy: "તમારી વિગતોનો ઉપયોગ અમે ફક્ત આની તપાસ કરવા અને તમારો સંપર્ક કરવા માટે જ કરીએ છીએ.",

    numberLabel: "તમારો ફરિયાદ નંબર",
    numbersLabel: "તમારા ફરિયાદ નંબર",
    filedNote: "તેને લખી રાખો. અમારી ટીમ તેની તપાસ કરશે.",
    filedFallback: "તમારો ફરિયાદ નંબર {ref} છે.",

    limit: "અત્યારે અમે તમારી બીજી ફરિયાદ લઈ શકતા નથી.",
    failed: "અત્યારે અમે તે નોંધી શક્યા નહીં.",
    websiteLead: "તમે અમારી website પર પણ તેની ફરિયાદ કરી શકો છો.",
    websiteLink: "ફરિયાદનું પાનું ખોલો",
  },

  fallback: {
    title: "અમે કોઈ માણસને તેના પર લગાવીએ",
    body: "તમારો નંબર આપો અને કોઈ તમને પાછો ફોન કરશે, સામાન્ય રીતે એક કલાકમાં.",
    callLead: "અથવા કોઈ સાથે વાત કરો",
    callAction: "હમણાં ફોન કરો",
    hours: "સવારે 9 થી રાત્રે 9, દરરોજ",
    callAria: "આ પાના પરથી MDG Services ને ફોન કરો, મફત",
  },

  appPromo: {
    newPump: "Dealer Kavach app મેળવો અને “મારે petrol pump ખોલવો છે” પસંદ કરો. Kavach Shuruaat તેનો પૂરો જવાબ આપે છે.",
    dealer: "Dealer Kavach app મેળવો: તે તમારા pump માટે તેનો પૂરો જવાબ આપે છે.",
    appStoreAria: "App Store પર Dealer Kavach app મેળવો",
    playAria: "Google Play પર Dealer Kavach app મેળવો",
  },

  errors: {
    rateLimited: "ઘડીક રાહ જુઓ. એ અમારા માટે થોડું ઝડપી હતું. કૃપા કરીને થોડી સેકંડ પછી ફરી પ્રયત્ન કરો.",
    turnLimit: "અહીં ઘણું બધું થઈ ગયું. કોઈ તમને ફોન કરે એવું કરીએ?",
    disabled:
      "assistant અત્યારે આરામ કરે છે. તમારો નંબર આપો, અમે તમને પાછો ફોન કરીશું.",
    blocked: "અમે અહીં તેનો જવાબ આપી શક્યા નહીં. તમારો નંબર આપો, અમે તમને પાછો ફોન કરીશું.",
    callCapacity: "અત્યારે અમારા બધા ફોન વ્યસ્ત છે.",
    tooLarge: "એ recording મોકલવા માટે બહુ લાંબું હતું. કૃપા કરીને એક મિનિટથી ટૂંકું રાખો.",
    conversationEnded: "એ વાતચીત પૂરી થઈ ગઈ છે. ફરી પૂછો, અમે નવી વાતચીત શરૂ કરીશું.",
    network:
      "અમે અમારી system સુધી પહોંચી શક્યા નહીં. તમારું internet તપાસો અને ફરી પ્રયત્ન કરો, અથવા તમારો નંબર આપો અને અમે તમને પાછો ફોન કરીશું.",
    generic:
      "કંઈક ગરબડ થઈ. કૃપા કરીને ફરી પ્રયત્ન કરો, અથવા તમારો નંબર આપો અને અમે તમને પાછો ફોન કરીશું.",
  },
};
