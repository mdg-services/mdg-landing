import type { films as EN } from "../en/films";

/* The home page's film section. The films themselves are in Hindi, with Hindi
   subtitles: the intro says so. `{min}` and `{chapters}` are filled in from
   the film data. */
export const films: typeof EN = {
  sectionAria: "ਸਾਡੀਆਂ films",
  eyebrow: "film ਵੇਖੋ",
  heading: "ਵੇਖੋ, Dealer's Kavach ਤੁਹਾਡੇ pump ਲਈ ਕੀ ਕਰਦਾ ਹੈ।",
  intro: "ਹਿੰਦੀ ਵਿੱਚ ਦੋ films, ਹਿੰਦੀ subtitles ਨਾਲ। ਕਿਸੇ ਵੀ phone 'ਤੇ ਚੱਲਦੀਆਂ ਹਨ, ਕੋਈ app ਨਹੀਂ ਚਾਹੀਦਾ।",
  short: {
    title: "40 ਸਕਿੰਟਾਂ ਵਿੱਚ",
    note: "ਇੱਕ ਝਾਤ",
  },
  full: {
    title: "ਪੂਰੀ film",
    note: "{min} ਮਿੰਟ, {chapters} chapter",
  },
};
