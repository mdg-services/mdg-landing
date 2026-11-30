import { p, steps, table, ul } from "../doc";
import type { shipping as EN } from "../en/shipping";

/* /gu/shipping. A translation of the English page. The English text is the
   binding one, and the page says so through docs.bindingNotice. */
export const shipping: typeof EN = {
  pageTitle: "મોકલવા અને પહોંચાડવા અંગે · MDG Services",
  metaDescription:
    "Dealer's Kavach અને Khata Kavach internet પર મળતા software છે. કંઈ મોકલવાનું નથી અને પહોંચાડવાની કોઈ ફી નથી. તમારો outlet ગોઠવાઈ જાય ત્યારે તમે તેનો ઉપયોગ શરૂ કરી શકો છો.",
  eyebrow: "મોકલવા અને પહોંચાડવા અંગે",
  eyebrowDeva: undefined,
  heading: "મોકલવા જેવું કંઈ નથી. ઉપયોગ internet પર શરૂ થાય છે.",
  intro:
    "Dealer's Kavach અને Khata Kavach internet પર મળતા software છે. હાથમાં આવે તેવી કોઈ વસ્તુ નથી, કોઈ courier નથી અને પહોંચાડવાની કોઈ ફી નથી.",
  updated: "23 ઑક્ટોબર 2026",
  legal: true,
  sections: [
    {
      id: "access",
      heading: "ઉપયોગ કેવી રીતે શરૂ થાય છે",
      blocks: [
        table(
          ["App", "તમને ક્યારે ઉપયોગ મળે છે", "પહોંચાડવાની ફી"],
          [
            [
              "Dealer's Kavach",
              "વ્યવસ્થા લેખિતમાં નક્કી થયાના સાત દિવસમાં તમારો outlet ગોઠવી આપવામાં આવે છે.",
              "કોઈ નહીં",
            ],
            [
              "Khata Kavach",
              "તરત જ: Khata Kavach Pump app માં લગભગ એક મિનિટમાં તમારો pump ગોઠવો, પછી WhatsApp પર તમારા transporter ઉમેરો.",
              "કોઈ નહીં",
            ],
          ],
        ),
      ],
    },
    {
      id: "steps",
      heading: "શું થાય છે",
      blocks: [
        steps([
          ["તમે નોંધણી કરો છો", "હિન્દી કે અંગ્રેજીમાં, આ website પર અથવા app માં, તમારા outlet ની નોંધણી કરો."],
          [
            "અમે ગોઠવી આપીએ છીએ",
            "Dealer's Kavach માટે અમે તમારો outlet ગોઠવીએ છીએ, અને પછીનો outlet શરૂ કરતાં પહેલાં તેની તપાસ કરીએ છીએ. Khata Kavach માટે અમારે કંઈ ગોઠવવાનું નથી.",
          ],
          [
            "તમે વાપરવાનું શરૂ કરો છો",
            "તમારા ફોન પર અથવા browser માં login કરો. જો તમને પહેલો મહિનો માફક ન આવે, તો તે મહિનાના પૈસા તમને પાછા મળે છે.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "જાણવા જેવું",
      blocks: [
        ul([
          "ભારતમાં ગમે ત્યાં, જ્યાં internet મળતું હોય.",
          "પહોંચાડવાની, courier ની કે સંભાળવાની કોઈ ફી નથી. એકમાત્ર ફી [કિંમત](route:/pricing) પાના પર આપેલી subscription ની કિંમત છે.",
          "જો અમે કહ્યું હતું ત્યારે તમારો ઉપયોગ શરૂ ન થયો હોય, તો [{tollFree}]({tollFreeHref}) પર ફોન કરો અથવા [{email}](mailto:{email}) પર લખો, અને અમે તેનો ઉકેલ લાવીશું.",
        ]),
        p(
          "[ફરિયાદનું પાનું](route:/grievance) ખોલીને ફરિયાદ નોંધાવી શકાય છે. રદ કરવા અને refund અંગે [Refund અને રદ કરવા અંગેની નીતિ](route:/refund-policy)માં જણાવ્યું છે.",
        ),
      ],
    },
  ],
};
