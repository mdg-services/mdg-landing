import type { newPump as EN } from "../en/newPump";

/* /pa/new-pump: Kavach Shuruaat. The English file's rules hold here: no promise
   of a dealership, a licence or an approval; sample answers only from public
   documents, with their source and the same figures as in English; prices come
   in as {facts}; no payment inside the app. The app button is written as the
   app shows it: “I want to open a petrol pump”, with its Hindi wording. */
export const newPump: typeof EN = {
  meta: {
    title: "Kavach Shuruaat: petrol pump ਖੋਲ੍ਹਣ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ · MDG Services",
    description:
      "petrol pump ਖੋਲ੍ਹਣ ਦੀ ਯੋਜਨਾ ਹੈ? Dealer Kavach app ਵਿੱਚ Kavach Shuruaat ਤੁਹਾਡੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਅਧਿਕਾਰਤ ਨਿਯਮਾਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਦਿੰਦੀ ਹੈ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ। ਹਰ ਮਹੀਨੇ {newPumpPrice} + GST।",
    ogTitle: "Kavach Shuruaat: petrol pump ਖੋਲ੍ਹਣ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ",
  },
  name: "Kavach Shuruaat",

  hero: {
    eyebrow: "Dealer Kavach app ਵਿੱਚ",
    heading: "petrol pump ਦੀ ਯੋਜਨਾ ਹੈ? ਕੁਝ ਵੀ ਪੁੱਛੋ।",
    intro:
      "Kavach Shuruaat, petrol pump ਖੋਲ੍ਹਣ ਅਤੇ ਚਲਾਉਣ ਬਾਰੇ ਤੁਹਾਡੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਸਾਦੀ ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ, ਅਧਿਕਾਰਤ ਨਿਯਮਾਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਦਿੰਦੀ ਹੈ। ਜ਼ਮੀਨ, ਦੂਰੀਆਂ, licence, dealer ਦੀ ਚੋਣ, ਉਸਾਰੀ ਅਤੇ ਸ਼ੁਰੂਆਤ: ਇਸ ਤੋਂ ਉਸੇ ਤਰ੍ਹਾਂ ਪੁੱਛੋ ਜਿਵੇਂ ਕਿਸੇ ਜਾਣਕਾਰ ਦੋਸਤ ਤੋਂ ਪੁੱਛੀਦਾ ਹੈ।",
    price: "ਹਰ ਮਹੀਨੇ {newPumpPrice} + {newPumpGstPercent} GST",
    priceNote: "ਕੁੱਲ ਮਿਲਾ ਕੇ ਹਰ ਮਹੀਨੇ {newPumpTotal}, autopay ਨਾਲ। ਇਹ ਤੁਹਾਡਾ ਪਹਿਲਾ payment ਹੁੰਦੇ ਹੀ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।",
    storeLead: "ਮੁਫ਼ਤ Dealer Kavach app ਲਓ, ਫਿਰ “I want to open a petrol pump” (ਹਿੰਦੀ ਵਿੱਚ “मुझे पेट्रोल पंप खोलना है”) ਚੁਣੋ।",
    appStoreAria: "Kavach Shuruaat ਲਈ App Store ਤੋਂ Dealer Kavach app ਲਓ",
    playAria: "Kavach Shuruaat ਲਈ Google Play ਤੋਂ Dealer Kavach app ਲਓ",
    askLink: "Kavach Shuruaat ਵਿੱਚ ਆਪਣਾ ਸਵਾਲ ਪੁੱਛੋ",
    phoneLine: "computer 'ਤੇ ਹੋ? ਆਪਣੇ phone 'ਤੇ mdgservices.in/pa/new-pump ਖੋਲ੍ਹੋ, ਜਾਂ phone ਦੇ app store ਵਿੱਚ “Dealer Kavach” ਲੱਭੋ।",
    topicsAria: "ਕਿਹੜੇ ਵਿਸ਼ਿਆਂ ਬਾਰੇ ਪੁੱਛਿਆ ਜਾ ਸਕਦਾ ਹੈ",
    topics: ["ਜ਼ਮੀਨ ਅਤੇ ਥਾਂ", "highway 'ਤੇ ਦੂਰੀਆਂ", "licence ਅਤੇ ਮਨਜ਼ੂਰੀਆਂ", "dealer ਦੀ ਚੋਣ", "pump ਦੀ ਉਸਾਰੀ", "ਸ਼ੁਰੂਆਤ ਦਾ ਦਿਨ"],
  },

  forWho: {
    heading: "ਇਹ ਕਿਸ ਲਈ ਹੈ",
    items: [
      "ਤੁਹਾਡੇ ਮਨ ਵਿੱਚ petrol pump ਦਾ ਖ਼ਿਆਲ ਹੈ, ਅਤੇ ਕੁਝ ਵੀ ਖ਼ਰਚ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਤੁਹਾਨੂੰ ਨਿਯਮ ਸਮਝਣੇ ਹਨ।",
      "ਤੁਸੀਂ ਤੇਲ ਕੰਪਨੀ ਕੋਲ ਅਰਜ਼ੀ ਦਿੱਤੀ ਹੈ, ਜਾਂ ਤੁਹਾਡੀ ਚੋਣ ਹੋ ਚੁੱਕੀ ਹੈ, ਅਤੇ ਤੁਹਾਨੂੰ ਜਾਣਨਾ ਹੈ ਕਿ ਅੱਗੇ ਕੀ ਹੁੰਦਾ ਹੈ।",
      "ਤੁਹਾਡਾ pump ਬਣ ਰਿਹਾ ਹੈ, ਅਤੇ ਤੁਹਾਨੂੰ ਮਨਜ਼ੂਰੀਆਂ, layout, ਸਾਜ਼-ਸਾਮਾਨ ਅਤੇ ਸ਼ੁਰੂਆਤ ਬਾਰੇ ਜਾਣਨਾ ਹੈ।",
    ],
    not: "ਇਸ ਨਾਲ ਤੁਹਾਨੂੰ dealership ਨਹੀਂ ਮਿਲਦੀ। dealers ਦੀ ਚੋਣ ਤੇਲ ਕੰਪਨੀ ਕਰਦੀ ਹੈ, ਅਤੇ ਮਨਜ਼ੂਰੀਆਂ PESO, highway authority ਅਤੇ ਹੋਰ ਦਫ਼ਤਰ ਦਿੰਦੇ ਹਨ। Kavach Shuruaat ਉਨ੍ਹਾਂ ਦੇ ਨਿਯਮ ਸਮਝਣ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰਦੀ ਹੈ।",
  },

  examples: {
    heading: "ਪੁੱਛੇ ਜਾ ਸਕਣ ਵਾਲੇ ਸਵਾਲ",
    intro: "ਲੋਕਾਂ ਵੱਲੋਂ ਪੁੱਛੇ ਜਾਂਦੇ ਛੇ ਸਵਾਲ, ਜਨਤਕ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ ਛੋਟੇ ਜਵਾਬਾਂ ਸਮੇਤ। app ਵਿੱਚ ਆਪਣੇ plot ਅਤੇ ਆਪਣੇ ਮਾਮਲੇ ਬਾਰੇ ਪੁੱਛਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਅਤੇ ਉਸ ਤੋਂ ਅੱਗੇ ਹੋਰ ਸਵਾਲ ਵੀ।",
    items: [
      {
        q: "National Highway 'ਤੇ pump ਕਿਸੇ ਚੌਰਾਹੇ ਤੋਂ ਕਿੰਨੀ ਦੂਰ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?",
        a: "ਪੇਂਡੂ ਹਿੱਸੇ 'ਤੇ ਚੌਰਾਹੇ ਜਾਂ median ਦੇ ਕੱਟ ਤੋਂ ਘੱਟੋ-ਘੱਟ 300 m; ਸ਼ਹਿਰੀ ਜਾਂ ਪਹਾੜੀ ਹਿੱਸੇ 'ਤੇ 100 m। ਸਰੋਤ: highway ਮੰਤਰਾਲੇ (MoRTH) ਦੇ 26 ਜੂਨ 2020 ਦੇ ਨਿਯਮ।",
      },
      {
        q: "National Highway 'ਤੇ pump ਲਈ ਕਿੰਨੀ ਜ਼ਮੀਨ ਚਾਹੀਦੀ ਹੈ?",
        a: "ਪੇਂਡੂ ਹਿੱਸੇ 'ਤੇ ਮੈਦਾਨੀ ਇਲਾਕੇ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 35 m × 35 m, ਸ਼ਹਿਰੀ ਹਿੱਸੇ 'ਤੇ 30 m × 30 m ਅਤੇ ਪਹਾੜੀ ਇਲਾਕੇ ਵਿੱਚ 20 m × 20 m (MoRTH ਦੇ ਨਿਯਮ, 26 ਜੂਨ 2020)। ਹੋਰ ਥਾਵਾਂ 'ਤੇ, ਹਰ ਥਾਂ ਦਾ ਆਕਾਰ ਤੇਲ ਕੰਪਨੀ ਦੇ ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਦੱਸਿਆ ਹੁੰਦਾ ਹੈ।",
      },
      {
        q: "dealership ਲਈ ਕੌਣ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ?",
        a: "ਤੇਲ ਕੰਪਨੀਆਂ ਦੇ ਜੂਨ 2023 ਦੇ ਚੋਣ brochure ਮੁਤਾਬਕ: ਜਾਇਜ਼ PAN ਵਾਲਾ ਭਾਰਤੀ ਨਾਗਰਿਕ ਅਤੇ ਵਸਨੀਕ, ਜਿਸ ਦੀ ਉਮਰ 21 ਤੋਂ 60 ਸਾਲ ਹੋਵੇ ਅਤੇ ਜਿਸ ਨੇ 10ਵੀਂ ਜਮਾਤ ਪਾਸ ਕੀਤੀ ਹੋਵੇ। ਹਰ ਇਸ਼ਤਿਹਾਰ ਆਪਣੀ ਥਾਂ ਲਈ ਜ਼ਮੀਨ ਦੀਆਂ ਸ਼ਰਤਾਂ ਜੋੜਦਾ ਹੈ।",
      },
      {
        q: "ਤੇਲ ਕੰਪਨੀ dealer ਕਿਵੇਂ ਚੁਣਦੀ ਹੈ?",
        a: "ਥਾਂ ਦੀ ਕਿਸਮ ਦੇ ਹਿਸਾਬ ਨਾਲ, ਯੋਗ ਬਿਨੈਕਾਰਾਂ ਵਿੱਚੋਂ computerised draw ਨਾਲ ਜਾਂ ਬੋਲੀ ਲਗਾ ਕੇ। ਉਸ ਤੋਂ ਬਾਅਦ ਜ਼ਮੀਨ ਅਤੇ ਦਸਤਾਵੇਜ਼ ਜਾਂਚੇ ਜਾਂਦੇ ਹਨ (ਜੂਨ 2023 ਦਾ ਚੋਣ brochure)।",
      },
      {
        q: "ਨਵੇਂ pump ਲਈ ਕਿਹੜੇ licence ਚਾਹੀਦੇ ਹਨ?",
        a: "petrol ਅਤੇ diesel ਰੱਖਣ ਲਈ PESO ਤੋਂ Form XIV ਵਿੱਚ licence, ਨਾਲ District Authority ਦਾ No Objection Certificate (Petroleum Rules 2002, rule 144)। ਹੋਰ ਮਨਜ਼ੂਰੀਆਂ ਸੂਬੇ ਦੇ ਹਿਸਾਬ ਨਾਲ ਵੱਖ-ਵੱਖ ਹੁੰਦੀਆਂ ਹਨ।",
      },
      {
        q: "ਅਰਜ਼ੀ ਦੇਣ 'ਤੇ ਕਿੰਨਾ ਖ਼ਰਚ ਆਉਂਦਾ ਹੈ?",
        a: "ਵਰਗ ਅਤੇ outlet ਦੀ ਕਿਸਮ ਮੁਤਾਬਕ GST ਸਮੇਤ ₹2,500 ਤੋਂ ₹10,000 ਤੱਕ ਅਰਜ਼ੀ ਦੀ ਫ਼ੀਸ, ਅਤੇ ਬਾਅਦ ਵਿੱਚ ₹2 ਲੱਖ ਤੋਂ ₹5 ਲੱਖ ਤੱਕ ਵਾਪਸ ਮਿਲਣ ਵਾਲਾ security deposit (ਜੂਨ 2023 ਦਾ ਚੋਣ brochure)। ਉਸਾਰੀ ਲਈ ਲੱਗਣ ਵਾਲਾ ਪੈਸਾ ਹਰ ਥਾਂ ਦੇ ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਦੱਸਿਆ ਹੁੰਦਾ ਹੈ।",
      },
    ],
    note: "ਹਰ ਜਵਾਬ ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ ਪੜ੍ਹੀ ਗਈ ਆਮ ਜਾਣਕਾਰੀ ਹੈ। ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ, ਨਾ ਹੀ ਕੋਈ ਮਨਜ਼ੂਰੀ: ਫ਼ੈਸਲਾ ਤੇਲ ਕੰਪਨੀ, PESO ਅਤੇ highway authority ਕਰਦੇ ਹਨ।",
    more: "ਲੋਕਾਂ ਦੇ ਹੋਰ ਸਵਾਲ, ਜਵਾਬਾਂ ਸਮੇਤ",
  },

  sources: {
    heading: "ਇਹ ਕਿਹੜੇ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ ਪੜ੍ਹਦੀ ਹੈ",
    intro: "Kavach Shuruaat ਸਿਰਫ਼ ਸਾਡੇ ਕੋਲ ਮੌਜੂਦ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ ਜਵਾਬ ਦਿੰਦੀ ਹੈ, ਅੰਦਾਜ਼ਿਆਂ ਤੋਂ ਨਹੀਂ:",
    items: [
      "Marketing Discipline Guidelines 2024: outlet ਚਲਾਉਣ ਲਈ ਤੇਲ ਕੰਪਨੀਆਂ ਦੇ ਨਿਯਮ।",
      "National Highways 'ਤੇ petrol pumps ਲਈ highway ਮੰਤਰਾਲੇ ਦੇ 2020 ਦੇ ਨਿਯਮ: ਪਹੁੰਚ, ਦੂਰੀਆਂ ਅਤੇ layout।",
      "outlet 'ਤੇ ਲੱਗਣ ਵਾਲੇ display boards ਅਤੇ ਮੁੱਢਲੀ ਮਦਦ ਬਾਰੇ ਹਦਾਇਤਾਂ।",
      "petrol pump ਖੋਲ੍ਹਣ ਅਤੇ ਚਲਾਉਣ ਬਾਰੇ ਸਾਡੀਆਂ ਆਪਣੀਆਂ ਸਾਦੀ ਭਾਸ਼ਾ ਵਾਲੀਆਂ guides।",
    ],
    unsettled:
      "ਜਦੋਂ ਕਿਤਾਬਾਂ ਕਿਸੇ ਸਵਾਲ ਦਾ ਸਾਫ਼ ਜਵਾਬ ਨਹੀਂ ਦਿੰਦੀਆਂ, ਤਾਂ ਜਵਾਬ ਵਿੱਚ ਇਹੀ ਲਿਖਿਆ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਇਹ ਵੀ ਕਿ ਕਿੱਥੇ ਪੁੱਛਣਾ ਹੈ: ਤੇਲ ਕੰਪਨੀ ਦਾ area sales ਦਫ਼ਤਰ, dealer ਚੋਣ ਦਾ portal, highway authority, ਜਾਂ ਤੁਹਾਡੇ ਸੂਬੇ ਦਾ PESO ਦਫ਼ਤਰ।",
    noPerson: "ਤੁਹਾਡੇ ਸਵਾਲਾਂ ਦਾ ਜਵਾਬ ਕੋਈ ਇਨਸਾਨ ਨਹੀਂ ਦਿੰਦਾ: ਜਵਾਬ chat ਵਿੱਚ, ਕਿਸੇ ਵੀ ਵੇਲੇ ਮਿਲਦਾ ਹੈ। ਸਿਰਫ਼ refund ਬਾਰੇ ਸਵਾਲ ਸਾਡੀ team ਨੂੰ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ।",
  },

  price: {
    heading: "ਕਿੰਨਾ ਖ਼ਰਚ ਆਉਂਦਾ ਹੈ",
    rows: [
      ["Kavach Shuruaat, ਇੱਕ ਮਹੀਨਾ", "{newPumpPrice}"],
      ["{newPumpGstPercent} ਦਰ ਨਾਲ GST", "{newPumpGst}"],
      ["**ਤੁਹਾਨੂੰ ਹਰ ਮਹੀਨੇ ਦੇਣਾ ਹੈ**", "**{newPumpTotal}**"],
    ],
    headLabel: "ਇੱਕ ਮਹੀਨੇ ਲਈ",
    headAmount: "ਰਕਮ",
    points: [
      "payment autopay ਨਾਲ ਹੁੰਦਾ ਹੈ, ਉਸ link ਤੋਂ ਜੋ ਅਸੀਂ WhatsApp ਜਾਂ SMS 'ਤੇ ਭੇਜਦੇ ਹਾਂ। app ਦੇ ਅੰਦਰ ਕੋਈ payment ਨਹੀਂ ਹੁੰਦਾ।",
      "plan ਤੁਹਾਡਾ ਪਹਿਲਾ payment ਹੁੰਦੇ ਹੀ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ, ਅਤੇ ਇੱਕ-ਇੱਕ ਮਹੀਨੇ ਲਈ ਚੱਲਦਾ ਹੈ।",
      "ਜਦੋਂ ਚਾਹੋ ਰੱਦ ਕਰੋ। ਜਿਸ ਮਹੀਨੇ ਦਾ ਪੈਸਾ ਦਿੱਤਾ ਗਿਆ ਹੈ, ਉਸ ਦੇ ਅੰਤ ਤੱਕ ਤੁਹਾਡੀ ਵਰਤੋਂ ਜਾਰੀ ਰਹਿੰਦੀ ਹੈ।",
      "ਸ਼ੁਰੂ ਹੋ ਚੁੱਕੇ ਮਹੀਨੇ ਦਾ ਪੈਸਾ ਵਾਪਸ ਨਹੀਂ ਹੁੰਦਾ, ਅਤੇ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਵਾਪਸ ਨਹੀਂ ਮਿਲਦੇ। ਕੋਈ ਵੀ refund request ਸਾਡੀ team ਸੰਭਾਲਦੀ ਹੈ। ਪੂਰੇ ਨਿਯਮ [Refund ਨੀਤੀ](route:/refund-policy) ਅਤੇ [ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ](route:/terms) ਵਿੱਚ ਹਨ।",
    ],
  },

  /* How it works: the same four steps the app takes a reader through. */
  steps: {
    heading: "ਇਹ ਕਿਵੇਂ ਚੱਲਦਾ ਹੈ",
    items: [
      {
        title: "“I want to open a petrol pump” ਚੁਣੋ",
        body: "Dealer Kavach app ਵਿੱਚ (ਹਿੰਦੀ ਵਿੱਚ “मुझे पेट्रोल पंप खोलना है”), ਜੋ Google Play ਅਤੇ App Store 'ਤੇ ਮੁਫ਼ਤ ਹੈ।",
      },
      { title: "ਇੱਕ ਮਿੰਟ ਵਿੱਚ sign up ਕਰੋ", body: "ਆਪਣਾ ਨਾਮ, mobile number, password ਅਤੇ ਆਪਣਾ ਸੂਬਾ ਦੱਸੋ।" },
      {
        title: "payment ਦਾ ਵੇਰਵਾ WhatsApp ਅਤੇ SMS 'ਤੇ ਲਓ",
        body: "ਹਰ ਮਹੀਨੇ {newPumpTotal} ਦਾ autopay link WhatsApp ਅਤੇ SMS 'ਤੇ ਆਉਂਦਾ ਹੈ। app ਦੇ ਅੰਦਰ ਕੋਈ payment ਨਹੀਂ ਹੁੰਦਾ।",
      },
      {
        title: "ਕੁਝ ਵੀ ਪੁੱਛੋ",
        body: "ਪਹਿਲਾ payment ਹੋ ਜਾਣ 'ਤੇ chat ਵਿੱਚ ਪੁੱਛੋ, ਹਿੰਦੀ, Hinglish ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ, ਕਿਸੇ ਵੀ ਵੇਲੇ।",
      },
    ],
  },

  opens: {
    heading: "ਜਦੋਂ ਤੁਹਾਡਾ pump ਖੁੱਲ੍ਹ ਜਾਵੇ",
    body: "app ਨੂੰ ਦੱਸੋ ਕਿ ਤੁਹਾਡਾ pump ਖੁੱਲ੍ਹ ਗਿਆ ਹੈ, ਉਸ ਦੇ SAP code ਅਤੇ ਨਾਮ ਸਮੇਤ। ਤੁਹਾਡਾ ਖਾਤਾ ਉਸੇ ਥਾਂ Dealer Kavach ਖਾਤੇ ਵਿੱਚ ਬਦਲ ਜਾਂਦਾ ਹੈ।",
    points: [
      "ਉਹੀ login ਅਤੇ ਉਹੀ chat। ਤੁਹਾਡੇ ਸਵਾਲ ਅਤੇ ਜਵਾਬ ਬਣੇ ਰਹਿੰਦੇ ਹਨ।",
      "Kavach Shuruaat ਬੰਦ ਹੋ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਉਸ ਦਾ autopay ਵੀ।",
      "Dealer Kavach ਦਾ setup chat ਵਿੱਚ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਇਹ ਹਰ ਮਹੀਨੇ {standard} + GST ਹੈ, ਅਤੇ ਜੇ ਤੁਹਾਨੂੰ ਤਸੱਲੀ ਨਾ ਹੋਵੇ ਤਾਂ ਤੁਹਾਡੇ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਵਾਪਸ ਆ ਜਾਂਦੇ ਹਨ।",
    ],
  },

  faq: {
    heading: "ਸਵਾਲ",
    items: [
      {
        q: "ਕੀ Kavach Shuruaat dealership ਲੈਣ ਵਿੱਚ ਮੇਰੀ ਮਦਦ ਕਰੇਗੀ?",
        a: "ਨਹੀਂ। ਇਹ ਨਿਯਮ ਸਮਝਾਉਂਦੀ ਹੈ, ਤਾਂ ਜੋ ਤੁਸੀਂ ਚੰਗੀ ਯੋਜਨਾ ਬਣਾ ਸਕੋ ਅਤੇ ਸਹੀ ਦਫ਼ਤਰ ਤੋਂ ਪੁੱਛ ਸਕੋ। dealers ਦੀ ਚੋਣ ਤੇਲ ਕੰਪਨੀ ਕਰਦੀ ਹੈ। MDG Services ਨਾ dealership ਜਾਂ licence ਵੇਚਦੀ ਹੈ, ਨਾ ਵੰਡਦੀ ਹੈ, ਨਾ ਹੀ ਇਨ੍ਹਾਂ ਦਾ ਇੰਤਜ਼ਾਮ ਕਰਦੀ ਹੈ।",
      },
      {
        q: "ਮੇਰੇ ਸਵਾਲਾਂ ਦਾ ਜਵਾਬ ਕੌਣ ਦਿੰਦਾ ਹੈ?",
        a: "ਜਵਾਬ ਨਿਯਮਾਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਵੇਖ ਕੇ ਲਿਖੇ ਜਾਂਦੇ ਹਨ, chat ਵਿੱਚ, ਕਿਸੇ ਵੀ ਵੇਲੇ। ਕੋਈ ਇਨਸਾਨ ਇਨ੍ਹਾਂ ਨੂੰ ਪੜ੍ਹਦਾ ਜਾਂ ਜਵਾਬ ਨਹੀਂ ਦਿੰਦਾ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ call ਦੀ ਉਡੀਕ ਨਹੀਂ ਕਰਨੀ ਪੈਂਦੀ। ਸਿਰਫ਼ refund ਬਾਰੇ ਸਵਾਲ ਸਾਡੀ team ਨੂੰ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਡੇ ਨਾਲ ਉਸ ਬਾਰੇ ਗੱਲ ਕਰਦੀ ਹੈ।",
      },
      {
        q: "ਕੀ ਜਵਾਬ ਕਾਨੂੰਨੀ ਸਲਾਹ ਜਾਂ ਕੋਈ ਮਨਜ਼ੂਰੀ ਹੁੰਦਾ ਹੈ?",
        a: "ਨਹੀਂ। ਇਹ ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ ਆਮ ਜਾਣਕਾਰੀ ਹੈ। ਜ਼ਮੀਨ ਖ਼ਰੀਦਣ, ਕਿਤੇ ਵੀ ਦਸਤਖ਼ਤ ਕਰਨ ਜਾਂ ਉਸਾਰੀ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ, ਤੇਲ ਕੰਪਨੀ ਜਾਂ ਸਬੰਧਤ ਦਫ਼ਤਰ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰ ਲਓ।",
      },
      {
        q: "ਕਿਹੜੀਆਂ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਪੁੱਛਿਆ ਜਾ ਸਕਦਾ ਹੈ?",
        a: "ਹਿੰਦੀ, Hinglish ਜਾਂ ਅੰਗਰੇਜ਼ੀ। ਤੁਸੀਂ app ਵਿੱਚ ਜਿਸ ਭਾਸ਼ਾ ਦੀ ਵਰਤੋਂ ਕਰੋ, ਜਵਾਬ ਉਸੇ ਵਿੱਚ ਆਉਂਦਾ ਹੈ।",
      },
      {
        q: "app ਦੇ ਅੰਦਰ payment ਕਿਉਂ ਨਹੀਂ ਹੋ ਸਕਦਾ?",
        a: "payment WhatsApp ਜਾਂ SMS 'ਤੇ ਆਏ ਇੱਕ ਸੁਰੱਖਿਅਤ link ਨਾਲ ਹੁੰਦਾ ਹੈ। ਜੇ ਉਹ ਗੁੰਮ ਹੋ ਜਾਵੇ, ਤਾਂ app ਵਿੱਚ ਦੁਬਾਰਾ ਮੰਗੋ, ਅਤੇ ਉਹ ਫਿਰ WhatsApp ਅਤੇ SMS 'ਤੇ ਆ ਜਾਂਦਾ ਹੈ।",
      },
      {
        q: "ਜੇ link ਦਾ payment ਨਾ ਕੀਤਾ ਜਾਵੇ ਤਾਂ?",
        a: "ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਲਿਆ ਜਾਂਦਾ। 7 ਦਿਨਾਂ ਬਾਅਦ bill ਬੰਦ ਕਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ ਅਤੇ plan ਰੁਕਿਆ ਰਹਿੰਦਾ ਹੈ। ਜਦੋਂ ਸ਼ੁਰੂ ਕਰਨਾ ਹੋਵੇ, app ਵਿੱਚ payment ਦਾ ਵੇਰਵਾ ਦੁਬਾਰਾ ਮੰਗੋ, ਅਤੇ ਉਹ WhatsApp ਅਤੇ SMS 'ਤੇ ਆ ਜਾਂਦਾ ਹੈ।",
      },
      {
        q: "ਰੱਦ ਕਿਵੇਂ ਕਰਨਾ ਹੈ?",
        a: "ਸਾਨੂੰ email ਜਾਂ call ਕਰੋ, ਜਾਂ ਆਪਣੇ UPI app ਜਾਂ ਬੈਂਕ ਤੋਂ autopay ਬੰਦ ਕਰ ਦਿਓ। ਜਿਸ ਮਹੀਨੇ ਦਾ ਪੈਸਾ ਦਿੱਤਾ ਹੈ, ਉਸ ਦੇ ਅੰਤ ਤੱਕ ਤੁਹਾਡੀ ਵਰਤੋਂ ਜਾਰੀ ਰਹਿੰਦੀ ਹੈ। ਸ਼ੁਰੂ ਹੋ ਚੁੱਕੇ ਮਹੀਨੇ ਦਾ ਪੈਸਾ ਵਾਪਸ ਨਹੀਂ ਹੁੰਦਾ।",
      },
      {
        q: "ਮੇਰਾ petrol pump ਪਹਿਲਾਂ ਹੀ ਚੱਲ ਰਿਹਾ ਹੈ। ਕੀ ਇਹ ਮੇਰੇ ਲਈ ਹੈ?",
        a: "ਤੁਹਾਡੇ ਲਈ Dealer Kavach ਹੀ ਹੈ: ਇਹ ਤੁਹਾਡੀਆਂ filings, renewals ਅਤੇ reports ਸਮੇਂ ਸਿਰ ਰੱਖਦਾ ਹੈ, ਅਤੇ ਉਨ੍ਹਾਂ ਹੀ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਨਿਯਮਾਂ ਦੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਵੀ ਦਿੰਦਾ ਹੈ।",
      },
    ],
  },

  disclaimer:
    "Kavach Shuruaat ਅਧਿਕਾਰਤ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ ਆਮ ਜਾਣਕਾਰੀ ਦਿੰਦੀ ਹੈ। ਇਹ ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ ਹੈ ਅਤੇ ਕੋਈ ਮਨਜ਼ੂਰੀ ਵੀ ਨਹੀਂ। ਨਿਯਮ ਬਦਲਦੇ ਰਹਿੰਦੇ ਹਨ ਅਤੇ ਤੇਲ ਕੰਪਨੀ ਅਤੇ ਸੂਬੇ ਮੁਤਾਬਕ ਵੱਖ-ਵੱਖ ਹੁੰਦੇ ਹਨ। MDG Services ਸੁਤੰਤਰ ਹੈ ਅਤੇ IndianOil, BPCL ਜਾਂ HPCL ਦਾ ਹਿੱਸਾ ਨਹੀਂ ਹੈ।",

  /* ── The card that offers Kavach Shuruaat elsewhere (the home page's products) ── */
  card: {
    kicker: "Dealer Kavach app ਵਿੱਚ ਨਵਾਂ",
    title: "petrol pump ਖੋਲ੍ਹਣ ਦੀ ਯੋਜਨਾ ਹੈ?",
    body: "Kavach Shuruaat, pump ਖੋਲ੍ਹਣ ਬਾਰੇ ਕਿਸੇ ਵੀ ਸਵਾਲ ਦਾ ਜਵਾਬ ਅਧਿਕਾਰਤ ਨਿਯਮਾਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਦਿੰਦੀ ਹੈ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ।",
    price: "ਹਰ ਮਹੀਨੇ {newPumpPrice} + GST",
    link: "Kavach Shuruaat ਵੇਖੋ",
  },

  navItems: {
    examples: "ਸਵਾਲ",
    price: "ਕੀਮਤ",
    start: "ਸ਼ੁਰੂ ਕਰੋ",
    faq: "ਸਵਾਲ-ਜਵਾਬ",
  },
};
