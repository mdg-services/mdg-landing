import { cards, p, steps, table, ul } from "../doc";
import type { pricing as EN } from "../en/pricing";

/* /ml/pricing. A translation of the English page; the English text is the binding one (docs.bindingNotice).
   Figures come from the same facts as the English page ({standard}, {gst} …), never typed here. */
export const pricing: typeof EN = {
  pageTitle: "വില · MDG Services",
  metaDescription:
    "Dealer's Kavach-ന് പ്രതിമാസം {standard}, കൂടാതെ {gstPercent} GST. ആദ്യ മാസത്തിൽ തൃപ്തിയില്ലെങ്കിൽ ആ മാസത്തെ പണം തിരികെ ലഭിക്കും. വില രൂപയിൽ; Razorpay വഴി UPI, card, netbanking അല്ലെങ്കിൽ wallet ഉപയോഗിച്ച് online ആയി പണം അടയ്ക്കാം.",
  eyebrow: "വില",
  eyebrowDeva: undefined,
  heading: "രൂപയിൽ ലളിതമായ പ്രതിമാസ വില.",
  intro:
    "Dealer's Kavach ഒരു പ്രതിമാസ subscription ആണ്. ആദ്യ മാസം നിങ്ങൾക്ക് യോജിച്ചില്ലെങ്കിൽ ആ മാസത്തെ payment തിരികെ ലഭിക്കും. വില ഇന്ത്യൻ രൂപയിലാണ്, GST ചേർക്കും, സമ്മതിക്കുന്ന കാര്യങ്ങൾ നിങ്ങൾ തുടങ്ങുംമുമ്പ് എഴുതി രേഖപ്പെടുത്തും.",
  updated: "26 നവംബർ 2026",
  legal: true,
  sections: [
    {
      id: "plans",
      heading: "plan-കൾ",
      blocks: [
        cards([
          {
            kicker: "Dealer's Kavach",
            title: "Standard സേവനങ്ങൾ",
            price: "{standard}",
            priceNote: "പ്രതിമാസം, കൂടാതെ {gstPercent} GST (ആകെ {standardTotal})",
            body: "ഒരു outlet-നുള്ള ഒമ്പത് standard സേവനങ്ങൾ. ആദ്യ മാസത്തിൽ തൃപ്തിയില്ലേ? ആ മാസത്തെ payment തിരികെ ലഭിക്കും.",
            items: [
              "SDMS, MDG, inspection compliance",
              "രേഖകളുടെയും പുതുക്കലിന്റെയും ഓർമ്മപ്പെടുത്തലുകൾ",
              "Automation, web portal, XTRA campaign എന്നിവയ്ക്കുള്ള support",
              "DOD, stock സമയനിഷ്ഠ",
              "Prepare Pro Manager",
            ],
          },
          {
            kicker: "Dealer's Kavach",
            title: "Premium സേവനങ്ങൾ ഉൾപ്പെടെ എല്ലാം",
            price: "ഏകദേശം {everythingAround}",
            priceNote: "പ്രതിമാസം, കൂടാതെ GST; ജോലിക്ക് അനുസരിച്ച് വില അറിയിക്കും",
            body: "Standard സേവനങ്ങളും കൂടാതെ നാല് premium സേവനങ്ങളും. നിങ്ങളുടെ outlet-ന്റെ കൃത്യമായ തുക തുടങ്ങുംമുമ്പ് രേഖാമൂലം തീരുമാനിക്കും.",
            items: [
              "സുരക്ഷയ്ക്ക് ഉടനടി പ്രതികരണം",
              "digital payment കണക്ക് ഒത്തുനോക്കൽ",
              "കണക്കുകളിൽ സഹായം",
              "cyber സുരക്ഷ",
            ],
          },
          {
            kicker: "Khata Kavach",
            title: "പുതിയതായിരിക്കുന്നിടത്തോളം സൗജന്യം",
            price: "₹0",
            priceNote: "പ്രതിമാസം, Khata Kavach പുതിയതായിരിക്കുന്നിടത്തോളം",
            body: "app-ൽ നിന്ന് sign up ചെയ്ത് സൗജന്യമായി ഉപയോഗിക്കാം. ഇത് എപ്പോഴെങ്കിലും മാറിയാൽ, എന്തെങ്കിലും ഈടാക്കുന്നതിന് വളരെ മുമ്പ് ഞങ്ങൾ അറിയിക്കും.",
            link: { label: "Khata Kavach-നെക്കുറിച്ച്", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "new-pump",
      heading: "Kavach Shuruaat, pump തുടങ്ങാൻ പദ്ധതിയിടുന്നവർക്കായി",
      blocks: [
        cards([
          {
            kicker: "Dealer Kavach app-ൽ",
            title: "Kavach Shuruaat",
            price: "{newPumpPrice}",
            priceNote: "പ്രതിമാസം, കൂടാതെ {newPumpGstPercent} GST (ആകെ {newPumpTotal})",
            body: "petrol pump തുടങ്ങുന്നതിനെയും നടത്തുന്നതിനെയും കുറിച്ചുള്ള നിങ്ങളുടെ ചോദ്യങ്ങൾക്ക് ഔദ്യോഗിക നിയമപുസ്തകങ്ങളിൽ നിന്നുള്ള ഉത്തരങ്ങൾ. WhatsApp-ലോ SMS-ലോ വരുന്ന link വഴി autopay ആയി പണം അടയ്ക്കാം; ആദ്യ payment നടക്കുമ്പോൾ ഇത് തുടങ്ങും.",
            items: [
              "എപ്പോൾ വേണമെങ്കിലും റദ്ദാക്കാം; പണം അടച്ച മാസത്തിന്റെ അവസാനം വരെ ഉപയോഗം തുടരാം",
              "തുടങ്ങിയ മാസത്തെ പണം തിരികെ നൽകില്ല (ആദ്യ മാസത്തെ പണം തിരികെ നൽകുന്നത് Dealer's Kavach-ന് മാത്രമാണ്)",
              "നിങ്ങളുടെ pump തുറന്ന് Dealer's Kavach-ലേക്ക് മാറുമ്പോൾ ഇത് തനിയെ നിൽക്കും",
              "പൊതുവായ മാർഗനിർദേശം മാത്രം, നിയമോപദേശമല്ല; dealership നേടിത്തരില്ല",
            ],
            link: { label: "Kavach Shuruaat-നെക്കുറിച്ച്", href: "route:/new-pump" },
          },
        ]),
      ],
    },
    {
      id: "example",
      heading: "ഒരു മാസം അടയ്ക്കേണ്ട തുക",
      blocks: [
        p("ഒരു outlet-ന്റെ standard സേവനങ്ങൾക്ക്:"),
        table(
          ["ഒരു outlet, ഒരു മാസം", "തുക"],
          [
            ["Dealer's Kavach, standard സേവനങ്ങൾ", "{standard}"],
            ["{gstPercent} GST", "{gst}"],
            ["**നിങ്ങൾ അടയ്ക്കേണ്ട തുക**", "**{standardTotal}**"],
          ],
        ),
        p(
          "ആദ്യ മാസത്തേക്ക് {standardTotal} ആണ് അടയ്ക്കേണ്ടത്. ഏതെങ്കിലും കാരണത്താൽ തൃപ്തിയില്ലെങ്കിൽ ആ മാസം തീരുംമുമ്പ് ഞങ്ങളെ അറിയിക്കുക; {standardTotal} മുഴുവനും ഞങ്ങൾ തിരികെ നൽകും. ഇത് ഒരു dealer-ന് ഒരു തവണ മാത്രം, ആദ്യ മാസത്തിന് മാത്രം.",
        ),
      ],
    },
    {
      id: "pay",
      heading: "പണം അടയ്ക്കുന്ന വിധം",
      blocks: [
        steps([
          [
            "നിങ്ങൾക്ക് payment link ലഭിക്കും",
            "തുകയും എന്തിനാണെന്നും സഹിതം SMS, email അല്ലെങ്കിൽ WhatsApp വഴി അത് എത്തും. web browser-ൽ നിങ്ങളുടെ account-ൽ നിന്നും പണം അടയ്ക്കാം.",
          ],
          [
            "ഇഷ്ടമുള്ള രീതിയിൽ പണം അടയ്ക്കുക",
            "Razorpay-യുടെ സുരക്ഷിതമായ page-ൽ UPI, debit അല്ലെങ്കിൽ credit card, netbanking, wallet എന്നിവ ഉപയോഗിക്കാം. നിങ്ങളുടെ card number, UPI PIN, bank login എന്നിവ ഞങ്ങൾ കാണുകയോ സൂക്ഷിക്കുകയോ ചെയ്യില്ല.",
          ],
          [
            "നിങ്ങൾക്ക് രസീത് ലഭിക്കും",
            "payment നടന്നതായി Razorpay ഞങ്ങളെ സ്ഥിരീകരിച്ച് അറിയിക്കും; തുകയ്ക്കുള്ള ഒരു സ്ഥിരീകരണവും GST invoice-ഉം നിങ്ങൾക്ക് ലഭിക്കും.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "അറിയേണ്ട കാര്യങ്ങൾ",
      blocks: [
        ul([
          "എല്ലാ വിലകളും ഇന്ത്യൻ രൂപയിലാണ് (INR). അതിനു പുറമെ {gstPercent} GST ചേർക്കും.",
          "Dealer's Kavach-ന്റെ ആദ്യ മാസത്തിൽ ഏതെങ്കിലും കാരണത്താൽ തൃപ്തിയില്ലേ? ആ മാസം തീരുംമുമ്പ് ഞങ്ങളെ അറിയിക്കുക; GST ഉൾപ്പെടെ ആ മാസത്തെ പണം മുഴുവനും ഞങ്ങൾ തിരികെ നൽകും. ഒരു dealer-ന് ഒരു തവണ, ആദ്യ മാസത്തിന് മാത്രം.",
          "വില നിങ്ങൾ തുടങ്ങുംമുമ്പ് എഴുതി രേഖപ്പെടുത്തും; സമ്മതിച്ച കാലയളവിനിടയിൽ അത് കൂട്ടില്ല. അപ്രതീക്ഷിതമായ fee ഒന്നുമില്ല.",
          "എപ്പോൾ വേണമെങ്കിലും റദ്ദാക്കാം. Kavach Shuruaat-ന് ആദ്യ മാസത്തെ പണം തിരികെ നൽകുന്ന വ്യവസ്ഥ ഇല്ല; തുടങ്ങിയ മാസത്തെ പണം തിരികെ നൽകില്ല. പണം തിരികെ നൽകാനുള്ള ഓരോ request-ഉം ഞങ്ങളുടെ team കൈകാര്യം ചെയ്യും; [പണം തിരികെ നൽകൽ, റദ്ദാക്കൽ നയം](route:/refund-policy) കാണുക.",
          "Subscription online ആയി നൽകുന്ന software-നാണ്. അയയ്ക്കാൻ ഒന്നുമില്ല; [Shipping and delivery](route:/shipping) കാണുക.",
          "ഓരോ subscription-നും ഞങ്ങളുടെ [നിബന്ധനകളും വ്യവസ്ഥകളും](route:/terms) ബാധകമാണ്.",
        ]),
      ],
    },
  ],
};
