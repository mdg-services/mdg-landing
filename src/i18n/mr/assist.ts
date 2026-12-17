import type { assist as EN } from "../en/assist";

/* The assistant widget, in Marathi. Short sentences, buttons that say what happens next.
   The assistant never offers the toll-free number while it answers; a dead end offers a callback. */
export const assist: typeof EN = {
  launcher: {
    aria: "MDG ला प्रश्न विचारा",
    close: "सहाय्यक बंद करा",
    invite: "आम्हाला काहीही विचारा",
  },

  panel: {
    title: "MDG ला विचारा",
    subtitle: "लिहा, बोला, किंवा आमच्याशी थेट बोला.",
    close: "बंद करा",
    langAria: "उत्तराची भाषा",
    loading: "उघडत आहे",
    greeting:
      "Marketing guidelines बद्दल किंवा MDG Services काय करते याबद्दल काहीही विचारा.",
    hint: "खाली लिहा, माइक टॅप करून बोला, किंवा खऱ्याखुऱ्या संभाषणासाठी “थेट बोला” टॅप करा.",
  },

  chat: {
    heard: "आम्ही जे ऐकले",
    heardNote: "आपण म्हणालात ते हे नाही का? त्याऐवजी खाली लिहा.",
    voicePlay: "बोललेले उत्तर ऐका",
    voicePause: "थांबवा",
    voiceSeek: "बोललेल्या उत्तरात पुढे-मागे जा",
    voiceFailed: "बोललेले उत्तर वाजले नाही. वरील मजकुरात तेच सांगितले आहे.",
    thinking: "विचार करत आहे",
    ready: "तयार",
  },

  composer: {
    placeholder: "आपला प्रश्न लिहा",
    typedHint: "mdgservices म्हणजे काय?",
    aria: "आपला प्रश्न",
    sendAria: "प्रश्न पाठवा",
    charsLeft: "{n} बाकी",
    tooLong: "कृपया 600 अक्षरांच्या आत ठेवा.",
  },

  voice: {
    tap: "बोलण्यासाठी टॅप करा",
    tapAria: "आपला प्रश्न बोलण्यासाठी टॅप करा",
    preparing: "माइक तयार होत आहे",
    recording: "ऐकत आहे. पाठवण्यासाठी पुन्हा टॅप करा.",
    listening: "ऐकत आहे…",
    secondsLeft: "{n} सेकंद बाकी",
    stopAria: "थांबवा आणि पाठवा",
    tooShort: "ते खूप छोटे होते. माइक टॅप करा आणि बोला.",
    silent: "आम्हाला काहीही ऐकू आले नाही. माइक तपासा आणि पुन्हा प्रयत्न करा.",
  },

  mic: {
    deniedTitle: "Browser ने माइक अडवला",
    deniedBody:
      "आपल्या browser ने या पानाला माइक वापरू दिला नाही. Browser च्या site settings मध्ये परवानगी द्या आणि पुन्हा प्रयत्न करा, किंवा आपला प्रश्न येथेच लिहा.",
    missingTitle: "माइक सापडला नाही",
    missingBody: "या device मध्ये माइक नसल्यासारखे दिसते. त्याऐवजी आपला प्रश्न येथे लिहा.",
    unsupportedTitle: "हा browser रेकॉर्ड करू शकत नाही",
    unsupportedBody:
      "हा browser वेब पानाला आवाज रेकॉर्ड करू देत नाही. त्याऐवजी आपला प्रश्न येथे लिहा.",
    busyTitle: "माइक वापरात आहे",
    busyBody:
      "दुसरे एखादे app माइक वापरत असल्यासारखे दिसते. ते बंद करा आणि पुन्हा प्रयत्न करा, किंवा आपला प्रश्न येथे लिहा.",
    typeInstead: "त्याऐवजी लिहा",
  },

  call: {
    /* This is the browser call, not our phone number. */
    start: "थेट बोला",
    startAria: "सहाय्यकाशी आवाजात बोला",
    recording: "रेकॉर्डिंग",

    connecting: "जोडणी होत आहे…",
    listening: "ऐकत आहे…",
    thinking: "विचार करत आहे…",
    speaking: "बोलत आहे",
    ended: "कॉल संपला आहे",

    justTalk: "फक्त बोला. दाबून धरायला button नाही.",
    elapsedAria: "या कॉलमधील वेळ",

    mute: "आवाज बंद",
    unmute: "आवाज सुरू",
    muteAria: "माइक बंद करा",
    unmuteAria: "माइक पुन्हा सुरू करा",
    muted: "माइक बंद",

    trouble: "आपला आवाज नीट ऐकू येत नाही? दाबून धरून बोला",
    handsFree: "पुन्हा hands free वर",
    talk: "दाबून धरून बोला",
    talkAria: "हे button दाबून धरा आणि बोला",
    release: "बोलून झाल्यावर सोडा",
    remaining: "{time} बाकी",
    end: "कॉल संपवा",
    endAria: "कॉल संपवा",

    refusedUnauthorized:
      "या संभाषणाची वेळ संपली. नवीन संभाषण सुरू करण्यासाठी हे बंद करून पुन्हा उघडा.",
    refusedBlocked:
      "आम्हाला तो कॉल जोडता आला नाही. आपला नंबर द्या, आमची एक व्यक्ती आपल्याला परत कॉल करेल.",
    refusedCapacity: "आमचे सर्व फोन सध्या व्यस्त आहेत.",
    refusedCapacityBody:
      "एकाच वेळी फक्त काही कॉल चालू शकतात. आपला नंबर द्या, आमची एक व्यक्ती आपल्याला परत कॉल करेल.",
    refusedDisabled:
      "थेट कॉल सध्या बंद आहेत. आपला प्रश्न येथे लिहा, किंवा परत कॉलसाठी आपला नंबर द्या.",
    refusedGeneric:
      "आम्हाला कॉल जोडता आला नाही. आपला प्रश्न येथे लिहा, किंवा आपला नंबर द्या, आमची एक व्यक्ती आपल्याला परत कॉल करेल.",
    lost: "जोडणी तुटली. पुन्हा जोडण्याचा प्रयत्न सुरू आहे.",
    lostForGood: "आम्हाला जोडणी परत मिळवता आली नाही, म्हणून कॉल संपला आहे.",

    endedTitle: "कॉल संपला",
    reasons: {
      visitorLeft: "आपण कॉल संपवला.",
      inactivity: "थोडा वेळ आवाज न आल्यामुळे कॉल संपला.",
      maxDuration: "एका कॉलची वेळमर्यादा संपली.",
      maxTurns: "त्या कॉलमध्ये खूप विषयांवर बोलणे झाले.",
      speechBudget: "एका कॉलची मर्यादा संपली.",
      abuse: "कॉल संपवण्यात आला.",
      blocked: "कॉल संपवण्यात आला.",
      error: "काहीतरी चुकले आणि कॉल थांबला.",
      capacity: "ही जोडणी दुसऱ्या कामासाठी हवी होती.",
      shutdown: "आमची यंत्रणा पुन्हा सुरू होत आहे.",
    },
  },

  lead: {
    open: "आम्हाला परत कॉल करायला सांगा",
    openAria: "परत कॉलसाठी आपला नंबर द्या",
    title: "आम्ही आपल्याला परत कॉल करू का?",
    intro: "आपला नंबर द्या. आमची टीम एका तासाच्या आत परत कॉल करते, सकाळी 9 ते रात्री 9.",
    name: "आपले नाव",
    namePlaceholder: "रमेश पाटील",
    place: "आपले ठिकाण",
    placePlaceholder: "नाशिक",
    mobile: "Mobile number",
    mobilePlaceholder: "9XXXXXXXXX",
    mobileHint: "10 अंक, 6, 7, 8 किंवा 9 ने सुरू होणारे.",
    mobileInvalid: "कृपया 6, 7, 8 किंवा 9 ने सुरू होणारा 10 अंकी mobile number लिहा.",
    nameRequired: "कृपया आपले नाव लिहा.",
    submit: "पाठवा",
    sending: "पाठवत आहे",
    cancel: "आता नाही",
    privacy: "आम्ही आपला नंबर कधीही कोणाला देणार नाही.",

    confirmTitle: "हा नंबर बरोबर आहे का?",
    confirmBody: "आम्ही आपल्याला {mobile} वर कॉल करू.",
    confirmYes: "हो, त्या नंबरवर कॉल करा",
    confirmEdit: "नंबर बदला",

    savedTitle: "मिळाले",
    savedBody: "धन्यवाद. आमची टीम लवकरच आपल्याला कॉल करेल.",
    savedBodyLead: "धन्यवाद. ते नोंदवले गेले आहे.",
    failed: "आम्हाला ते पाठवता आले नाही. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.",
  },

  grievance: {
    linkLead: "आमच्याबद्दल तक्रार आहे का?",
    linkAction: "नोंदवा",
    linkAria: "MDG Services बद्दल तक्रार नोंदवा",

    offerTitle: "ही तक्रार म्हणून नोंदवायची का?",
    offerBody: "आमची टीम यात लक्ष घालेल, आणि आपल्याला तक्रार क्रमांक मिळेल.",
    offerAction: "तक्रार नोंदवा",

    title: "तक्रार नोंदवा",
    intro: "काय चुकले ते आम्हाला सांगा. आमच्या टीममधील एक व्यक्ती त्यात लक्ष घालेल.",
    email: "Email (ऐच्छिक)",
    emailPlaceholder: "name@example.com",
    emailHint: "फक्त आमची टीम आपल्याला उत्तर लिहू शकेल यासाठी.",
    emailInvalid: "तो email address बरोबर दिसत नाही. कृपया तपासा, किंवा रिकामे ठेवा.",
    category: "कशाबद्दल आहे",
    categoryChoose: "एक निवडा",
    categoryRequired: "कृपया कशाबद्दल आहे ते निवडा.",
    message: "काय झाले",
    messagePlaceholder: "काय चुकले आणि कधी, ते सांगा.",
    messageCount: "{n} / {max}",
    messageShort: "कृपया थोडे अधिक लिहा, किमान 10 अक्षरे.",
    submit: "तक्रार नोंदवा",
    sending: "पाठवत आहे",
    cancel: "आता नाही",
    privacy: "आम्ही आपली माहिती फक्त यात लक्ष घालण्यासाठी आणि आपल्याशी संपर्क करण्यासाठी वापरतो.",

    numberLabel: "आपला तक्रार क्रमांक",
    numbersLabel: "आपले तक्रार क्रमांक",
    filedNote: "तो लिहून ठेवा. आमची टीम यात लक्ष घालेल.",
    filedFallback: "आपला तक्रार क्रमांक {ref} आहे.",

    limit: "आत्ता आम्ही आपली आणखी तक्रार घेऊ शकत नाही.",
    failed: "आम्ही आत्ता ती नोंदवू शकलो नाही.",
    websiteLead: "आपण ती आमच्या website वरही नोंदवू शकता.",
    websiteLink: "तक्रार पान उघडा",
  },

  fallback: {
    title: "यासाठी एका माणसाची मदत घेऊ",
    body: "आपला नंबर द्या, कोणीतरी आपल्याला परत कॉल करेल, साधारणपणे एका तासाच्या आत.",
    callLead: "किंवा कोणाशी तरी बोला",
    callAction: "आता कॉल करा",
    hours: "सकाळी 9 ते रात्री 9, दररोज",
    callAria: "या पानावरून MDG Services ला मोफत कॉल करा",
  },

  appPromo: {
    newPump: "Dealer Kavach app मिळवा आणि “मला petrol pump सुरू करायचा आहे” निवडा. Kavach Shuruaat याचे संपूर्ण उत्तर देते.",
    dealer: "Dealer Kavach app मिळवा: ते आपल्या pump साठी याचे संपूर्ण उत्तर देते.",
    appStoreAria: "App Store वर Dealer Kavach app मिळवा",
    playAria: "Google Play वर Dealer Kavach app मिळवा",
  },

  errors: {
    rateLimited: "एक क्षण. हे आमच्यासाठी थोडे जास्त वेगाने झाले. कृपया काही सेकंदांनी पुन्हा प्रयत्न करा.",
    turnLimit: "येथे खूप विषयांवर बोलणे झाले. कोणीतरी आपल्याला कॉल करावे का?",
    disabled:
      "सहाय्यक सध्या विश्रांती घेत आहे. आपला नंबर द्या, आम्ही आपल्याला परत कॉल करू.",
    blocked: "आम्ही येथे याचे उत्तर देऊ शकलो नाही. आपला नंबर द्या, आम्ही आपल्याला परत कॉल करू.",
    callCapacity: "आमचे सर्व फोन सध्या व्यस्त आहेत.",
    tooLarge: "ते रेकॉर्डिंग पाठवण्यासाठी खूप मोठे होते. कृपया ते एका मिनिटाच्या आत ठेवा.",
    conversationEnded: "ते संभाषण संपले आहे. पुन्हा विचारा, आम्ही नवीन संभाषण सुरू करू.",
    network:
      "आम्हाला आमच्या यंत्रणेशी संपर्क करता आला नाही. आपले इंटरनेट तपासा आणि पुन्हा प्रयत्न करा, किंवा आपला नंबर द्या, आम्ही आपल्याला परत कॉल करू.",
    generic:
      "काहीतरी चुकले. कृपया पुन्हा प्रयत्न करा, किंवा आपला नंबर द्या, आम्ही आपल्याला परत कॉल करू.",
  },
};
