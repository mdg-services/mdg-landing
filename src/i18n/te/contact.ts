export const contact = {
  eyebrow: "సంప్రదించండి",
  /** The second line is navy, so the headline is two keys: the accent can
      then land on a different part of the sentence in Hindi. */
  headingLead: "మాతో మాట్లాడటానికి సులువైన మార్గం",
  headingAccent: "Phone చేయడం.",
  intro:
    "మా team లో ఒకరు phone తీస్తారు. మీ భాషలో మాట్లాడి, మేము సహాయం చేయగలమో లేదో సూటిగా చెబుతారు.",

  /* ── the toll-free card ── */
  tollFree: "ఉచిత call",
  /** The Devanagari gloss printed beside "Toll free" on the card. The card
      is bilingual whichever language the page is in. */
  tollFreeDeva: "ఉచితం",
  /** When the line is open. A sentence, not a constant, which is why it
      lives here and not in content.ts. */
  hours: "ప్రతిరోజూ ఉదయం 9 నుంచి రాత్రి 9 వరకు",
  /** The same opening hours, mid-sentence. Its own string rather than
      `hours.toLowerCase()`, because lower case does not exist in
      Devanagari and the call would quietly do nothing. */
  hoursLower: "ప్రతిరోజూ ఉదయం 9 నుంచి రాత్రి 9 వరకు",
  tapToCall: "Call చేయడానికి నొక్కండి",

  /* ── "Prefer a callback?" ── */
  appEyebrow: "మొదలుపెడదామా?",
  appHeading: "App తీసుకోండి. అందులోనే register చేయండి.",
  appNote: "Dealer Kavach app App Store, Google Play లో ఉచితం. App లోనే మీ mobile number తో register చేయండి. ఇక్కడ ఏమీ నింపాల్సిన పని లేదు.",

  /* ── the form ── */
  privacy: "మీ నంబరు ఎవరికీ ఇవ్వం.",
  submitting: "పంపుతున్నాం…",

  /** The API answers in English and both of its messages are generic, so a
      failed send shows this instead of whatever the server said. */
  errorGeneric: "ఏదో సమస్య వచ్చింది. మళ్లీ ప్రయత్నించండి.",
  /** The failure note ends on a link to the number, so it is stored as the
      three pieces around that link. */
  errorCallLink: "లేదా ఇప్పుడే call చేయండి",
  /** The dark card that used to be the toll-free number, set enormous. */
  callHeading: "ఇప్పుడే మాతో మాట్లాడండి",
  errorEnd: ".",

  /* ── after a successful send ── */
  success: {
    badge: "అందింది",
    heading: "ధన్యవాదాలు. త్వరలో మిమ్మల్ని సంప్రదిస్తాం.",
    /** Same three-part shape as the failure note: the sentence wraps a link. */
    bodyLead: "మా team లో ఒకరు సాధారణంగా గంటలోపు call చేస్తారు. అంతవరకు ఆగలేరా?",
    callLink: "నేరుగా మాకు call చేయండి",
    bodyEnd: ".",
  },
};
