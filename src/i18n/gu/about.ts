import { cards, facts, note, p } from "../doc";
import type { about as EN } from "../en/about";

/* /gu/about. A translation of the English page. */
export const about: typeof EN = {
  pageTitle: "અમારા વિશે · MDG Services",
  metaDescription:
    "MDG Services, VRUOOM PRIVATE LIMITED ની brand છે, જે ગુરુગ્રામ, ભારતની એક કંપની છે. અમે petrol pump dealer માટે Dealer's Kavach અને transporter ને ઉધાર તેલ આપતા pump માટે Khata Kavach બનાવીએ છીએ.",
  eyebrow: "અમારા વિશે",
  eyebrowDeva: undefined,
  heading: "ભારતના petrol pump ચલાવનારા લોકો માટે software.",
  intro:
    "MDG Services, {legalName} ની brand છે, જે ગુરુગ્રામ, હરિયાણાની એક private limited કંપની છે. અમે હિન્દી અને અંગ્રેજીમાં બે app બનાવીએ છીએ: petrol pump dealer માટે Dealer's Kavach, અને પોતાના transporter ને ઉધાર તેલ આપતા pump માટે Khata Kavach.",
  updated: "23 ઑક્ટોબર 2026",
  legal: false,
  sections: [
    {
      id: "company",
      heading: "કંપની",
      blocks: [
        p("આ બધું જાહેર record માં છે અને તમે તે તપાસી શકો છો."),
        facts([
          ["નોંધાયેલું નામ", "{legalName}"],
          ["CIN", "{cin}"],
          ["સ્થાપના", "13 ઑક્ટોબર 2021"],
          ["Registrar", "RoC Delhi"],
          ["નોંધાયેલી ઑફિસ", "{office}"],
          ["Brand", "MDG Services, {site} પર"],
          ["Email", "[{email}](mailto:{email})"],
          ["ફોન", "[{tollFree}]({tollFreeHref}), toll-free, {hours}"],
        ]),
      ],
    },
    {
      id: "apps",
      heading: "અમે શું બનાવીએ છીએ",
      blocks: [
        cards([
          {
            kicker: "petrol pump dealer માટે",
            title: "Dealer's Kavach",
            body: "તેલ કંપની અને સત્તાવાળાઓ માટે dealer ને જે filing, renewal, inspection અને રોજના report કરવાના હોય છે, તે બધું સમયસર એક app માં સચવાય છે, અને કંઈ મદદ જોઈએ ત્યારે ફોન કરવા માટે એક માણસ હોય છે.",
            link: { label: "કિંમત જુઓ", href: "route:/pricing" },
          },
          {
            kicker: "ઉધાર તેલ આપતા pump માટે",
            title: "Khata Kavach",
            body: "pump અને તેના transporter માટે એક સહિયારો ચોપડો. બંને પક્ષ દરેક fill જુએ છે, અને નંબર વાળાં bill pump બનાવે છે. તે ફક્ત record રાખે છે: તે ક્યારેય ઉછીના પૈસા આપતી નથી, અને પૈસા રાખતી કે મોકલતી નથી.",
            link: { label: "Khata Kavach વિશે", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "independent",
      heading: "તેલ કંપનીઓથી સ્વતંત્ર",
      blocks: [
        note(
          "MDG Services IndianOil, BPCL કે HPCL નો ભાગ નથી, અને તેમાંથી કોઈ અમને સમર્થન આપતું નથી. તેમનાં નામ આ website પર ફક્ત એ જણાવવા માટે વપરાય છે કે અમે કયા dealer ને સેવા આપીએ છીએ.",
        ),
      ],
    },
    {
      id: "reach",
      heading: "અમારી સાથે વાત કરો",
      blocks: [
        p(
          "ફોન એક માણસ ઉપાડે છે, હિન્દી કે અંગ્રેજીમાં. વિગતો [અમારો સંપર્ક](route:/contact) પાના પર છે, અને ફરિયાદ [ફરિયાદનું પાનું](route:/grievance) ખોલીને નોંધાવી શકાય છે.",
        ),
      ],
    },
  ],
};
