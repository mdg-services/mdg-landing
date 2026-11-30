import type { films as EN } from "../en/films";

/* Home page film section. `{min}` and `{chapters}` are filled in from the film data. */
export const films: typeof EN = {
  sectionAria: "எங்கள் film-கள்",
  eyebrow: "Film-ஐப் பாருங்கள்",
  heading: "Dealer's Kavach உங்கள் பங்க்கிற்கு என்ன செய்கிறது என்று பாருங்கள்.",
  intro: "இந்தியில் இரண்டு film, இந்தி subtitles உடன். எந்த phone-இலும் பார்க்கலாம்; app தேவையில்லை.",
  short: {
    title: "40 வினாடிகளில்",
    note: "சுருக்கமான பார்வை",
  },
  full: {
    title: "முழு film",
    note: "{min} நிமிடம், {chapters} chapters",
  },
};
