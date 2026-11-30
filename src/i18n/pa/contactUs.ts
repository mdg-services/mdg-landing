import { cards, facts, p } from "../doc";
import type { contactUs as EN } from "../en/contactUs";

/* /pa/contact. The toll-free number, the hours and the e-mail address are the same as on the home page. */
export const contactUs: typeof EN = {
  pageTitle: "ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ · MDG Services",
  metaDescription:
    "Toll-free call ਕਰੋ, ਸਾਨੂੰ ਲਿਖੋ, ਜਾਂ ਆਪਣਾ number ਛੱਡੋ ਅਤੇ ਅਸੀਂ ਤੁਹਾਨੂੰ call back ਕਰਾਂਗੇ। MDG Services, ਗੁਰੂਗ੍ਰਾਮ, ਹਰਿਆਣਾ ਦੀ ਕੰਪਨੀ VRUOOM PRIVATE LIMITED ਦਾ brand ਹੈ।",
  eyebrow: "ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
  eyebrowDeva: undefined,
  heading: "ਕਿਸੇ ਇਨਸਾਨ ਨਾਲ ਗੱਲ ਕਰੋ।",
  intro:
    "ਸਾਨੂੰ call ਕਰੋ, ਲਿਖੋ, ਜਾਂ ਇੱਕ number ਛੱਡ ਦਿਓ ਅਤੇ ਅਸੀਂ ਤੁਹਾਨੂੰ call back ਕਰਾਂਗੇ। ਇੱਕ ਅਸਲੀ ਇਨਸਾਨ ਜਵਾਬ ਦਿੰਦਾ ਹੈ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ।",
  updated: "23 ਅਕਤੂਬਰ 2026",
  legal: false,
  sections: [
    {
      id: "ways",
      heading: "ਸਾਡੇ ਤੱਕ ਪਹੁੰਚਣ ਦੇ ਤਰੀਕੇ",
      blocks: [
        cards([
          {
            kicker: "Call ਕਰੋ, toll-free",
            title: "{tollFree}",
            body: "ਸਾਡੀ line {hours} ਖੁੱਲ੍ਹੀ ਹੈ। Call ਮੁਫ਼ਤ ਹੈ।",
            link: { label: "ਹੁਣੇ call ਕਰੋ", href: "{tollFreeHref}" },
          },
          {
            kicker: "ਸਾਨੂੰ ਲਿਖੋ",
            title: "{email}",
            body: "ਸਵਾਲਾਂ, billing ਅਤੇ payments ਲਈ, ਅਤੇ ਕਿਸੇ ਵੀ ਅਜਿਹੀ ਗੱਲ ਲਈ ਜੋ ਤੁਸੀਂ ਲਿਖਤੀ ਤੌਰ 'ਤੇ ਰੱਖਣਾ ਚਾਹੋ। Payment ਲਈ, ਆਪਣੀ ਰਸੀਦ ਵਿੱਚ ਦਿੱਤਾ reference ਨਾਲ ਲਿਖੋ।",
            link: { label: "Email ਭੇਜੋ", href: "mailto:{email}" },
          },
          {
            kicker: "Call back ਚਾਹੀਦੀ ਹੈ?",
            title: "ਆਪਣਾ number ਛੱਡੋ",
            body: "ਆਪਣਾ ਨਾਮ ਅਤੇ mobile number ਦਿਓ, ਅਤੇ ਸਾਡੀ team ਇੱਕ ਘੰਟੇ ਦੇ ਅੰਦਰ call back ਕਰਦੀ ਹੈ, {hours}।",
            link: { label: "Call back ਮੰਗੋ", href: "home:contact" },
          },
        ]),
      ],
    },
    {
      id: "office",
      heading: "Registered ਦਫ਼ਤਰ",
      blocks: [
        facts([
          ["ਕੰਪਨੀ", "{legalName}"],
          ["CIN", "{cin}"],
          ["Brand", "MDG Services, {site} 'ਤੇ"],
          ["ਪਤਾ", "{office}"],
          ["Phone", "[{tollFree}]({tollFreeHref}), toll-free"],
          ["ਸਮਾਂ", "{hours}"],
          ["Email", "[{email}](mailto:{email})"],
        ]),
        p(
          "ਸਾਡੀ ਸੇਵਾ online ਅਤੇ phone ਰਾਹੀਂ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਕੰਮ ਦੇ ਸਮੇਂ ਤੋਂ ਬਾਅਦ ਜੋ ਵੀ ਆਉਂਦਾ ਹੈ, ਉਹ ਅਗਲੀ ਸਵੇਰ ਸਭ ਤੋਂ ਪਹਿਲਾਂ ਸੰਭਾਲਿਆ ਜਾਂਦਾ ਹੈ।",
        ),
      ],
    },
    {
      id: "grievance",
      heading: "ਕੁਝ ਗੜਬੜ ਹੋ ਗਈ?",
      blocks: [
        p(
          "ਜੇ ਤੁਹਾਨੂੰ ਸਾਡੀ ਸੇਵਾ, app, ਸਾਡੀ billing, ਸਾਡੇ staff ਜਾਂ ਤੁਹਾਡੇ data ਨੂੰ ਸਾਡੇ ਸੰਭਾਲਣ ਦੇ ਤਰੀਕੇ ਤੋਂ ਤਸੱਲੀ ਨਹੀਂ ਹੈ, ਤਾਂ [ਸ਼ਿਕਾਇਤ ਪੰਨੇ](route:/grievance) 'ਤੇ ਦਰਜ ਕਰੋ। ਤੁਹਾਨੂੰ ਉਸੇ ਵੇਲੇ ਇੱਕ ਸ਼ਿਕਾਇਤ number ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਸਾਡੀ team ਵਿੱਚੋਂ ਕੋਈ ਇਨਸਾਨ ਇਸ ਨੂੰ ਵੇਖ ਕੇ ਜਵਾਬ ਦਿੰਦਾ ਹੈ।",
        ),
      ],
    },
  ],
};
