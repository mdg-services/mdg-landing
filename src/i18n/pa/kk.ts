import type { kk as EN } from "../en/kk";

/* Khata Kavach, the page at /pa/khata-kavach. Outcomes only: the product is the
   subject of every sentence. "Khata Kavach" and "Dealer's Kavach" stay in Latin
   letters. Where English says "he" for a transporter or the nozzle man, a
   passive or a noun phrase is used, so no verb marks anyone's gender. */
export const kk: typeof EN = {
  /* ── the head of the page ── */
  meta: {
    title: "Khata Kavach: ਉਧਾਰ ਤੇਲ, ਕੱਚੀ ਪਰਚੀ ਤੋਂ ਬਿਨਾਂ",
    description:
      "MDG Services ਦਾ Khata Kavach, petrol pumps ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ transporters ਲਈ ਇੱਕ ਸਾਂਝਾ ਖਾਤਾ ਹੈ। ਹੱਦਾਂ ਤੈਅ ਕਰੋ, ਹਰ fill ਵੇਖੋ, photo ਜੋੜੋ, number ਵਾਲੇ bills ਭੇਜੋ।",
    ogTitle: "Khata Kavach · MDG Services",
    appDescription:
      "petrol pump ਅਤੇ ਉਸ ਦੇ transporters ਵਿਚਕਾਰ ਇੱਕ ਸਾਂਝਾ ਖਾਤਾ। pump ਹਰ ਉਧਾਰ ਦੀ ਹੱਦ ਤੈਅ ਕਰਦਾ ਹੈ, ਹਰ truck ਲਈ request ਭੇਜੀ ਜਾਂਦੀ ਹੈ, ਅਤੇ ਦੋਵੇਂ ਧਿਰਾਂ ਹਰ fill ਵੇਖਦੀਆਂ ਹਨ। number ਵਾਲੇ bills WhatsApp 'ਤੇ PDF ਵਜੋਂ ਭੇਜੇ ਜਾਂਦੇ ਹਨ।",
  },
  name: "Khata Kavach",
  navItems: { how: "ਇਹ ਕਿਵੇਂ ਚੱਲਦਾ ਹੈ", pump: "pump ਮਾਲਕ", transporter: "Transporter", faq: "ਸਵਾਲ" },
  lockupAlt: "Khata Kavach",

  /* ── the first screen ── */
  hero: {
    by: "MDG Services ਵੱਲੋਂ",
    headlineLine1: "ਹਰ ਲੀਟਰ ਇੱਕ ਵਾਰ ਲਿਖਿਆ।",
    headlineLine2: "ਦੋਵਾਂ ਨੇ ਵੇਖਿਆ।",
    sub: "Khata Kavach, petrol pump ਅਤੇ ਉਸ ਦੇ transporters ਵਿਚਕਾਰ ਸਾਂਝਾ ਖਾਤਾ ਹੈ। ਕੋਈ ਕੱਚੀ ਪਰਚੀ ਨਹੀਂ।",
    ctaPump: "ਮੇਰਾ pump set up ਕਰੋ",
    ctaTransporter: "ਮੈਂ transporter ਹਾਂ",
    assurances: [
      "ਪਹਿਲਾਂ ਹਿੰਦੀ, ਅੰਗਰੇਜ਼ੀ ਇੱਕ ਵਾਰ ਦਬਾਉਣ 'ਤੇ",
      "pump 'ਤੇ signal ਨਾ ਹੋਵੇ ਤਾਂ ਵੀ ਚੱਲਦਾ ਹੈ",
      "ਨਾ ਪੈਸੇ ਉਧਾਰ ਦਿੰਦਾ ਹੈ, ਨਾ ਤੁਹਾਡਾ ਪੈਸਾ ਆਪਣੇ ਕੋਲ ਰੱਖਦਾ ਹੈ",
    ],
    phoneAlt:
      "demo pump 'ਤੇ Khata Kavach Pump, Sharma Roadlines ਦੇ truck UP00 SH 1001 ਦੀ fill screen: “fill ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਹੈ”, 200 L diesel ਅਤੇ Rs 17,524 ਲਿਖੇ ਹੋਏ, ਅਤੇ truck ਦੀ photo ਲੱਗੀ ਹੋਈ। photo ਉਸ fill ਦੇ ਨਾਲ ਜਾਂਦੀ ਹੈ।",
    card: {
      heading: "ਇਹੀ line",
      plate: "UP00 SH 1001",
      detail: "200 L diesel · ਸਵੇਰੇ 6:31 ਵਜੇ",
      pump: "pump ਨੇ ਵੇਖਿਆ",
      transporter: "transporter ਨੇ ਵੇਖਿਆ",
    },
  },

  /* ── the paper coupon ── */
  problem: {
    heading: "ਕੱਚੀਆਂ ਪਰਚੀਆਂ ਝਗੜੇ ਖੜ੍ਹੇ ਕਰਦੀਆਂ ਹਨ।",
    coupons: [
      "pump ਕਹਿੰਦਾ ਹੈ 200 ਲੀਟਰ। driver ਕਹਿੰਦਾ ਹੈ 180।",
      "ਪਰਚੀ ਗੁੰਮ ਹੋ ਜਾਂਦੀ ਹੈ, ਪਾਟ ਜਾਂਦੀ ਹੈ, ਜਾਂ ਦੋ ਵਾਰ ਲਿਖੀ ਜਾਂਦੀ ਹੈ।",
      "ਮਹੀਨੇ ਦੇ ਅਖ਼ੀਰ 'ਤੇ ਕੋਈ ਨਹੀਂ ਦੱਸ ਸਕਦਾ ਕਿ ਕਿਸ ਨੇ ਕਿੰਨਾ ਦੇਣਾ ਹੈ।",
    ],
    close: "Khata Kavach ਪਰਚੀ ਦੀ ਥਾਂ ਸਾਂਝੇ ਖਾਤੇ ਵਿੱਚ ਇੱਕ line ਪਾ ਦਿੰਦਾ ਹੈ।",
  },

  /* ── one day, one shared line ── */
  flow: {
    heading: "ਇੱਕ ਦਿਨ, ਇੱਕ ਸਾਂਝੀ line।",
    railLabel: "ਸਾਂਝੀ line",
    who: { transporter: "Transporter", pump: "Pump", both: "ਦੋਵੇਂ" },
    steps: [
      {
        who: "transporter",
        text: "ਹਰ truck ਲਈ request ਆਪਣੇ phone ਤੋਂ ਭੇਜੀ ਜਾਂਦੀ ਹੈ: ਲੀਟਰ, ਰੁਪਏ ਜਾਂ ਪੂਰਾ tank।",
      },
      {
        who: "pump",
        text: "nozzle 'ਤੇ nozzle man truck number ਦੇ ਆਖ਼ਰੀ 4 ਅੰਕ ਲਿਖਦਾ ਹੈ। screen 'ਤੇ ਇੱਕ light ਅਤੇ ਕਿੰਨਾ ਉਧਾਰ ਬਾਕੀ ਹੈ, ਇਹ ਦਿਸਦਾ ਹੈ।",
      },
      {
        who: "pump",
        text: "ਉਹ fill ਕਰਦਾ ਹੈ, dispenser ਤੋਂ ਰੁਪਏ ਲਿਖਦਾ ਹੈ (ਲੀਟਰ ਅੱਜ ਦੇ ਭਾਅ ਮੁਤਾਬਕ ਆਪੇ ਭਰ ਜਾਂਦੇ ਹਨ), ਚਾਹੇ ਤਾਂ photo ਜੋੜਦਾ ਹੈ, ਅਤੇ Done ਦਬਾਉਂਦਾ ਹੈ।",
      },
      {
        who: "both",
        text: "ਇਹੀ line ਦੋਵਾਂ phone 'ਤੇ ਦਿਸਦੀ ਹੈ, ਜਿਵੇਂ ਹੀ phone online ਹੁੰਦਾ ਹੈ।",
      },
    ],
  },

  /* ── for the pump owner ── */
  pump: {
    heading: "ਵੇਖੋ ਕਿ ਹਰ transporter ਦਾ ਕਿੰਨਾ ਬਕਾਇਆ ਹੈ, ਅਤੇ ਉਸ ਨੇ ਕਿੰਨਾ ਦੇ ਦਿੱਤਾ ਹੈ।",
    rows: [
      "ਹਰ transporter ਲਈ ਉਧਾਰ ਦੀ ਹੱਦ ਤੈਅ ਕਰੋ।",
      "ਜਿਸ transporter ਨੂੰ ਤੁਸੀਂ ਚੁਣੋ, ਉਸ ਲਈ manager ਦਾ PIN request ਤੋਂ ਬਿਨਾਂ fill ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦੇ ਸਕਦਾ ਹੈ।",
      "ਅੱਜ ਦਾ ਉਧਾਰ, ਇਸ ਮਹੀਨੇ ਦਾ ਉਧਾਰ, ਮਿਲਿਆ ਪੈਸਾ ਅਤੇ bills ਦਾ ਬਕਾਇਆ ਵੇਖੋ।",
      "ਹੱਦ ਦੇ ਨੇੜੇ ਪਹੁੰਚ ਚੁੱਕੇ transporters ਸਾਹਮਣੇ ਆ ਜਾਂਦੇ ਹਨ, ਅਤੇ WhatsApp 'ਤੇ payment ਮੰਗਣ ਲਈ ਇੱਕ ਵਾਰ ਦਬਾਉਣਾ ਹੀ ਕਾਫ਼ੀ ਹੈ।",
      "ਹਰ ਰੋਜ਼ ਸਵੇਰੇ 6 ਵਜੇ ਤੋਂ, ਹਰ ਕਿਸਮ ਦੇ ਤੇਲ ਦਾ ਉਸ ਦਿਨ ਦਾ ਭਾਅ ਇੱਕ ਵਾਰ ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ, ਜਾਂ ਇੱਕ ਵਾਰ ਦਬਾ ਕੇ ਕੱਲ੍ਹ ਵਾਲਾ ਲੈ ਲਿਆ ਜਾਂਦਾ ਹੈ।",
      "pump 'ਤੇ ਹਰ ਕੋਈ ਆਪਣੇ ਹੀ 6 ਅੰਕਾਂ ਦੇ PIN ਨਾਲ sign in ਕਰਦਾ ਹੈ। ਨਵਾਂ phone ਸਿਰਫ਼ ਉਸ code ਨਾਲ ਜੁੜਦਾ ਹੈ ਜੋ ਮਾਲਕ ਦੇ WhatsApp 'ਤੇ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਕੋਈ ਵੀ phone ਬੰਦ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। manager ਦਾ PIN ਹੱਦ ਤੋਂ ਵੱਧ ਇੱਕ fill ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।",
      "ਕਿਸੇ ਵੀ fill ਨਾਲ truck ਜਾਂ ਪਰਚੀ ਦੀ photo ਜੋੜੋ।",
      "ਇੱਕ ਵਾਰ ਦਬਾ ਕੇ number ਵਾਲਾ bill ਬਣਾਓ: ਤੁਹਾਡੇ letterhead 'ਤੇ PDF, ਤੁਹਾਡੇ ਆਪਣੇ number ਤੋਂ WhatsApp 'ਤੇ ਭੇਜਣ ਲਈ ਤਿਆਰ।",
      "bill ਦੇ ਬਦਲੇ ਪੈਸੇ ਮਿਲਣ 'ਤੇ ਉਹ bill ਅਦਾ ਹੋ ਗਿਆ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਓਨਾ ਉਧਾਰ ਫਿਰ ਖੁੱਲ੍ਹ ਜਾਂਦਾ ਹੈ।",
    ],
    cta: "ਮੇਰਾ pump app ਵਿੱਚ set up ਕਰੋ",
    appLink: "Pump app ਖੋਲ੍ਹੋ (web)",
    alts: [
      "demo pump 'ਤੇ Khata Kavach Pump, Today screen: ਅੱਜ ਦਿੱਤਾ ਉਧਾਰ, bills ਦਾ ਬਕਾਇਆ, ਅਤੇ ਇਸ ਮਹੀਨੇ ਦਾ ਉਧਾਰ।",
      "demo pump 'ਤੇ Khata Kavach Pump, ਇੱਕ transporter (Sharma Roadlines) ਦਾ ਪੰਨਾ: ਹੱਦ ਦੇ ਮੁਕਾਬਲੇ ਕਿੰਨਾ ਦੇਣਾ ਹੈ, “Record a payment” button, ਅਤੇ ਉਸ ਦੇ bills।",
    ],
  },

  /* ── for the transporter ── */
  transporter: {
    heading: "ਦਿਨ ਦੀਆਂ requests ਆਪਣੇ phone ਤੋਂ ਭੇਜੋ। ਹਰ fill ਅਤੇ ਹਰ bill ਵੇਖੋ।",
    rows: [
      "trucks ਚੁਣੋ, ਹਰ ਇੱਕ ਲਈ ਦੱਸੋ ਕਿੰਨਾ (ਲੀਟਰ, ਰੁਪਏ ਜਾਂ ਪੂਰਾ tank, diesel ਜਾਂ petrol), ਅਤੇ ਕੁਝ ਕੁ ਵਾਰ ਦਬਾ ਕੇ ਭੇਜ ਦਿਓ।",
      "ਹਰ fill ਹੁੰਦੇ ਹੀ ਦਿਸ ਜਾਂਦਾ ਹੈ: truck, ਲੀਟਰ ਅਤੇ ਰਕਮ, ਅਤੇ ਜੇ nozzle man ਨੇ photo ਖਿੱਚੀ ਹੋਵੇ ਤਾਂ ਉਹ ਵੀ।",
      "ਹਰ pump ਲਈ: ਤੁਹਾਡੀ ਹੱਦ, ਤੁਹਾਡੇ ਸਿਰ ਕਿੰਨਾ ਬਕਾਇਆ ਹੈ, ਅਤੇ ਤੁਸੀਂ ਕਿੰਨਾ ਦੇ ਦਿੱਤਾ ਹੈ।",
      "ਹਰ pump ਦਾ ਹਰ bill ਇੱਕ ਥਾਂ 'ਤੇ, ਬਕਾਇਆ ਸਮੇਤ ਅਤੇ ਖੋਲ੍ਹਣ ਲਈ PDF ਨਾਲ।",
      "bill UPI ਨਾਲ ਭਰੋ। ਤੁਹਾਡਾ UPI app ਖੁੱਲ੍ਹਦਾ ਹੈ ਅਤੇ ਰਕਮ ਪਹਿਲਾਂ ਹੀ ਭਰੀ ਹੁੰਦੀ ਹੈ, ਅਤੇ ਪੈਸਾ ਸਿੱਧਾ pump ਕੋਲ ਜਾਂਦਾ ਹੈ।",
      "ਕੋਈ request ਗ਼ਲਤੀ ਨਾਲ ਭੇਜੀ ਗਈ? ਉਸ ਦੇ fill ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਉਸ ਨੂੰ ਵਾਪਸ ਲੈ ਲਓ।",
      "ਇੱਕ manager (ਮੁਨਸ਼ੀ) ਜੋੜੋ, ਜੋ ਆਪਣੇ phone ਤੋਂ, ਆਪਣੇ 6 ਅੰਕਾਂ ਦੇ PIN ਨਾਲ requests ਭੇਜੇ।",
      "ਖ਼ੁਦ ਆਪਣੇ mobile number ਨਾਲ sign up ਕਰੋ: WhatsApp 'ਤੇ code ਆਉਂਦਾ ਹੈ, ਫਿਰ 6 ਅੰਕਾਂ ਦਾ PIN ਬਣਾਓ। ਜਦੋਂ ਤੁਹਾਡਾ pump ਤੁਹਾਡਾ number ਜੋੜਦਾ ਹੈ, ਉਹ app ਵਿੱਚ ਦਿਸਦਾ ਹੈ ਅਤੇ ਤੁਹਾਨੂੰ ਉਸ ਦੀਆਂ ਸ਼ਰਤਾਂ ਮਨਜ਼ੂਰ ਕਰਨੀਆਂ ਹੁੰਦੀਆਂ ਹਨ। ਤੁਹਾਡਾ pump ਤੁਹਾਨੂੰ WhatsApp 'ਤੇ link ਵੀ ਭੇਜ ਸਕਦਾ ਹੈ।",
    ],
    appLink: "Transporter app ਖੋਲ੍ਹੋ (web)",
    alts: [
      "Khata Kavach Transporter, request screen: ਲੀਟਰ, ਰੁਪਏ ਜਾਂ ਪੂਰਾ tank, diesel ਜਾਂ petrol, ਅਤੇ ਝਟਪਟ ਚੁਣਨ ਲਈ ਲੀਟਰਾਂ ਦੀਆਂ ਮਾਤਰਾਵਾਂ।",
      "Khata Kavach Transporter, Bills tab: bills ਦਾ ਬਕਾਇਆ, ਅਤੇ ਇੱਕ ਅਜਿਹੇ bill ਵਾਲੀ ਸੂਚੀ ਜੋ ਅਦਾ ਨਹੀਂ ਹੋਇਆ।",
    ],
  },

  /* ── at the nozzle: the demo ── */
  nozzle: {
    heading: "truck number ਲਿਖੋ। light ਵੇਖੋ।",
    intro: "nozzle man ਨੂੰ ਤਿੰਨ light ਵਿੱਚੋਂ ਇੱਕ ਦਿਸਦੀ ਹੈ, ਨਾਲ ਹੀ ਕਾਰਨ ਅਤੇ ਅੱਗੇ ਕੀ ਕਰਨਾ ਹੈ।",
    label: "ਮਿਸਾਲ ਦੇ trucks ਨਾਲ ਅਜ਼ਮਾਓ",
    caption: "ਮਿਸਾਲ ਲਈ ਬਣਾਏ trucks ਅਤੇ ਰਕਮਾਂ।",
    /** Each light says a word and the next step, so colour is never the only signal. */
    states: {
      go: { word: "fill ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਹੈ", line: "200 L fill ਕਰੋ", sub: "Diesel", name: "Sharma Roadlines" },
      wait: { word: "manager ਨੂੰ call ਕਰੋ", line: "ਉਧਾਰ ਦੀ ਹੱਦ ਤੋਂ ਵੱਧ।", sub: "", name: "Gupta Transport" },
      stop: {
        word: "ਉਧਾਰ ਨਹੀਂ",
        line: "ਅੱਜ ਇਸ truck ਲਈ ਕੋਈ request ਨਹੀਂ।",
        sub: "ਨਕਦ 'ਤੇ fill ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ।",
        name: "Sharma Roadlines",
      },
    },
    lightLabels: { go: "ਹਰੀ light", wait: "ਪੀਲੀ light", stop: "ਲਾਲ light" },
  },

  /* ── trust ── */
  trust: {
    heading: "ਅਸੀਂ ਪੈਸੇ ਉਧਾਰ ਨਹੀਂ ਦਿੰਦੇ। ਅਸੀਂ ਹਿਸਾਬ ਰੱਖਦੇ ਹਾਂ।",
    blocks: [
      {
        lead: "Khata Kavach ਨਾ ਪੈਸੇ ਉਧਾਰ ਦਿੰਦਾ ਹੈ, ਨਾ ਤੁਹਾਡਾ ਪੈਸਾ ਆਪਣੇ ਕੋਲ ਰੱਖਦਾ ਹੈ।",
        rest: "Transporters ਪੈਸੇ ਸਿੱਧੇ pump ਨੂੰ ਦਿੰਦੇ ਹਨ, ਅਤੇ pump ਜੋ ਮਿਲਦਾ ਹੈ ਉਹ ਲਿਖ ਲੈਂਦਾ ਹੈ।",
      },
      {
        lead: "ਕੁਝ ਵੀ ਬਦਲਿਆ ਨਹੀਂ ਜਾਂਦਾ।",
        rest: "ਦਰੁਸਤੀ ਇੱਕ ਨਵੀਂ line ਹੁੰਦੀ ਹੈ, ਇਸ ਲਈ ਪੂਰਾ ਇਤਿਹਾਸ ਬਣਿਆ ਰਹਿੰਦਾ ਹੈ।",
      },
      {
        lead: "pump 'ਤੇ signal ਨਹੀਂ?",
        rest: "fill phone ਵਿੱਚ ਸੰਭਾਲ ਲਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਭੇਜ ਦਿੱਤਾ ਜਾਂਦਾ ਹੈ। ਉਸ ਦੀ photo ਮਗਰੋਂ ਪਹੁੰਚ ਜਾਂਦੀ ਹੈ।",
      },
      {
        lead: "ਹਰ ਧਿਰ ਸਿਰਫ਼ ਆਪਣਾ ਖਾਤਾ ਵੇਖਦੀ ਹੈ।",
        rest: "ਹਰ transporter ਨੂੰ ਆਪਣਾ ਖਾਤਾ ਦਿਸਦਾ ਹੈ, ਅਤੇ pump ਨੂੰ ਆਪਣੇ transporters ਦਾ। nozzle men ਨੂੰ ਕਿਸੇ transporter ਦਾ phone number ਕਦੇ ਨਹੀਂ ਦਿਸਦਾ।",
      },
      {
        lead: "MDG Services ਵਿੱਚ ਇੱਕ ਇਨਸਾਨ phone ਚੁੱਕਦਾ ਹੈ,",
        rest: "ਸਵੇਰੇ 9 ਤੋਂ ਰਾਤ 9 ਵਜੇ ਤੱਕ, ਹਰ ਰੋਜ਼।",
      },
    ],
  },

  /* ── questions ── */
  faq: {
    sectionAria: "Khata Kavach ਬਾਰੇ ਆਮ ਸਵਾਲ",
    heading: "ਸਵਾਲਾਂ ਦੇ ਸਾਦੇ ਜਵਾਬ।",
    items: [
      {
        q: "ਇਹ ਕਿਸ ਲਈ ਹੈ?",
        a: "ਉਨ੍ਹਾਂ petrol pumps ਲਈ, ਜੋ transporters, fleet owners ਅਤੇ ਹੋਰ ਪੱਕੇ ਗਾਹਕਾਂ ਨੂੰ, ਜੋ ਆਪਣੇ trucks ਅਤੇ ਗੱਡੀਆਂ ਵਿੱਚ ਆਉਂਦੇ ਹਨ, diesel ਅਤੇ petrol ਉਧਾਰ ਦਿੰਦੇ ਹਨ; ਅਤੇ ਉਨ੍ਹਾਂ transporters ਅਤੇ fleet owners ਲਈ, ਜੋ ਉਨ੍ਹਾਂ ਤੋਂ ਖ਼ਰੀਦਦੇ ਹਨ। ਇਹ ਕਿਸੇ ਵੀ ਤੇਲ ਕੰਪਨੀ ਦੇ pumps ਲਈ ਹੈ। MDG Services ਦਾ ਕਿਸੇ ਵੀ ਤੇਲ ਕੰਪਨੀ ਨਾਲ ਕੋਈ ਸਬੰਧ ਨਹੀਂ।",
      },
      {
        q: "ਇਸ ਵਿੱਚ ਕਿਹੜੇ ਤੇਲ ਆਉਂਦੇ ਹਨ?",
        a: "ਜੋ ਚਾਰ ਤੇਲ pump ਵੇਚਦਾ ਹੈ: diesel, petrol, premium diesel ਅਤੇ premium petrol, ਲੀਟਰ ਦੇ ਹਿਸਾਬ ਨਾਲ।",
      },
      {
        q: "ਜੇ ਕਿਸੇ transporter ਨੇ request ਨਾ ਭੇਜੀ ਹੋਵੇ ਤਾਂ?",
        a: "light ਲਾਲ ਹੁੰਦੀ ਹੈ, \"ਉਧਾਰ ਨਹੀਂ\", ਅਤੇ nozzle man ਨਕਦ 'ਤੇ fill ਕਰ ਸਕਦਾ ਹੈ। ਜਿਸ transporter ਲਈ ਤੁਸੀਂ ਚਾਹੋ, manager ਦੇ PIN ਨਾਲ request ਤੋਂ ਬਿਨਾਂ ਵੀ fill ਦੀ ਇਜਾਜ਼ਤ ਦਿੱਤੀ ਜਾ ਸਕਦੀ ਹੈ।",
      },
      {
        q: "bills ਕਿਵੇਂ ਚੱਲਦੇ ਹਨ?",
        a: "pump, transporter ਲਈ ਉਨ੍ਹਾਂ fills ਤੋਂ number ਵਾਲਾ bill ਬਣਾਉਂਦਾ ਹੈ ਜਿਨ੍ਹਾਂ ਦਾ ਅਜੇ bill ਨਹੀਂ ਬਣਿਆ। ਇਹ pump ਦੇ letterhead 'ਤੇ PDF ਹੁੰਦਾ ਹੈ, ਜਿਸ ਵਿੱਚ ਕੁੱਲ ਰਕਮ ਅੰਕਾਂ ਅਤੇ ਸ਼ਬਦਾਂ ਵਿੱਚ, ਬੈਂਕ ਦਾ ਵੇਰਵਾ ਅਤੇ UPI QR ਹੁੰਦਾ ਹੈ। pump ਇਸ ਨੂੰ ਆਪਣੇ WhatsApp ਤੋਂ ਭੇਜਦਾ ਹੈ। Transporter UPI ਨਾਲ bill ਭਰ ਸਕਦਾ ਹੈ, ਅਤੇ pump ਉਸ ਨੂੰ ਅਦਾ ਹੋਇਆ ਦਰਜ ਕਰ ਦਿੰਦਾ ਹੈ। ਇਹ number ਵਾਲਾ bill ਹੈ, GST tax invoice ਨਹੀਂ।",
      },
      {
        q: "ਕੀ ਇਹ ਪੈਸੇ ਉਧਾਰ ਦਿੰਦਾ ਹੈ ਜਾਂ ਮਿਲੇ ਪੈਸੇ ਆਪਣੇ ਕੋਲ ਰੱਖਦਾ ਹੈ?",
        a: "ਨਹੀਂ। ਇਹ ਨਾ ਕਦੇ ਪੈਸੇ ਉਧਾਰ ਦਿੰਦਾ ਹੈ, ਨਾ ਕਦੇ ਪੈਸਾ ਆਪਣੇ ਕੋਲ ਰੱਖਦਾ ਹੈ। ਪੈਸੇ ਸਿੱਧੇ pump ਕੋਲ ਜਾਂਦੇ ਹਨ, ਜੋ ਉਨ੍ਹਾਂ ਨੂੰ ਲਿਖ ਲੈਂਦਾ ਹੈ।",
      },
      {
        q: "ਜੇ pump 'ਤੇ signal ਨਾ ਹੋਵੇ ਤਾਂ?",
        a: "nozzle man ਫਿਰ ਵੀ fill ਕਰ ਸਕਦਾ ਹੈ ਅਤੇ photo ਸਮੇਤ ਦਰਜ ਕਰ ਸਕਦਾ ਹੈ। phone online ਹੁੰਦੇ ਹੀ ਦੋਵੇਂ ਧਿਰਾਂ ਨੂੰ line ਦਿਸ ਜਾਂਦੀ ਹੈ।",
      },
      {
        q: "ਕੀ transporter ਖ਼ੁਦ sign up ਕਰ ਸਕਦਾ ਹੈ?",
        a: "ਹਾਂ। Transporter app ਵਿੱਚ ਆਪਣਾ mobile number ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ, WhatsApp 'ਤੇ ਆਇਆ code ਲਿਖਿਆ ਜਾਂਦਾ ਹੈ, ਨਾਮ ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ ਅਤੇ 6 ਅੰਕਾਂ ਦਾ PIN ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ। ਉਧਾਰ ਤਦ ਹੀ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ ਜਦੋਂ ਕਿਸੇ pump ਨੇ ਉਸ ਦਾ number ਜੋੜ ਦਿੱਤਾ ਹੋਵੇ ਅਤੇ pump ਦੀਆਂ ਸ਼ਰਤਾਂ ਮਨਜ਼ੂਰ ਕੀਤੀਆਂ ਗਈਆਂ ਹੋਣ। pump ਉਸ ਨੂੰ WhatsApp 'ਤੇ link ਵੀ ਭੇਜ ਸਕਦਾ ਹੈ। pump ਮਾਲਕ ਵੱਲੋਂ ਆਪਣਾ pump Pump app ਵਿੱਚ ਲਗਭਗ ਇੱਕ ਮਿੰਟ ਵਿੱਚ set up ਕੀਤਾ ਜਾਂਦਾ ਹੈ।",
      },
      {
        q: "ਕੀ ਮੇਰੇ nozzle men ਨੂੰ ਸਿਖਲਾਈ ਦੀ ਲੋੜ ਹੈ?",
        a: "screen ਹੀ ਦੱਸ ਦਿੰਦੀ ਹੈ ਕਿ ਕੀ ਕਰਨਾ ਹੈ: truck number ਦੇ ਆਖ਼ਰੀ 4 ਅੰਕ, light, ਲੀਟਰ ਅਤੇ ਰੁਪਏ, Done। ਅਸੀਂ ਤੁਹਾਡੀ team ਨੂੰ ਤਰੀਕਾ ਦੱਸ ਦਿੰਦੇ ਹਾਂ।",
      },
      {
        q: "ਕੀ Android app ਵੀ ਹੈ?",
        a: "ਦੋਵੇਂ apps ਅੱਜ phone ਦੇ browser ਵਿੱਚ ਖੁੱਲ੍ਹਦੇ ਹਨ। Android apps Google Play 'ਤੇ ਆ ਰਹੇ ਹਨ।",
      },
      {
        q: "ਇਸ 'ਤੇ ਕਿੰਨਾ ਖ਼ਰਚ ਆਉਂਦਾ ਹੈ?",
        a: "ਜਦੋਂ ਤੱਕ Khata Kavach ਨਵਾਂ ਹੈ, ਕੁਝ ਵੀ ਨਹੀਂ। ਜੇ ਕਦੇ ਇਹ ਬਦਲਿਆ, ਤਾਂ ਪੈਸੇ ਲਏ ਜਾਣ ਤੋਂ ਕਾਫ਼ੀ ਪਹਿਲਾਂ ਅਸੀਂ ਤੁਹਾਨੂੰ ਦੱਸ ਦਿਆਂਗੇ।",
      },
      {
        q: "ਕੀ ਮੈਨੂੰ ਫਿਰ ਵੀ Dealer's Kavach ਚਾਹੀਦਾ ਹੈ?",
        a: "ਇਹ ਵੱਖਰੇ apps ਹਨ। Dealer's Kavach petrol pump dealer ਦਾ ਕਾਗ਼ਜ਼ੀ ਕੰਮ ਸੰਭਾਲਦਾ ਹੈ। Khata Kavach transporters ਨੂੰ ਦਿੱਤੇ ਉਧਾਰ ਤੇਲ ਨੂੰ ਸੰਭਾਲਦਾ ਹੈ। ਕੋਈ ਇੱਕ ਵਰਤੋ, ਜਾਂ ਦੋਵੇਂ।",
      },
    ],
  },

  /* ── the guides: a few live pages on giving fuel on credit ── */
  guides: {
    sectionAria: "ਉਧਾਰ ਤੇਲ ਦੇਣ ਬਾਰੇ guides",
    heading: "ਉਧਾਰ ਤੇਲ, ਸਾਦੇ ਸ਼ਬਦਾਂ ਵਿੱਚ।",
    intro: "ਉਧਾਰ ਦੀ ਹੱਦ, ਪੈਸੇ ਮਿਲਣ, bills ਅਤੇ Khata Kavach ਦੀ ਹੋਰ ਤਰੀਕਿਆਂ ਨਾਲ ਤੁਲਨਾ ਬਾਰੇ ਛੋਟੇ ਪੰਨੇ, ਹਿੰਦੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ।",
    all: "ਸਾਰੇ guides ਵੇਖੋ",
  },

  /* ── the way in ── */
  cta: {
    heading: "ਕੱਚੀ ਪਰਚੀ ਨੂੰ ਵਿਦਾ ਕਰੋ।",
    sub: "ਲਗਭਗ ਇੱਕ ਮਿੰਟ ਵਿੱਚ ਆਪਣਾ pump Pump app ਵਿੱਚ set up ਕਰੋ, ਫਿਰ WhatsApp 'ਤੇ ਆਪਣੇ transporters ਜੋੜੋ। ਪਹਿਲਾਂ ਗੱਲ ਕਰਨੀ ਹੈ? ਸਾਨੂੰ call ਕਰੋ, ਜਾਂ ਆਪਣਾ number ਦੇ ਦਿਓ।",
    startLabel: "ਮੇਰਾ pump app ਵਿੱਚ set up ਕਰੋ",
    callLabel: "ਸਾਨੂੰ call ਕਰੋ",
    formTitle: "ਆਪਣਾ number ਦਿਓ",
    roleLabel: "ਮੈਂ ਹਾਂ",
    rolePump: "pump ਦਾ ਮਾਲਕ",
    roleTransporter: "transporter",
    roleTagPump: "pump ਮਾਲਕ",
    roleTagTransporter: "Transporter",
    fieldName: "ਤੁਹਾਡਾ ਨਾਮ",
    fieldPhone: "phone",
    fieldOutlet: "pump ਜਾਂ ਕੰਪਨੀ (ਜ਼ਰੂਰੀ ਨਹੀਂ)",
    submit: "call back ਦੀ request ਕਰੋ",
    alreadyLabel: "ਪਹਿਲਾਂ ਹੀ set up ਹੈ?",
    openPump: "Pump app ਖੋਲ੍ਹੋ",
    openTransporter: "Transporter app ਖੋਲ੍ਹੋ",
  },
};
