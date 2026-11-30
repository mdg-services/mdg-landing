import { cards, p, steps, table, ul } from "../doc";
import type { pricing as EN } from "../en/pricing";

/* /pa/pricing. A translation of the English page. The figures are filled from
   the same place as the English page ({standard}, {gstPercent}, ...), never typed here. */
export const pricing: typeof EN = {
  pageTitle: "ਕੀਮਤ · MDG Services",
  metaDescription:
    "Dealer's Kavach ਦੀ ਕੀਮਤ ਮਹੀਨੇ ਦੇ {standard} ਅਤੇ ਉੱਪਰੋਂ {gstPercent} GST ਹੈ, ਅਤੇ ਤਸੱਲੀ ਨਾ ਹੋਵੇ ਤਾਂ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਵਾਪਸ। ਕੀਮਤਾਂ ਰੁਪਏ ਵਿੱਚ ਹਨ, ਅਤੇ payment Razorpay ਰਾਹੀਂ online UPI, card, netbanking ਜਾਂ wallet ਨਾਲ ਹੁੰਦਾ ਹੈ।",
  eyebrow: "ਕੀਮਤ",
  eyebrowDeva: undefined,
  heading: "ਮਹੀਨੇ ਦੀ ਸਿੱਧੀ ਕੀਮਤ, ਰੁਪਏ ਵਿੱਚ।",
  intro:
    "Dealer's Kavach ਮਹੀਨੇ ਦੇ ਹਿਸਾਬ ਨਾਲ ਚੱਲਣ ਵਾਲਾ subscription ਹੈ, ਅਤੇ ਜੇ ਤੁਹਾਡਾ ਪਹਿਲਾ ਮਹੀਨਾ ਤੁਹਾਨੂੰ ਰਾਸ ਨਾ ਆਵੇ, ਤਾਂ ਉਸ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਤੁਹਾਨੂੰ ਵਾਪਸ ਮਿਲਦੇ ਹਨ। ਕੀਮਤਾਂ ਭਾਰਤੀ ਰੁਪਏ ਵਿੱਚ ਹਨ, ਉੱਪਰੋਂ GST ਜੁੜਦਾ ਹੈ, ਅਤੇ ਜੋ ਅਸੀਂ ਤੈਅ ਕਰਦੇ ਹਾਂ ਉਹ ਤੁਹਾਡੇ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਲਿਖ ਲਿਆ ਜਾਂਦਾ ਹੈ।",
  updated: "26 ਨਵੰਬਰ 2026",
  legal: true,
  sections: [
    {
      id: "plans",
      heading: "Plans",
      blocks: [
        cards([
          {
            kicker: "Dealer's Kavach",
            title: "Standard ਸੇਵਾਵਾਂ",
            price: "{standard}",
            priceNote: "ਮਹੀਨੇ ਦੇ, ਅਤੇ ਉੱਪਰੋਂ {gstPercent} GST (ਕੁੱਲ {standardTotal})",
            body: "ਇੱਕ outlet ਲਈ ਨੌਂ standard ਸੇਵਾਵਾਂ। ਪਹਿਲੇ ਮਹੀਨੇ ਤੋਂ ਤਸੱਲੀ ਨਹੀਂ? ਉਸ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਤੁਹਾਨੂੰ ਵਾਪਸ ਮਿਲਦੇ ਹਨ।",
            items: [
              "SDMS, MDG ਅਤੇ inspection compliance",
              "ਦਸਤਾਵੇਜ਼ਾਂ ਅਤੇ renewal ਦੇ reminders",
              "Automation, web portal ਅਤੇ XTRA campaign support",
              "DOD ਅਤੇ stock ਸਮੇਂ ਸਿਰ",
              "Prepare Pro Manager",
            ],
          },
          {
            kicker: "Dealer's Kavach",
            title: "ਸਭ ਕੁਝ, premium ਸੇਵਾਵਾਂ ਸਮੇਤ",
            price: "ਲਗਭਗ {everythingAround}",
            priceNote: "ਮਹੀਨੇ ਦੇ, ਉੱਪਰੋਂ GST, ਕੰਮ ਮੁਤਾਬਕ ਤੈਅ",
            body: "Standard ਸੇਵਾਵਾਂ ਅਤੇ ਚਾਰ premium ਸੇਵਾਵਾਂ। ਤੁਹਾਡੇ outlet ਦੀ ਸਹੀ ਰਕਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਲਿਖਤੀ ਤੌਰ 'ਤੇ ਤੈਅ ਹੁੰਦੀ ਹੈ।",
            items: ["ਸੁਰੱਖਿਆ ਲਈ ਤੁਰੰਤ ਜਵਾਬ", "Digital payment ਦਾ ਮਿਲਾਨ", "ਖਾਤੇ ਦਾ support", "Cyber ਸੁਰੱਖਿਆ"],
          },
          {
            kicker: "Khata Kavach",
            title: "ਨਵਾਂ ਹੋਣ ਤੱਕ ਮੁਫ਼ਤ",
            price: "₹0",
            priceNote: "ਮਹੀਨੇ ਦੇ, ਜਦੋਂ ਤੱਕ Khata Kavach ਨਵਾਂ ਹੈ",
            body: "App ਤੋਂ sign up ਕਰੋ ਅਤੇ ਬਿਨਾਂ ਕਿਸੇ ਫ਼ੀਸ ਦੇ ਵਰਤੋ। ਜੇ ਇਹ ਕਦੇ ਬਦਲਿਆ, ਤਾਂ ਕੋਈ ਵੀ ਪੈਸਾ ਲਏ ਜਾਣ ਤੋਂ ਕਾਫ਼ੀ ਪਹਿਲਾਂ ਅਸੀਂ ਤੁਹਾਨੂੰ ਦੱਸ ਦੇਵਾਂਗੇ।",
            link: { label: "Khata Kavach ਬਾਰੇ", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      // Kavach Shuruaat (ADR 0058). Its own section so the page can drop it when the product is switched off;
      // the price comes from NEW_PUMP in data/content.ts, never typed here.
      id: "new-pump",
      heading: "Kavach Shuruaat, pump ਖੋਲ੍ਹਣ ਦੀ ਤਿਆਰੀ ਕਰ ਰਹੇ ਲੋਕਾਂ ਲਈ",
      blocks: [
        cards([
          {
            kicker: "Dealer Kavach app ਵਿੱਚ",
            title: "Kavach Shuruaat",
            price: "{newPumpPrice}",
            priceNote: "ਮਹੀਨੇ ਦੇ, ਅਤੇ ਉੱਪਰੋਂ {newPumpGstPercent} GST (ਕੁੱਲ {newPumpTotal})",
            body: "Petrol pump ਖੋਲ੍ਹਣ ਅਤੇ ਚਲਾਉਣ ਬਾਰੇ ਤੁਹਾਡੇ ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ, ਅਧਿਕਾਰਤ ਨਿਯਮਾਂ ਦੀਆਂ ਕਿਤਾਬਾਂ ਤੋਂ। WhatsApp ਜਾਂ SMS 'ਤੇ ਭੇਜੇ link ਤੋਂ autopay ਨਾਲ payment; ਪਹਿਲਾ payment ਹੁੰਦੇ ਹੀ ਇਹ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ।",
            items: [
              "ਜਦੋਂ ਚਾਹੋ ਰੱਦ ਕਰੋ; ਜਿਸ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਦਿੱਤੇ ਜਾ ਚੁੱਕੇ ਹਨ, ਉਸ ਦੇ ਅੰਤ ਤੱਕ ਵਰਤੋਂ ਚੱਲਦੀ ਹੈ",
              "ਸ਼ੁਰੂ ਹੋ ਚੁੱਕੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਮੋੜੇ ਨਹੀਂ ਜਾਂਦੇ (ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਵਾਪਸ ਕਰਨ ਦਾ ਵਾਅਦਾ ਸਿਰਫ਼ Dealer's Kavach ਲਈ ਹੈ)",
              "ਤੁਹਾਡਾ pump ਖੁੱਲ੍ਹਣ ਅਤੇ Dealer's Kavach 'ਤੇ ਆਉਣ 'ਤੇ ਇਹ ਆਪਣੇ-ਆਪ ਬੰਦ ਹੋ ਜਾਂਦਾ ਹੈ",
              "ਆਮ ਜਾਣਕਾਰੀ, ਕਾਨੂੰਨੀ ਸਲਾਹ ਨਹੀਂ; ਇਸ ਨਾਲ dealership ਨਹੀਂ ਮਿਲਦੀ",
            ],
            link: { label: "Kavach Shuruaat ਬਾਰੇ", href: "route:/new-pump" },
          },
        ]),
      ],
    },
    {
      id: "example",
      heading: "ਮਹੀਨੇ ਦਾ ਖ਼ਰਚਾ",
      blocks: [
        p("ਇੱਕ outlet ਦੀਆਂ standard ਸੇਵਾਵਾਂ ਲਈ:"),
        table(
          ["ਇੱਕ outlet ਲਈ, ਇੱਕ ਮਹੀਨੇ ਵਿੱਚ", "ਰਕਮ"],
          [
            ["Dealer's Kavach, standard ਸੇਵਾਵਾਂ", "{standard}"],
            ["{gstPercent} ਦੀ ਦਰ ਨਾਲ GST", "{gst}"],
            ["**ਤੁਹਾਨੂੰ ਦੇਣਾ ਹੈ**", "**{standardTotal}**"],
          ],
        ),
        p(
          "ਪਹਿਲੇ ਮਹੀਨੇ ਲਈ ਤੁਹਾਨੂੰ {standardTotal} ਦੇਣੇ ਪੈਂਦੇ ਹਨ। ਜੇ ਤੁਹਾਨੂੰ ਉਸ ਤੋਂ ਤਸੱਲੀ ਨਹੀਂ ਹੈ, ਕਿਸੇ ਵੀ ਕਾਰਨ ਕਰਕੇ, ਤਾਂ ਉਸ ਮਹੀਨੇ ਦੇ ਅੰਤ ਤੱਕ ਸਾਨੂੰ ਦੱਸੋ ਅਤੇ ਅਸੀਂ ਪੂਰੇ {standardTotal} ਮੋੜ ਦੇਵਾਂਗੇ। ਇਹ ਹਰ dealer ਲਈ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ, ਅਤੇ ਸਿਰਫ਼ ਪਹਿਲੇ ਮਹੀਨੇ ਲਈ ਹੈ।",
        ),
      ],
    },
    {
      id: "pay",
      heading: "Payment ਕਿਵੇਂ ਕਰਨਾ ਹੈ",
      blocks: [
        steps([
          [
            "ਤੁਹਾਨੂੰ payment link ਮਿਲਦਾ ਹੈ",
            "ਇਹ SMS, email ਜਾਂ WhatsApp 'ਤੇ ਆਉਂਦਾ ਹੈ, ਰਕਮ ਅਤੇ ਇਹ ਕਿਸ ਲਈ ਹੈ, ਇਸ ਦੇ ਨਾਲ। Web browser ਵਿੱਚ ਆਪਣੇ ਖਾਤੇ ਤੋਂ ਵੀ payment ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।",
          ],
          [
            "ਆਪਣੀ ਪਸੰਦ ਦੇ ਤਰੀਕੇ ਨਾਲ payment ਕਰੋ",
            "Razorpay ਦੇ ਸੁਰੱਖਿਅਤ ਪੰਨੇ 'ਤੇ UPI, debit ਜਾਂ credit card, netbanking ਜਾਂ wallet ਨਾਲ। ਅਸੀਂ ਤੁਹਾਡਾ card number, UPI PIN ਜਾਂ ਬੈਂਕ login ਨਾ ਕਦੇ ਵੇਖਦੇ ਹਾਂ ਅਤੇ ਨਾ ਰੱਖਦੇ ਹਾਂ।",
          ],
          [
            "ਤੁਹਾਨੂੰ ਰਸੀਦ ਮਿਲਦੀ ਹੈ",
            "Razorpay ਸਾਨੂੰ payment ਦੀ ਪੁਸ਼ਟੀ ਕਰਦਾ ਹੈ, ਅਤੇ ਤੁਹਾਨੂੰ ਪੁਸ਼ਟੀ ਅਤੇ ਉਸ ਰਕਮ ਦਾ GST invoice ਮਿਲਦਾ ਹੈ।",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "ਇਹ ਵੀ ਜਾਣ ਲਓ",
      blocks: [
        ul([
          "ਸਾਰੀਆਂ ਕੀਮਤਾਂ ਭਾਰਤੀ ਰੁਪਏ (INR) ਵਿੱਚ ਹਨ। {gstPercent} ਦੀ ਦਰ ਨਾਲ GST ਉੱਪਰੋਂ ਜੁੜਦਾ ਹੈ।",
          "Dealer's Kavach ਦੇ ਪਹਿਲੇ ਮਹੀਨੇ ਤੋਂ ਕਿਸੇ ਵੀ ਕਾਰਨ ਕਰਕੇ ਤਸੱਲੀ ਨਹੀਂ? ਉਸ ਦੇ ਅੰਤ ਤੱਕ ਸਾਨੂੰ ਦੱਸੋ ਅਤੇ ਅਸੀਂ ਉਸ ਮਹੀਨੇ ਦਾ ਪੂਰਾ payment, GST ਸਮੇਤ, ਮੋੜ ਦੇਵਾਂਗੇ। ਹਰ dealer ਲਈ ਇੱਕ ਵਾਰ, ਸਿਰਫ਼ ਪਹਿਲਾ ਮਹੀਨਾ।",
          "ਕੀਮਤ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਲਿਖ ਲਈ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਜੋ ਤੈਅ ਹੋਇਆ ਹੈ, ਉਸ ਦੇ ਵਿਚਕਾਰ ਨਹੀਂ ਵਧਦੀ। ਕੋਈ ਅਚਾਨਕ ਫ਼ੀਸ ਨਹੀਂ।",
          "ਕਿਸੇ ਵੀ ਸਮੇਂ ਰੱਦ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। Kavach Shuruaat ਵਿੱਚ ਪਹਿਲੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਵਾਪਸ ਕਰਨ ਦਾ ਵਾਅਦਾ ਨਹੀਂ ਹੈ, ਅਤੇ ਸ਼ੁਰੂ ਹੋ ਚੁੱਕੇ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਮੋੜੇ ਨਹੀਂ ਜਾਂਦੇ। ਹਰ refund request ਸਾਡੀ team ਸੰਭਾਲਦੀ ਹੈ; ਵੇਖੋ [Refund ਅਤੇ ਰੱਦ ਕਰਨ ਦੀ ਨੀਤੀ](route:/refund-policy)।",
          "Subscription online ਮਿਲਣ ਵਾਲੇ software ਲਈ ਹੈ। ਭੇਜਣ ਲਈ ਕੁਝ ਨਹੀਂ ਹੈ; ਵੇਖੋ [Shipping ਅਤੇ delivery](route:/shipping)।",
          "ਸਾਡੇ [ਨਿਯਮ ਅਤੇ ਸ਼ਰਤਾਂ](route:/terms) ਹਰ subscription 'ਤੇ ਲਾਗੂ ਹੁੰਦੇ ਹਨ।",
        ]),
      ],
    },
  ],
};
