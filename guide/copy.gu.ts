/**
 * Every fixed word on a guide page, in Gujarati: the chrome around the content,
 * the notice, the disclaimer, the topic cards and the Dealer Kavach box.
 *
 * It says exactly what the English says (see copy.ts); the legal points are not
 * softened or added to. The Dealer Kavach app works in Hindi and English only
 * today, so the box says that and does not claim Gujarati.
 */
import type { MdgCopy } from "./copy-types.ts";
import { CIN, COMPANY, EMAIL, TOLL_FREE } from "./copy.js";

export const COPY_MDG: MdgCopy = {
  ui: {
    locale: "gu_IN",
    brand: "MDG Services",
    guide: "ગાઇડ",
    home: "હોમ",
    register: "Dealer Kavach app મેળવો",
    call: `કોલ કરો ${TOLL_FREE.display}`,
    other: "અંગ્રેજીમાં વાંચો",
    shortAnswer: "ટૂંકો જવાબ",
    inSection: "આ વિભાગના પેજ",
    related: "સંબંધિત પેજ",
    faq: "dealer-ઓ પૂછે છે તે પ્રશ્નો",
    watch: "એક મિનિટમાં સમજાવતો વીડિયો જુઓ",
    video: "વીડિયો",
    topics: "વિષયો",
    tools: "ટૂલ",
    toolsAndReference: "ટૂલ અને સંદર્ભ",
    pages: "પેજ",
    page: "પેજ",
    checked: "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024-થી લાગુ) સાથે સરખાવીને તપાસ્યું, તારીખ:",
    published: "MDG Services તરફથી પ્રકાશિત, તારીખ:",
    officialTitle: "સત્તાવાર લખાણ વાંચો",
    officialBpcl: "Marketing Discipline Guidelines 2024 (Bharat Petroleum-ની વેબસાઇટ પર PDF)",
    officialAlso: "iocl.com પર પણ પ્રકાશિત",
    ctaTitle: "Dealer Kavach વિશે (જાહેરાત)",
    cta: "Dealer Kavach MDG Services-ની એક app છે, જે તમારા outlet-ની ફાઇલિંગ, રિન્યુ, તપાસ અને રોજના report પર નજર રાખે છે અને સમયમર્યાદા પહેલાં તમને યાદ અપાવે છે, હિન્દી અને અંગ્રેજીમાં.",
    disclaimerLink: "સંપૂર્ણ ડિસ્ક્લેમર",
    privacy: "ગોપનીયતા",
    updates: "અપડેટ અને સત્તાવાર PDF",
    company: `MDG Services એ ${COMPANY}-નું બ્રાન્ડ નામ છે, જે ભારતમાં નોંધાયેલી કંપની છે (CIN ${CIN}).`,
    report: "ભૂલ જણાવો અથવા કાનૂની નોટિસ મોકલો",
    english: "અંગ્રેજી",
  },

  /** The notice at the top of every page. */
  notice:
    "Marketing Discipline Guidelines 2024 (MDG 2024) એ ઓઇલ કંપનીઓના પોતાના dealer-ઓ માટેના નિયમો છે, અને dealership કરાર મારફતે dealer-ઓ પર લાગુ પડે છે. આ પેજ MDG Services (VRUOOM Private Limited-નું બ્રાન્ડ નામ) તરફથી સરળ ભાષામાં આપેલી સમજૂતી છે. તે સત્તાવાર લખાણ નથી, અને IndianOil, BPCL, HPCL કે કોઈ સરકારી સંસ્થા સાથે તેનો કોઈ સંબંધ નથી અને તેમણે તેને મંજૂરી આપી નથી. તેથી કોઈ પગલું ભરતાં પહેલાં ઓઇલ કંપનીઓની પોતાની વેબસાઇટ પર હાલની માર્ગદર્શિકા અને પરિપત્રો તપાસી લો, અને તમારી ઓઇલ કંપનીના અધિકારીને પૂછી લો.",

  /** The full disclaimer. [heading, text] pairs, in the same order as the English. */
  disclaimer: [
    [
      "આ પેજ વિશે",
      `આ પેજ MDG Services (${COMPANY}-નું બ્રાન્ડ નામ; CIN: ${CIN}) તરફથી પ્રકાશિત સરળ ભાષાની સમજૂતી છે. તે સામાન્ય માહિતી છે, જે મફત આપવામાં આવે છે. તે કોઈ પણ નિયમનું સત્તાવાર લખાણ નથી.`,
    ],
    [
      "ઓઇલ કંપનીઓ કે સરકાર સાથે કોઈ સંબંધ નથી",
      "MDG Services એક ખાનગી કંપની છે. Indian Oil Corporation Limited (IndianOil), Bharat Petroleum Corporation Limited (BPCL), Hindustan Petroleum Corporation Limited (HPCL) કે કોઈ સરકારી સંસ્થા સાથે તેનો સંબંધ નથી, તેમણે તેને મંજૂરી કે સમર્થન આપ્યું નથી, અને તે તેમના વતી કામ કરતી નથી. અમારા નામમાં “MDG” અક્ષરો છે, જે ટૂંકું નામ ઓઇલ કંપનીઓ પોતાની Marketing Discipline Guidelines માટે વાપરે છે. તેનો અર્થ તેમની સાથે કોઈ જોડાણ છે એવો થતો નથી.",
    ],
    [
      "નામ અને ચિહ્નો",
      "IndianOil, BPCL, HPCL અને તેમના દસ્તાવેજોનાં નામ તેમના પોતાના માલિકોનાં છે. અમે કોના નિયમો સમજાવીએ છીએ એ કહેવા માટે જ આ નામો લખીએ છીએ.",
    ],
    [
      "સત્તાવાર સ્ત્રોત તપાસો",
      "Marketing Discipline Guidelines 2024 (Ver. 1, 24.10.2024-થી લાગુ) અને સંબંધિત પરિપત્રો ઓઇલ કંપનીઓ જારી કરે છે. નિયમો, રકમો અને તારીખો બદલાઈ શકે છે, અને સુધારા જાહેર થયા વગર સીધા dealer-ઓ સુધી પહોંચી શકે છે. કોઈ પગલું ભરતાં પહેલાં ઓઇલ કંપનીઓની પોતાની વેબસાઇટ (iocl.com, bharatpetroleum.in, hindustanpetroleum.com) પર હાલના દસ્તાવેજો વાંચો અને તમારી પોતાની ઓઇલ કંપનીના અધિકારીને પૂછો. આ પેજ અને સત્તાવાર દસ્તાવેજમાં ફરક હોય, તો સત્તાવાર દસ્તાવેજ મુજબ જ કરો.",
    ],
    [
      "રકમોનો અર્થ",
      "માર્ગદર્શિકામાં આપેલી રકમો ઓછામાં ઓછી કાર્યવાહી છે. ઓઇલ કંપની તેનાથી વધુ કાર્યવાહી પણ કરી શકે છે, dealership રદ કરવા સુધી. અહીં બતાવેલી કોઈ પણ રકમને તમારું પૂરેપૂરું જોખમ માનવું નહીં.",
    ],
    [
      "કોર્ટ અને સંસદની બાબતો",
      "જ્યાં અમે કોઈ કોર્ટના હુકમ કે સંસદમાં કહેવાયેલી વાતનો ઉલ્લેખ કર્યો છે, ત્યાં બતાવેલી તારીખે શું કહેવાયું હતું તે જ અમે જણાવીએ છીએ. તે તમારા outlet માટેનો નિયમ નથી, અને ત્યારથી સ્થિતિ બદલાઈ હોઈ શકે છે. તમારો dealership કરાર અને ઓઇલ કંપનીની હાલની માર્ગદર્શિકા નક્કી કરે છે.",
    ],
    [
      "કાનૂની સલાહ નથી",
      "આ સામાન્ય માહિતી છે, કાનૂની સલાહ નથી. તમારી પોતાની નોટિસ, જવાબ કે અપીલ માટે વકીલ અથવા તમારી ઓઇલ કંપની સાથે વાત કરો. ઉદાહરણોમાં કાલ્પનિક outlet-ઓ વાપર્યા છે.",
    ],
    [
      "છેલ્લે તપાસ્યું",
      "પેજ પર લખેલી “તપાસ્યાની” તારીખ એ દિવસ બતાવે છે, જ્યારે અમે આ પેજને સત્તાવાર દસ્તાવેજો સાથે છેલ્લે સરખાવ્યું હતું. તેનો અર્થ એવો નથી કે ત્યારથી કંઈ બદલાયું નથી.",
    ],
    [
      "ભૂલ જણાવો અથવા કાનૂની નોટિસ મોકલો",
      `કોઈ ભૂલ દેખાય, અથવા અમને કોઈ નોટિસ મોકલવી હોય, તો ${EMAIL} પર લખો. અમે દરેક મેસેજ વાંચીએ છીએ, તપાસીએ છીએ, અને પેજને સુધારીએ છીએ અથવા હટાવી દઈએ છીએ.`,
    ],
    [
      "અમારી જવાબદારીની મર્યાદા",
      `પેજને સાચું રાખવા માટે અમે વાજબી કાળજી રાખીએ છીએ. કાયદો જેટલી પરવાનગી આપે તેટલી હદ સુધી, સત્તાવાર દસ્તાવેજો જોવાને બદલે ફક્ત આ પેજ પર ભરોસો રાખવાથી થતા નુકસાન માટે MDG Services અને ${COMPANY} જવાબદાર નથી. કાયદો જેને મર્યાદિત કરવાની પરવાનગી આપતો નથી તેને આ મર્યાદિત કરતું નથી, જેમ કે છેતરપિંડી માટેની જવાબદારી, અથવા એવી ભૂલ જેની અમને ખબર હતી અને જે અમે સુધારી નહોતી. તમારા કાનૂની અધિકારો પર તેની અસર થતી નથી.`,
    ],
    [
      "જાહેરાત",
      "“Dealer Kavach વિશે” મથાળાવાળું બોક્સ અને Kavach Shuruaat વિશેનો “જાહેરાત” લખેલો ભાગ MDG Services-ની પૈસા ચૂકવીને લેવાની સેવાઓની જાહેરાતો છે. આ સમજૂતી મફત છે, અને તેને વાંચવા માટે સાઇન-અપ કે કંઈ ખરીદવાની જરૂર નથી.",
    ],
    [
      "ગુજરાતી પેજ",
      "ગુજરાતી પેજ સહેલાઈથી વાંચી શકાય તે માટે લખેલા છે. ગુજરાતી પેજ અને સત્તાવાર અંગ્રેજી દસ્તાવેજમાં ફરક હોય, તો સત્તાવાર અંગ્રેજી દસ્તાવેજ મુજબ જ કરો.",
    ],
  ],

  /** One short line for each topic's card on the guides hub. */
  blurb: {
    penalties: "અતિ ગંભીર, મોટી અને નાની ગેરરીતિઓ, અને વેચાણ બંધ થવાના મુખ્ય રસ્તા.",
    inspection: "પંપની તપાસ કોણ કરી શકે, મુલાકાતમાં શું જોવાય છે, અને તપાસમાં જે મળે તેના પછી શું થાય છે.",
    density: "15°C-એ density: ક્યારે માપવી, register અને density-નું બોર્ડ.",
    stock: "tank stock-ની 4% મર્યાદા, બીજી છૂટ, અને તેનાથી વધુ થાય તો કાર્યવાહી.",
    quantity: "seal, nozzle-ની ચકાસણી, 5 litre-નું માપિયું અને ડિલિવરી પહેલાં ઝીરો.",
    tanker: "invoice-નો મેળ કરવાથી density નોંધવા સુધીના 14 પગલાં.",
    sampling: "ત્રણ sample, દરેક sample કોણ લે છે અને રાખે છે, અને કેટલા દિવસ સુધી.",
    service: "હવા ભરવાની સુવિધા, ટોઇલેટ, ફોન, પ્રાથમિક સારવારની પેટી, પીવાનું પાણી અને ફરિયાદ ચોપડી.",
    automation: "ઓટોમેટેડ outlet-ઓમાં ખામીની જાણ કરવી અને મેન્યુઅલ મોડ માટે લેખિત પરવાનગી.",
    company: "MDG 2024 ઓઇલ કંપની પાસે શું માગે છે, ડેપોની તપાસથી તાલીમ સુધી.",
    sko: "PDS કેરોસીન (SKO) જથ્થાબંધ dealer-ઓની ફરજો, ગેરરીતિઓ અને દંડ.",
  },

  /** The name of each topic (pillar of guide/inventory.ts) in Gujarati. */
  pillarNames: {
    hub: "ગાઇડ",
    penalties: "દંડ",
    inspection: "તપાસ અને નોટિસ",
    density: "density અને ગુણવત્તા",
    stock: "stock-નો તફાવત",
    quantity: "meter અને seal",
    tanker: "tanker ઉતારવું",
    sampling: "sample અને lab",
    service: "ગ્રાહક સુવિધાઓ",
    automation: "ઓટોમેટેડ outlet",
    company: "ઓઇલ કંપનીની ફરજો",
    sko: "કેરોસીન dealer",
    tools: "ટૂલ",
  },

  /** The block of links to the petrol pump guide (same four paths as PUMP_CROSS). */
  pumpCross: {
    heading: "MDG Services તરફથી વધુ: પેટ્રોલ પંપ ગાઇડ",
    cards: [
      {
        path: "/petrol-pump/",
        title: "ભારત માટે પેટ્રોલ પંપ ગાઇડ",
        description: "પંપ ખોલવો, લાઇસન્સ મેળવવું અને ચલાવવો: નવ વિષયો, દરેક હકીકત તેના સત્તાવાર સ્ત્રોત અને તારીખ સાથે.",
      },
      {
        path: "/petrol-pump/dealership/",
        title: "ભારતમાં પેટ્રોલ પંપ કેવી રીતે ખોલવો",
        description: "ઓઇલ કંપનીઓ મારફતે મળતો રસ્તો: કોણ અરજી કરી શકે અને dealer કેવી રીતે પસંદ થાય છે.",
      },
      {
        path: "/petrol-pump/licences/",
        title: "પેટ્રોલ પંપને જોઈતાં લાઇસન્સ અને NOC",
        description: "PESO, પ્રદૂષણ નિયંત્રણની સંમતિ, ફાયર વિભાગની પરવાનગી અને બીજાં, અને દરેક કોણ આપે છે.",
      },
      {
        path: "/petrol-pump/equipment/",
        title: "પેટ્રોલ પંપ કેવી રીતે કામ કરે છે: tank અને dispenser",
        description: "tank, dispenser, nozzle અને વેપર રિકવરી, અને દરેકની ચકાસણી કેવી રીતે થાય છે.",
      },
    ],
  },

  /** The title of each explainer video card, keyed like VIDEOS in inventory.ts. */
  videos: {
    "gen-daily-books": "10 AM સુધીમાં ત્રણ ચોપડા",
    "gen-density-15": "invoice પર લખેલી density",
    "gen-stock-variation": "એક નહીં, બે છૂટ",
    "gen-plus-vs-minus": "વધારો અને ઘટ",
    "gen-inspection-window": "ગણતરી ફરી શરૂ થાય છે",
    "gen-cumulative-column": "આ મહિનાનું વેચાણ",
    "gen-tanker-day": "tanker કયા દિવસનું છે?",
    "gen-testing-litres": "ટેસ્ટ માટેના litre",
    "gen-du-seals": "seal અને પ્રમાણપત્ર",
    "gen-prove-the-meter": "સ્લિપથી સાબિત કરો",
    "gen-decantation": "tanker બરાબર ઉતારો",
    "gen-dip-settle": "tank-ને સ્થિર થવા દો",
    "gen-invoice-vs-decant": "invoice-ના litre, dip-ના litre",
    "gen-water-dip": "પાણીનું dip",
    "gen-wall-papers": "ચોપડા પહેલાં દીવાલ",
  },
};
