import { p, steps, table, ul } from "../doc";
import type { shipping as EN } from "../en/shipping";

/* /pa/shipping. A translation of the English page. The English text is the
   binding one, and the page says so through docs.bindingNotice. */
export const shipping: typeof EN = {
  pageTitle: "Shipping ਅਤੇ delivery · MDG Services",
  metaDescription:
    "Dealer's Kavach ਅਤੇ Khata Kavach online software ਹਨ। ਕੁਝ ਵੀ ਭੇਜਿਆ ਨਹੀਂ ਜਾਂਦਾ ਅਤੇ ਕੋਈ delivery ਫ਼ੀਸ ਨਹੀਂ ਹੈ। ਤੁਹਾਡਾ outlet set up ਹੁੰਦੇ ਹੀ ਵਰਤੋਂ ਸ਼ੁਰੂ ਹੋ ਜਾਂਦੀ ਹੈ।",
  eyebrow: "Shipping ਅਤੇ delivery",
  eyebrowDeva: undefined,
  heading: "ਭੇਜਣ ਲਈ ਕੁਝ ਨਹੀਂ। ਵਰਤੋਂ online ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।",
  intro:
    "Dealer's Kavach ਅਤੇ Khata Kavach online software ਹਨ। ਕੋਈ ਸਮਾਨ ਨਹੀਂ, ਕੋਈ courier ਨਹੀਂ ਅਤੇ ਕੋਈ delivery ਫ਼ੀਸ ਨਹੀਂ।",
  updated: "23 ਅਕਤੂਬਰ 2026",
  legal: true,
  sections: [
    {
      id: "access",
      heading: "ਵਰਤੋਂ ਕਿਵੇਂ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ",
      blocks: [
        table(
          ["App", "ਵਰਤੋਂ ਕਦੋਂ ਮਿਲਦੀ ਹੈ", "Delivery ਫ਼ੀਸ"],
          [
            [
              "Dealer's Kavach",
              "ਇੰਤਜ਼ਾਮ ਲਿਖਤੀ ਤੌਰ 'ਤੇ ਤੈਅ ਹੋਣ ਤੋਂ ਸੱਤ ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਤੁਹਾਡਾ outlet set up ਕਰ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ।",
              "ਕੋਈ ਨਹੀਂ",
            ],
            [
              "Khata Kavach",
              "ਉਸੇ ਵੇਲੇ: Khata Kavach Pump app ਵਿੱਚ ਲਗਭਗ ਇੱਕ ਮਿੰਟ ਵਿੱਚ ਆਪਣਾ pump set up ਕਰੋ, ਫਿਰ WhatsApp 'ਤੇ ਆਪਣੇ transporters ਜੋੜੋ।",
              "ਕੋਈ ਨਹੀਂ",
            ],
          ],
        ),
      ],
    },
    {
      id: "steps",
      heading: "ਕੀ ਹੁੰਦਾ ਹੈ",
      blocks: [
        steps([
          ["Sign up ਕਰੋ", "ਆਪਣਾ outlet ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ, ਇਸ website 'ਤੇ ਜਾਂ app ਵਿੱਚ register ਕਰੋ।"],
          [
            "ਅਸੀਂ set up ਕਰਦੇ ਹਾਂ",
            "Dealer's Kavach ਲਈ ਅਸੀਂ ਤੁਹਾਡਾ outlet set up ਕਰਦੇ ਹਾਂ ਅਤੇ ਅਗਲਾ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਉਸ ਦੀ ਜਾਂਚ ਕਰਦੇ ਹਾਂ। Khata Kavach ਲਈ ਸਾਡੇ ਵੱਲੋਂ ਕਿਸੇ set-up ਦੀ ਲੋੜ ਨਹੀਂ।",
          ],
          [
            "ਵਰਤਣਾ ਸ਼ੁਰੂ ਕਰੋ",
            "ਆਪਣੇ phone 'ਤੇ ਜਾਂ web browser ਵਿੱਚ sign in ਕਰੋ। ਜੇ ਤੁਹਾਡਾ ਪਹਿਲਾ ਮਹੀਨਾ ਤੁਹਾਨੂੰ ਰਾਸ ਨਾ ਆਵੇ, ਤਾਂ ਉਸ ਮਹੀਨੇ ਦੇ ਪੈਸੇ ਤੁਹਾਨੂੰ ਵਾਪਸ ਮਿਲਦੇ ਹਨ।",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "ਇਹ ਵੀ ਜਾਣ ਲਓ",
      blocks: [
        ul([
          "ਭਾਰਤ ਵਿੱਚ ਕਿਤੇ ਵੀ, ਜਿੱਥੇ internet connection ਹੋਵੇ।",
          "ਕੋਈ delivery, courier ਜਾਂ handling ਫ਼ੀਸ ਨਹੀਂ। ਇੱਕੋ-ਇੱਕ ਫ਼ੀਸ [ਕੀਮਤ](route:/pricing) ਪੰਨੇ 'ਤੇ ਦਿੱਤੀ subscription ਦੀ ਕੀਮਤ ਹੈ।",
          "ਜੇ ਤੁਹਾਡੀ ਵਰਤੋਂ ਉਦੋਂ ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਈ ਜਦੋਂ ਅਸੀਂ ਕਿਹਾ ਸੀ, ਤਾਂ [{tollFree}]({tollFreeHref}) 'ਤੇ call ਕਰੋ ਜਾਂ [{email}](mailto:{email}) 'ਤੇ ਲਿਖੋ, ਅਤੇ ਅਸੀਂ ਇਸ ਨੂੰ ਠੀਕ ਕਰ ਦੇਵਾਂਗੇ।",
        ]),
        p(
          "[ਸ਼ਿਕਾਇਤ ਪੰਨੇ](route:/grievance) 'ਤੇ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ। ਰੱਦ ਕਰਨ ਅਤੇ refund ਬਾਰੇ [Refund ਅਤੇ ਰੱਦ ਕਰਨ ਦੀ ਨੀਤੀ](route:/refund-policy) ਵਿੱਚ ਦੱਸਿਆ ਗਿਆ ਹੈ।",
        ),
      ],
    },
  ],
};
