import { cards, facts, note, p } from "../doc";
import type { about as EN } from "../en/about";

/* /pa/about. The company's name, CIN and address stay in Latin letters, as on the company's papers. */
export const about: typeof EN = {
  pageTitle: "ਸਾਡੇ ਬਾਰੇ · MDG Services",
  metaDescription:
    "MDG Services, ਗੁਰੂਗ੍ਰਾਮ, ਭਾਰਤ ਦੀ ਕੰਪਨੀ VRUOOM PRIVATE LIMITED ਦਾ brand ਹੈ। ਅਸੀਂ petrol pump dealers ਲਈ Dealer's Kavach, ਅਤੇ transporters ਨੂੰ ਉਧਾਰ ਤੇਲ ਦੇਣ ਵਾਲੇ pumps ਲਈ Khata Kavach ਬਣਾਉਂਦੇ ਹਾਂ।",
  eyebrow: "ਸਾਡੇ ਬਾਰੇ",
  eyebrowDeva: undefined,
  heading: "ਭਾਰਤ ਦੇ petrol pumps ਚਲਾਉਣ ਵਾਲਿਆਂ ਲਈ software।",
  intro:
    "MDG Services, {legalName} ਦਾ brand ਹੈ, ਜੋ ਗੁਰੂਗ੍ਰਾਮ, ਹਰਿਆਣਾ ਦੀ ਇੱਕ private limited ਕੰਪਨੀ ਹੈ। ਅਸੀਂ ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਦੋ apps ਬਣਾਉਂਦੇ ਹਾਂ: petrol pump dealers ਲਈ Dealer's Kavach, ਅਤੇ ਆਪਣੇ transporters ਨੂੰ ਉਧਾਰ ਤੇਲ ਦੇਣ ਵਾਲੇ pumps ਲਈ Khata Kavach।",
  updated: "23 ਅਕਤੂਬਰ 2026",
  legal: false,
  sections: [
    {
      id: "company",
      heading: "ਕੰਪਨੀ",
      blocks: [
        p("ਇਹ ਸਭ ਜਨਤਕ record ਵਿੱਚ ਹੈ ਅਤੇ ਕੋਈ ਵੀ ਇਸ ਦੀ ਜਾਂਚ ਕਰ ਸਕਦਾ ਹੈ।"),
        facts([
          ["Registered ਨਾਮ", "{legalName}"],
          ["CIN", "{cin}"],
          ["ਸਥਾਪਨਾ", "13 ਅਕਤੂਬਰ 2021"],
          ["Registrar", "RoC ਦਿੱਲੀ"],
          ["Registered ਦਫ਼ਤਰ", "{office}"],
          ["Brand", "MDG Services, {site} 'ਤੇ"],
          ["Email", "[{email}](mailto:{email})"],
          ["Phone", "[{tollFree}]({tollFreeHref}), toll-free, {hours}"],
        ]),
      ],
    },
    {
      id: "apps",
      heading: "ਅਸੀਂ ਕੀ ਬਣਾਉਂਦੇ ਹਾਂ",
      blocks: [
        cards([
          {
            kicker: "Petrol pump dealers ਲਈ",
            title: "Dealer's Kavach",
            body: "Dealer ਨੂੰ ਤੇਲ ਕੰਪਨੀ ਅਤੇ authorities ਨੂੰ ਜੋ filings, renewals, inspections ਅਤੇ ਰੋਜ਼ ਦੀਆਂ reports ਦੇਣੀਆਂ ਪੈਂਦੀਆਂ ਹਨ, ਉਹ ਸਭ ਇੱਕ app ਵਿੱਚ ਸਮੇਂ ਸਿਰ ਰਹਿੰਦੀਆਂ ਹਨ, ਅਤੇ ਜਦੋਂ ਕਿਸੇ ਕੰਮ ਵਿੱਚ ਮਦਦ ਚਾਹੀਦੀ ਹੋਵੇ ਤਾਂ call ਕਰਨ ਲਈ ਇੱਕ ਇਨਸਾਨ ਮਿਲਦਾ ਹੈ।",
            link: { label: "ਕੀਮਤ ਵੇਖੋ", href: "route:/pricing" },
          },
          {
            kicker: "ਉਧਾਰ ਤੇਲ ਦੇਣ ਵਾਲੇ pumps ਲਈ",
            title: "Khata Kavach",
            body: "Pump ਅਤੇ ਉਸ ਦੇ transporters ਲਈ ਇੱਕ ਸਾਂਝਾ ਖਾਤਾ। ਦੋਵੇਂ ਧਿਰਾਂ ਹਰ fill ਵੇਖਦੀਆਂ ਹਨ, ਅਤੇ pump number ਵਾਲੇ bills ਬਣਾਉਂਦਾ ਹੈ। ਇਹ ਸਿਰਫ਼ records ਰੱਖਦਾ ਹੈ: ਇਹ ਕਦੇ ਪੈਸੇ ਉਧਾਰ ਨਹੀਂ ਦਿੰਦਾ, ਅਤੇ ਕਦੇ ਪੈਸੇ ਨਾ ਰੱਖਦਾ ਹੈ ਨਾ ਅੱਗੇ ਭੇਜਦਾ ਹੈ।",
            link: { label: "Khata Kavach ਬਾਰੇ", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "independent",
      heading: "ਤੇਲ ਕੰਪਨੀਆਂ ਤੋਂ ਸੁਤੰਤਰ",
      blocks: [
        note(
          "MDG Services, IndianOil, BPCL ਜਾਂ HPCL ਦਾ ਹਿੱਸਾ ਨਹੀਂ ਹੈ, ਅਤੇ ਇਨ੍ਹਾਂ ਵਿੱਚੋਂ ਕੋਈ ਵੀ ਸਾਡਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦਾ। ਇਨ੍ਹਾਂ ਦੇ ਨਾਮ ਇਸ website 'ਤੇ ਸਿਰਫ਼ ਇਹ ਦੱਸਣ ਲਈ ਵਰਤੇ ਗਏ ਹਨ ਕਿ ਅਸੀਂ ਕਿਹੜੇ dealers ਨਾਲ ਕੰਮ ਕਰਦੇ ਹਾਂ।",
        ),
      ],
    },
    {
      id: "reach",
      heading: "ਸਾਡੇ ਨਾਲ ਗੱਲ ਕਰੋ",
      blocks: [
        p(
          "Phone ਇੱਕ ਇਨਸਾਨ ਚੁੱਕਦਾ ਹੈ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ। ਵੇਰਵੇ [ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ](route:/contact) ਪੰਨੇ 'ਤੇ ਹਨ, ਅਤੇ [ਸ਼ਿਕਾਇਤ ਪੰਨੇ](route:/grievance) 'ਤੇ ਸ਼ਿਕਾਇਤ ਦਰਜ ਕੀਤੀ ਜਾ ਸਕਦੀ ਹੈ।",
        ),
      ],
    },
  ],
};
