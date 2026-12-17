import { p, steps, table, ul } from "../doc";
import type { shipping as EN } from "../en/shipping";

/* /ml/shipping. A translation of the English page; the English text is the binding one (docs.bindingNotice). */
export const shipping: typeof EN = {
  pageTitle: "Shipping-ഉം delivery-യും · MDG Services",
  metaDescription:
    "Dealer's Kavach, Khata Kavach എന്നിവ online software ആണ്. ഒന്നും അയയ്ക്കുന്നില്ല, delivery fee ഇല്ല. നിങ്ങളുടെ outlet ഒരുക്കിക്കഴിയുമ്പോൾ ഉപയോഗം തുടങ്ങും.",
  eyebrow: "Shipping-ഉം delivery-യും",
  eyebrowDeva: undefined,
  heading: "അയയ്ക്കാൻ ഒന്നുമില്ല. ഉപയോഗം online ആയി തുടങ്ങും.",
  intro:
    "Dealer's Kavach, Khata Kavach എന്നിവ online software ആണ്. കൈയിൽ കിട്ടുന്ന ഉൽപ്പന്നമില്ല, courier ഇല്ല, delivery fee ഇല്ല.",
  updated: "23 ഒക്ടോബർ 2026",
  legal: true,
  sections: [
    {
      id: "access",
      heading: "ഉപയോഗം എങ്ങനെ തുടങ്ങും",
      blocks: [
        table(
          ["App", "ഉപയോഗം എപ്പോൾ ലഭിക്കും", "Delivery fee"],
          [
            [
              "Dealer's Kavach",
              "ധാരണ രേഖാമൂലം സമ്മതിച്ച് ഏഴ് ദിവസത്തിനകം നിങ്ങളുടെ outlet ഒരുക്കും.",
              "ഇല്ല",
            ],
            [
              "Khata Kavach",
              "ഉടൻ തന്നെ: Khata Kavach Pump app ഉപയോഗിച്ച് ഏകദേശം ഒരു മിനിറ്റിൽ നിങ്ങളുടെ pump ഒരുക്കുക, തുടർന്ന് WhatsApp വഴി transporter-മാരെ ചേർക്കുക.",
              "ഇല്ല",
            ],
          ],
        ),
      ],
    },
    {
      id: "steps",
      heading: "എന്താണ് നടക്കുന്നത്",
      blocks: [
        steps([
          ["നിങ്ങൾ sign up ചെയ്യുന്നു", "ഈ website-ലോ app-ലോ നിങ്ങളുടെ outlet register ചെയ്യുക, ഹിന്ദിയിലോ ഇംഗ്ലീഷിലോ."],
          [
            "ഞങ്ങൾ ഒരുക്കുന്നു",
            "Dealer's Kavach-ന് ഞങ്ങൾ നിങ്ങളുടെ outlet ഒരുക്കുകയും, അടുത്തത് തുടങ്ങുംമുമ്പ് അത് പരിശോധിക്കുകയും ചെയ്യും. Khata Kavach ഒരുക്കാൻ ഞങ്ങളുടെ സഹായം വേണ്ട.",
          ],
          [
            "നിങ്ങൾ ഉപയോഗിച്ചു തുടങ്ങുന്നു",
            "phone-ലോ web browser-ലോ sign in ചെയ്യുക. ആദ്യ മാസം നിങ്ങൾക്ക് യോജിച്ചില്ലെങ്കിൽ ആ മാസത്തെ payment തിരികെ ലഭിക്കും.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "അറിയേണ്ട കാര്യങ്ങൾ",
      blocks: [
        ul([
          "internet connection ഉള്ള ഇന്ത്യയിലെ എവിടെയും ഉപയോഗിക്കാം.",
          "delivery, courier, handling എന്നിവയ്ക്ക് ഒരു fee-യും ഇല്ല. [വില](route:/pricing) page-ൽ കാണുന്ന subscription വില മാത്രമാണ് ഈടാക്കുന്നത്.",
          "ഞങ്ങൾ പറഞ്ഞ സമയത്ത് ഉപയോഗം തുടങ്ങിയില്ലെങ്കിൽ [{tollFree}]({tollFreeHref}) എന്ന number-ൽ വിളിക്കുക, അല്ലെങ്കിൽ [{email}](mailto:{email}) എന്ന വിലാസത്തിൽ എഴുതുക; ഞങ്ങൾ അത് പരിഹരിക്കും.",
        ]),
        p(
          "പരാതി [പരാതി page](route:/grievance) വഴി അറിയിക്കാം. റദ്ദാക്കലിനെയും പണം തിരികെ നൽകുന്നതിനെയും കുറിച്ചുള്ള വിവരങ്ങൾക്ക് [പണം തിരികെ നൽകൽ, റദ്ദാക്കൽ നയം](route:/refund-policy) കാണുക.",
        ),
      ],
    },
  ],
};
