/* The home page's film section: the two films on /film/short and /film, for a
   visitor who came to the site on their own rather than from a WhatsApp invite.
   Outcomes only. The films themselves are in Hindi in both languages.

   `{min}` and `{chapters}` are filled in from src/film/films.json, so a re-cut
   film never leaves an old running time on the home page. */
export const films = {
  sectionAria: "ನಮ್ಮ films",
  eyebrow: "film ನೋಡಿ",
  heading: "ನಿಮ್ಮ pump ಗೆ Dealer's Kavach ಏನು ಮಾಡುತ್ತದೆ ನೋಡಿ.",
  intro: "ಹಿಂದಿಯಲ್ಲಿ ಎರಡು films, ಹಿಂದಿ subtitles ಜೊತೆ. ಯಾವ phone ನಲ್ಲಾದರೂ ನೋಡಬಹುದು, app ಬೇಕಿಲ್ಲ.",
  short: {
    title: "40 ಸೆಕೆಂಡುಗಳಲ್ಲಿ",
    note: "ಒಂದು ಕಿರು ನೋಟ",
  },
  full: {
    title: "ಪೂರ್ಣ film",
    note: "{min} ನಿಮಿಷ, {chapters} ಭಾಗಗಳು",
  },
};
