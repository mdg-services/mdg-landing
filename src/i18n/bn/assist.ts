import type { assist as EN } from "../en/assist";

/* The assistant widget, in Bengali. The toll-free number appears only where nothing else can
   work, and even there it comes second, under the callback. No time is promised for a call
   except where the English names one. */
export const assist: typeof EN = {
  launcher: {
    aria: "MDG-কে প্রশ্ন করুন",
    close: "Assistant বন্ধ করুন",
    invite: "যা খুশি জিজ্ঞেস করুন",
  },

  panel: {
    title: "MDG-কে জিজ্ঞেস করুন",
    subtitle: "লিখুন, বলুন, বা সরাসরি কথা বলুন।",
    close: "বন্ধ করুন",
    langAria: "উত্তরের ভাষা",
    loading: "খুলছে",
    greeting:
      "marketing guideline নিয়ে যা খুশি আমাকে জিজ্ঞেস করুন, অথবা MDG Services কী কাজ করে তা নিয়ে। আমি হিন্দি বা ইংরেজিতে উত্তর দিই।",
    hint: "নীচে লিখুন, mic চাপুন আর বলুন, অথবা সত্যিকারের কথোপকথনের জন্য “সরাসরি কথা বলুন” চাপুন।",
  },

  chat: {
    heard: "আমরা যা শুনেছি",
    heardNote: "আপনি এটা বলেননি? তাহলে নীচে লিখে দিন।",
    voicePlay: "বলা উত্তরটি চালান",
    voicePause: "থামান",
    voiceSeek: "বলা উত্তরটির মধ্যে এগিয়ে-পিছিয়ে যান",
    voiceFailed: "বলা উত্তরটি চলল না। উপরে লেখা কথাগুলোই একই উত্তর।",
    thinking: "ভাবছি",
    ready: "তৈরি",
  },

  composer: {
    placeholder: "আপনার প্রশ্ন লিখুন",
    typedHint: "mdgservices কী?",
    aria: "আপনার প্রশ্ন",
    sendAria: "প্রশ্নটি পাঠান",
    charsLeft: "{n} বাকি",
    tooLong: "দয়া করে 600 অক্ষরের মধ্যে রাখুন।",
  },

  voice: {
    tap: "বলতে চাপুন",
    tapAria: "আপনার প্রশ্ন বলতে চাপুন",
    preparing: "microphone তৈরি হচ্ছে",
    recording: "শুনছি। পাঠাতে আবার চাপুন।",
    listening: "শুনছি…",
    secondsLeft: "{n} সেকেন্ড বাকি",
    stopAria: "থামিয়ে পাঠান",
    tooShort: "এটা খুব ছোট ছিল। microphone চাপুন আর বলুন।",
    silent: "আমরা কিছু শুনতে পাইনি। microphone ঠিক আছে কি না দেখে আবার চেষ্টা করুন।",
  },

  mic: {
    deniedTitle: "Browser microphone বন্ধ করে দিয়েছে",
    deniedBody:
      "আপনার browser এই পেজকে microphone ব্যবহার করতে দেয়নি। Browser-এর site settings-এ অনুমতি দিয়ে আবার চেষ্টা করুন, অথবা শুধু এখানে আপনার প্রশ্ন লিখুন।",
    missingTitle: "কোনো microphone পাওয়া যায়নি",
    missingBody: "এই device-এ microphone আছে বলে মনে হচ্ছে না। তার বদলে এখানে আপনার প্রশ্ন লিখুন।",
    unsupportedTitle: "এই browser-এ record করা যায় না",
    unsupportedBody:
      "এই browser কোনো web page-কে আওয়াজ record করতে দেয় না। তার বদলে এখানে আপনার প্রশ্ন লিখুন।",
    busyTitle: "Microphone ব্যবহার হচ্ছে",
    busyBody:
      "অন্য কোনো app microphone ধরে রেখেছে বলে মনে হচ্ছে। সেটি বন্ধ করে আবার চেষ্টা করুন, অথবা এখানে আপনার প্রশ্ন লিখুন।",
    typeInstead: "তার বদলে লিখুন",
  },

  call: {
    start: "সরাসরি কথা বলুন",
    startAria: "assistant-এর সঙ্গে মুখে কথা বলুন",
    recording: "Record হচ্ছে",

    connecting: "যুক্ত হচ্ছে…",
    listening: "শুনছি…",
    thinking: "ভাবছি…",
    speaking: "বলছি",
    ended: "call শেষ হয়েছে",

    justTalk: "শুধু কথা বলুন। কোনো button চেপে ধরতে হবে না।",
    elapsedAria: "এই call-এ কত সময় হয়েছে",

    mute: "Mute",
    unmute: "Unmute",
    muteAria: "microphone বন্ধ করুন",
    unmuteAria: "microphone আবার চালু করুন",
    muted: "Microphone বন্ধ",

    trouble: "আপনার কথা শুনতে অসুবিধা হচ্ছে? চেপে ধরে বলুন",
    handsFree: "আবার hands free-তে ফিরে যান",
    talk: "চেপে ধরে বলুন",
    talkAria: "এই button চেপে ধরে কথা বলুন",
    release: "বলা শেষ হলে ছেড়ে দিন",
    remaining: "{time} বাকি",
    end: "call শেষ করুন",
    endAria: "call শেষ করুন",

    refusedUnauthorized:
      "এই কথোপকথনের মেয়াদ শেষ হয়ে গেছে। নতুন করে শুরু করতে window বন্ধ করে আবার খুলুন।",
    refusedBlocked:
      "আমরা ওই call যুক্ত করতে পারিনি। আপনার নম্বর দিয়ে যান, আমাদের টিমের একজন ফিরতি ফোন করবেন।",
    refusedCapacity: "আমাদের সব লাইন এখন ব্যস্ত।",
    refusedCapacityBody:
      "একসঙ্গে অল্প কয়েকটি call-ই চলতে পারে। আপনার নম্বর দিয়ে যান, আমাদের টিমের একজন ফিরতি ফোন করবেন।",
    refusedDisabled:
      "এই মুহূর্তে সরাসরি call বন্ধ রাখা আছে। এখানে আপনার প্রশ্ন লিখুন, অথবা ফিরতি ফোনের জন্য আপনার নম্বর দিয়ে যান।",
    refusedGeneric:
      "আমরা call যুক্ত করতে পারিনি। এখানে আপনার প্রশ্ন লিখুন, অথবা আপনার নম্বর দিয়ে যান, আমাদের টিমের একজন ফিরতি ফোন করবেন।",
    lost: "লাইন কেটে গেছে। আবার যুক্ত হওয়ার চেষ্টা চলছে।",
    lostForGood: "লাইন আর ফিরিয়ে আনা যায়নি, তাই call শেষ হয়ে গেছে।",

    endedTitle: "Call শেষ",
    reasons: {
      visitorLeft: "আপনি call শেষ করেছেন।",
      inactivity: "অনেকক্ষণ কোনো আওয়াজ না থাকায় call শেষ হয়ে গেছে।",
      maxDuration: "একটি call-এর সময়সীমায় পৌঁছে গেছি।",
      maxTurns: "ওই call-এ আমরা অনেক কিছু নিয়ে কথা বলেছি।",
      speechBudget: "একটি call-এর সীমায় পৌঁছে গেছি।",
      abuse: "call শেষ করে দেওয়া হয়েছে।",
      blocked: "call শেষ করে দেওয়া হয়েছে।",
      error: "কিছু একটা সমস্যা হয়েছে, call থেমে গেছে।",
      capacity: "লাইনটি অন্য জায়গায় দরকার পড়েছিল।",
      shutdown: "আমাদের system আবার চালু হচ্ছে।",
    },
  },

  lead: {
    open: "ফিরতি ফোন চান",
    openAria: "ফিরতি ফোনের জন্য আপনার নম্বর দিন",
    title: "আমরা কি আপনাকে ফিরতি ফোন করব?",
    intro: "আপনার নম্বর দিন, আমাদের টিমের একজন এক ঘণ্টার মধ্যে ফিরতি ফোন করবেন, সকাল 9টা থেকে রাত 9টা।",
    name: "আপনার নাম",
    namePlaceholder: "রমেশ কুমার",
    place: "আপনার জায়গা",
    placePlaceholder: "শিলিগুড়ি",
    mobile: "মোবাইল নম্বর",
    mobilePlaceholder: "9XXXXXXXXX",
    mobileHint: "10 অঙ্ক, শুরু হবে 6, 7, 8 বা 9 দিয়ে।",
    mobileInvalid: "দয়া করে 6, 7, 8 বা 9 দিয়ে শুরু হওয়া 10 অঙ্কের মোবাইল নম্বর লিখুন।",
    nameRequired: "দয়া করে আপনার নাম লিখুন।",
    submit: "পাঠান",
    sending: "পাঠানো হচ্ছে",
    cancel: "এখন নয়",
    privacy: "আপনার নম্বর আমরা কখনও কাউকে দেব না।",

    confirmTitle: "এই নম্বরটি ঠিক আছে কি?",
    confirmBody: "আমরা আপনাকে {mobile}-এ ফোন করব।",
    confirmYes: "হ্যাঁ, ওই নম্বরেই ফোন করুন",
    confirmEdit: "নম্বর বদলান",

    savedTitle: "বুঝেছি",
    savedBody: "ধন্যবাদ। আমাদের টিমের একজন শিগগিরই আপনাকে ফোন করবেন।",
    savedBodyLead: "ধন্যবাদ। এটি save হয়ে গেছে।",
    failed: "আমরা এটি পাঠাতে পারিনি। একটু পরে আবার চেষ্টা করুন।",
  },

  grievance: {
    linkLead: "আমাদের নিয়ে কোনো অভিযোগ আছে?",
    linkAction: "জানান",
    linkAria: "MDG Services সম্পর্কে অভিযোগ জানান",

    offerTitle: "এটি কি অভিযোগ হিসেবে জানাতে চান?",
    offerBody: "আমাদের টিম বিষয়টি দেখবে, আর আপনি একটি অভিযোগের নম্বর পাবেন।",
    offerAction: "অভিযোগ জানান",

    title: "অভিযোগ জানান",
    intro: "কী সমস্যা হয়েছে আমাদের জানান। আমাদের টিমের একজন তা দেখবেন।",
    email: "Email (না দিলেও চলবে)",
    emailPlaceholder: "name@example.com",
    emailHint: "শুধু যাতে আমাদের টিম আপনাকে উত্তর লিখতে পারে।",
    emailInvalid: "এই email address ঠিক মনে হচ্ছে না। দেখে নিন, অথবা ঘরটা খালি রেখে দিন।",
    category: "বিষয়টি কী নিয়ে",
    categoryChoose: "একটি বেছে নিন",
    categoryRequired: "বিষয়টি কী নিয়ে, দয়া করে বেছে নিন।",
    message: "কী হয়েছে",
    messagePlaceholder: "কী সমস্যা হয়েছিল আর কবে, আমাদের জানান।",
    messageCount: "{n} / {max}",
    messageShort: "দয়া করে আরেকটু লিখুন, অন্তত 10 অক্ষর।",
    submit: "অভিযোগ জানান",
    sending: "পাঠানো হচ্ছে",
    cancel: "এখন নয়",
    privacy: "আপনার তথ্য আমরা শুধু এটি দেখতে আর আপনার সঙ্গে যোগাযোগ করতে ব্যবহার করি।",

    numberLabel: "আপনার অভিযোগের নম্বর",
    numbersLabel: "আপনার অভিযোগের নম্বরগুলো",
    filedNote: "এটি লিখে রাখুন। আমাদের টিম বিষয়টি দেখবে।",
    filedFallback: "আপনার অভিযোগের নম্বর {ref}।",

    limit: "এই মুহূর্তে আপনার কাছ থেকে আর একটি অভিযোগ নিতে পারছি না।",
    failed: "এই মুহূর্তে এটি জমা নিতে পারিনি।",
    websiteLead: "আপনি আমাদের website-এও এটি জানাতে পারেন।",
    websiteLink: "অভিযোগের পেজ খুলুন",
  },

  fallback: {
    title: "আসুন, একজন মানুষকে এটি দেখতে বলি",
    body: "আপনার নম্বর দিয়ে যান, কেউ একজন ফিরতি ফোন করবেন, সাধারণত এক ঘণ্টার মধ্যে।",
    callLead: "অথবা কারও সঙ্গে কথা বলুন",
    callAction: "এখনই ফোন করুন",
    hours: "সকাল 9টা থেকে রাত 9টা, প্রতিদিন",
    callAria: "এই পেজ থেকে MDG Services-কে ফোন করুন, বিনামূল্যে",
  },

  appPromo: {
    newPump: "Dealer Kavach app নিন আর “I want to open a petrol pump” বেছে নিন। Kavach Shuruaat এই প্রশ্নের পুরো উত্তর দেয়।",
    dealer: "Dealer Kavach app নিন: আপনার pump-এর জন্য এই প্রশ্নের পুরো উত্তর app-টিই দেয়।",
    appStoreAria: "App Store থেকে Dealer Kavach app নিন",
    playAria: "Google Play থেকে Dealer Kavach app নিন",
  },

  errors: {
    rateLimited: "একটু অপেক্ষা করুন। এটা আমাদের কাছে একটু তাড়াতাড়ি হয়ে গেল। কয়েক সেকেন্ড পরে আবার চেষ্টা করুন।",
    turnLimit: "আমরা এখানে অনেক কিছু নিয়ে কথা বলেছি। আমাদের একজন কি আপনাকে ফোন করবেন?",
    disabled:
      "Assistant এখন একটু বিশ্রামে আছে। আপনার নম্বর দিয়ে যান, আমরা ফিরতি ফোন করব।",
    blocked: "এটার উত্তর আমরা এখানে দিতে পারিনি। আপনার নম্বর দিয়ে যান, আমরা ফিরতি ফোন করব।",
    callCapacity: "আমাদের সব লাইন এখন ব্যস্ত।",
    tooLarge: "ওই recording পাঠানোর পক্ষে খুব লম্বা ছিল। দয়া করে এক মিনিটের মধ্যে রাখুন।",
    conversationEnded: "ওই কথোপকথন শেষ হয়ে গেছে। আবার জিজ্ঞেস করুন, আমরা নতুন করে শুরু করব।",
    network:
      "আমরা আমাদের system-এ পৌঁছতে পারিনি। আপনার connection দেখে আবার চেষ্টা করুন, অথবা আপনার নম্বর দিয়ে যান, আমরা ফিরতি ফোন করব।",
    generic:
      "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন, অথবা আপনার নম্বর দিয়ে যান, আমরা ফিরতি ফোন করব।",
  },
};
