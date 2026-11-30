import type { newPumpQuestions as EN } from "../en/newPumpQuestions";

/* /pa/new-pump/questions: the questions people ask before opening a petrol
   pump. The English file's rules hold here: every figure comes from a public
   source and is the same figure as in English; no promise or hint of a
   dealership, a licence or an income; the portal's own labels (“Results of draw
   declared”, “Selected”, List Of Applicants) stay as the portal writes them. */
export const newPumpQuestions: typeof EN = {
  meta: {
    title: "petrol pump dealership ਦੇ ਸਵਾਲ ਅਤੇ ਜਵਾਬ",
    description:
      "ਕੌਣ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ, ਜ਼ਮੀਨ, ਖ਼ਰਚ, licence ਅਤੇ dealer ਦੀ ਚੋਣ: petrol pump ਖੋਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ ਲੋਕ ਜੋ ਸਵਾਲ ਪੁੱਛਦੇ ਹਨ, ਜਨਤਕ ਸਰੋਤਾਂ ਤੋਂ ਜਵਾਬਾਂ ਸਮੇਤ।",
  },
  crumb: "ਸਵਾਲ",

  hero: {
    eyebrow: "petrol pump ਖੋਲ੍ਹਣਾ",
    heading: "petrol pump ਖੋਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ ਲੋਕ ਜੋ ਸਵਾਲ ਪੁੱਛਦੇ ਹਨ",
    intro:
      "ਜਨਤਕ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ ਛੋਟੇ ਜਵਾਬ: ਤੇਲ ਕੰਪਨੀਆਂ ਦਾ dealer ਚੋਣ brochure, Petroleum Rules, highway ਮੰਤਰਾਲੇ ਦੇ ਨਿਯਮ ਅਤੇ petroleum ਮੰਤਰਾਲੇ ਦੇ ਵਿਸ਼ਲੇਸ਼ਣ cell PPAC ਦੀ commission ਸਾਰਣੀ। ਹਰ ਜਵਾਬ ਆਪਣਾ ਸਰੋਤ ਦੱਸਦਾ ਹੈ, ਅਤੇ ਉਸ ਦੇ guide ਪੰਨੇ 'ਤੇ ਪੂਰਾ ਜਵਾਬ ਹੈ, ਉਸ ਤਾਰੀਖ਼ ਸਮੇਤ ਜਦੋਂ ਇਹ ਗੱਲਾਂ ਜਾਂਚੀਆਂ ਗਈਆਂ।",
  },

  groups: {
    who: "ਕੌਣ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ",
    land: "ਜ਼ਮੀਨ ਅਤੇ ਥਾਂ",
    money: "ਪੈਸਾ ਅਤੇ ਦਸਤਾਵੇਜ਼",
    licences: "licence ਅਤੇ ਮਨਜ਼ੂਰੀਆਂ",
    selection: "ਚੋਣ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ",
  },
  /** The same groups, short enough for the navbar. */
  groupsShort: {
    who: "ਕੌਣ",
    land: "ਜ਼ਮੀਨ",
    money: "ਪੈਸਾ",
    licences: "licence",
    selection: "ਚੋਣ",
  },

  questions: {
    "who-can-apply": {
      q: "petrol pump dealership ਲਈ ਕੌਣ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ?",
      a: "ਤੇਲ ਕੰਪਨੀਆਂ ਦੇ ਜੂਨ 2023 ਦੇ ਚੋਣ brochure ਮੁਤਾਬਕ, ਕੋਈ ਵਿਅਕਤੀ ਜਾਇਜ਼ PAN ਵਾਲਾ ਭਾਰਤੀ ਨਾਗਰਿਕ ਅਤੇ ਵਸਨੀਕ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਬਿਨੈਕਾਰ ਕੋਲ ਜ਼ਮੀਨ ਵੀ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ (ਆਪਣੀ, ਘੱਟੋ-ਘੱਟ 19 ਸਾਲ 11 ਮਹੀਨੇ ਦੀ lease 'ਤੇ, ਜਾਂ ਉਸ ਦੀ ਪੱਕੀ ਪੇਸ਼ਕਸ਼), ਸਿਵਾਏ SC/ST ਬਿਨੈਕਾਰਾਂ ਲਈ ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਆਈਆਂ ਥਾਵਾਂ ਦੇ, ਜਿੱਥੇ ਬਿਨਾਂ ਜ਼ਮੀਨ ਦੇ ਵੀ ਅਰਜ਼ੀ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ (Group 3)। ਹਰ ਇਸ਼ਤਿਹਾਰ ਆਪਣੀ ਥਾਂ ਦੀਆਂ ਸ਼ਰਤਾਂ ਜੋੜਦਾ ਹੈ।",
    },
    "age-and-education": {
      q: "ਉਮਰ ਦੀ ਹੱਦ ਕੀ ਹੈ ਅਤੇ ਕਿੰਨੀ ਪੜ੍ਹਾਈ ਚਾਹੀਦੀ ਹੈ?",
      a: "ਅਰਜ਼ੀ ਦੀ ਤਾਰੀਖ਼ 'ਤੇ ਉਮਰ 21 ਤੋਂ 60 ਸਾਲ, ਅਤੇ ਘੱਟੋ-ਘੱਟ 10ਵੀਂ ਜਮਾਤ ਪਾਸ। CC2 ਵਰਗ ਵਿੱਚ ਅਰਜ਼ੀ ਦੇਣ ਵਾਲੇ ਆਜ਼ਾਦੀ ਘੁਲਾਟੀਆਂ ਨੂੰ ਇਨ੍ਹਾਂ ਦੋਵਾਂ ਤੋਂ ਛੋਟ ਹੈ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "with-a-job": {
      q: "ਕੀ ਨੌਕਰੀ ਕਰਨ ਵਾਲਾ ਵਿਅਕਤੀ petrol pump ਲਈ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ?",
      a: "ਚੁਣਿਆ ਗਿਆ dealer ਨੌਕਰੀ ਨਹੀਂ ਕਰ ਸਕਦਾ, ਇਸ ਲਈ ਨੌਕਰੀ ਕਰਨ ਵਾਲੇ ਵਿਅਕਤੀ ਨੂੰ letter of appointment ਤੋਂ ਪਹਿਲਾਂ ਅਸਤੀਫ਼ਾ ਦੇਣਾ ਪੈਂਦਾ ਹੈ। Indian Oil, Bharat Petroleum ਜਾਂ Hindustan Petroleum ਦੇ ਕਿਸੇ ਮੁਲਾਜ਼ਮ ਦਾ ਪਰਿਵਾਰ ਅਰਜ਼ੀ ਨਹੀਂ ਦੇ ਸਕਦਾ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "company-or-firm": {
      q: "ਕੀ ਕੰਪਨੀ, partnership firm ਜਾਂ trust ਅਰਜ਼ੀ ਦੇ ਸਕਦੇ ਹਨ?",
      a: "ਹਾਂ, ਕੁਝ ਰੂਪਾਂ ਵਿੱਚ। partnership firm ਅਰਜ਼ੀ ਦੇ ਸਕਦੀ ਹੈ, ਬਸ਼ਰਤੇ ਹਰ partner ਵਿਅਕਤੀਆਂ ਲਈ ਤੈਅ ਸ਼ਰਤਾਂ ਪੂਰੀਆਂ ਕਰੇ। register ਹੋਈਆਂ societies, ਖ਼ੈਰਾਤੀ trusts ਅਤੇ ਕੰਪਨੀਆਂ ਸਿਰਫ਼ Open ਵਰਗ ਵਿੱਚ ਅਰਜ਼ੀ ਦੇ ਸਕਦੀਆਂ ਹਨ, ਅਤੇ ਉਨ੍ਹਾਂ ਨੂੰ ਘੱਟੋ-ਘੱਟ 3 ਸਾਲ ਤੋਂ register ਹੋਏ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। ਹਿੰਦੂ ਅਣਵੰਡਿਆ ਪਰਿਵਾਰ ਅਰਜ਼ੀ ਨਹੀਂ ਦੇ ਸਕਦਾ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "reserved-categories": {
      q: "ਕਿਹੜੇ ਵਰਗ ਰਾਖਵੇਂ ਹਨ: SC, ST, OBC, ਔਰਤਾਂ ਅਤੇ ਹੋਰ?",
      a: "ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਆਈ ਹਰ ਥਾਂ ਇੱਕ ਵਰਗ ਲਈ ਰਾਖਵੀਂ ਹੁੰਦੀ ਹੈ। ਜ਼ਿਆਦਾਤਰ ਸੂਬਿਆਂ ਵਿੱਚ 22.50% ਥਾਵਾਂ SC/ST ਨੂੰ, 27% OBC ਨੂੰ ਜਾਂਦੀਆਂ ਹਨ ਅਤੇ 50.50% Open ਹਨ, ਅਤੇ ਇਨ੍ਹਾਂ ਦੇ ਅੰਦਰ ਰੱਖਿਆ ਅਤੇ ਸਰਕਾਰੀ ਮੁਲਾਜ਼ਮਾਂ, ਦਿਵਿਆਂਗ ਬਿਨੈਕਾਰਾਂ ਅਤੇ ਹੋਰਾਂ ਦੇ ਛੋਟੇ ਹਿੱਸੇ ਹਨ। ਸਾਰਣੀ ਵਿੱਚ ਔਰਤਾਂ ਲਈ ਵੱਖਰਾ ਵਰਗ ਨਹੀਂ ਹੈ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "ex-servicemen": {
      q: "ਕੀ ਸਾਬਕਾ ਫ਼ੌਜੀਆਂ ਲਈ ਵੱਖਰਾ ਰਾਹ ਹੈ?",
      a: "ਰਾਖਵਾਂ ਹਿੱਸਾ ਹੈ, ਵੱਖਰੀ ਵੰਡ ਨਹੀਂ। ਜ਼ਿਆਦਾਤਰ ਸੂਬਿਆਂ ਵਿੱਚ 8% ਥਾਵਾਂ Combined Category 1 (CC1) ਵਿੱਚ ਹਨ, ਜਿਸ ਵਿੱਚ ਰੱਖਿਆ ਮੁਲਾਜ਼ਮ ਆਉਂਦੇ ਹਨ। ਯੋਗ ਬਿਨੈਕਾਰਾਂ ਨੂੰ ਵੀ ਤੇਲ ਕੰਪਨੀ ਦੇ draw ਜਾਂ ਬੋਲੀ ਲਗਾਉਣ ਵਿੱਚੋਂ ਲੰਘਣਾ ਪੈਂਦਾ ਹੈ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "private-brand": {
      q: "ਕੀ ਆਪਣੇ brand ਦਾ ਨਿੱਜੀ petrol pump ਖੋਲ੍ਹਿਆ ਜਾ ਸਕਦਾ ਹੈ?",
      a: "ਆਪਣੇ brand ਹੇਠ petrol ਅਤੇ diesel ਵੇਚਣ ਲਈ ਸਰਕਾਰ ਤੋਂ fuel retailer ਵਜੋਂ authorisation ਚਾਹੀਦੀ ਹੈ। petroleum ਮੰਤਰਾਲੇ ਦੇ 2019 ਦੇ ਨਿਯਮ ਸਿਰਫ਼ retail ਲਈ authorisation ਮੰਗਣ ਵਾਲੀ ਸੰਸਥਾ ਤੋਂ ਘੱਟੋ-ਘੱਟ ₹250 ਕਰੋੜ ਦੀ net worth ਮੰਗਦੇ ਹਨ। ਕਿਸੇ ਵਿਅਕਤੀ ਲਈ ਆਮ ਰਾਹ ਉਸ ਤੇਲ ਕੰਪਨੀ ਦੀ dealership ਹੈ ਜਿਸ ਕੋਲ ਇਹ authorisation ਹੋਵੇ।",
    },

    "land-size": {
      q: "petrol pump ਲਈ ਕਿੰਨੀ ਜ਼ਮੀਨ ਚਾਹੀਦੀ ਹੈ?",
      a: "ਹਰ pump ਲਈ ਇੱਕੋ ਜਿੰਨੀ ਜ਼ਮੀਨ ਨਹੀਂ ਹੁੰਦੀ: ਤੇਲ ਕੰਪਨੀ ਦਾ ਇਸ਼ਤਿਹਾਰ ਹਰ ਥਾਂ ਲਈ ਸੜਕ ਵਾਲੇ ਪਾਸੇ ਦੀ ਘੱਟੋ-ਘੱਟ ਚੌੜਾਈ, ਰਕਬਾ ਅਤੇ ਡੂੰਘਾਈ ਦੱਸਦਾ ਹੈ। National Highway 'ਤੇ highway ਮੰਤਰਾਲੇ ਦਾ ਘੱਟੋ-ਘੱਟ plot ਮੈਦਾਨੀ ਇਲਾਕੇ ਦੇ ਪੇਂਡੂ ਹਿੱਸਿਆਂ ਵਿੱਚ 35 m × 35 m, ਸ਼ਹਿਰੀ ਹਿੱਸਿਆਂ ਵਿੱਚ 30 m × 30 m ਅਤੇ ਪਹਾੜੀ ਇਲਾਕੇ ਵਿੱਚ 20 m × 20 m ਹੈ। ਸਰੋਤ: 26 ਜੂਨ 2020 ਦੇ MoRTH ਦੇ ਨਿਯਮ।",
    },
    "without-land": {
      q: "ਕੀ ਆਪਣੀ ਜ਼ਮੀਨ ਤੋਂ ਬਿਨਾਂ petrol pump ਮਿਲ ਸਕਦਾ ਹੈ?",
      a: "ਸਿਰਫ਼ SC/ST ਬਿਨੈਕਾਰਾਂ ਲਈ ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਆਈਆਂ ਥਾਵਾਂ 'ਤੇ। ਉੱਥੇ, ਜ਼ਮੀਨ ਨਾ ਦੇਣ ਵਾਲੇ ਬਿਨੈਕਾਰ (Group 3) ਨੂੰ 90 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਜ਼ਮੀਨ ਪੇਸ਼ ਕਰਨ ਲਈ ਕਿਹਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਸਿਰਫ਼ ਉਦੋਂ ਜਦੋਂ ਜ਼ਮੀਨ ਵਾਲਾ ਕੋਈ ਬਿਨੈਕਾਰ ਨਾ ਚੁਣਿਆ ਜਾਵੇ। ਹੋਰ ਹਰ ਥਾਂ ਲਈ ਆਪਣੀ, lease ਵਾਲੀ, ਜਾਂ ਪੱਕੀ ਪੇਸ਼ਕਸ਼ ਵਾਲੀ ਜ਼ਮੀਨ ਚਾਹੀਦੀ ਹੈ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "land-groups": {
      q: "ਅਰਜ਼ੀ ਵਿੱਚ Group 1 ਅਤੇ Group 2 ਜ਼ਮੀਨ ਦਾ ਕੀ ਮਤਲਬ ਹੈ?",
      a: "Group 1 ਇਸ਼ਤਿਹਾਰ ਵਾਲੇ ਇਲਾਕੇ ਦੀ ਉਹ ਜ਼ਮੀਨ ਹੈ ਜਿਸ ਦੇ ਤੁਸੀਂ ਮਾਲਕ ਹੋ, ਜਾਂ ਜੋ ਤੁਹਾਡੇ ਕੋਲ ਲੰਮੀ lease 'ਤੇ ਹੈ (ਘੱਟੋ-ਘੱਟ 19 ਸਾਲ 11 ਮਹੀਨੇ, ਜਾਂ ਜਿੰਨੀ ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਲਿਖੀ ਹੋਵੇ); ਪਰਿਵਾਰ ਦੀ ਮਾਲਕੀ ਵਾਲੀ ਜ਼ਮੀਨ ਵੀ ਗਿਣੀ ਜਾਂਦੀ ਹੈ, ਉਨ੍ਹਾਂ ਦੇ ਸਹਿਮਤੀ ਦੇ ਹਲਫ਼ਨਾਮੇ ਦੇ ਨਾਲ। Group 2 ਅਜਿਹੀ ਜ਼ਮੀਨ ਖ਼ਰੀਦਣ ਜਾਂ lease 'ਤੇ ਲੈਣ ਦੀ ਪੱਕੀ ਪੇਸ਼ਕਸ਼ ਹੈ। draw ਜਾਂ ਬੋਲੀ ਲਗਾਉਣਾ ਪਹਿਲਾਂ Group 1 ਲਈ ਹੁੰਦਾ ਹੈ, ਅਤੇ Group 2 ਲਈ ਸਿਰਫ਼ ਉਦੋਂ ਜਦੋਂ Group 1 ਵਿੱਚ ਕੋਈ ਯੋਗ ਬਿਨੈਕਾਰ ਨਾ ਹੋਵੇ।",
    },
    "agricultural-land": {
      q: "ਕੀ ਖੇਤੀ ਵਾਲੀ ਜ਼ਮੀਨ 'ਤੇ petrol pump ਬਣ ਸਕਦਾ ਹੈ?",
      a: "ਜਿਵੇਂ ਹੈ, ਉਵੇਂ ਨਹੀਂ। Hindustan Petroleum ਅਤੇ Bharat Petroleum ਦੇ ਜ਼ਮੀਨ ਵਾਲੇ notices ਮੁਤਾਬਕ, ਖੇਤੀ ਵਾਲੀ ਜ਼ਮੀਨ ਨੂੰ ਪਹਿਲਾਂ ਮਾਲਕ ਦੇ ਆਪਣੇ ਖ਼ਰਚ 'ਤੇ ਗ਼ੈਰ-ਖੇਤੀ ਵਰਤੋਂ ਵਿੱਚ ਬਦਲਵਾਉਣਾ ਪੈਂਦਾ ਹੈ। ਵਰਤੋਂ ਬਦਲਣ ਦੇ ਨਿਯਮ ਅਤੇ ਫ਼ੀਸ ਹਰ ਸੂਬਾ ਤੈਅ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਸੂਬੇ ਦੇ ਮਾਲ ਦਫ਼ਤਰ ਤੋਂ ਪੁੱਛੋ।",
    },
    "land-lease": {
      q: "ਜ਼ਮੀਨ ਦੀ lease ਵਿੱਚ ਕੀ ਲਿਖਿਆ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਅਤੇ ਕਿੰਨੇ ਸਾਲ ਦੀ?",
      a: "ਘੱਟੋ-ਘੱਟ 19 ਸਾਲ 11 ਮਹੀਨੇ, ਜਾਂ ਜਿੰਨੀ ਮਿਆਦ ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਲਿਖੀ ਹੋਵੇ। ਜਿੱਥੇ outlet ਤੇਲ ਕੰਪਨੀ ਬਣਾਉਂਦੀ ਹੈ, ਉੱਥੇ lease ਵਿੱਚ sub-lease ਦੀ ਇਜਾਜ਼ਤ ਹੋਣੀ ਚਾਹੀਦੀ ਹੈ। lease ਦਾ format ਤੇਲ ਕੰਪਨੀ ਦਿੰਦੀ ਹੈ; ਦਸਤਖ਼ਤ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਸੇ ਵਕੀਲ ਤੋਂ ਪੜ੍ਹਵਾ ਲਓ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "highway-permission": {
      q: "ਕੀ national highway 'ਤੇ pump ਲਈ MoRTH ਜਾਂ NHAI ਤੋਂ ਮਨਜ਼ੂਰੀ ਚਾਹੀਦੀ ਹੈ?",
      a: "ਹਾਂ। National Highway 'ਤੇ petrol pump ਲਈ ਉਸ ਹਿੱਸੇ ਦੇ highway ਪ੍ਰਸ਼ਾਸਨ (MoRTH ਜਾਂ NHAI ਦੇ ਅਧਿਕਾਰੀ) ਤੋਂ ਸੜਕ ਤੱਕ ਪਹੁੰਚ ਦੀ ਮਨਜ਼ੂਰੀ ਚਾਹੀਦੀ ਹੈ, ਜਿਸ ਲਈ ਅਰਜ਼ੀ online ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਆਖ਼ਰੀ ਮਨਜ਼ੂਰੀ ਮਿਲਣ ਤੱਕ pump ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਣਾ ਚਾਹੀਦਾ। ਸਰੋਤ: 26 ਜੂਨ 2020 ਦੇ MoRTH ਦੇ ਨਿਯਮ।",
    },
    "offer-land": {
      q: "ਕੀ petrol pump ਲਈ ਆਪਣੀ ਜ਼ਮੀਨ ਤੇਲ ਕੰਪਨੀ ਨੂੰ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ?",
      a: "ਤੇਲ ਕੰਪਨੀਆਂ ਆਪਣੇ notices ਕੱਢਦੀਆਂ ਹਨ, ਜਿਨ੍ਹਾਂ ਵਿੱਚ outlets ਲਈ ਖ਼ਰੀਦਣ ਜਾਂ lease 'ਤੇ ਲੈਣ ਵਾਸਤੇ ਜ਼ਮੀਨ ਮੰਗੀ ਜਾਂਦੀ ਹੈ। Hindustan Petroleum ਮੁਤਾਬਕ ਇਹ notices ਸਿਰਫ਼ ਜ਼ਮੀਨ ਲਈ ਹਨ, dealership ਲਈ ਨਹੀਂ। ਪੇਸ਼ ਕੀਤੀ ਖੇਤੀ ਵਾਲੀ ਜ਼ਮੀਨ ਨੂੰ ਮਾਲਕ ਦੇ ਖ਼ਰਚ 'ਤੇ ਗ਼ੈਰ-ਖੇਤੀ ਵਰਤੋਂ ਵਿੱਚ ਬਦਲਵਾਉਣਾ ਪੈਂਦਾ ਹੈ।",
    },

    cost: {
      q: "petrol pump ਖੋਲ੍ਹਣ 'ਤੇ ਕਿੰਨਾ ਖ਼ਰਚ ਆਉਂਦਾ ਹੈ?",
      a: "ਜੂਨ 2023 ਦਾ brochure ਕੋਈ ਇੱਕ ਕੁੱਲ ਰਕਮ ਨਹੀਂ ਦਿੰਦਾ: ਹਰ ਇਸ਼ਤਿਹਾਰ ਆਪਣੀ ਥਾਂ ਲਈ ਅੰਦਾਜ਼ਨ working capital ਅਤੇ ਉਸਾਰੀ ਲਈ ਪੈਸਾ ਦੱਸਦਾ ਹੈ। ਤੈਅ ਰਕਮਾਂ ਹਨ: ₹2,500 ਤੋਂ ₹10,000 ਤੱਕ ਅਰਜ਼ੀ ਦੀ ਫ਼ੀਸ ਅਤੇ ₹2 ਲੱਖ ਤੋਂ ₹5 ਲੱਖ ਤੱਕ ਵਾਪਸ ਮਿਲਣ ਵਾਲਾ security deposit, ਅਤੇ ਕੁਝ ਕਿਸਮ ਦੀਆਂ ਥਾਵਾਂ ਲਈ ਇੱਕ ਤੈਅ ਫ਼ੀਸ ਜਾਂ ਬੋਲੀ ਦੀ ਘੱਟੋ-ਘੱਟ ਰਕਮ।",
    },
    documents: {
      q: "ਅਰਜ਼ੀ ਲਈ ਕਿਹੜੇ ਦਸਤਾਵੇਜ਼ ਚਾਹੀਦੇ ਹਨ?",
      a: "register ਕਰਨ ਅਤੇ ਅਰਜ਼ੀ ਦੇਣ ਲਈ ਜਾਇਜ਼ PAN। ਅਸਥਾਈ ਚੋਣ ਤੋਂ ਬਾਅਦ: notary ਤੋਂ ਤਸਦੀਕ ਕਰਾਇਆ ਹਲਫ਼ਨਾਮਾ, ਉਮਰ ਦਾ ਸਬੂਤ, 10ਵੀਂ ਜਮਾਤ ਪਾਸ ਕਰਨ ਦਾ ਸਬੂਤ, ਜ਼ਮੀਨ ਦੇ ਕਾਗ਼ਜ਼ ਅਤੇ ਥਾਂ ਦਾ ਨਕਸ਼ਾ, ਅਤੇ ਜੇ ਰਾਖਵੇਂ ਵਰਗ ਵਿੱਚ ਅਰਜ਼ੀ ਦਿੱਤੀ ਹੋਵੇ ਤਾਂ ਵਰਗ ਦਾ certificate। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "application-form": {
      q: "ਅਰਜ਼ੀ ਦਾ form ਅਤੇ ਹਲਫ਼ਨਾਮਾ ਕਿਵੇਂ ਭਰਿਆ ਜਾਂਦਾ ਹੈ?",
      a: "ਤੇਲ ਕੰਪਨੀਆਂ ਦੇ portal petrolpumpdealerchayan.in 'ਤੇ ਜਾਇਜ਼ PAN ਨਾਲ register ਕਰੋ, ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਆਈ ਥਾਂ ਲਈ form online ਭਰੋ ਅਤੇ ਫ਼ੀਸ ਉੱਥੇ ਹੀ ਦਿਓ। ਇੱਕ ਥਾਂ ਲਈ ਸਿਰਫ਼ ਇੱਕ ਅਰਜ਼ੀ ਭੇਜੀ ਜਾ ਸਕਦੀ ਹੈ। notary ਤੋਂ ਤਸਦੀਕ ਕਰਾਇਆ ਹਲਫ਼ਨਾਮਾ, brochure ਦੇ ਤੈਅ format ਵਿੱਚ, ਅਸਥਾਈ ਚੋਣ ਤੋਂ ਬਾਅਦ ਦੇਣਾ ਹੁੰਦਾ ਹੈ।",
    },
    "loan-or-subsidy": {
      q: "ਕੀ petrol pump ਲਈ ਕੋਈ ਸਰਕਾਰੀ loan ਜਾਂ subsidy ਹੈ?",
      a: "ਚੋਣ brochure ਵਿੱਚ ਇੱਕ ਯੋਜਨਾ ਦਾ ਨਾਮ ਹੈ: SC/ST ਬਿਨੈਕਾਰਾਂ ਲਈ Corpus Fund ਵਾਲੀਆਂ ਥਾਵਾਂ 'ਤੇ ਤੇਲ ਕੰਪਨੀ ਆਪਣੇ ਖ਼ਰਚ 'ਤੇ outlet ਬਣਾਉਂਦੀ ਹੈ ਅਤੇ ਲਗਭਗ 7 ਦਿਨਾਂ ਦੀ ਵਿਕਰੀ ਜਿੰਨਾ working capital ਉਧਾਰ ਦਿੰਦੀ ਹੈ। ਬੈਂਕ ਤੋਂ ਮਿਲਣ ਵਾਲੇ loan ਬੈਂਕ ਹੀ ਤੈਅ ਕਰਦੇ ਹਨ; ਆਪਣੇ ਬੈਂਕ ਤੋਂ ਪੁੱਛੋ ਕਿ ਉਹ ਕੀ ਦਿੰਦਾ ਹੈ।",
    },
    "dealer-commission": {
      q: "dealer ਦੀ ਕਮਾਈ ਕਿਵੇਂ ਹੁੰਦੀ ਹੈ: dealer commission ਕੀ ਹੈ?",
      a: "ਤੇਲ ਕੰਪਨੀ ਵਿਕੇ ਹਰ KL 'ਤੇ commission ਦਿੰਦੀ ਹੈ: ਇੱਕ ਤੈਅ ਰਕਮ ਅਤੇ ਕੀਮਤ ਦਾ ਇੱਕ ਛੋਟਾ ਫ਼ੀਸਦੀ ਹਿੱਸਾ। PPAC ਦੀ ਸਾਰਣੀ ਵਿੱਚ 1 ਦਸੰਬਰ 2024 ਤੋਂ petrol 'ਤੇ ਹਰ KL ₹3,144.03 ਅਤੇ ਉਸ ਦੇ ਨਾਲ 0.870%, ਅਤੇ diesel 'ਤੇ ਹਰ KL ₹2,332.51 ਅਤੇ ਉਸ ਦੇ ਨਾਲ 0.266% ਹੈ। pump ਦੇ ਆਪਣੇ ਖ਼ਰਚ ਇਸੇ ਵਿੱਚੋਂ ਨਿਕਲਦੇ ਹਨ, ਇਸ ਲਈ ਇਹ ਮੁਨਾਫ਼ਾ ਨਹੀਂ ਹੈ।",
    },

    "licences-and-nocs": {
      q: "petrol pump ਲਈ ਕਿਹੜੇ licence ਅਤੇ NOC ਚਾਹੀਦੇ ਹਨ?",
      a: "District Authority ਤੋਂ No Objection Certificate, ਅਤੇ petrol ਅਤੇ diesel ਰੱਖਣ ਲਈ PESO ਦਾ Form XIV ਵਿੱਚ licence (Petroleum Rules 2002, rule 144)। ਪ੍ਰਦੂਸ਼ਣ ਦੀ ਮਨਜ਼ੂਰੀ, ਅੱਗ ਤੋਂ ਸੁਰੱਖਿਆ ਦੀ ਮਨਜ਼ੂਰੀ ਅਤੇ ਤੋਲ-ਮਾਪ ਵਿਭਾਗ ਦੀਆਂ ਜਾਂਚਾਂ ਤੁਹਾਡੇ ਸੂਬੇ ਦੇ ਹਿਸਾਬ ਨਾਲ ਹੁੰਦੀਆਂ ਹਨ।",
    },
    "peso-licence": {
      q: "PESO licence ਕੀ ਹੈ ਅਤੇ ਇਸ ਲਈ ਅਰਜ਼ੀ ਕਿਵੇਂ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ?",
      a: "ਇਹ Petroleum Rules 2002 ਦੇ Form XIV ਵਿੱਚ licence ਹੈ, pump ਦੇ tanks ਵਿੱਚ petrol ਅਤੇ diesel ਰੱਖਣ ਲਈ। ਪਹਿਲਾਂ ਨਕਸ਼ਾ ਮਨਜ਼ੂਰ ਹੁੰਦਾ ਹੈ; ਉਸਾਰੀ ਤੋਂ ਬਾਅਦ ਅਰਜ਼ੀ National Single Window System ਅਤੇ PESO ਦੀ website ਰਾਹੀਂ online ਜਾਂਦੀ ਹੈ, District Authority ਦੇ NOC ਸਮੇਤ।",
    },
    "cng-pump": {
      q: "CNG pump dealership ਕਿਵੇਂ ਮਿਲਦੀ ਹੈ?",
      a: "CNG city gas networks ਰਾਹੀਂ ਵਿਕਦੀ ਹੈ, ਅਤੇ ਹਰ network ਨੂੰ ਉਸ ਦੇ ਇਲਾਕੇ ਲਈ regulator PNGRB ਅਧਿਕਾਰ ਦਿੰਦਾ ਹੈ। CNG station ਨੂੰ Gas Cylinders Rules 2016 ਅਧੀਨ PESO ਦਾ Form G ਵਿੱਚ licence ਚਾਹੀਦਾ ਹੈ। ਆਪਣੇ ਇਲਾਕੇ ਲਈ ਅਧਿਕਾਰਤ gas ਕੰਪਨੀ ਤੋਂ ਪੁੱਛੋ ਕਿ ਉਹ dealers ਕਿਵੇਂ ਚੁਣਦੀ ਹੈ।",
    },
    "mini-pump": {
      q: "ਕੀ 'mini petrol pump' ਦੀ ਇਜਾਜ਼ਤ ਹੈ?",
      a: "ਤੇਲ ਕੰਪਨੀਆਂ ਦੇ ਜੂਨ 2023 ਦੇ ਚੋਣ brochure ਵਿੱਚ ਆਮ ਅਤੇ ਪੇਂਡੂ outlets ਦਾ ਜ਼ਿਕਰ ਹੈ। ਕਿਸੇ ਵੀ 'mini petrol pump' ਦੀ ਪੇਸ਼ਕਸ਼ ਨੂੰ petrolpumpdealerchayan.in ਦੇ ਇਸ਼ਤਿਹਾਰਾਂ ਨਾਲ ਮਿਲਾ ਕੇ ਵੇਖੋ। ਤੇਲ ਕੰਪਨੀਆਂ ਕਹਿੰਦੀਆਂ ਹਨ ਕਿ ਕੋਈ agent ਉਮੀਦਵਾਰਾਂ ਤੋਂ ਪੈਸੇ ਨਹੀਂ ਮੰਗ ਸਕਦਾ।",
    },

    "reading-the-advertisement": {
      q: "petrol pump dealership ਦਾ ਇਸ਼ਤਿਹਾਰ ਕਿਵੇਂ ਪੜ੍ਹਿਆ ਜਾਵੇ?",
      a: "ਹਰ ਥਾਂ ਦਾ ਇਸ਼ਤਿਹਾਰ ਅਖ਼ਬਾਰਾਂ ਵਿੱਚ ਆਉਂਦਾ ਹੈ, ਅਤੇ ਪੂਰਾ ਵੇਰਵਾ petrolpumpdealerchayan.in 'ਤੇ ਹੁੰਦਾ ਹੈ: ਥਾਂ, ਜ਼ਿਲ੍ਹਾ, ਸੂਬਾ ਅਤੇ ਵਰਗ। ਇਸ਼ਤਿਹਾਰ ਵਿੱਚ ਥਾਂ ਦੀ ਕਿਸਮ, ਜ਼ਮੀਨ ਦਾ ਘੱਟੋ-ਘੱਟ ਨਾਪ, ਜੋ ਪੈਸਾ ਤੁਹਾਨੂੰ ਜੁਟਾਉਣਾ ਹੈ, dealer ਦੀ ਚੋਣ ਦਾ ਤਰੀਕਾ ਅਤੇ ਆਖ਼ਰੀ ਤਾਰੀਖ਼ ਵੀ ਦਿੱਤੀ ਹੁੰਦੀ ਹੈ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "draw-or-bidding": {
      q: "dealer ਕਿਵੇਂ ਚੁਣਿਆ ਜਾਂਦਾ ਹੈ: draw ਨਾਲ ਜਾਂ ਬੋਲੀ ਲਗਾ ਕੇ?",
      a: "ਇਹ ਥਾਂ ਦੀ ਕਿਸਮ ਦੇ ਹਿਸਾਬ ਨਾਲ ਹੁੰਦਾ ਹੈ। dealer ਦੀ ਆਪਣੀ ਮਲਕੀਅਤ ਵਾਲੀਆਂ ਅਤੇ Corpus Fund ਵਾਲੀਆਂ ਥਾਵਾਂ ਦੀ ਚੋਣ computerised draw ਨਾਲ ਹੁੰਦੀ ਹੈ; ਕੰਪਨੀ ਦੀ ਮਲਕੀਅਤ ਵਾਲੀਆਂ ਬਾਕੀ ਥਾਵਾਂ ਦੀ ਬੋਲੀ ਲਗਾ ਕੇ, ਅਤੇ ਬਰਾਬਰੀ ਹੋਣ 'ਤੇ ਫ਼ੈਸਲਾ draw ਨਾਲ ਹੁੰਦਾ ਹੈ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    interview: {
      q: "ਕੀ petrol pump dealership ਲਈ interview ਹੁੰਦਾ ਹੈ?",
      a: "ਜੂਨ 2023 ਦਾ brochure ਕਹਿੰਦਾ ਹੈ ਕਿ ਚੋਣ ਮੁੱਖ ਤੌਰ 'ਤੇ ਯੋਗ ਬਿਨੈਕਾਰਾਂ ਵਿੱਚ draw ਜਾਂ ਬੋਲੀ ਲਗਾ ਕੇ ਹੁੰਦੀ ਹੈ। ਚੋਣ ਤੋਂ ਬਾਅਦ ਜਾਂਚਾਂ ਹੁੰਦੀਆਂ ਹਨ: ਜ਼ਮੀਨ ਦੀ ਜਾਂਚ-ਪਰਖ ਅਤੇ ਤੁਹਾਡੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ field verification (FVC), ਜਿਸ ਵਿੱਚ ਅਸਲੀ ਕਾਗ਼ਜ਼ ਦਿਖਾਉਣੇ ਪੈਂਦੇ ਹਨ।",
    },
    "draw-result": {
      q: "draw ਦਾ ਨਤੀਜਾ ਕਿੱਥੇ ਛਪਦਾ ਹੈ?",
      a: "ਹਰ ਥਾਂ ਦੇ ਯੋਗ ਬਿਨੈਕਾਰਾਂ ਦੀ ਸੂਚੀ petrolpumpdealerchayan.in 'ਤੇ ਪਾਈ ਜਾਂਦੀ ਹੈ। draw ਅਤੇ ਬੋਲੀਆਂ ਖੋਲ੍ਹਣ ਦਾ ਕੰਮ online ਹੁੰਦਾ ਹੈ, ਜਿੱਥੋਂ ਤੱਕ ਹੋ ਸਕੇ District Collector ਜਾਂ District Magistrate ਦੇ ਦਫ਼ਤਰ ਵਿੱਚ। draw ਤੋਂ ਬਾਅਦ portal 'ਤੇ ਉਸ ਥਾਂ ਦਾ status “Results of draw declared” ਹੋ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਉਸ ਦੀ List Of Applicants ਵਿੱਚ ਚੁਣੇ ਗਏ ਬਿਨੈਕਾਰ ਨੂੰ “Selected” ਦਿਖਾਇਆ ਜਾਂਦਾ ਹੈ; ਚੁਣੇ ਗਏ ਬਿਨੈਕਾਰ ਨੂੰ SMS ਜਾਂ email ਰਾਹੀਂ ਵੀ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ। ਸੁਨੇਹੇ ਸਿਰਫ਼ ਉਸ mobile number ਅਤੇ email 'ਤੇ ਜਾਂਦੇ ਹਨ ਜੋ register ਕਰਨ ਵੇਲੇ ਵਰਤੇ ਗਏ ਸਨ।",
    },
    "letter-of-intent": {
      q: "Letter of Intent (LOI) ਕੀ ਹੁੰਦਾ ਹੈ?",
      a: "ਇਹ ਉਹ ਚਿੱਠੀ ਹੈ ਜੋ ਤੇਲ ਕੰਪਨੀ ਜ਼ਮੀਨ ਅਤੇ ਦਸਤਾਵੇਜ਼ਾਂ ਦੀ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਚੁਣੇ ਗਏ ਉਮੀਦਵਾਰ ਨੂੰ ਜਾਰੀ ਕਰਦੀ ਹੈ, ਅਤੇ ਨਤੀਜੇ ਤੋਂ 30 ਦਿਨ ਤੋਂ ਪਹਿਲਾਂ ਨਹੀਂ। ਇਹ ਤਦ ਹੀ ਜਾਰੀ ਹੁੰਦੀ ਹੈ ਜਦੋਂ ਅਰਜ਼ੀ ਸਹੀ ਪਾਈ ਜਾਵੇ ਅਤੇ ਚੋਣ ਬਾਰੇ ਕੋਈ ਸ਼ਿਕਾਇਤ ਜਾਂ ਅਦਾਲਤੀ ਮਾਮਲਾ ਬਾਕੀ ਨਾ ਹੋਵੇ। ਸਰੋਤ: ਜੂਨ 2023 ਦਾ ਚੋਣ brochure।",
    },
    "after-the-loi": {
      q: "LOI ਤੋਂ ਬਾਅਦ, pump ਸ਼ੁਰੂ ਹੋਣ ਦੇ ਦਿਨ ਤੱਕ ਕੀ ਹੁੰਦਾ ਹੈ?",
      a: "LOI ਮਿਲਣ 'ਤੇ ਜ਼ਮੀਨ ਮੁਹੱਈਆ ਕਰਵਾਉਣੀ ਹੁੰਦੀ ਹੈ: Group 1 ਲਈ 2 ਮਹੀਨਿਆਂ ਦੇ ਅੰਦਰ ਅਤੇ Group 2 ਲਈ 4 ਮਹੀਨਿਆਂ ਦੇ ਅੰਦਰ। ਤੇਲ ਕੰਪਨੀ layouts ਅਤੇ ਮਨਜ਼ੂਰੀਆਂ ਲਈ ਅਰਜ਼ੀਆਂ ਤਿਆਰ ਕਰਦੀ ਹੈ, ਅਤੇ pump ਬਣਦਾ ਹੈ। pump ਚਾਲੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਕੰਪਨੀ ਦਸਤਖ਼ਤ ਕੀਤੇ dealership ਸਮਝੌਤੇ ਦੇ ਨਾਲ letter of appointment ਜਾਰੀ ਕਰਦੀ ਹੈ।",
    },
    "how-long": {
      q: "ਅਰਜ਼ੀ ਤੋਂ ਲੈ ਕੇ pump ਸ਼ੁਰੂ ਹੋਣ ਤੱਕ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ?",
      a: "brochure ਹਰ ਪੜਾਅ ਲਈ ਹੱਦਾਂ ਦੱਸਦਾ ਹੈ, ਕੋਈ ਇੱਕ ਕੁੱਲ ਸਮਾਂ ਨਹੀਂ: ਦਸਤਾਵੇਜ਼ upload ਕਰਨ ਲਈ 10 ਦਿਨ (ਅਤੇ reminder ਤੋਂ ਬਾਅਦ 10 ਹੋਰ), ਹਰ ਜਾਂਚ ਤੋਂ ਪਹਿਲਾਂ 10 ਦਿਨ ਦਾ notice, ਅਤੇ LOI ਨਤੀਜੇ ਤੋਂ 30 ਦਿਨ ਤੋਂ ਪਹਿਲਾਂ ਨਹੀਂ। ਉਸ ਤੋਂ ਬਾਅਦ ਮਨਜ਼ੂਰੀਆਂ ਅਤੇ ਉਸਾਰੀ ਹੁੰਦੀ ਹੈ, ਜਿਨ੍ਹਾਂ ਦਾ ਕੋਈ ਤੈਅ ਕੁੱਲ ਸਮਾਂ ਨਹੀਂ।",
    },
    "pay-an-agent": {
      q: "ਕੀ dealership ਲੈਣ ਲਈ ਕਿਸੇ agent ਨੂੰ ਪੈਸੇ ਦੇਣੇ ਚਾਹੀਦੇ ਹਨ?",
      a: "ਨਹੀਂ। ਤੇਲ ਕੰਪਨੀਆਂ ਕਹਿੰਦੀਆਂ ਹਨ ਕਿ ਉਨ੍ਹਾਂ ਨੇ dealers ਚੁਣਨ ਲਈ ਕੋਈ agency ਜਾਂ ਵਿਅਕਤੀ ਨਹੀਂ ਰੱਖਿਆ, ਅਤੇ ਕੋਈ ਵੀ ਉਮੀਦਵਾਰਾਂ ਤੋਂ ਪੈਸੇ ਨਹੀਂ ਮੰਗ ਸਕਦਾ। ਫ਼ੀਸ ਅਤੇ deposit ਸਿਰਫ਼ petrolpumpdealerchayan.in 'ਤੇ ਹੀ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ। ਜੇ ਕੋਈ ਤੁਹਾਡੇ ਤੋਂ ਪੈਸੇ ਮੰਗੇ, ਤਾਂ ਤੇਲ ਕੰਪਨੀ ਜਾਂ ਪੁਲਿਸ ਨੂੰ ਦੱਸੋ।",
    },
  },

  /** The link under each answer. */
  readMore: "ਪੂਰਾ ਜਵਾਬ ਪੜ੍ਹੋ",
  /** Beside that link when the full answer exists only in English. */
  inEnglish: "(ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ)",

  /* The Kavach Shuruaat block, at the top and at the end of the page. */
  funnel: {
    kicker: "Kavach Shuruaat · Dealer Kavach app ਵਿੱਚ",
    topTitle: "ਆਪਣੇ plot ਜਾਂ ਆਪਣੇ ਮਾਮਲੇ ਬਾਰੇ ਕੋਈ ਸਵਾਲ ਹੈ?",
    topText: "Kavach Shuruaat ਵਿੱਚ ਪੁੱਛੋ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ, ਕਿਸੇ ਵੀ ਵੇਲੇ।",
    endTitle: "ਤੁਹਾਡਾ ਸਵਾਲ ਇੱਥੇ ਨਹੀਂ ਹੈ?",
    endText:
      "Kavach Shuruaat ਵਿੱਚ ਪੁੱਛੋ। ਇਹ ਅਧਿਕਾਰਤ ਨਿਯਮਾਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਜਵਾਬ ਦਿੰਦੀ ਹੈ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ, ਕਿਸੇ ਵੀ ਵੇਲੇ, ਹਰ ਮਹੀਨੇ {newPumpPrice} + GST ਵਿੱਚ। ਇਹ ਨਿਯਮ ਸਮਝਾਉਂਦੀ ਹੈ; ਕੌਣ dealer ਬਣੇਗਾ, ਇਹ ਤੇਲ ਕੰਪਨੀ ਤੈਅ ਕਰਦੀ ਹੈ।",
    button: "Kavach Shuruaat ਵਿੱਚ ਆਪਣਾ ਸਵਾਲ ਪੁੱਛੋ",
    about: "Kavach Shuruaat ਕੀ ਹੈ",
    phoneLine: "computer 'ਤੇ ਹੋ? ਆਪਣੇ phone 'ਤੇ mdgservices.in/pa/new-pump ਖੋਲ੍ਹੋ, ਜਾਂ phone ਦੇ app store ਵਿੱਚ “Dealer Kavach” ਲੱਭੋ।",
  },

  /** The line at the foot of the page, as on the Petrol pump guide. */
  disclaimer:
    "ਇਹ ਪੰਨਾ ਜਨਤਕ ਦਸਤਾਵੇਜ਼ਾਂ ਤੋਂ ਆਮ ਜਾਣਕਾਰੀ ਹੈ, ਕਾਨੂੰਨੀ, tax ਜਾਂ ਪੈਸੇ ਦੀ ਸਲਾਹ ਨਹੀਂ। ਨਿਯਮ, ਫ਼ੀਸਾਂ ਅਤੇ guidelines ਬਦਲਦੇ ਰਹਿੰਦੇ ਹਨ ਅਤੇ ਤੇਲ ਕੰਪਨੀ ਅਤੇ ਸੂਬੇ ਮੁਤਾਬਕ ਵੱਖ-ਵੱਖ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਕੋਈ ਕਦਮ ਚੁੱਕਣ ਤੋਂ ਪਹਿਲਾਂ ਤੇਲ ਕੰਪਨੀ ਜਾਂ ਸਬੰਧਤ authority ਤੋਂ ਪੁਸ਼ਟੀ ਕਰ ਲਓ। MDG Services Dealer Kavach app ਬਣਾਉਂਦੀ ਹੈ ਅਤੇ dealerships ਜਾਂ licences ਨਾ ਵੇਚਦੀ ਹੈ, ਨਾ ਵੰਡਦੀ ਹੈ, ਨਾ ਹੀ ਉਨ੍ਹਾਂ ਦਾ ਇੰਤਜ਼ਾਮ ਕਰਦੀ ਹੈ।",
  disclaimerLink: "ਇਨ੍ਹਾਂ ਪੰਨਿਆਂ ਬਾਰੇ, ਅਤੇ ਅਸੀਂ ਗੱਲਾਂ ਕਿਵੇਂ ਜਾਂਚਦੇ ਹਾਂ",
};
