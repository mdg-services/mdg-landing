import { cards, facts, p, type DocPage } from "../doc";

/* /contact. Every way to reach the company, the registered office, and where
   a complaint or a billing question goes. The phone number is the toll-free
   line the home page already prints (lib/tollFree.ts), the hours are the ones
   the call card prints, and the email is the one every page prints
   (BRAND.companyEmail, the same as the footer's). No new number is introduced here.
   TODO-OWNER: if you want a named Grievance Officer on this page (some
   platforms expect one), add the name and designation to the last section. */
export const contactUs: DocPage = {
  pageTitle: "సంప్రదించండి · MDG Services",
  metaDescription:
    "Toll-free నంబరుకు call చేయండి, మాకు రాయండి లేదా మీ నంబరు ఇవ్వండి. మేము తిరిగి call చేస్తాం. MDG Services అనేది Gurugram, Haryana లోని VRUOOM PRIVATE LIMITED నిర్వహించే brand.",
  eyebrow: "సంప్రదించండి",
  eyebrowDeva: "సంప్రదించండి",
  heading: "నేరుగా మా team తో మాట్లాడండి.",
  intro:
    "మాకు call చేయండి, రాయండి లేదా మీ నంబరు ఇవ్వండి. మేము తిరిగి call చేస్తాం. మా team లో ఒకరు హిందీ లేదా ఇంగ్లీషులో జవాబిస్తారు.",
  updated: "23 అక్టోబర్ 2026",
  legal: false,
  sections: [
    {
      id: "ways",
      heading: "మమ్మల్ని సంప్రదించే మార్గాలు",
      blocks: [
        cards([
          {
            kicker: "Toll-free నంబరుకు call చేయండి",
            title: "{tollFree}",
            body: "{hours} అందుబాటులో ఉంటాం. Call ఉచితం.",
            link: { label: "ఇప్పుడే call చేయండి", href: "{tollFreeHref}" },
          },
          {
            kicker: "మాకు రాయండి",
            title: "{email}",
            body: "ప్రశ్నలు, billing, payments లేదా రాతపూర్వకంగా ఉండాలనుకున్న విషయాలకు మాకు రాయండి. Payment గురించి అయితే మీ రసీదులోని reference ఇవ్వండి.",
            link: { label: "Email పంపండి", href: "mailto:{email}" },
          },
          {
            kicker: "మేమే తిరిగి call చేయాలా?",
            title: "మీ నంబరు ఇవ్వండి",
            body: "మీ పేరు, mobile number ఇవ్వండి. {hours} లో మా team లో ఒకరు గంటలోపు తిరిగి call చేస్తారు.",
            link: { label: "తిరిగి call చేయమని అడగండి", href: "home:contact" },
          },
        ]),
      ],
    },
    {
      id: "office",
      heading: "నమోదైన కార్యాలయం",
      blocks: [
        facts([
          ["కంపెనీ", "{legalName}"],
          ["CIN", "{cin}"],
          ["Brand", "MDG Services, {site} లో"],
          ["చిరునామా", "{office}"],
          ["Phone", "[{tollFree}]({tollFreeHref}), toll-free"],
          ["సమయం", "{hours}"],
          ["Email", "[{email}](mailto:{email})"],
        ]),
        p(
          "మా సేవ online లో, phone ద్వారా అందుతుంది. పని సమయం తర్వాత వచ్చినది మరుసటి రోజు ఉదయం మొదట చూస్తాం.",
        ),
      ],
    },
    {
      id: "grievance",
      heading: "ఏదైనా సమస్య వచ్చిందా?",
      blocks: [
        p(
          "మా సేవ, app, billing, సిబ్బంది లేదా మీ data మేము చూసుకునే తీరు మీకు సరిగా అనిపించకపోతే [ఫిర్యాదు పేజీలో](route:/grievance) చెప్పండి. వెంటనే ఫిర్యాదు నంబరు వస్తుంది. మా team లో ఒకరు విషయం చూసి జవాబిస్తారు.",
        ),
      ],
    },
  ],
};
