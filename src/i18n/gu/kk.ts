import type { kk as EN } from "../en/kk";

/* Khata Kavach, in the words a pump owner and a transporter use. The product is the subject of
   the sentences and nothing here says how MDG builds or runs it. The name stays in Latin letters.
   "request", "PIN", "WhatsApp", "UPI", "PDF" and "Google Play" stay as people say them. The
   demo screens (nozzle states) and image descriptions are written in Gujarati; the two apps
   themselves are Hindi first, with English one tap away. */
export const kk: typeof EN = {
  meta: {
    title: "Khata Kavach: કાગળની ચિઠ્ઠી વગર ઉધાર તેલ",
    description:
      "MDG Services ની Khata Kavach petrol pump અને તેના transporters માટેનો સહિયારો ચોપડો છે. મર્યાદા નક્કી કરો, દરેક fill જુઓ, photo ઉમેરો, નંબર વાળાં bills મોકલો.",
    ogTitle: "Khata Kavach · MDG Services",
    appDescription:
      "petrol pump અને તેના transporters વચ્ચેનો સહિયારો ચોપડો. pump દરેક ઉધાર મર્યાદા નક્કી કરે છે, transporter દરેક ગાડી માટે request મોકલે છે, અને દરેક fill બંનેને દેખાય છે. નંબર વાળાં bills WhatsApp પર PDF તરીકે જાય છે.",
  },
  name: "Khata Kavach",
  navItems: { how: "કેવી રીતે ચાલે છે", pump: "pump માલિક", transporter: "Transporter", faq: "સવાલ" },
  lockupAlt: "Khata Kavach",

  hero: {
    by: "MDG Services તરફથી",
    headlineLine1: "દરેક લીટર એક જ વાર લખેલો.",
    headlineLine2: "બંનેએ જોયેલો.",
    sub: "Khata Kavach petrol pump અને તેના transporters વચ્ચેનો સહિયારો ચોપડો છે. કાગળની ચિઠ્ઠી નહીં.",
    ctaPump: "મારો pump ગોઠવો",
    ctaTransporter: "હું transporter છું",
    assurances: [
      "પહેલાં હિન્દી, એક વાર દબાવતાં અંગ્રેજી",
      "pump પર signal ન હોય તો પણ ચાલે છે",
      "ક્યારેય ઉછીના આપતી નથી કે તમારા પૈસા રાખતી નથી",
    ],
    phoneAlt:
      "demo pump પર Khata Kavach Pump, Sharma Roadlines ની ગાડી UP00 SH 1001 માટે fill ની screen: ‘ભરી શકો છો’, 200 L diesel અને ₹17,524 લખેલા, અને ગાડીનો photo જોડેલો. photo fill સાથે જાય છે.",
    card: {
      heading: "એ જ નોંધ",
      plate: "UP00 SH 1001",
      detail: "200 L diesel · સવારે 6:31",
      pump: "pump એ જોયું",
      transporter: "transporter એ જોયું",
    },
  },

  problem: {
    heading: "કાગળની ચિઠ્ઠી ઝઘડા ઊભા કરે છે.",
    coupons: [
      "pump કહે છે 200 લીટર. driver કહે છે 180.",
      "ચિઠ્ઠી ખોવાઈ જાય છે, ફાટી જાય છે, કે બે વાર લખાઈ જાય છે.",
      "મહિનાને અંતે કોનું કેટલું બાકી છે તે કોઈ કહી શકતું નથી.",
    ],
    close: "Khata Kavach ચિઠ્ઠીની જગ્યાએ સહિયારા ચોપડામાં એક નોંધ રાખે છે.",
  },

  flow: {
    heading: "એક દિવસ, એક સહિયારી નોંધ.",
    railLabel: "સહિયારી નોંધ",
    who: { transporter: "Transporter", pump: "Pump", both: "બંને" },
    steps: [
      {
        who: "transporter",
        text: "પોતાના ફોનથી દરેક ગાડી માટે request મોકલે છે: કેટલા લીટર, કેટલા રૂપિયા, કે આખી tank.",
      },
      {
        who: "pump",
        text: "nozzle પર, nozzle man ગાડીના નંબરના છેલ્લા 4 અંક લખે છે. screen પર બત્તી દેખાય છે, અને કેટલો ઉધાર બચ્યો છે તે પણ.",
      },
      {
        who: "pump",
        text: "તે ભરે છે, dispenser માંથી રૂપિયા લખે છે (લીટર આજના ભાવ પ્રમાણે આપમેળે ભરાઈ જાય છે), ઇચ્છે તો photo ઉમેરે છે, અને “થઈ ગયું” દબાવે છે.",
      },
      {
        who: "both",
        text: "ફોન online થતાં જ એ જ નોંધ બંનેના ફોન પર દેખાય છે.",
      },
    ],
  },

  pump: {
    heading: "દરેક transporter નું કેટલું બાકી છે, અને તેણે કેટલા ભર્યા, તે જુઓ.",
    rows: [
      "દરેક transporter માટે ઉધારની મર્યાદા નક્કી કરો.",
      "તમે પસંદ કરેલા transporter માટે, manager નો PIN request વગર પણ fill કરવાની મંજૂરી આપી શકે છે.",
      "આજનો ઉધાર, આ મહિનાનો ઉધાર, મળેલા પૈસા અને bills પર બાકી રકમ જુઓ.",
      "મર્યાદા પાસે પહોંચેલો transporter દેખાઈ આવે છે, અને એક વાર દબાવતાં WhatsApp પર payment માગી શકાય છે.",
      "દરરોજ સવારે 6 વાગ્યાથી દરેક તેલનો તે દિવસનો ભાવ એક વાર લખાય છે, અથવા એક વાર દબાવતાં ગઈકાલનો લઈ લેવાય છે.",
      "pump પર દરેક જણ પોતાના 6 અંકના PIN થી login કરે છે. નવો ફોન ફક્ત માલિકના WhatsApp પર મોકલેલા code થી જોડાય છે, અને તમે કોઈ પણ ફોન બંધ કરી શકો છો. manager નો PIN મર્યાદા પછી પણ એક fill ની છૂટ આપે છે.",
      "કોઈ પણ fill માં ગાડીનો કે slip નો photo ઉમેરો.",
      "એક વાર દબાવતાં નંબર વાળું bill બનાવો: તમારા letterhead પર PDF, તમારા પોતાના નંબરથી WhatsApp પર મોકલવા માટે તૈયાર.",
      "bill સામે મળેલા પૈસા નોંધતાં તે bill ભરાઈ ગયેલું ગણાય છે, અને તેટલી મર્યાદા ફરી ખુલે છે.",
    ],
    cta: "app માં મારો pump ગોઠવો",
    appLink: "Pump app ખોલો (web)",
    alts: [
      "demo pump પર Khata Kavach Pump, ‘આજ’ screen: આજે આપેલો ઉધાર, bills પર બાકી રકમ અને આ મહિનાનો ઉધાર.",
      "demo pump પર Khata Kavach Pump, એક transporter નું પાનું (Sharma Roadlines): મર્યાદા સામે તેનું કેટલું બાકી છે, payment નોંધવાનું button, અને તેના bills.",
    ],
  },

  transporter: {
    heading: "તમારા ફોન પરથી દિવસની request મોકલો. દરેક fill અને દરેક bill જુઓ.",
    rows: [
      "ગાડીઓ પસંદ કરો, દરેક માટે કેટલું જોઈએ તે કહો (લીટર, રૂપિયા કે આખી tank, diesel કે petrol), અને થોડું દબાવીને મોકલો.",
      "દરેક fill થતાં જ દેખાય છે: ગાડી, લીટર અને રકમ, અને nozzle man એ photo લીધો હોય તો તે પણ.",
      "દરેક pump માટે તમારી મર્યાદા, તમારું બાકી અને તમે ભરેલા પૈસા.",
      "દરેક pump ના બધા bill એક જગ્યાએ, તેના પર બાકી રકમ અને ખોલવા માટે PDF સાથે.",
      "bill UPI થી ભરો. તમારી UPI app રકમ ભરેલી સાથે ખુલે છે, અને પૈસા સીધા pump ને જાય છે.",
      "ભૂલથી મોકલી દીધી? fill થાય તે પહેલાં request પાછી ખેંચી લો.",
      "manager (મુનીમ) ઉમેરો, જે પોતાના ફોનથી, પોતાના 6 અંકના PIN સાથે request મોકલે છે.",
      "તમારા પોતાના મોબાઇલ નંબરથી જાતે નોંધણી કરો: WhatsApp પર code આવે છે અને તમે 6 અંકનો PIN બનાવો છો. જ્યારે તમારો pump તમારો નંબર ઉમેરે છે, ત્યારે તે app માં દેખાય છે અને તમે તેની શરતો સાથે સંમત થાઓ છો. તમારો pump તમને WhatsApp પર link પણ મોકલી શકે છે.",
    ],
    appLink: "Transporter app ખોલો (web)",
    alts: [
      "Khata Kavach Transporter, request ની screen: લીટર, રૂપિયા કે આખી tank, diesel કે petrol, અને લીટરની ઝડપી રકમો.",
      "Khata Kavach Transporter, Bills tab: bills પર બાકી રકમ, અને ભરવાનું બાકી એક bill સાથેની યાદી.",
    ],
  },

  nozzle: {
    heading: "ગાડીનો નંબર લખો. બત્તી જુઓ.",
    intro: "nozzle man ને ત્રણમાંથી એક બત્તી દેખાય છે, સાથે કારણ અને આગળ શું કરવું તે.",
    label: "નમૂનાની ગાડીઓથી અજમાવી જુઓ",
    caption: "નમૂનાની ગાડીઓ અને રકમો.",
    states: {
      go: { word: "ભરી શકો છો", line: "ભરો: 200 L", sub: "Diesel", name: "Sharma Roadlines" },
      wait: { word: "manager ને બોલાવો", line: "ઉધારની મર્યાદા પાર થઈ ગઈ.", sub: "", name: "Gupta Transport" },
      stop: {
        word: "ઉધાર નથી",
        line: "આજે આ ગાડી માટે request નથી.",
        sub: "તમે રોકડા પૈસા લઈને ભરી શકો છો.",
        name: "Sharma Roadlines",
      },
    },
    lightLabels: { go: "લીલી બત્તી", wait: "પીળી બત્તી", stop: "લાલ બત્તી" },
  },

  trust: {
    heading: "અમે ઉછીના આપતા નથી. અમે હિસાબ રાખીએ છીએ.",
    blocks: [
      {
        lead: "Khata Kavach ક્યારેય ઉછીના આપતી નથી અને તમારા પૈસા રાખતી નથી.",
        rest: "Transporter સીધા pump ને ચૂકવે છે, અને pump ને જે મળે તે નોંધે છે.",
      },
      {
        lead: "કશામાં ફેરફાર થતો નથી.",
        rest: "સુધારો એ નવી નોંધ છે, તેથી આખો ઇતિહાસ સચવાયેલો રહે છે.",
      },
      {
        lead: "pump પર signal નથી?",
        rest: "fill ફોન પર સચવાય છે અને પછી મોકલાય છે. તેનો photo પાછળ પાછળ જાય છે.",
      },
      {
        lead: "દરેક પક્ષ ફક્ત પોતાનું ખાતું જુએ છે.",
        rest: "transporter પોતાનું જુએ છે, pump પોતાના transporters નું જુએ છે. nozzle man ને transporter નો ફોન નંબર ક્યારેય દેખાતો નથી.",
      },
      {
        lead: "MDG Services નો માણસ ફોન ઉપાડે છે,",
        rest: "સવારે 9 થી રાત્રે 9, દરરોજ.",
      },
    ],
  },

  faq: {
    sectionAria: "Khata Kavach વિશે સામાન્ય સવાલો",
    heading: "સવાલોના સીધા-સાદા જવાબ.",
    items: [
      {
        q: "તે કોના માટે છે?",
        a: "જે petrol pump transporters, fleet owner અને પોતાની ગાડીઓ અને વાહનોમાં આવતા બીજા નિયમિત ગ્રાહકોને ઉધાર diesel અને petrol આપે છે તેમના માટે, અને તેમની પાસેથી ખરીદતા transporters અને fleet owner માટે. તે કોઈ પણ તેલ કંપનીના pump માટે છે. MDG Services નો કોઈ તેલ કંપની સાથે સંબંધ નથી.",
      },
      {
        q: "તે કયાં તેલ માટે છે?",
        a: "pump જે ચાર પ્રકારનાં તેલ વેચે છે તે: diesel, petrol, premium diesel અને premium petrol, લીટર પ્રમાણે.",
      },
      {
        q: "transporter એ request ન મોકલી હોય તો શું?",
        a: "બત્તી લાલ હોય છે, “ઉધાર નથી”, અને nozzle man રોકડા પૈસા લઈને ભરી શકે છે. તમે પસંદ કરેલા transporter માટે, તમે manager ના PIN ને request વગર પણ fill ની મંજૂરી આપવા દઈ શકો છો.",
      },
      {
        q: "bills કેવી રીતે કામ કરે છે?",
        a: "pump, જે fill નું હજી bill બન્યું નથી તેમાંથી, transporter માટે નંબર વાળું bill બનાવે છે. તે pump ના letterhead પર PDF હોય છે, જેમાં કુલ રકમ અંકોમાં અને શબ્દોમાં, બૅંકની વિગતો અને UPI QR હોય છે. pump તેને પોતાના WhatsApp પરથી મોકલે છે. Transporter UPI થી ભરી શકે છે, અને pump તેને ભરાઈ ગયેલું નોંધે છે. તે નંબર વાળું bill છે, GST tax invoice નથી.",
      },
      {
        q: "શું તે ઉછીના આપે છે કે payment રાખે છે?",
        a: "ના. તે ક્યારેય ઉછીના આપતી નથી અને પૈસા રાખતી નથી. Payment સીધું pump ને જાય છે, જે તેને નોંધે છે.",
      },
      {
        q: "pump પર signal ન હોય તો શું?",
        a: "nozzle man photo સાથે પણ fill અને નોંધ કરી શકે છે. ફોન online થાય પછી બંને પક્ષ તે નોંધ જુએ છે.",
      },
      {
        q: "શું transporter જાતે નોંધણી કરી શકે?",
        a: "હા. તે Transporter app ખોલે છે, પોતાનો મોબાઇલ નંબર લખે છે, WhatsApp પર આવેલો code લખે છે, પોતાનું નામ આપે છે અને 6 અંકનો PIN બનાવે છે. ઉધાર ત્યારે જ શરૂ થાય છે જ્યારે કોઈ pump તેનો નંબર ઉમેરે અને તે તેની શરતો સાથે સંમત થાય. pump તેને WhatsApp પર link પણ મોકલી શકે છે. pump માલિક પોતાનો pump Pump app માં લગભગ એક મિનિટમાં ગોઠવી લે છે.",
      },
      {
        q: "મારા nozzle man ને તાલીમની જરૂર છે?",
        a: "screen તેમને કહે છે કે શું કરવું: ગાડીના નંબરના છેલ્લા 4 અંક, બત્તી, લીટર અને રૂપિયા, થઈ ગયું. અમે તમારી ટીમને બતાવીએ છીએ કે કેવી રીતે.",
      },
      {
        q: "શું Android app છે?",
        a: "બંને app આજે ફોનના browser માં ખુલે છે. Android apps Google Play પર આવી રહી છે.",
      },
      {
        q: "તેનો ખર્ચ કેટલો છે?",
        a: "Khata Kavach નવી છે ત્યાં સુધી કોઈ ખર્ચ નથી. જો ક્યારેય આ બદલાય, તો કોઈ ફી લેવાય તેના ઘણા સમય પહેલાં અમે તમને જણાવીશું.",
      },
      {
        q: "શું મને હજી Dealer's Kavach ની જરૂર છે?",
        a: "તે બંને અલગ app છે. Dealer's Kavach petrol pump dealer નાં કાગળિયાં સંભાળે છે. Khata Kavach transporters ને ઉધાર તેલ આપવાનું સંભાળે છે. એક વાપરો, કે બંને.",
      },
    ],
  },

  guides: {
    sectionAria: "ઉધાર તેલ આપવા અંગેની guides",
    heading: "ઉધાર તેલ, સીધી-સાદી ભાષામાં.",
    intro: "ઉધારની મર્યાદા, પૈસા મેળવવા, bills અને Khata Kavach ની બીજા સાથે સરખામણી અંગેનાં ટૂંકાં પાનાં, હિન્દી અને અંગ્રેજીમાં.",
    all: "બધી guide જુઓ",
  },

  cta: {
    heading: "કાગળની ચિઠ્ઠીને હવે છોડી દો.",
    sub: "Pump app માં લગભગ એક મિનિટમાં તમારો pump ગોઠવો, પછી WhatsApp પર તમારા transporters ઉમેરો. પહેલાં વાત કરવી છે? અમને ફોન કરો, અથવા તમારો નંબર આપો.",
    startLabel: "app માં મારો pump ગોઠવો",
    callLabel: "અમને ફોન કરો",
    formTitle: "તમારો નંબર આપો",
    roleLabel: "હું છું",
    rolePump: "pump માલિક",
    roleTransporter: "transporter",
    roleTagPump: "pump માલિક",
    roleTagTransporter: "Transporter",
    fieldName: "તમારું નામ",
    fieldPhone: "ફોન",
    fieldOutlet: "pump કે કંપની (જરૂરી નથી)",
    submit: "પાછો ફોન માગો",
    alreadyLabel: "પહેલેથી ગોઠવી લીધું છે?",
    openPump: "Pump app ખોલો",
    openTransporter: "Transporter app ખોલો",
  },
};
