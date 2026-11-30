import type { kk as EN } from "../en/kk";

/* Khata Kavach, in the words a pump owner and a transporter use. English words
   dealers say as they are (request, PIN, WhatsApp, UPI, PDF, Google Play) stay in
   Latin letters. Nobody is called Sir; verbs carry no gender. */
export const kk: typeof EN = {
  meta: {
    title: "Khata Kavach: കടമായി ഇന്ധനം, കടലാസ് ചീട്ടില്ലാതെ",
    description:
      "MDG Services ഒരുക്കിയ Khata Kavach, petrol pump-കൾക്കും അവയുടെ transporter-മാർക്കും വേണ്ടിയുള്ള പങ്കിടുന്ന കണക്ക് പുസ്തകമാണ്. പരിധി നിശ്ചയിക്കുക, ഓരോ നിറയ്ക്കലും കാണുക, photo ചേർക്കുക, number ഉള്ള bill അയയ്ക്കുക.",
    ogTitle: "Khata Kavach · MDG Services",
    appDescription:
      "ഒരു petrol pump-നും അതിന്റെ transporter-മാർക്കും ഇടയിലുള്ള പങ്കിടുന്ന കണക്ക് പുസ്തകം. കടത്തിന്റെ ഓരോ പരിധിയും pump നിശ്ചയിക്കുന്നു, ഓരോ വണ്ടിക്കും transporter request അയയ്ക്കുന്നു, ഓരോ നിറയ്ക്കലും ഇരുവർക്കും കാണാം. number ഉള്ള bill PDF ആയി WhatsApp വഴി അയയ്ക്കുന്നു.",
  },
  name: "Khata Kavach",
  navItems: { how: "പ്രവർത്തന രീതി", pump: "Pump ഉടമ", transporter: "Transporter", faq: "ചോദ്യങ്ങൾ" },
  lockupAlt: "Khata Kavach",

  hero: {
    by: "MDG Services നിർമിച്ചത്",
    headlineLine1: "ഓരോ ലിറ്ററും ഒരു തവണ മാത്രം എഴുതി.",
    headlineLine2: "രണ്ടു പേരും കണ്ടു.",
    sub: "petrol pump-നും അതിന്റെ transporter-മാർക്കും ഇടയിലുള്ള പങ്കിടുന്ന കണക്ക് പുസ്തകമാണ് Khata Kavach. കടലാസ് ചീട്ടില്ല.",
    ctaPump: "എന്റെ pump ഒരുക്കുക",
    ctaTransporter: "ഞാൻ ഒരു transporter ആണ്",
    assurances: [
      "ആദ്യം ഹിന്ദി, ഒറ്റ അമർത്തലിൽ ഇംഗ്ലീഷ്",
      "pump-ൽ signal ഇല്ലെങ്കിലും പ്രവർത്തിക്കും",
      "ഒരിക്കലും വായ്പ നൽകില്ല, നിങ്ങളുടെ പണം കൈവശം വയ്ക്കില്ല",
    ],
    phoneAlt:
      "demo pump-ലെ Khata Kavach Pump, Sharma Roadlines-ന്റെ UP00 SH 1001 എന്ന വണ്ടിക്കുള്ള നിറയ്ക്കൽ screen: 'നിറയ്ക്കാം', 200 L diesel-ഉം Rs 17,524-ഉം നൽകിയിരിക്കുന്നു, വണ്ടിയുടെ photo ചേർത്തിട്ടുണ്ട്. photo നിറയ്ക്കലിനൊപ്പം പോകുന്നു.",
    card: {
      heading: "ഒരേ വരി",
      plate: "UP00 SH 1001",
      detail: "200 L diesel · രാവിലെ 6:31",
      pump: "Pump കണ്ടു",
      transporter: "Transporter കണ്ടു",
    },
  },

  problem: {
    heading: "കടലാസ് ചീട്ടുകൾ തർക്കമുണ്ടാക്കുന്നു.",
    coupons: [
      "200 ലിറ്റർ എന്ന് pump പറയുന്നു. 180 എന്ന് driver പറയുന്നു.",
      "ചീട്ട് നഷ്ടപ്പെടുന്നു, കീറിപ്പോകുന്നു, അല്ലെങ്കിൽ രണ്ടു തവണ എഴുതുന്നു.",
      "മാസാവസാനം ആര് എത്ര അടയ്ക്കാനുണ്ടെന്ന് ആർക്കും പറയാനാകുന്നില്ല.",
    ],
    close: "Khata Kavach ചീട്ടിനു പകരം പങ്കിടുന്ന കണക്ക് പുസ്തകത്തിൽ ഒരു വരി നൽകുന്നു.",
  },

  flow: {
    heading: "ഒരു ദിവസം, ഒരു പങ്കിട്ട വരി.",
    railLabel: "പങ്കിട്ട വരി",
    who: { transporter: "Transporter", pump: "Pump", both: "ഇരുവരും" },
    steps: [
      {
        who: "transporter",
        text: "ഓരോ വണ്ടിക്കും phone-ൽ നിന്ന് request അയയ്ക്കുന്നു: എത്ര ലിറ്റർ, എത്ര രൂപ, അല്ലെങ്കിൽ full tank.",
      },
      {
        who: "pump",
        text: "Nozzle man വണ്ടി number-ന്റെ അവസാന 4 അക്കം നൽകുന്നു. ഒരു light-ഉം ഇനി എത്ര കടം നൽകാമെന്നും screen കാണിക്കുന്നു.",
      },
      {
        who: "pump",
        text: "നിറച്ച ശേഷം dispenser-ൽ കാണുന്ന രൂപ നൽകുന്നു (ലിറ്റർ ഇന്നത്തെ നിരക്കിൽ തനിയെ വരും), വേണമെങ്കിൽ photo ചേർക്കുന്നു, Done അമർത്തുന്നു.",
      },
      {
        who: "both",
        text: "phone online ആകുന്ന ഉടൻ ഒരേ വരി രണ്ട് phone-ലും കാണാം.",
      },
    ],
  },

  pump: {
    heading: "ഓരോ transporter-ഉം എത്ര അടയ്ക്കാനുണ്ടെന്നും എത്ര പണം അടച്ചെന്നും കാണുക.",
    rows: [
      "ഓരോ transporter-ന്റെയും കടത്തിന്റെ പരിധി നിശ്ചയിക്കുക.",
      "നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന transporter ആണെങ്കിൽ, request ഇല്ലാതെയും നിറയ്ക്കാൻ manager PIN കൊണ്ട് അനുമതി നൽകാം.",
      "ഇന്നത്തെ കടം, ഈ മാസത്തെ കടം, ലഭിച്ച തുക, bill-കളിൽ അടയ്ക്കാനുള്ളത് എന്നിവ കാണുക.",
      "പരിധിയോട് അടുക്കുന്ന transporter ഇവിടെ കാണിക്കും; WhatsApp-ൽ പണം ആവശ്യപ്പെടാൻ ഒറ്റ അമർത്തൽ മതി.",
      "എല്ലാ ദിവസവും രാവിലെ 6 മുതൽ, ഓരോ ഇന്ധനത്തിന്റെയും അന്നത്തെ നിരക്ക് ഒരു തവണ നൽകുന്നു, അല്ലെങ്കിൽ ഒറ്റ അമർത്തലിൽ ഇന്നലത്തേത് എടുക്കുന്നു.",
      "pump-ലെ എല്ലാവരും സ്വന്തം 6 അക്ക PIN ഉപയോഗിച്ച് sign in ചെയ്യുന്നു. പുതിയ phone ചേരുന്നത് ഉടമയുടെ WhatsApp വഴി അയയ്ക്കുന്ന code ഉപയോഗിച്ച് മാത്രമാണ്; ഏത് phone-ന്റെയും ഉപയോഗം നിങ്ങൾക്ക് നിർത്തിവയ്ക്കാം. manager PIN പരിധി കടന്നുള്ള ഒരു നിറയ്ക്കൽ അനുവദിക്കുന്നു.",
      "ഏത് നിറയ്ക്കലിനും വണ്ടിയുടെയോ slip-ന്റെയോ photo ചേർക്കുക.",
      "ഒറ്റ അമർത്തലിൽ number ഉള്ള bill ഉണ്ടാക്കുക: നിങ്ങളുടെ letterhead ഉള്ള PDF, സ്വന്തം number-ൽ നിന്ന് WhatsApp വഴി അയയ്ക്കാൻ തയ്യാർ.",
      "bill-ന് ലഭിച്ച തുക രേഖപ്പെടുത്തുമ്പോൾ അത് അടച്ചതായി അടയാളപ്പെടുത്തും, അത്രയും കടം വീണ്ടും നൽകാനാകും.",
    ],
    cta: "App-ൽ എന്റെ pump ഒരുക്കുക",
    appLink: "Pump app തുറക്കുക (web)",
    alts: [
      "demo pump-ലെ Khata Kavach Pump, ഇന്നത്തെ screen: ഇന്ന് നൽകിയ കടം, bill-കളിൽ അടയ്ക്കാനുള്ളത്, ഈ മാസത്തെ കടം.",
      "demo pump-ലെ Khata Kavach Pump, ഒരു transporter-ന്റെ page (Sharma Roadlines): പരിധിയിൽ എത്ര അടയ്ക്കാനുണ്ട് എന്നത്, “Record a payment” button, അതിന്റെ bill.",
    ],
  },

  transporter: {
    heading: "ഇന്നത്തെ request phone-ൽ നിന്ന് അയയ്ക്കുക. ഓരോ നിറയ്ക്കലും ഓരോ bill-ഉം കാണുക.",
    rows: [
      "വണ്ടികൾ തിരഞ്ഞെടുക്കുക, ഓരോന്നിനും എത്ര വേണമെന്ന് (ലിറ്റർ, രൂപ, അല്ലെങ്കിൽ full tank, diesel അല്ലെങ്കിൽ petrol) പറയുക, കുറച്ച് അമർത്തലിൽ അയയ്ക്കുക.",
      "ഓരോ നിറയ്ക്കലും നടന്ന ഉടൻ കാണാം: വണ്ടി, ലിറ്റർ, തുക, nozzle man photo എടുത്തിട്ടുണ്ടെങ്കിൽ അതും.",
      "ഓരോ pump-ലെയും നിങ്ങളുടെ പരിധി, നിങ്ങൾ അടയ്ക്കാനുള്ളത്, ഇതുവരെ അടച്ച തുക.",
      "എല്ലാ pump-ലെയും bill ഒരിടത്ത്, അടയ്ക്കാനുള്ള തുകയും തുറക്കാൻ PDF-ഉം സഹിതം.",
      "Bill UPI വഴി അടയ്ക്കുക. തുക നൽകിയ നിലയിൽ നിങ്ങളുടെ UPI app തുറക്കും, പണം നേരെ pump-ലേക്ക് പോകും.",
      "തെറ്റി അയച്ചോ? നിറയ്ക്കുന്നതിന് മുമ്പ് request തിരികെ എടുക്കാം.",
      "Manager (munshi) ചേർക്കുക; manager സ്വന്തം phone-ൽ നിന്ന് സ്വന്തം 6 അക്ക PIN ഉപയോഗിച്ച് request അയയ്ക്കും.",
      "സ്വന്തം mobile number ഉപയോഗിച്ച് നിങ്ങൾക്ക് തന്നെ sign up ചെയ്യാം: WhatsApp വഴി ഒരു code വരും, 6 അക്ക PIN ഉണ്ടാക്കാം. നിങ്ങളുടെ pump നിങ്ങളുടെ number ചേർക്കുമ്പോൾ അത് app-ൽ കാണും, അതിന്റെ നിബന്ധനകൾ നിങ്ങൾ സമ്മതിക്കുന്നു. pump നിങ്ങൾക്ക് WhatsApp വഴി ഒരു link അയയ്ക്കാനും കഴിയും.",
    ],
    appLink: "Transporter app തുറക്കുക (web)",
    alts: [
      "Khata Kavach Transporter, request screen: ലിറ്റർ, രൂപ, അല്ലെങ്കിൽ full tank, diesel അല്ലെങ്കിൽ petrol, ലിറ്ററിന്റെ എളുപ്പ തുകകൾ.",
      "Khata Kavach Transporter, Bills tab: bill-കളിൽ അടയ്ക്കാനുള്ളത്, അടയ്ക്കാത്ത ഒരു bill ഉള്ള പട്ടിക.",
    ],
  },

  nozzle: {
    heading: "വണ്ടി number നൽകുക. light കാണുക.",
    intro: "Nozzle man മൂന്ന് light-ൽ ഒന്ന് കാണുന്നു, കാരണവും അടുത്തതായി എന്ത് ചെയ്യണമെന്നും സഹിതം.",
    label: "ഉദാഹരണത്തിനുള്ള വണ്ടികൾ വച്ച് നോക്കൂ",
    caption: "ഉദാഹരണത്തിനുള്ള വണ്ടികളും തുകകളും.",
    states: {
      go: { word: "നിറയ്ക്കാം", line: "200 L നിറയ്ക്കുക", sub: "Diesel", name: "Sharma Roadlines" },
      wait: { word: "Manager-നെ വിളിക്കുക", line: "കടത്തിന്റെ പരിധി കഴിഞ്ഞു.", sub: "", name: "Gupta Transport" },
      stop: {
        word: "കടം ഇല്ല",
        line: "ഈ വണ്ടിക്ക് ഇന്ന് request ഇല്ല.",
        sub: "cash വാങ്ങി നിറയ്ക്കാം.",
        name: "Sharma Roadlines",
      },
    },
    lightLabels: { go: "പച്ച light", wait: "മഞ്ഞ light", stop: "ചുവപ്പ് light" },
  },

  trust: {
    heading: "ഞങ്ങൾ വായ്പ നൽകുന്നില്ല. ഞങ്ങൾ കണക്ക് സൂക്ഷിക്കുന്നു.",
    blocks: [
      {
        lead: "Khata Kavach ഒരിക്കലും വായ്പ നൽകില്ല, നിങ്ങളുടെ പണം കൈവശം വയ്ക്കുകയുമില്ല.",
        rest: "Transporter-മാർ pump-ന് നേരിട്ട് പണം നൽകുന്നു, ലഭിക്കുന്നത് pump എഴുതിവയ്ക്കുന്നു.",
      },
      {
        lead: "ഒന്നും തിരുത്തുന്നില്ല.",
        rest: "തിരുത്ത് ഒരു പുതിയ വരിയാണ്, അതിനാൽ പഴയ ചരിത്രം മുഴുവനായി നിലനിൽക്കും.",
      },
      {
        lead: "pump-ൽ signal ഇല്ലേ?",
        rest: "നിറയ്ക്കൽ phone-ൽ സൂക്ഷിച്ച് പിന്നീട് അയയ്ക്കും. അതിന്റെ photo പിന്നാലെ എത്തും.",
      },
      {
        lead: "ഓരോ വശവും സ്വന്തം കണക്ക് മാത്രമേ കാണൂ.",
        rest: "Transporter സ്വന്തം കണക്ക് കാണും, pump അതിന്റെ transporter-മാരുടെ കണക്ക് കാണും. Transporter-ന്റെ phone number nozzle man ഒരിക്കലും കാണില്ല.",
      },
      {
        lead: "MDG Services-ലെ ഒരാൾ phone എടുക്കുന്നു,",
        rest: "രാവിലെ 9 മുതൽ രാത്രി 9 വരെ, എല്ലാ ദിവസവും.",
      },
    ],
  },

  faq: {
    sectionAria: "Khata Kavach-നെക്കുറിച്ചുള്ള സാധാരണ ചോദ്യങ്ങൾ",
    heading: "ചോദ്യങ്ങൾ, ലളിതമായ ഉത്തരങ്ങൾ.",
    items: [
      {
        q: "ഇത് ആർക്കുള്ളതാണ്?",
        a: "diesel, petrol എന്നിവ കടമായി നൽകുന്ന petrol pump-കൾക്ക് വേണ്ടിയുള്ളതാണ് ഇത്. സ്വന്തം വണ്ടികളിൽ വരുന്ന transporter, fleet ഉടമ, മറ്റ് സ്ഥിരം customer എന്നിവർക്കാണ് കടം നൽകുന്നത്. അവരിൽ നിന്ന് വാങ്ങുന്ന transporter, fleet ഉടമ എന്നിവർക്കും ഇത് ഉപയോഗിക്കാം. ഏത് എണ്ണക്കമ്പനിയുടെ pump-നും ഉപയോഗിക്കാം. MDG Services ഒരു എണ്ണക്കമ്പനിയുമായും ബന്ധപ്പെട്ടതല്ല.",
      },
      {
        q: "ഏതൊക്കെ ഇന്ധനങ്ങൾക്ക് ഇത് ബാധകമാണ്?",
        a: "pump വിൽക്കുന്ന നാല് ഇന്ധനങ്ങൾ: diesel, petrol, premium diesel, premium petrol, ലിറ്റർ കണക്കിൽ.",
      },
      {
        q: "transporter request അയച്ചിട്ടില്ലെങ്കിൽ എന്ത് സംഭവിക്കും?",
        a: "light ചുവപ്പാണ്, “കടം ഇല്ല”; nozzle man cash വാങ്ങി നിറയ്ക്കാം. നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന transporter ആണെങ്കിൽ, request ഇല്ലാതെയും നിറയ്ക്കാൻ manager PIN അനുവദിക്കാം.",
      },
      {
        q: "bill എങ്ങനെയാണ് പ്രവർത്തിക്കുന്നത്?",
        a: "ഇതുവരെ bill-ൽ ചേർക്കാത്ത നിറയ്ക്കലുകളിൽ നിന്ന് ഒരു transporter-ന് pump number ഉള്ള bill ഉണ്ടാക്കുന്നു. ഇത് pump letterhead ഉള്ള PDF ആണ്: ആകെ തുക അക്കത്തിലും അക്ഷരത്തിലും, bank വിവരങ്ങൾ, UPI QR എന്നിവ ഉണ്ടാകും. pump സ്വന്തം WhatsApp-ൽ നിന്ന് അയയ്ക്കുന്നു. transporter UPI വഴി പണം അടയ്ക്കാം, pump അത് അടച്ചതായി അടയാളപ്പെടുത്തും. ഇത് number ഉള്ള bill ആണ്, GST tax invoice അല്ല.",
      },
      {
        q: "ഇത് പണം വായ്പ നൽകുമോ, payment കൈവശം വയ്ക്കുമോ?",
        a: "ഇല്ല. ഇത് ഒരിക്കലും വായ്പ നൽകുകയോ പണം കൈവശം വയ്ക്കുകയോ ചെയ്യില്ല. Payment നേരിട്ട് pump-ന് ലഭിക്കും, pump അത് എഴുതിവയ്ക്കും.",
      },
      {
        q: "pump-ൽ signal ഇല്ലെങ്കിൽ എന്ത് സംഭവിക്കും?",
        a: "Nozzle man-ന് photo സഹിതം നിറയ്ക്കാനും രേഖപ്പെടുത്താനും കഴിയും. phone online ആയാൽ രണ്ട് കൂട്ടർക്കും ആ വരി കാണാം.",
      },
      {
        q: "Transporter-ക്ക് സ്വയം sign up ചെയ്യാമോ?",
        a: "അതെ. Transporter app തുറന്ന്, സ്വന്തം mobile number നൽകി, WhatsApp വഴി വരുന്ന code നൽകി, പേര് നൽകി, 6 അക്ക PIN ഉണ്ടാക്കിയാൽ മതി. ഒരു pump number ചേർക്കുകയും ആ transporter അതിന്റെ നിബന്ധനകൾ സമ്മതിക്കുകയും ചെയ്ത ശേഷം മാത്രമേ കടം തുടങ്ങൂ. pump-ന് WhatsApp വഴി ഒരു link അയയ്ക്കാനും കഴിയും. Pump ഉടമ സ്വന്തം pump ഏകദേശം ഒരു മിനിറ്റിൽ Pump app-ൽ ഒരുക്കാം.",
      },
      {
        q: "എന്റെ nozzle man-മാർക്ക് പരിശീലനം വേണോ?",
        a: "എന്ത് ചെയ്യണമെന്ന് screen തന്നെ പറയും: വണ്ടി number-ന്റെ അവസാന 4 അക്കം, light, ലിറ്ററും രൂപയും, Done. നിങ്ങളുടെ team-ന് ഞങ്ങൾ കാണിച്ചുതരും.",
      },
      {
        q: "Android app ഉണ്ടോ?",
        a: "ഇപ്പോൾ രണ്ട് app phone browser-ൽ തുറക്കാം. Android app Google Play-യിൽ വരുന്നുണ്ട്.",
      },
      {
        q: "എത്രയാണ് ചെലവ്?",
        a: "Khata Kavach പുതിയതായിരിക്കുന്ന കാലത്തോളം ഒന്നും നൽകേണ്ടതില്ല. ഇത് ഒരിക്കൽ മാറുകയാണെങ്കിൽ, എന്തെങ്കിലും ഈടാക്കുന്നതിന് വളരെ മുമ്പ് ഞങ്ങൾ അറിയിക്കും.",
      },
      {
        q: "എനിക്ക് ഇപ്പോഴും Dealer's Kavach വേണോ?",
        a: "ഇവ രണ്ട് വ്യത്യസ്ത app ആണ്. petrol pump dealer-ന്റെ രേഖകളുടെ ജോലി Dealer's Kavach നോക്കുന്നു. Transporter-മാർക്ക് കടമായി ഇന്ധനം നൽകുന്ന കാര്യം Khata Kavach നോക്കുന്നു. ഏതെങ്കിലും ഒന്നോ രണ്ടോ ഉപയോഗിക്കാം.",
      },
    ],
  },

  guides: {
    sectionAria: "കടമായി ഇന്ധനം നൽകുന്നതിനുള്ള guide-കൾ",
    heading: "കടമായി ഇന്ധനം, ലളിതമായ വാക്കുകളിൽ.",
    intro: "കടത്തിന്റെ പരിധി, പണം കിട്ടൽ, bill, Khata Kavach മറ്റുള്ളവയുമായി എങ്ങനെ താരതമ്യം ചെയ്യാം എന്നിവയെക്കുറിച്ചുള്ള ചെറിയ page, ഹിന്ദിയിലും ഇംഗ്ലീഷിലും.",
    all: "എല്ലാ guide-ഉം കാണുക",
  },

  cta: {
    heading: "കടലാസ് ചീട്ടിന് വിട.",
    sub: "ഏകദേശം ഒരു മിനിറ്റിൽ Pump app-ൽ നിങ്ങളുടെ pump ഒരുക്കുക, എന്നിട്ട് WhatsApp വഴി transporter-മാരെ ചേർക്കുക. ആദ്യം സംസാരിക്കണോ? ഞങ്ങളെ വിളിക്കുക, അല്ലെങ്കിൽ നിങ്ങളുടെ number നൽകുക.",
    startLabel: "App-ൽ എന്റെ pump ഒരുക്കുക",
    callLabel: "ഞങ്ങളെ വിളിക്കൂ",
    formTitle: "നിങ്ങളുടെ number നൽകുക",
    roleLabel: "ഞാൻ",
    rolePump: "ഒരു pump ഉടമ",
    roleTransporter: "ഒരു transporter",
    roleTagPump: "Pump ഉടമ",
    roleTagTransporter: "Transporter",
    fieldName: "നിങ്ങളുടെ പേര്",
    fieldPhone: "Phone",
    fieldOutlet: "Pump അല്ലെങ്കിൽ കമ്പനി (നിർബന്ധമില്ല)",
    submit: "തിരികെ വിളിക്കാൻ request ചെയ്യുക",
    alreadyLabel: "ഇതിനകം ഒരുക്കിയോ?",
    openPump: "Pump app തുറക്കുക",
    openTransporter: "Transporter app തുറക്കുക",
  },
};
