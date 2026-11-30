import type { newPump as EN } from "../en/newPump";

/* /gu/new-pump: Kavach Shuruaat. The English file's rules hold here: no promise that anyone
   will get a dealership, a licence or an approval (the oil company, PESO and the highway
   authority decide); sample answers are the English figures with their sources; prices come in
   as placeholders; no payment inside the app; no first-month money-back for this plan.
   The app itself speaks Hindi, Hinglish and English only, so the button a reader must tap is
   quoted as the app prints it, in English with the Hindi beside it. Terms follow GLOSSARY.md. */
export const newPump: typeof EN = {
  meta: {
    title: "Kavach Shuruaat: petrol pump ખોલવા વિશે કંઈ પણ પૂછો · MDG Services",
    description:
      "petrol pump ખોલવાનું વિચારો છો? Dealer Kavach app માં Kavach Shuruaat સત્તાવાર નિયમ-પુસ્તકોમાંથી તમારા સવાલોના જવાબ આપે છે, હિન્દી કે અંગ્રેજીમાં. {newPumpPrice} + GST દર મહિને.",
    ogTitle: "Kavach Shuruaat: petrol pump ખોલવા વિશે કંઈ પણ પૂછો",
  },
  name: "Kavach Shuruaat",

  hero: {
    eyebrow: "Dealer Kavach app માં",
    heading: "petrol pump ખોલવાની યોજના છે? કંઈ પણ પૂછો.",
    intro:
      "Kavach Shuruaat petrol pump ખોલવા અને ચલાવવા અંગેના તમારા સવાલોના જવાબ સરળ હિન્દી કે અંગ્રેજીમાં, સત્તાવાર નિયમ-પુસ્તકોમાંથી આપે છે. જમીન, અંતર, licence, dealer ની પસંદગી, બાંધકામ અને શરૂઆત: કોઈ જાણકાર મિત્રને પૂછતા હો તેમ પૂછો.",
    price: "{newPumpPrice} દર મહિને + {newPumpGstPercent} GST",
    priceNote: "કુલ {newPumpTotal} દર મહિને, autopay થી. તમારું પહેલું payment થાય ત્યારે તે શરૂ થાય છે.",
    storeLead: "મફત Dealer Kavach app મેળવો, પછી “I want to open a petrol pump” (હિન્દીમાં “मुझे पेट्रोल पंप खोलना है”) પસંદ કરો.",
    appStoreAria: "Kavach Shuruaat માટે App Store પરથી Dealer Kavach app મેળવો",
    playAria: "Kavach Shuruaat માટે Google Play પરથી Dealer Kavach app મેળવો",
    askLink: "તમારો સવાલ Kavach Shuruaat માં પૂછો",
    phoneLine: "computer પર છો? તમારા ફોન પર mdgservices.in/gu/new-pump ખોલો, અથવા ફોનના app store માં “Dealer Kavach” શોધો.",
    topicsAria: "તમે શેના વિશે પૂછી શકો",
    topics: ["જમીન અને જગ્યા", "highway પર અંતર", "licence અને મંજૂરીઓ", "dealer ની પસંદગી", "pump નું બાંધકામ", "શરૂઆતનો દિવસ"],
  },

  forWho: {
    heading: "કોના માટે છે",
    items: [
      "તમે petrol pump ખોલવાનું વિચારો છો અને કંઈ ખર્ચ કરતાં પહેલાં નિયમો સમજવા માગો છો.",
      "તમે તેલ કંપનીમાં અરજી કરી છે, કે તમારી પસંદગી થઈ છે, અને હવે આગળ શું આવશે તે જાણવા માગો છો.",
      "તમે pump બનાવી રહ્યા છો અને મંજૂરીઓ, નકશો, સાધનો અને શરૂઆત વિશે જાણવા માગો છો.",
    ],
    not: "તે તમને dealership અપાવતું નથી. dealer ની પસંદગી તેલ કંપની કરે છે, અને મંજૂરીઓ PESO, highway authority અને બીજી ઑફિસો આપે છે. Kavach Shuruaat તમને તેમના નિયમો સમજવામાં મદદ કરે છે.",
  },

  examples: {
    heading: "તમે આવા સવાલો પૂછી શકો",
    intro: "લોકો પૂછે છે તેવા છ સવાલ, જાહેર કાગળોમાંથી ટૂંકા જવાબ સાથે. app માં તમે તમારા પોતાના plot અને case વિશે પૂછી શકો છો, અને આગળ પણ પૂછી શકો છો.",
    items: [
      {
        q: "National Highway પર pump ચાર રસ્તાથી કેટલો દૂર હોવો જોઈએ?",
        a: "ગ્રામીણ પટ્ટામાં ચાર રસ્તા કે median ના ખુલ્લા ભાગથી ઓછામાં ઓછા 300 m; શહેરી કે ડુંગરાળ પટ્ટામાં 100 m. સ્ત્રોત: highway મંત્રાલય (MoRTH) ના 26 જૂન 2020 ના નિયમો.",
      },
      {
        q: "National Highway પર pump માટે કેટલી જમીન જોઈએ?",
        a: "સમતલ વિસ્તારના ગ્રામીણ પટ્ટામાં ઓછામાં ઓછું 35 m × 35 m, શહેરી પટ્ટામાં 30 m × 30 m અને ડુંગરાળ વિસ્તારમાં 20 m × 20 m (MoRTH ના નિયમો, 26 જૂન 2020). બીજી જગ્યાઓ માટે તેલ કંપનીની જાહેરાત દરેક જગ્યાનું માપ જણાવે છે.",
      },
      {
        q: "dealership માટે કોણ અરજી કરી શકે?",
        a: "તેલ કંપનીઓની જૂન 2023 ની selection brochure મુજબ: ભારતના નાગરિક અને રહેવાસી, માન્ય PAN ધરાવતા, 21 થી 60 વર્ષની ઉંમરના અને ધોરણ 10 પાસ કરેલા. દરેક જાહેરાત તેની જગ્યા માટે જમીનની શરતો ઉમેરે છે.",
      },
      {
        q: "તેલ કંપની dealer ની પસંદગી કેવી રીતે કરે છે?",
        a: "જગ્યાના પ્રકાર પ્રમાણે, લાયક અરજદારોમાં computer થી draw દ્વારા અથવા બોલી દ્વારા. તે પછી જમીન અને કાગળોની તપાસ થાય છે (જૂન 2023 ની selection brochure).",
      },
      {
        q: "નવા pump માટે કયાં licence જોઈએ?",
        a: "petrol અને diesel રાખવા માટે PESO નું Form XIV નું licence, District Authority ના No Objection Certificate સાથે (Petroleum Rules 2002, નિયમ 144). બીજી મંજૂરીઓ રાજ્ય પ્રમાણે જુદી હોય છે.",
      },
      {
        q: "અરજી કરવામાં કેટલો ખર્ચ થાય?",
        a: "category અને outlet ના પ્રકાર પ્રમાણે GST સાથે ₹2,500 થી ₹10,000 ની અરજી ફી, અને પછી ₹2 લાખ થી ₹5 લાખની પાછી મળતી security deposit (જૂન 2023 ની selection brochure). બાંધકામ માટેના પૈસા દરેક જગ્યાની જાહેરાતમાં જણાવેલા હોય છે.",
      },
    ],
    note: "દરેક જવાબ સત્તાવાર કાગળોમાંથી વાંચેલું સામાન્ય માર્ગદર્શન છે. તે કાયદાકીય સલાહ નથી અને મંજૂરી પણ નથી: નિર્ણય તેલ કંપની, PESO અને highway authority કરે છે.",
    more: "લોકો બીજું શું પૂછે છે, જવાબ સાથે",
  },

  sources: {
    heading: "તે શેમાંથી વાંચે છે",
    intro: "Kavach Shuruaat ફક્ત અમારી પાસેના કાગળોમાંથી જવાબ આપે છે, અંદાજથી નહીં:",
    items: [
      "Marketing Discipline Guidelines 2024: outlet ચલાવવા અંગે તેલ કંપનીઓના નિયમો.",
      "National Highways પરના fuel station માટે highway મંત્રાલયના 2020 ના નિયમો: પ્રવેશ, અંતર અને નકશો.",
      "outlet પર display board અને પ્રાથમિક સારવાર અંગેનું માર્ગદર્શન.",
      "petrol pump ખોલવા અને ચલાવવા અંગેની અમારી પોતાની સરળ ભાષાની guides.",
    ],
    unsettled:
      "જ્યારે નિયમ-પુસ્તકો કોઈ સવાલનો સ્પષ્ટ જવાબ આપતા નથી, ત્યારે જવાબ તે કહે છે, અને ક્યાં પૂછવું તે પણ જણાવે છે: તેલ કંપનીની area sales office, dealer ની પસંદગીનો portal, highway authority, અથવા તમારા રાજ્યની PESO ઑફિસ.",
    noPerson: "કોઈ માણસ તમારા સવાલોના જવાબ આપતો નથી: જવાબ તમને chat માં ગમે ત્યારે મળે છે. ફક્ત refund અંગેનો સવાલ અમારી ટીમને મોકલવામાં આવે છે.",
  },

  price: {
    heading: "તેનો ખર્ચ કેટલો છે",
    rows: [
      ["Kavach Shuruaat, એક મહિનો", "{newPumpPrice}"],
      ["{newPumpGstPercent} GST", "{newPumpGst}"],
      ["**તમે દર મહિને ભરો છો**", "**{newPumpTotal}**"],
    ],
    headLabel: "એક મહિના માટે",
    headAmount: "રકમ",
    points: [
      "તમે autopay થી ભરો છો, અમે WhatsApp કે SMS પર મોકલેલી link પરથી. app ની અંદર કોઈ payment નથી.",
      "તમારું પહેલું payment થાય ત્યારે plan શરૂ થાય છે, અને મહિને મહિને ચાલે છે.",
      "ગમે ત્યારે રદ કરો. તમે જે મહિનાના પૈસા ભર્યા છે તેના અંત સુધી તમે તેનો ઉપયોગ કરી શકો છો.",
      "શરૂ થઈ ગયેલા મહિનાના પૈસા પાછા અપાતા નથી, અને પહેલા મહિનાના પૈસા પાછા આપવાનો નિયમ પણ નથી. કોઈ પણ refund ની વિનંતી અમારી ટીમ સંભાળે છે. પૂરા નિયમો [Refund નીતિ](route:/refund-policy) અને [નિયમો અને શરતો](route:/terms) માં છે.",
    ],
  },

  steps: {
    heading: "કેવી રીતે ચાલે છે",
    items: [
      {
        title: "“I want to open a petrol pump” પસંદ કરો",
        body: "Dealer Kavach app માં (હિન્દીમાં “मुझे पेट्रोल पंप खोलना है”), જે Google Play અને App Store પર મફત છે.",
      },
      { title: "એક મિનિટમાં નોંધણી કરો", body: "તમારું નામ, મોબાઇલ નંબર, એક password અને તમારું રાજ્ય આપો." },
      {
        title: "payment ની વિગતો WhatsApp અને SMS પર મેળવો",
        body: "દર મહિને {newPumpTotal} ની autopay link WhatsApp અને SMS પર આવે છે. app ની અંદર કોઈ payment નથી.",
      },
      {
        title: "કંઈ પણ પૂછો",
        body: "પહેલું payment થાય પછી chat માં પૂછો, હિન્દી, Hinglish કે અંગ્રેજીમાં, ગમે ત્યારે.",
      },
    ],
  },

  opens: {
    heading: "તમારો pump ખૂલે ત્યારે",
    body: "app ને જણાવો કે તમારો pump ખૂલી ગયો છે, તેના SAP code અને નામ સાથે. તમારું ખાતું ત્યાં જ Dealer Kavach ખાતું બની જાય છે.",
    points: [
      "એ જ login અને એ જ chat. તમારા સવાલો અને જવાબો રહે છે.",
      "Kavach Shuruaat બંધ થાય છે, અને તેનું autopay પણ.",
      "Dealer Kavach ની વ્યવસ્થા chat માં શરૂ થાય છે. તે {standard} દર મહિને + GST છે, અને જો તમે ખુશ ન હો તો તમારા પહેલા મહિનાના પૈસા પાછા મળે છે.",
    ],
  },

  faq: {
    heading: "સવાલ",
    items: [
      {
        q: "શું Kavach Shuruaat મને dealership મેળવવામાં મદદ કરશે?",
        a: "ના. તે નિયમો સમજાવે છે, જેથી તમે સારી રીતે આયોજન કરી શકો અને સાચી ઑફિસને પૂછી શકો. dealer ની પસંદગી તેલ કંપની કરે છે. અમે, MDG Services, dealership કે licence વેચતા, ફાળવતા કે ગોઠવી આપતા નથી.",
      },
      {
        q: "મારા સવાલોના જવાબ કોણ આપે છે?",
        a: "જવાબ નિયમ-પુસ્તકોમાંથી લખાય છે, chat માં, ગમે ત્યારે. કોઈ માણસ તેમને વાંચતો કે જવાબ આપતો નથી, તેથી ફોનની રાહ જોવી પડતી નથી. ફક્ત refund અંગેનો સવાલ અમારી ટીમને મોકલવામાં આવે છે, અને તે તમારી સાથે તે અંગે વાત કરે છે.",
      },
      {
        q: "શું જવાબ કાયદાકીય સલાહ છે, કે મંજૂરી?",
        a: "ના. તે સત્તાવાર કાગળોમાંથી લીધેલું સામાન્ય માર્ગદર્શન છે. જમીન ખરીદતાં પહેલાં, કોઈ પણ કાગળ પર સહી કરતાં પહેલાં કે બાંધકામ શરૂ કરતાં પહેલાં તેલ કંપની કે સંબંધિત ઑફિસ પાસે તપાસી લો.",
      },
      {
        q: "હું કઈ ભાષામાં પૂછી શકું?",
        a: "હિન્દી, Hinglish કે અંગ્રેજીમાં. જવાબ તમે app માં જે ભાષા વાપરો છો તેમાં આવે છે.",
      },
      {
        q: "app ની અંદર payment કેમ કરી શકાતું નથી?",
        a: "payment WhatsApp કે SMS પરની સુરક્ષિત link થી થાય છે. જો તે ખોવાઈ ગઈ હોય, તો app માં ફરી માગો, અને તે ફરી WhatsApp અને SMS પર આવે છે.",
      },
      {
        q: "જો હું link થી payment ન કરું તો?",
        a: "કોઈ પૈસા કપાતા નથી. 7 દિવસ પછી bill બંધ થઈ જાય છે અને plan રાહ જુએ છે. જ્યારે તમે શરૂ કરવા માગો, ત્યારે app માં ફરી payment ની વિગતો માગો, અને તે WhatsApp અને SMS પર આવે છે.",
      },
      {
        q: "રદ કેવી રીતે કરવું?",
        a: "અમને email કરો કે ફોન કરો, અથવા તમારી UPI app કે બૅંકમાંથી autopay બંધ કરો. તમે જે મહિનાના પૈસા ભર્યા છે તેના અંત સુધી તમે તેનો ઉપયોગ કરી શકો છો. શરૂ થઈ ગયેલા મહિનાના પૈસા પાછા અપાતા નથી.",
      },
      {
        q: "હું પહેલેથી petrol pump ચલાવું છું. શું આ મારા માટે છે?",
        a: "Dealer Kavach પોતે તમારા માટે છે: તે તમારા filing, renewal અને report સમયસર થાય તેનું ધ્યાન રાખે છે, અને તે જ નિયમ-પુસ્તકોમાંથી નિયમોના સવાલોના જવાબ પણ આપે છે.",
      },
    ],
  },

  disclaimer:
    "Kavach Shuruaat સત્તાવાર કાગળોમાંથી સામાન્ય માહિતી આપે છે. તે કાયદાકીય સલાહ નથી અને મંજૂરી નથી. નિયમો બદલાય છે અને તેલ કંપની તથા રાજ્ય પ્રમાણે જુદા હોય છે. MDG Services સ્વતંત્ર છે અને IndianOil, BPCL કે HPCL નો ભાગ નથી.",

  card: {
    kicker: "Dealer Kavach app માં નવું",
    title: "petrol pump ખોલવાની યોજના છે?",
    body: "Kavach Shuruaat pump ખોલવા અંગેના કોઈ પણ સવાલનો જવાબ સત્તાવાર નિયમ-પુસ્તકોમાંથી આપે છે, હિન્દી કે અંગ્રેજીમાં.",
    price: "{newPumpPrice} + GST દર મહિને",
    link: "Kavach Shuruaat જુઓ",
  },

  navItems: {
    examples: "સવાલ",
    price: "કિંમત",
    start: "શરૂઆત",
    faq: "સવાલ-જવાબ",
  },
};
