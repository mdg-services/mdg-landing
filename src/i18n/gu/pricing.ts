import { cards, p, steps, table, ul } from "../doc";
import type { pricing as EN } from "../en/pricing";

/* /gu/pricing. The figures are the same as on the English page; both come from
   PRICING (data/content.ts). The English text is the binding one. */
export const pricing: typeof EN = {
  pageTitle: "કિંમત · MDG Services",
  metaDescription:
    "Dealer's Kavach ની કિંમત દર મહિને {standard} છે, ઉપરાંત {gstPercent} GST; પહેલા મહિનાથી ખુશ ન હો તો તે મહિનાના પૈસા પાછા. કિંમત રૂપિયામાં, અને Razorpay દ્વારા UPI, card, netbanking કે wallet થી internet પર ભરાય છે.",
  eyebrow: "કિંમત",
  eyebrowDeva: undefined,
  heading: "દર મહિનાની સીધી-સાદી કિંમત, રૂપિયામાં.",
  intro:
    "Dealer's Kavach દર મહિનાની subscription છે, અને જો તમને પહેલો મહિનો માફક ન આવે, તો તે મહિનાના પૈસા તમને પાછા મળે છે. કિંમત ભારતીય રૂપિયામાં છે, GST ઉમેરવામાં આવે છે, અને જે નક્કી થાય તે તમે શરૂ કરો તે પહેલાં લખી લેવામાં આવે છે.",
  updated: "26 નવેમ્બર 2026",
  legal: true,
  sections: [
    {
      id: "plans",
      heading: "Plans",
      blocks: [
        cards([
          {
            kicker: "Dealer's Kavach",
            title: "Standard સેવાઓ",
            price: "{standard}",
            priceNote: "દર મહિને, ઉપરાંત {gstPercent} GST (કુલ {standardTotal})",
            body: "એક outlet માટે નવ standard સેવાઓ. પહેલા મહિનાથી ખુશ નથી? તે મહિનાના પૈસા તમને પાછા મળે છે.",
            items: [
              "SDMS, MDG અને inspection compliance",
              "કાગળો અને renewal ના reminder",
              "Automation, web portal અને XTRA campaign support",
              "DOD અને સમયસર stock",
              "Prepare Pro Manager",
            ],
          },
          {
            kicker: "Dealer's Kavach",
            title: "બધું, premium સેવાઓ સાથે",
            price: "આશરે {everythingAround}",
            priceNote: "દર મહિને, GST અલગથી, કામ મુજબ કિંમત નક્કી થાય છે",
            body: "standard સેવાઓ ઉપરાંત ચાર premium સેવાઓ. તમારા outlet ની રકમ બરાબર કેટલી હશે તે તમે શરૂ કરો તે પહેલાં લેખિતમાં નક્કી થાય છે.",
            items: ["સલામતી માટે તરત મદદ", "Digital payment નો મેળ", "ખાતાંમાં મદદ", "Cyber સુરક્ષા"],
          },
          {
            kicker: "Khata Kavach",
            title: "નવી છે ત્યાં સુધી મફત",
            price: "₹0",
            priceNote: "દર મહિને, જ્યાં સુધી Khata Kavach નવી છે",
            body: "app માંથી નોંધણી કરો અને તેનો ઉપયોગ કોઈ ફી વગર કરો. જો ક્યારેય આ બદલાય, તો કોઈ ફી લેવાય તેના ઘણા સમય પહેલાં અમે તમને જણાવીશું.",
            link: { label: "Khata Kavach વિશે", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      // Kavach Shuruaat (ADR 0058). Its own section so the page can drop it when
      // the owner switches the product off (views/DocPage.tsx); the price comes
      // from NEW_PUMP in data/content.ts, never typed here.
      id: "new-pump",
      heading: "Kavach Shuruaat, pump ખોલવાની યોજના કરતા લોકો માટે",
      blocks: [
        cards([
          {
            kicker: "Dealer Kavach app માં",
            title: "Kavach Shuruaat",
            price: "{newPumpPrice}",
            priceNote: "દર મહિને, ઉપરાંત {newPumpGstPercent} GST (કુલ {newPumpTotal})",
            body: "petrol pump ખોલવા અને ચલાવવા અંગેના તમારા સવાલોના જવાબ, સત્તાવાર નિયમ-પુસ્તકોમાંથી. WhatsApp કે SMS પરની link પરથી autopay થી ભરવાનું હોય છે; પહેલું payment થાય ત્યારે તે શરૂ થાય છે.",
            items: [
              "ગમે ત્યારે રદ કરો; જે મહિનાના પૈસા ભર્યા તેના અંત સુધી તે ચાલે છે",
              "શરૂ થઈ ગયેલા મહિનાના પૈસા પાછા આપવામાં આવતા નથી (પહેલા મહિનાના પૈસા પાછા મળવાનો નિયમ ફક્ત Dealer's Kavach માટે છે)",
              "તમારો pump ખૂલે અને તમે Dealer's Kavach પર જાઓ, ત્યારે તે આપમેળે બંધ થઈ જાય છે",
              "સામાન્ય માર્ગદર્શન, કાયદાકીય સલાહ નથી; તે dealership અપાવતું નથી",
            ],
            link: { label: "Kavach Shuruaat વિશે", href: "route:/new-pump" },
          },
        ]),
      ],
    },
    {
      id: "example",
      heading: "એક મહિનામાં તમે શું ભરો છો",
      blocks: [
        p("એક outlet ની standard સેવાઓ માટે:"),
        table(
          ["એક outlet માટે, એક મહિનામાં", "રકમ"],
          [
            ["Dealer's Kavach, standard સેવાઓ", "{standard}"],
            ["{gstPercent} GST", "{gst}"],
            ["**તમે ભરો છો**", "**{standardTotal}**"],
          ],
        ),
        p(
          "પહેલા મહિના માટે તમે {standardTotal} ભરો છો. જો તમે કોઈ પણ કારણસર તેનાથી ખુશ ન હો, તો તે મહિનાના અંત સુધીમાં અમને જણાવો, અને અમે પૂરા {standardTotal} refund કરીશું. આ દરેક dealer માટે એક જ વાર, ફક્ત પહેલા મહિના માટે છે.",
        ),
      ],
    },
    {
      id: "pay",
      heading: "તમે કેવી રીતે ભરો છો",
      blocks: [
        steps([
          [
            "તમને payment link મળે છે",
            "તે SMS, email કે WhatsApp પર આવે છે, રકમ અને તે શેના માટે છે તે સાથે. તમે તમારા ખાતામાંથી browser માં પણ ભરી શકો છો.",
          ],
          [
            "તમને ફાવે તે રીતે ભરો",
            "Razorpay ના સુરક્ષિત પાના પર UPI, debit card કે credit card, netbanking અથવા wallet થી. તમારો card નંબર, UPI PIN કે બૅંક login અમે ક્યારેય જોતા નથી કે રાખતા નથી.",
          ],
          [
            "પાવતી મેળવો",
            "Razorpay અમને payment ની પુષ્ટિ કરે છે, અને તમને તે રકમની પુષ્ટિ અને GST invoice મળે છે.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "જાણવા જેવું",
      blocks: [
        ul([
          "બધી કિંમતો ભારતીય રૂપિયામાં (INR) છે. ઉપરથી {gstPercent} GST ઉમેરવામાં આવે છે.",
          "Dealer's Kavach ના પહેલા મહિનાથી કોઈ પણ કારણસર ખુશ નથી? તે મહિનાના અંત સુધીમાં અમને જણાવો, અને અમે તે મહિનાના પૈસા GST સહિત પૂરેપૂરા refund કરીશું. દરેક dealer માટે એક જ વાર, ફક્ત પહેલો મહિનો.",
          "કિંમત તમે શરૂ કરો તે પહેલાં લખી લેવામાં આવે છે, અને નક્કી કરેલી મુદતની વચ્ચે વધતી નથી. કોઈ અણધારી ફી નહીં.",
          "તમે ગમે ત્યારે રદ કરી શકો છો. Kavach Shuruaat માં પહેલા મહિનાના પૈસા પાછા મળતા નથી, અને શરૂ થઈ ગયેલા મહિનાના પૈસા પાછા આપવામાં આવતા નથી. દરેક refund request અમારી ટીમ સંભાળે છે; જુઓ [Refund અને રદ કરવા અંગેની નીતિ](route:/refund-policy).",
          "subscription internet પર મળતા software માટે છે. મોકલવા જેવું કંઈ નથી; જુઓ [મોકલવા અને પહોંચાડવા અંગે](route:/shipping).",
          "દરેક subscription ને અમારા [નિયમો અને શરતો](route:/terms) લાગુ પડે છે.",
        ]),
      ],
    },
  ],
};
