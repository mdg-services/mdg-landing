import type { shuruaat as EN } from "../en/shuruaat";

/* Kavach Shuruaat blocks (see the English file for the rules). No sentence
   promises a dealership, a licence or an approval, and none uses a verb that
   marks the reader's gender. */
export const shuruaat: typeof EN = {
  ad: "ਇਸ਼ਤਿਹਾਰ",

  strip: {
    text: "ਇਸ ਬਾਰੇ ਕੋਈ ਸਵਾਲ ਹੈ? Dealer Kavach app ਦੇ Kavach Shuruaat ਵਿੱਚ ਪੁੱਛੋ।",
    link: "ਆਪਣਾ ਸਵਾਲ ਪੁੱਛੋ",
  },

  box: {
    title: "ਨਵਾਂ petrol pump ਖੋਲ੍ਹਣ ਦੀ ਯੋਜਨਾ ਹੈ, ਜਾਂ ਕਿਸੇ ਜਾਣਕਾਰ ਦੀ?",
    text: "Dealer Kavach app ਵਿੱਚ Kavach Shuruaat, petrol pump ਖੋਲ੍ਹਣ ਬਾਰੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਅਧਿਕਾਰਤ ਨਿਯਮਾਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਦਿੰਦੀ ਹੈ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ, ਹਰ ਮਹੀਨੇ {newPumpPrice} + GST ਵਿੱਚ। ਇਹ ਨਿਯਮ ਸਮਝਾਉਂਦੀ ਹੈ; ਕੌਣ dealer ਬਣੇਗਾ, ਇਹ ਤੇਲ ਕੰਪਨੀ ਤੈਅ ਕਰਦੀ ਹੈ।",
    link: "Kavach Shuruaat ਵਿੱਚ ਪੁੱਛੋ",
  },

  line: {
    text: "ਨਵਾਂ petrol pump ਖੋਲ੍ਹਣ ਦੀ ਯੋਜਨਾ ਹੈ?",
    link: "ਆਪਣੇ ਸਵਾਲ Kavach Shuruaat ਵਿੱਚ ਪੁੱਛੋ",
  },

  card: {
    kicker: "petrol pump ਦੀ ਯੋਜਨਾ ਵਾਲੇ ਹਰ ਕਿਸੇ ਲਈ",
    title: "petrol pump ਖੋਲ੍ਹਣ ਬਾਰੇ ਸਵਾਲ ਹਨ? Kavach Shuruaat ਵਿੱਚ ਪੁੱਛੋ।",
    text: "ਜ਼ਮੀਨ, highway 'ਤੇ ਦੂਰੀਆਂ, licence, dealer ਦੀ ਚੋਣ, pump ਦੀ ਉਸਾਰੀ: Dealer Kavach app ਵਿੱਚ Kavach Shuruaat ਅਧਿਕਾਰਤ ਨਿਯਮਾਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਵਿੱਚੋਂ ਜਵਾਬ ਦਿੰਦੀ ਹੈ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ। ਹਰ ਮਹੀਨੇ {newPumpPrice} + GST। ਇਸ ਨਾਲ ਕਿਸੇ ਨੂੰ dealership ਨਹੀਂ ਮਿਲਦੀ; dealers ਤੇਲ ਕੰਪਨੀ ਚੁਣਦੀ ਹੈ।",
    link: "Kavach Shuruaat ਵਿੱਚ ਪੁੱਛੋ",
    more: "ਇਹ ਕੀ ਹੈ ਅਤੇ ਇਸ ਦਾ ਖ਼ਰਚ",
  },

  llms: {
    questionsTitle: "petrol pump ਖੋਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ ਲੋਕ ਕੀ ਪੁੱਛਦੇ ਹਨ",
    questionsText:
      "ਭਾਰਤ ਵਿੱਚ petrol pump ਖੋਲ੍ਹਣ ਬਾਰੇ ਲਗਭਗ 30 ਛੋਟੇ ਜਵਾਬ (ਕੌਣ ਅਰਜ਼ੀ ਦੇ ਸਕਦਾ ਹੈ, ਜ਼ਮੀਨ ਅਤੇ ਥਾਂ, ਪੈਸਾ ਅਤੇ ਦਸਤਾਵੇਜ਼, licence ਅਤੇ ਮਨਜ਼ੂਰੀਆਂ, ਚੋਣ ਅਤੇ ਉਸ ਤੋਂ ਬਾਅਦ), ਹਰ ਜਵਾਬ ਦੇ ਨਾਲ ਉਸ guide ਪੰਨੇ ਦਾ link ਜਿੱਥੇ ਪੂਰਾ ਜਵਾਬ ਹੈ। ਇਸ ਤੋਂ ਅੱਗੇ ਕੁਝ ਵੀ ਪੁੱਛਣਾ ਹੋਵੇ ਤਾਂ Kavach Shuruaat ਵਿੱਚ ਪੁੱਛੋ।",
  },
};
