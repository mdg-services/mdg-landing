import { cards, facts, p } from "../doc";
import type { contactUs as EN } from "../en/contactUs";

/* /gu/contact. A translation of the English page. The phone number, the hours and the
   e-mail address are the ones every page prints; no new number is introduced here. */
export const contactUs: typeof EN = {
  pageTitle: "અમારો સંપર્ક · MDG Services",
  metaDescription:
    "toll-free પર ફોન કરો, અમને લખો, અથવા તમારો નંબર આપો અને અમે તમને પાછો ફોન કરીએ છીએ. MDG Services, VRUOOM PRIVATE LIMITED ની brand છે, ગુરુગ્રામ, હરિયાણા.",
  eyebrow: "અમારો સંપર્ક",
  eyebrowDeva: undefined,
  heading: "માણસ સાથે વાત કરો.",
  intro:
    "અમને ફોન કરો, લખો, અથવા નંબર આપો અને અમે તમને પાછો ફોન કરીશું. સાચો માણસ જવાબ આપે છે, હિન્દી કે અંગ્રેજીમાં.",
  updated: "23 ઑક્ટોબર 2026",
  legal: false,
  sections: [
    {
      id: "ways",
      heading: "અમારો સંપર્ક કરવાની રીતો",
      blocks: [
        cards([
          {
            kicker: "ફોન, toll-free",
            title: "{tollFree}",
            body: "{hours} ચાલુ રહે છે. ફોન મફત છે.",
            link: { label: "હમણાં જ ફોન કરો", href: "{tollFreeHref}" },
          },
          {
            kicker: "અમને લખો",
            title: "{email}",
            body: "સવાલો, bill અને payment માટે, અને જે કંઈ તમે લેખિતમાં રાખવા માગો છો તે માટે. payment માટે, તમારી પાવતીમાંનો reference સાથે લખો.",
            link: { label: "email મોકલો", href: "mailto:{email}" },
          },
          {
            kicker: "પાછો ફોન જોઈએ છે?",
            title: "તમારો નંબર આપો",
            body: "તમારું નામ અને મોબાઇલ નંબર આપો, અને અમારી ટીમમાંથી કોઈ {hours}, એક કલાકમાં પાછો ફોન કરે છે.",
            link: { label: "પાછો ફોન માગો", href: "home:contact" },
          },
        ]),
      ],
    },
    {
      id: "office",
      heading: "નોંધાયેલી ઑફિસ",
      blocks: [
        facts([
          ["કંપની", "{legalName}"],
          ["CIN", "{cin}"],
          ["Brand", "MDG Services, {site} પર"],
          ["સરનામું", "{office}"],
          ["ફોન", "[{tollFree}]({tollFreeHref}), toll-free"],
          ["સમય", "{hours}"],
          ["Email", "[{email}](mailto:{email})"],
        ]),
        p(
          "અમારી સેવા internet પર અને ફોન પર આપવામાં આવે છે. સમય પછી જે કંઈ આવે તે બીજા દિવસે સવારે સૌથી પહેલાં સંભાળી લેવામાં આવે છે.",
        ),
      ],
    },
    {
      id: "grievance",
      heading: "કંઈ ગરબડ થઈ છે?",
      blocks: [
        p(
          "જો તમે અમારી સેવા, app, અમારા bill, અમારા staff કે અમે તમારી માહિતી કેવી રીતે સંભાળીએ છીએ તેનાથી ખુશ ન હો, તો [ફરિયાદનું પાનું](route:/grievance) ખોલીને ફરિયાદ નોંધાવો. તમને તરત ફરિયાદ નંબર મળે છે, અને અમારી ટીમનો એક માણસ તેની તપાસ કરીને જવાબ આપે છે.",
        ),
      ],
    },
  ],
};
