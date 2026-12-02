import type { NavId } from "../../data/content";

export const nav = {
  items: {
    services: "App",
    why: "మమ్మల్ని ఎందుకు ఎంచుకోవాలి",
    process: "ఎలా పనిచేస్తుంది",
    membership: "ధరలు",
  } satisfies Record<NavId, string>,
  /** The guides to the oil companies' dealer rules (/guides/). */
  guides: "మార్గదర్శకాలు",
  /** The home page's film section (#film): the two films on /film/short and /film. */
  film: "వీడియో",
  /* The two apps. "Products" opens a small menu with both. */
  products: "మా ఉత్పత్తులు",
  productsAria: "మా apps",
  dealerKavach: { name: "Dealer's Kavach", note: "Paperwork, filings" },
  khata: { name: "Khata Kavach", note: "Transporters కు credit fuel" },
  /** New Pump Guide (ADR 0058): a feature of the Dealer Kavach app for people planning a pump. */
  newPump: { name: "Kavach Shuruaat", note: "Petrol pump తెరవాలనుకునేవారి కోసం" },
};
