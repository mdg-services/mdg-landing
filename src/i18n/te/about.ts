import { cards, facts, note, p, type DocPage } from "../doc";

/* /about. Who the company is, with the facts a reviewer or a customer can
   check on the public record, and what the two apps are. Outcomes only: it
   says what the apps do for a customer, never how the work is done. */
export const about: DocPage = {
  pageTitle: "మా గురించి · MDG Services",
  metaDescription:
    "MDG Services అనేది భారతదేశంలోని Gurugram లో ఉన్న VRUOOM PRIVATE LIMITED నిర్వహించే brand. Petrol pump dealers కోసం Dealer's Kavach, transporters కు credit fuel ఇచ్చే pumps కోసం Khata Kavach తయారు చేస్తాం.",
  eyebrow: "మా గురించి",
  eyebrowDeva: "మా గురించి",
  heading: "భారతదేశంలో petrol pumps నడిపేవారి కోసం software.",
  intro:
    "MDG Services అనేది Gurugram, Haryana లోని private limited కంపెనీ {legalName} నిర్వహించే brand. హిందీ, ఇంగ్లీషులో రెండు apps తయారు చేస్తాం. Petrol pump dealers కోసం Dealer's Kavach, తమ transporters కు credit మీద fuel ఇచ్చే pumps కోసం Khata Kavach.",
  updated: "23 అక్టోబర్ 2026",
  legal: false,
  sections: [
    {
      id: "company",
      heading: "కంపెనీ",
      blocks: [
        p("ఈ వివరాలన్నీ అందరికీ అందుబాటులో ఉన్న పత్రాల్లో ఉన్నాయి. కావాలంటే చూసుకోవచ్చు."),
        facts([
          ["నమోదైన పేరు", "{legalName}"],
          ["CIN", "{cin}"],
          ["కంపెనీ ఏర్పడిన తేదీ", "13 అక్టోబర్ 2021"],
          ["నమోదు కార్యాలయం", "RoC Delhi"],
          ["నమోదైన కార్యాలయం", "{office}"],
          ["Brand", "MDG Services, {site} లో"],
          ["Email", "[{email}](mailto:{email})"],
          ["Phone", "[{tollFree}]({tollFreeHref}), toll-free, {hours}"],
        ]),
      ],
    },
    {
      id: "apps",
      heading: "మేము తయారు చేసేవి",
      blocks: [
        cards([
          {
            kicker: "Petrol pump dealers కోసం",
            title: "Dealer's Kavach",
            body: "Dealer ఆయిల్ కంపెనీకి, అధికారులకు ఇవ్వాల్సిన filings, renewals, inspections, రోజువారీ reports ఒకే app లో గడువులోగా చూసుకుంటాం. సహాయం కావాలంటే మా team కు call చేయవచ్చు.",
            link: { label: "ధరలు చూడండి", href: "route:/pricing" },
          },
          {
            kicker: "Credit మీద fuel ఇచ్చే pumps కోసం",
            title: "Khata Kavach",
            body: "Pump, దాని transporters ఇద్దరికీ ఒకే లెక్కల పుస్తకం. ఒక్కోసారి fuel నింపిన వివరాలు ఇద్దరికీ కనిపిస్తాయి. Pump నంబరు ఉన్న bills తయారు చేస్తుంది. ఇది లెక్కలు మాత్రమే ఉంచుతుంది. అప్పు ఇవ్వదు. డబ్బు దాచదు, తరలించదు.",
            link: { label: "Khata Kavach గురించి", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "independent",
      heading: "ఆయిల్ కంపెనీలతో సంబంధం లేదు",
      blocks: [
        note(
          "MDG Services కు IndianOil, BPCL, HPCL తో సంబంధం లేదు. వాటిలో ఏ కంపెనీ మాకు మద్దతు ఇవ్వదు. ఏ dealers కు సేవ అందిస్తామో చెప్పడానికి మాత్రమే ఈ site లో వాటి పేర్లు వాడాం.",
        ),
      ],
    },
    {
      id: "reach",
      heading: "మాతో మాట్లాడండి",
      blocks: [
        p(
          "మా team లో ఒకరు phone తీసుకుని హిందీ లేదా ఇంగ్లీషులో మాట్లాడతారు. వివరాలు [సంప్రదింపు పేజీలో](route:/contact) ఉన్నాయి. [ఫిర్యాదు పేజీలో](route:/grievance) ఫిర్యాదు చేయవచ్చు.",
        ),
      ],
    },
  ],
};
