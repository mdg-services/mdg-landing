/* The home page's film section: the two films on /film/short and /film, for a
   visitor who came to the site on their own rather than from a WhatsApp invite.
   Outcomes only. The films themselves are in Hindi in both languages.

   `{min}` and `{chapters}` are filled in from src/film/films.json, so a re-cut
   film never leaves an old running time on the home page. */
export const films = {
  sectionAria: "మా వీడియోలు",
  eyebrow: "వీడియో చూడండి",
  heading: "మీ pump కోసం Dealer's Kavach ఏం చేస్తుందో చూడండి.",
  intro: "రెండు హిందీ వీడియోలు, హిందీ subtitles తో. ఏ phone లోనైనా చూడవచ్చు. App అవసరం లేదు.",
  short: {
    title: "40 సెకన్లలో",
    note: "క్లుప్తంగా చూడండి",
  },
  full: {
    title: "పూర్తి వీడియో",
    note: "{min} నిమిషాలు, {chapters} భాగాలు",
  },
};
