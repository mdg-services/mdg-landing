/**
 * Every page of the Petrol pump guide (mdgservices.in/petrol-pump/, Hindi at
 * /hi/petrol-pump/): plain-language pages on getting, licensing and running a
 * petrol pump in India, for people who want to open a pump and for dealers who
 * run one. Separate from the MDG guides (guide/, which explain one document, MDG
 * 2024) and from the Khata Kavach pages (kk-guide/); the same machine renders
 * them (src/guides/). The single source of truth: the page builder, the release
 * schedule (pump-guide/schedule.ts), the sitemap and proxy.ts all read it.
 *
 * A page's words live in pump-guide/content/<lang>/<id>.md. Every page has a
 * Hindi twin at "/hi" + path. Writers' rules, sources and the dating rule:
 * pump-guide/README.md.
 *
 * `brief` is the writer's scope: what the page must cover and which sources to
 * open. It never reaches the site. `queries` are real searches (Google
 * suggestions in India, English and Hindi, Nov 2026) the page should answer in
 * the words people type.
 */
import type { PageType, PillarMeta } from "../guide/inventory.js";
import type { Lang } from "../src/i18n/languages.ts";
import { PUMP_TRANSLATIONS, applyTranslations } from "../guide/translations.ts";

export type PumpPillar = "hub" | "dealership" | "money" | "licences" | "site" | "safety" | "equipment" | "running" | "fuels" | "customers";

export interface PumpPage {
  id: string;
  pillar: PumpPillar;
  /** English path, with trailing slash. The Hindi twin lives at "/hi" + path. */
  path: string;
  hi: boolean;
  /** Further languages the page is also written in (set from guide/translations.ts, off the drip). */
  more?: Lang[];
  type: PageType;
  wave: 1 | 2 | 3;
  queries: string[];
  brief: string;
  /** Explainer video ids (like `gen-dod-clock`, no -hi / -en suffix); each is the page /videos/<slug> on this site. */
  videos?: string[];
}

export const PUMP_PILLARS: Record<PumpPillar, PillarMeta> = {
  hub: { en: "Guides", hi: "गाइड", main: "hub" },
  dealership: { en: "Getting a dealership", hi: "डीलरशिप कैसे मिलती है", main: "dealership" },
  money: { en: "Cost and earnings", hi: "खर्च और कमाई", main: "money" },
  licences: { en: "Licences and permissions", hi: "लाइसेंस और मंज़ूरी", main: "licences" },
  site: { en: "Land and site", hi: "ज़मीन और जगह", main: "site" },
  safety: { en: "Fire and safety", hi: "आग और सुरक्षा", main: "safety" },
  equipment: { en: "Equipment and measurement", hi: "उपकरण और माप", main: "equipment" },
  running: { en: "Staff and daily running", hi: "स्टाफ और रोज़ का काम", main: "running" },
  fuels: { en: "Fuels at the pump", hi: "पंप पर मिलने वाले ईंधन", main: "fuels" },
  customers: { en: "Customers and complaints", hi: "ग्राहक और शिकायतें", main: "customers" },
};

const P = "/petrol-pump";

export const PUMP_PAGES: PumpPage[] = [
  {
    id: "hub", pillar: "hub", path: `${P}/`, hi: true, type: "Hub", wave: 1,
    queries: ["how petrol pump works", "petrol pump rules", "पेट्रोल पंप"],
    brief: "The front door of the Petrol pump guide: who a petrol pump is run by, and the nine areas this guide covers (getting a dealership, cost and earnings, licences and permissions, land, fire safety, equipment and measurement, staff and daily running, fuels, customers' complaints), each with one line saying what a reader finds there and the question it answers. Plain words for someone who has never run a pump and for a dealer who has. Say once that this guide is separate from the MDG 2024 guide (link /guides/ by hand is allowed here for that one link) and that every fact names its source. No figures that need a source.",
  },
  {
    id: "disclaimer", pillar: "hub", path: `${P}/disclaimer/`, hi: true, type: "Legal", wave: 1,
    queries: [],
    brief: "Who writes these pages and how. The template prints the full disclaimer under it: write two short sections (who we are; how we check facts and what to do if something is out of date). Say plainly that MDG Services does not sell, allot or arrange petrol pump dealerships or licences, that dealerships are given only by the oil companies through their own advertisements, and that anyone asking money for one is not the oil company.",
  },
  {
    id: "dealership", pillar: "dealership", path: `${P}/dealership/`, hi: true, type: "Pillar", wave: 1,
    queries: ["petrol pump how to open", "petrol pump how to apply", "how to get petrol pump", "petrol pump apply online", "petrol pump dealer apply", "petrol pump how to start", "पेट्रोल पंप कैसे खोलें", "पेट्रोल पम्प कैसे खोले", "petrol pump apply 2026", "petrol pump dealer chayan"],
    brief: "How to open a petrol pump in India, start to finish, for a reader who owns or can lease land and wants to know the real route. The route is the oil companies' dealership advertisements and selection (never an application to a middleman); the main steps in order (advertisement, application, selection by draw of lots or bidding, verification, letter of intent, approvals and licences, building, commissioning); what the reader decides before applying (land, money, time). Link the eligibility, process, money, licences and site pages. Warn about dealership fraud in one short note. Sources to open that day: the oil companies' RO dealership selection guidelines (the 2018 guidelines, and the 2023 version if it exists: find which one is in force) as published by Hindustan Petroleum and Bharat Petroleum on their own sites or in Parliament answers (eparlib.sansad.in, rsdebate.nic.in), and petroleum.nic.in. Never link iocl.com.",
  },
  {
    id: "dealership-eligibility", pillar: "dealership", path: `${P}/dealership/who-can-apply/`, hi: true, type: "Explainer", wave: 1,
    queries: ["petrol pump licence age limit", "documents required for petrol pump", "petrol pump business requirements", "petrol pump licence criteria", "petrol pump land criteria", "petrol pump dealer apply"],
    brief: "Who can apply for a retail outlet dealership: the eligibility the selection guidelines set for an individual (citizenship, age, education, other conditions) and for a firm or company, what counts as the land and money requirement, the reserved categories and how they work, and what disqualifies an applicant. Every condition with the guideline and year it comes from; use a table; say which guideline year is in force on the checked date and what changed from the one before. Sources to open that day: the oil companies' RO dealership selection guidelines (the 2018 guidelines, and the 2023 version if it exists: find which one is in force) as published by Hindustan Petroleum and Bharat Petroleum on their own sites or in Parliament answers (eparlib.sansad.in, rsdebate.nic.in), and petroleum.nic.in. Never link iocl.com.",
  },
  {
    id: "dealership-process", pillar: "dealership", path: `${P}/dealership/selection-process/`, hi: true, type: "Explainer", wave: 1,
    queries: ["petrol pump dealer chayan", "petrol pump dealership chayan", "petrol pump dealer chayan 2018", "petrol pump dealer chayan portal", "petrol pump apply online", "petrol pump licence process", "petrol pump dealer chayan 2026", "petrol pump dealer chayan 2026 registration"],
    brief: "How an oil company picks a dealer: the stages from the advertisement to the letter of intent in order, who does what at each stage (applicant, company, committee), how applicants are chosen when many qualify (draw of lots or bidding, and the marks or criteria if any), the documents asked at each stage, the fees that are officially charged and the fact that no payment goes to an agent. A numbered sequence. If the stages differ between companies, show a small table, not a guess. Sources to open that day: the oil companies' RO dealership selection guidelines (the 2018 guidelines, and the 2023 version if it exists: find which one is in force) as published by Hindustan Petroleum and Bharat Petroleum on their own sites or in Parliament answers (eparlib.sansad.in, rsdebate.nic.in), and petroleum.nic.in. Never link iocl.com.",
  },
  {
    id: "money", pillar: "money", path: `${P}/money/`, hi: true, type: "Pillar", wave: 1,
    queries: ["petrol pump cost", "petrol pump investment", "petrol pump total cost", "petrol pump cost to open", "petrol pump cost with land", "petrol pump setup cost without land", "petrol pump business profit", "petrol pump cost and profit", "petrol pump franchise cost"],
    brief: "What it costs to start a petrol pump: the money the oil company's advertisement asks the applicant to show, what the dealer pays for (land or lease, building and canopy, tanks and dispensers where the dealer bears them, licences, working capital, stock and security deposit), and what the oil company bears. Every figure must come from an oil company advertisement or guideline or a Parliament answer and carry its date; where costs vary by place or kind of outlet, say the range only if a source gives it, otherwise say it varies and what it depends on. Never a made-up total. Link the commission page. Sources: oil company dealership pages other than iocl.com, Parliament answers, petroleum.nic.in.",
  },
  {
    id: "money-commission", pillar: "money", path: `${P}/money/dealer-commission/`, hi: true, type: "Explainer", wave: 1,
    videos: ["gen-ledger-lines"],
    queries: ["petrol pump commission", "petrol pump income", "petrol pump profit", "dealer margin on petrol", "petrol pump owner profit", "is petrol pump profitable", "petrol pump profit margin", "petrol pump income per day", "petrol pump commission rate", "how much commission does petrol pump owner earn in india", "petrol pump mein profit kitna hota hai", "पेट्रोल पंप में कमाई कैसे होती है"],
    brief: "How a petrol pump dealer earns: the dealer commission (margin) is a fixed amount per kilolitre (or per litre) that the oil company pays on the petrol and diesel the dealer sells; who sets it and when it is revised; the latest revision with its date from a public primary source (Parliament answer, ministry or oil company statement), and what the commission has to cover (staff, power, losses, interest). Explain with one worked example using a made-up volume and the sourced rate. Say what the commission is not: not the sale price, not the profit. If no primary source for the latest figure can be found, give no figure and explain the mechanism and where the reader can see the current one. No income promises.",
  },
  {
    id: "licences", pillar: "licences", path: `${P}/licences/`, hi: true, type: "Pillar", wave: 1,
    queries: ["petrol pump noc", "petrol pump licence", "petrol pump noc list", "list of noc required for petrol pump in india pdf", "licenses required for petrol pump", "petrol pump licence cost", "पेट्रोल पंप लाइसेंस", "petrol pump licence kaise le", "petrol pump noc rules", "petrol pump noc cost"],
    brief: "The licences, approvals and NOCs a petrol pump needs, in the order a dealer meets them: the oil company's allotment, the District Authority's NOC, PESO licence in Form XIV under the Petroleum Rules 2002, fire NOC, pollution consent from the State Pollution Control Board, Legal Metrology verification of dispensers, GST registration and local registrations. A table: approval, who gives it, what it is for, and a link to the page that explains it where we have one. Say which ones are central and which are state or district matters that differ by place. Every approval with its legal basis in a source tag; no fees unless a primary source gives them with a date. Sources: peso.gov.in, indiacode.nic.in, cpcb.nic.in, Parliament answers.",
  },
  {
    id: "licences-peso", pillar: "licences", path: `${P}/licences/peso-licence/`, hi: true, type: "Explainer", wave: 1,
    queries: ["peso petrol pump", "petrol pump peso license", "peso rules for petrol pump", "petrol pump peso license download"],
    brief: "The PESO licence for a petrol pump (Form XIV, Petroleum Rules 2002): what PESO is, what the licence allows, the order of steps (the oil company's approval and District Authority NOC, layout drawing approval, construction, inspection, grant), the documents, who applies (the dealer, with the oil company's help), what the safety distances are called and where the figures are (the licence conditions, never invent them), validity and renewal as the rules say, and what to do when a layout changes. Quote the rule numbers. Sources: PESO's own Petroleum Rules 2002 SOP and licence pages on peso.gov.in, the rules on indiacode.nic.in.",
  },
  {
    id: "licences-pollution", pillar: "licences", path: `${P}/licences/pollution-consent/`, hi: true, type: "Explainer", wave: 1,
    queries: ["petrol pump pollution", "petrol pump pollution category", "petrol pump pollution certificate", "petrol pump pollution check", "petrol pump pollution challan"],
    brief: "Pollution consent for a petrol pump: which law asks for it (Water Act 1974, Air Act 1981), that it is the State Pollution Control Board that gives it, what CPCB's January 2025 categorisation and MoEFCC White-category schedules G.S.R. 762(E) (17 Oct 2025) and G.S.R. 598(E) (8 Jul 2026) say about fuel-dispensing-only pumps, the written intimation step under G.S.R. 703(E), the two consents (to establish and to operate) where applicable, what the board looks at (waste water, oil-water separator, vapour, used oil), validity and renewal as the board says. Do not state the category from memory: open the current official documents and quote them. If states differ, say so. Sources: oldwebsite.cpcb.gov.in, egazette.gov.in, indiacode.nic.in.",
  },
  {
    id: "site", pillar: "site", path: `${P}/site/`, hi: true, type: "Pillar", wave: 1,
    queries: ["petrol pump land size", "petrol pump land lease", "petrol pump land rules", "petrol pump land criteria", "petrol pump land required", "petrol pump land lease rent", "petrol bunk land requirement", "petrol pump land requirement in square feet", "land dimensions required for petrol pump", "petrol pump land requirement in city"],
    brief: "The land a petrol pump needs: the minimum plot size or frontage and depth the oil companies ask for by kind of location (national highway, state highway, city, rural), owned land versus leased land and what a lease must say, access and road rules, the distance rules from junctions, schools and the like that apply (central rules and state rules differ: say which is which), and what makes a plot get rejected. Use the figures only from the selection guidelines or oil company advertisements with year; a table of location type and requirement. Warn against paying anyone to 'book' land. Sources: the dealership guidelines (see the dealership page's list), the Petroleum Rules 2002 via peso.gov.in, Ministry of Road Transport guidance on access to national highways if it is on an official site.",
  },
  {
    id: "safety", pillar: "safety", path: `${P}/safety/`, hi: true, type: "Pillar", wave: 1,
    queries: ["petrol pump safety rules", "petrol pump fire safety", "petrol pump fire noc", "petrol pump fire stand", "petrol pump fire bucket", "petrol bunk safety rules", "petrol pump safety", "petrol pump safety signs", "petrol pump safety rules in india", "gas station safety checklist pdf"],
    brief: "Fire safety at a petrol pump: what the licence conditions and standards require around the dispensers, tanks and unloading point (fire extinguishers by type, sand buckets, earthing and bonding of tankers, no-smoking and no-mobile signage, safe zones, emergency shut-off, staff training, mock drills), the fire NOC and who issues it, and what a dealer should check every day. Use a checklist table with the source of each item (PESO licence conditions, Petroleum Rules 2002, OISD standards on oisd.gov.in, National Building Code if cited by the authority). Do not invent quantities; if a standard gives a number, quote it with the standard's number. Link the MDG guide page on first aid and fire extinguisher for unloading by hand (/guides/) only if it is live.",
  },
  {
    id: "equipment", pillar: "equipment", path: `${P}/equipment/`, hi: true, type: "Pillar", wave: 1,
    queries: ["how petrol pump works", "petrol pump dispenser", "petrol pump machine", "how petrol bunk works", "petrol pump nozzle sizes", "petrol pump nozzle color code", "petrol pump machine cost", "petrol pump how it works", "how does a gas pump measure fuel", "gas pump nozzle how it works"],
    brief: "What a petrol pump is made of and how fuel gets from the tanker to the vehicle: underground tanks, the fill point and vent pipes, the pump and dispenser (the meter, the hose, the nozzle and its automatic cut-off), the nozzle colour or size differences between petrol and diesel only if a standard says so, the automation and tank gauge if the outlet has them, and where each part is checked by someone (oil company, PESO, Legal Metrology). A labelled step-by-step of one fill. Plain words, no brand names. Link the pages on tanks, measurement and vapour recovery. Sources: Legal Metrology and PESO pages, OISD standards, oil company technical pages other than iocl.com.",
  },
  {
    id: "equipment-metrology", pillar: "equipment", path: `${P}/equipment/legal-metrology-verification/`, hi: true, type: "Explainer", wave: 1,
    queries: ["legal metrology petrol pump", "how to measure petrol in petrol pump", "how is measurement done at the petrol pump"],
    brief: "How a petrol pump's dispensers are checked for accuracy under the Legal Metrology Act 2009: who verifies and stamps (the State Legal Metrology department, and accredited test centres where the rules now allow), how often, the five-litre measure test and the error allowed per five litres as the rules or the department's instructions say (quote the number and its source), what the seal and certificate mean, what happens after a short delivery is found (penalty and compounding sections of the Act with section numbers), and the verification fee only if a current official notification states it with its date. Link the MDG guide pages on the five-litre test and on seals by hand (/guides/quantity/...) only if live. Sources: consumeraffairs.nic.in, indiacode.nic.in, a State Legal Metrology department site.",
  },
  {
    id: "equipment-vrs", pillar: "equipment", path: `${P}/equipment/vapour-recovery/`, hi: true, type: "Explainer", wave: 1,
    queries: ["vapour recovery system in petrol pump", "vapour recovery system", "how does vapour recovery work"],
    brief: "Vapour recovery at petrol pumps: what petrol vapour is and why it is recovered, the two stages (Stage I at the tanker unloading, Stage II at the nozzle) in plain words, where it is required in India and by which order or rule (CPCB, a Pollution Control Board, a court order, a city: quote each with its date), what a pump has to install and keep, and what is NOT required everywhere. If the requirement is only in some cities say that clearly. Sources: cpcb.nic.in, MoEFCC, National Green Tribunal orders on greentribunal.gov.in.",
  },
  {
    id: "equipment-tanks", pillar: "equipment", path: `${P}/equipment/underground-tanks/`, hi: true, type: "Explainer", wave: 1,
    queries: ["petrol pump tank capacity", "petrol pump tank size", "petrol pump tank cost", "petrol pump underground tank price", "petrol pump tank installation", "petrol pump tank capacity in litres", "petrol pump tank design"],
    brief: "Underground storage tanks at a petrol pump: why they are buried, single-wall and double-wall, the usual capacity range only if a standard or oil company page gives it, how the tank, fill pipe, vent and sump fit together, tank calibration and the dip chart (link the MDG tools only if live), leak checks and tank testing as PESO conditions or OISD standards require with their numbers and frequency, and what to do on a suspected leak. A parts table. Sources: peso.gov.in, oisd.gov.in standards, the Petroleum Rules 2002.",
  },
  {
    id: "running", pillar: "running", path: `${P}/running/`, hi: true, type: "Pillar", wave: 1,
    queries: ["petrol pump staff", "petrol pump manager work", "petrol pump attendant duties and responsibilities", "petrol pump staff hiring", "petrol pump manager duty time", "petrol pump staff designation", "petrol pump staff required", "petrol pump attendant", "petrol pump manager qualification"],
    brief: "Who runs a petrol pump and what each person does in a day: the dealer or owner, the manager, the nozzle attendants (shifts, uniform, training), the cashier, the tanker receiver, and the records that must be kept daily (link the MDG 2024 pages on the density register, the stock register and the daily books by hand: /guides/density/density-register/, /guides/stock-variation/daily-stock-register/ only if they are live). Duties come from the oil company's guidelines and the MDG where they say so, otherwise from general practice, labelled as practice. Do not state salaries or wages: say that minimum wages are fixed by each state and point to the labour department's page. A table of role and duties.",
  },
  {
    id: "running-gst", pillar: "running", path: `${P}/running/gst/`, hi: true, type: "Explainer", wave: 1,
    queries: ["petrol pump gst", "does petrol have gst", "why no gst on petrol", "is gst applicable on petrol pump", "petrol pump gst registration", "petrol pump gst hsn code", "ms petrol hsn code", "petrol pump gst rate", "petrol pump gst number", "petrol pump gst return", "is there any gst on petrol"],
    brief: "GST and a petrol pump: petrol, diesel and the other petroleum products that are outside GST today and what that means (VAT or sales tax applies, set by each state; the dealer's tax rate is the state's), what the dealer must register for under GST (other sales such as lubricants, accessories, convenience store goods, services, and the rates that apply with their dates), what HSN codes are used, how input tax credit works for such a mixed business, and what changes if petrol is ever brought under GST. Use only current statements from the CBIC, GST Council or a Parliament answer, with their date. A table of product and tax treatment. No tax advice: say to ask a chartered accountant. Sources: cbic-gst.gov.in, gst council statements, eparlib.sansad.in.",
  },
  {
    id: "fuels", pillar: "fuels", path: `${P}/fuels/`, hi: true, type: "Pillar", wave: 1,
    queries: ["what is e20 petrol", "e20 petrol kya hai", "e20 petrol law", "e20 petrol rules", "e20 petrol good", "e20 petrol use", "e20 petrol vs xp95", "is ethanol blended petrol good for environment", "e20 petrol list", "e20 पेट्रोल क्या है"],
    brief: "E20 petrol explained: what ethanol blending is and why India does it (the national blending policy and target, with dates), what E20 means (20% ethanol, 80% petrol), the BIS specification for ethanol-blended petrol and where its number is published, how dispensers and the dealer's records handle blended petrol, what the dealer must label or tell customers (only if an official order says it), the vehicle-compatibility statement from the ministry (quote carefully, with its source), and what E20 does to the density range (link the MDG density E20 page by hand: /guides/density/e20-petrol/ only if live). A short table of E10 versus E20. Sources: pib.gov.in press releases of the Ministry of Petroleum, petroleum.nic.in, bis.gov.in. State what is official and what is contested, never take sides.",
  },
  {
    id: "fuels-cng-ev", pillar: "fuels", path: `${P}/fuels/cng-and-ev-charging/`, hi: true, type: "Explainer", wave: 1,
    queries: ["cng petrol pump apply", "how to apply cng petrol pump", "cng petrol pump cost", "cng petrol pump requirements", "cng petrol pump process", "petrol pump and cng", "petrol pump ev charging"],
    brief: "CNG and electric vehicle charging at a petrol pump: whether an existing petrol pump can add a CNG dispenser or an EV charger and who permits it (the oil company, the CGD company for CNG, PESO for gas safety, the state electricity regulator for charging), what the Government of India's guidelines and policies say (quote the notification, ministry and date), what the dealer has to provide (land, electrical load, safety distances), and the difference between a company-owned and dealer-owned arrangement only if sources say. A table of the two options and the permission each needs. Sources: pib.gov.in, petroleum.nic.in, powermin.gov.in, peso.gov.in. If a point depends on the oil company's policy, say to ask the company.",
  },
  {
    id: "customers", pillar: "customers", path: `${P}/customers/`, hi: true, type: "Pillar", wave: 1,
    queries: ["complaint of petrol pump", "petrol pump complaint number", "how to complaint against petrol pump", "petrol pump complaint toll free number", "petrol quality complaint", "petrol density complaint", "पेट्रोल पंप शिकायत", "पेट्रोल पंप शिकायत नंबर", "petrol pump wale ki complaint kaise kare", "petrol pump staff complaint"],
    brief: "How a customer complains about a petrol pump and how a dealer should handle it: the first step at the pump (the complaint and suggestion book that every outlet must keep, with the rule behind it), the oil company's customer care and grievance routes (name them by company; give a phone number or portal only if you read it on that company's own page or the Government's page on the checked date), the national consumer helpline, CPGRAMS for government grievances, Legal Metrology for short delivery, and the Consumer Protection Act for refunds. A table: problem (short delivery, bad quality, overcharging, rude staff, no air or toilet) and where it goes. Dealers: how to answer a complaint the same day. Link the MDG complaint-book page by hand (/guides/customer-service/complaint-book/) only if live. Sources: official portals and PIB.",
  },
  {
    id: "dealership-hpcl", pillar: "dealership", path: `${P}/dealership/hindustan-petroleum/`, hi: true, type: "Explainer", wave: 2,
    queries: ["hpcl dealership", "hpcl dealership apply online", "hpcl dealership advertisement 2026", "hpcl dealership contact number", "hpcl dealership agreement", "hpcl petrol pump dealership", "hindustan petroleum dealership apply"],
    brief: "How to apply for a Hindustan Petroleum retail outlet dealership, in the company's own published words: where HPCL advertises vacancies (its own dealership portal and newspaper advertisements), how the online application works, what an advertisement states about eligibility, the application fee and the draw of lots, how the company says it should be contacted, and the company's own warning about touts and paying anyone for a dealership. Say plainly that a dealership comes only through the company's own advertisement. Do not state a cost, an investment or an income the company has not published. A table of step and where it happens. Sources: hindustanpetroleum.com retail outlet dealership pages, PIB or Parliament answers where they describe the common selection guidelines. Never link iocl.com.",
  },
  {
    id: "dealership-bpcl", pillar: "dealership", path: `${P}/dealership/bharat-petroleum/`, hi: true, type: "Explainer", wave: 2,
    queries: ["bpcl dealership", "bpcl dealership apply online", "bpcl dealership advertisement 2026", "bpcl dealership contact number", "bpcl dealer", "bharat petroleum dealership apply", "bpcl petrol pump dealership"],
    brief: "How to apply for a Bharat Petroleum retail outlet dealership, in the company's own published words: where BPCL advertises vacancies and how its online application works, what an advertisement states about eligibility, the application fee and the draw of lots, how the company says it should be contacted, and its own warning about touts and paying anyone for a dealership. Say plainly that a dealership comes only through the company's own advertisement. Do not state a cost, an investment or an income the company has not published. A table of step and where it happens. Sources: bharatpetroleum.in retail dealership pages, PIB or Parliament answers on the common selection guidelines. Never link iocl.com.",
  },
  {
    id: "dealership-nayara", pillar: "dealership", path: `${P}/dealership/nayara-energy/`, hi: true, type: "Explainer", wave: 2,
    queries: ["nayara dealership", "nayara dealership apply online", "nayara dealership contact number", "nayara petrol pump dealership", "nayara energy dealership", "nayara dealership apply", "nayara pump dealership"],
    brief: "How to apply for a Nayara Energy retail outlet dealership, in the company's own published words: that Nayara is a private oil company and its selection is its own, not the public sector guideline; where it invites applications, what its page asks for, how it says it should be contacted, and any warning it publishes about touts. Say once, in words, where a rule holds only for the public sector companies. Do not state a cost, an investment or an income the company has not published. Sources: nayaraenergy.com dealership pages. Never link iocl.com.",
  },
  {
    id: "licences-renewal", pillar: "licences", path: `${P}/licences/validity-and-renewal/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence renewal", "petrol pump licence renewal online", "peso licence renewal", "petrol pump license validity", "peso license renewal fee", "petrol pump licence expiry", "form xiv licence renewal"],
    brief: "Validity and renewal of a petrol pump's PESO licence in Form XIV: how long a licence runs, the period a renewal is granted for, when the renewal application must reach PESO, what a late application costs, when a licence can no longer be renewed at all, what happens if the layout or the premises change, and the amendment route when the licensee changes. Every figure from the Petroleum Rules 2002 and its amendments, with the rule number and the date checked. A short table of period, deadline and consequence. Sources: peso.gov.in (Petroleum Rules 2002, Amendment Rules 2018 and 2024) and the PESO FAQs.",
  },
  {
    id: "money-running-costs", pillar: "money", path: `${P}/money/running-costs/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump running cost", "petrol pump maintenance cost", "petrol pump operating cost", "petrol pump monthly expenses", "petrol pump electricity bill", "petrol pump total cost", "petrol pump expenses list"],
    brief: "What a petrol pump spends every month, by cost head: the fuel itself bought from the oil company (the dealer's margin is the published commission, link @money-commission), staff, electricity, the licence and verification fees that come back every year, insurance, maintenance of dispensers and tanks, bank and card charges, rent or lease where the land is leased, and the state taxes the dealer collects and pays on. Give a figure only where an official source publishes one (the PESO fee schedule, the Legal Metrology verification fee, the PPAC commission table) with its date; mark every other head as a cost that varies and say what it depends on. Never state a total, a profit or an income, and never suggest what a pump earns. A table of cost head, who sets it and where to check it. Sources: ppac.gov.in, peso.gov.in, consumeraffairs.nic.in.",
  },
  {
    id: "money-working-capital", pillar: "money", path: `${P}/money/working-capital/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-dod-clock"],
    queries: ["petrol pump working capital", "petrol pump cash requirement", "petrol pump stock payment", "petrol pump credit days", "petrol pump tanker payment", "working capital for petrol pump", "petrol pump cash flow"],
    brief: "Working capital at a petrol pump: why the business needs cash in hand before it earns, how a tanker load is paid for (in practice paid to the oil company before or on delivery), how long stock sits in the tank, what customer credit and card settlement do to cash, and the swings that catch a new dealer (a price rise makes the same load cost more, festival demand, a tanker that arrives early). Explain with one made-up worked example that says it is made up, using a stated tank size and a price the reader is told to replace with the day's own, never a real price presented as today's. Say that payment terms differ by oil company and to ask the company. No loan, tax or investment advice: say to ask a bank and a chartered accountant. Mark every practice point as practice. Sources: ppac.gov.in for the commission structure, Parliament answers on dealer payment terms where they exist.",
  },
  {
    id: "site-lease", pillar: "site", path: `${P}/site/land-lease/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump land lease", "petrol pump land lease agreement", "petrol pump land lease rent", "petrol pump land rent", "petrol pump land lease agreement format", "land for petrol pump lease", "petrol pump lease agreement"],
    brief: "Leasing land for a petrol pump: what the lease has to do before the oil company and PESO will accept the site, the papers that show legal possession that PESO asks for with the plan application, why a short lease is a problem when a licence and the build outlast it, that registration and stamp duty are state matters, what the agreement should cover (access, the right to build and to dig, what happens at the end of the term), and the difference between offering your own land against a dealership advertisement and leasing land to a company. Give no draft agreement and no legal advice: say to ask an advocate and to use the oil company's own format. Do not state a rent figure. Sources: peso.gov.in (rule 131 and the FAQ list of land documents), the common selection guidelines, oil company pages where they publish lease terms. Never link iocl.com.",
  },
  {
    id: "site-layout", pillar: "site", path: `${P}/site/layout/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump layout", "petrol pump layout plan", "petrol pump layout plan pdf", "petrol pump design", "petrol pump plan drawing", "petrol pump diagram", "petrol pump site plan"],
    brief: "How a petrol pump is laid out and who approves the drawing: the parts of the site (approach and exit, the forecourt and canopy, the dispenser islands, the underground tanks with their fill points and vents, the sales room, the air and water point, toilets, and the tanker's path), why the drawing must be approved by PESO in Form IX before building under rule 131, what the site plan has to show including everything protected within 100 metres, the undertakings about schools, hospitals of ten beds or more, residential areas and water bodies within 50 metres, where OISD standards set distances, that the licence number is marked on the premises, and what happens when the built pump differs from the approved drawing (rule 146). Say that the oil company supplies its own standard layout and that no drawing here replaces the approved one. A table of element and the rule or standard behind it. Sources: peso.gov.in (Petroleum Rules 2002 rules 131, 133, 146 and the PESO FAQs), oisd.gov.in standards.",
  },
  {
    id: "dealership-jio-bp", pillar: "dealership", path: `${P}/dealership/jio-bp/`, hi: true, type: "Explainer", wave: 2,
    queries: ["jio bp dealership", "jio bp dealership cost", "jio bp dealership apply", "jio bp dealership apply online", "jio bp dealership contact number", "jio bp dealership advertisement", "jio bp dealership form"],
    brief: "How to apply for a Jio-bp (Reliance BP Mobility) fuel station dealership, in the company's own published words: that Jio-bp is a private company and its selection is its own, not the public sector guideline; where it invites applications, what its page asks for, how it says it should be contacted, and any warning it publishes about fake dealership offers. Say once, in words, where a rule holds only for the public sector companies. Do not state a cost, an investment or an income the company has not published. Sources: jiobp.in dealership pages. Never link iocl.com.",
  },
  {
    id: "dealership-company-owned-vs-dealer-owned", pillar: "dealership", path: `${P}/dealership/company-owned-or-dealer-owned/`, hi: true, type: "Explainer", wave: 2,
    queries: ["codo petrol pump", "codo petrol pump meaning", "coco petrol pump meaning", "codo petrol pump full form", "codo petrol pump dealership", "coco petrol pump dealership", "dodo petrol pump"],
    brief: "Company-owned versus dealer-owned petrol pumps explained: what CODO (company-owned, dealer-operated), DODO (dealer-owned, dealer-operated) and COCO (company-owned, company-operated) mean, who owns the land and builds the pump in each, how the selection and any security deposit or fee differ where the guideline says so, and why a COCO outlet is not a dealership a person can apply for. A table of type, who owns, who runs, who invests. Figures only from the published selection guideline or a Parliament answer, with the date checked; say where it holds only for the public sector companies. No income or profit figures. Sources: the common dealer selection guidelines on an oil company site (not iocl.com), Parliament answers on eparlib.sansad.in or sansad.in.",
  },
  {
    id: "site-highway-access", pillar: "site", path: `${P}/site/highway-access/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump on national highway permission", "nhai noc for petrol pump", "petrol pump access permission morth", "petrol pump highway noc", "petrol pump on state highway rules", "morth guidelines petrol pump access", "fuel station access national highway"],
    brief: "Access permission for a petrol pump on a national or state highway: why a pump beside a national highway needs the road ministry's access permission before it can open, which MoRTH guideline governs it, the distance and layout points the guideline sets (with the clause and date checked), who to apply to and through which portal, any licence fee or bank guarantee the guideline states, and that state highways follow the state's own rules. Give no figure that is not in the circular on the day. Sources: morth.nic.in circulars on access to wayside amenities and fuel stations, the NHAI or MoRTH online access permission portal pages, Parliament answers.",
  },
  {
    id: "safety-fire-extinguishers", pillar: "safety", path: `${P}/safety/fire-extinguishers/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-mock-drill"],
    queries: ["fire extinguisher at petrol pump", "fire extinguisher used in petrol pump", "petrol pump fire extinguisher", "fire extinguisher for petrol pump price", "fire fighting petrol pump", "what fire extinguisher for petrol", "petrol pump safety equipment"],
    brief: "Fire extinguishers at a petrol pump: which types are kept (dry chemical powder, foam, CO2 and why water is not used on a petrol fire), how many and where, the sand buckets and fire blanket, who checks them and how often, and that the rule comes from the PESO licence conditions and OISD standards. Give numbers only where the official text states them, with the source and date; otherwise say where the outlet's PESO licence and the oil company's checklist set them. No product prices. Sources: peso.gov.in (Petroleum Rules 2002 and licence conditions), oisd.gov.in standards for retail outlets, bis.gov.in for extinguisher standards.",
  },
  {
    id: "safety-earthing", pillar: "safety", path: `${P}/safety/earthing-and-bonding/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-equipment-audit"],
    queries: ["petrol pump earthing", "petrol pump earthing system", "petrol station earthing", "tanker earthing at petrol pump", "earthing and bonding petrol pump", "static electricity petrol pump", "earthing pit petrol pump"],
    brief: "Earthing and bonding at a petrol pump: why static electricity is a fire risk around petrol, what earthing and bonding mean in plain words, which parts are earthed (tanks, dispensers, pipelines, the canopy, electrical panels), why the tanker is earthed before it unloads, how earthing is tested and how often where an official text says so, and which rule or standard requires it. Every requirement with its source and the date checked; mark practice as practice. Sources: peso.gov.in (Petroleum Rules 2002 rules on electrical equipment and static), oisd.gov.in standards, the Central Electricity Authority regulations where relevant.",
  },
  {
    id: "safety-signage", pillar: "safety", path: `${P}/safety/safety-signs/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump safety signs", "petrol pump warning sign", "petrol pump safety rules in india", "petrol pump safety poster", "no smoking sign petrol pump", "switch off mobile petrol pump sign", "petrol pump safety rules"],
    brief: "Safety signs a petrol pump must show: no smoking and no naked flame, switch off the engine, the licence number and its display, emergency phone numbers, fire point and assembly signs, and the notices for customers. For each say which rule or standard requires it with the date checked, and mark signs that are only oil company practice as practice. Explain the mobile phone sign plainly without claims the sources do not make. Sources: peso.gov.in (Petroleum Rules 2002, the licence conditions), oisd.gov.in standards, Legal Metrology rules for price and measure displays where relevant.",
  },
  {
    id: "safety-spill", pillar: "safety", path: `${P}/safety/spill-and-leak/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol spill at petrol pump", "petrol spillage", "petrol spill clean up", "petrol spill kit", "fuel leak at petrol pump", "underground tank leak petrol pump", "petrol spillage fire extinguisher"],
    brief: "What to do in a fuel spill or a leak at a petrol pump: the first steps in a small spill at a nozzle (stop dispensing, no ignition, absorb with sand, keep vehicles away), a larger spill during tanker unloading, a suspected leak from an underground tank or pipeline, and who must be told (the oil company, PESO for an accident under the Petroleum Rules, the fire service). Each duty with its rule and date checked; practice marked as practice. No promise that any step makes a site safe. Sources: peso.gov.in (Petroleum Rules 2002, the rule on reporting accidents), oisd.gov.in standards, cpcb.nic.in on soil and groundwater from fuel stations.",
  },
  {
    id: "equipment-nozzles", pillar: "equipment", path: `${P}/equipment/nozzles/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump nozzle", "petrol pump nozzle mechanism", "petrol pump nozzle parts", "petrol pump nozzle auto cut off", "petrol and diesel nozzle size difference", "petrol pump nozzle pipe", "why petrol pump nozzle stops"],
    brief: "Fuel dispenser nozzles in plain words: the parts of a nozzle (spout, lever, hose, breakaway coupling), how the automatic cut-off senses a full tank and stops the flow, why a diesel spout is usually wider than a petrol spout so a petrol car cannot easily take a diesel nozzle, the vapour-recovery nozzle where the rules require one (link @equipment-vrs), and who checks nozzles. Figures and sizes only from a standard or rule opened that day with its date; otherwise mark as practice. No prices. Sources: bis.gov.in standards for dispensing nozzles, Legal Metrology rules for dispensers, cpcb.nic.in on vapour recovery.",
  },
  {
    id: "equipment-dispenser", pillar: "equipment", path: `${P}/equipment/dispenser-parts/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dispenser", "fuel dispenser parts", "petrol dispenser machine parts", "how does petrol pump meter work", "pulser in fuel dispenser"],
    brief: "Inside a fuel dispenser: the pump, the flow meter, the pulser and the display, how a litre is measured and shown, and what Legal Metrology verifies. Facts only from a standard or rule opened that day, with its date. Sources: Legal Metrology; standards (bis.gov.in, consumeraffairs.nic.in).",
  },
  {
    id: "equipment-automation", pillar: "equipment", path: `${P}/equipment/automation/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump automation", "outlet automation", "petrol pump automation system", "retail outlet automation oil company"],
    brief: "Outlet automation: what it is and what it records (sales, tank stock, dispenser readings sent to the oil company). Sources: oil company public pages (not iocl.com); the live MDG guide page /guides/automation/ if it exists.",
  },
  {
    id: "equipment-tank-gauge", pillar: "equipment", path: `${P}/equipment/tank-gauge/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-broken-dip"],
    queries: ["petrol pump tank level gauge", "dip stick petrol pump", "automatic tank gauge", "how stock is measured in petrol pump tank"],
    brief: "Tank level gauges and how stock is read: the dip rod and the automatic tank gauge, in plain words. Sources: oil company technical pages; standards (bis.gov.in, oisd.gov.in, peso.gov.in).",
  },
  {
    id: "running-attendant-duties", pillar: "running", path: `${P}/running/nozzle-attendant-duties/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-staff-rewards"],
    queries: ["petrol attendant duties", "petrol pump attendant work", "nozzle man duty petrol pump", "petrol pump worker job"],
    brief: "What a nozzle attendant does in a shift: the rules that bind the job (engine off, no smoking, zero on the display, a bill on request) with their sources, and the rest marked as practice. Sources: practice; PESO; Legal Metrology; oil company training material if public.",
  },
  {
    id: "running-manager-duties", pillar: "running", path: `${P}/running/manager-duties/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump manager work", "petrol pump manager duties", "petrol pump manager job"],
    brief: "What a pump manager does in a day: records, stock, shift hand-over, staff, and the rules each task follows with its source; practice marked as practice. Sources: practice; PESO; Legal Metrology; oil company guidelines.",
  },
  {
    id: "fuels-premium-petrol", pillar: "fuels", path: `${P}/fuels/premium-petrol/`, hi: true, type: "Explainer", wave: 2,
    queries: ["premium petrol cost", "premium petrol vs normal petrol", "what is premium petrol", "speed petrol difference"],
    brief: "Premium petrol: what is different and what the rules say; no prices and no performance claims beyond the source's own words. Sources: bis.gov.in petrol specification; oil company public product pages (not iocl.com); PIB/MoPNG.",
  },
  {
    id: "fuels-diesel-grades", pillar: "fuels", path: `${P}/fuels/diesel-grades/`, hi: true, type: "Explainer", wave: 2,
    queries: ["bs6 diesel", "diesel grades in india", "biodiesel blend petrol pump", "bs vi diesel specification"],
    brief: "Diesel at the pump: BS VI and blends; only figures the source states, with date. Sources: bis.gov.in diesel specification; PIB; MoPNG.",
  },
  {
    id: "customers-short-delivery", pillar: "customers", path: `${P}/customers/short-delivery/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump less petrol", "how to check petrol quantity", "5 litre measure petrol pump", "petrol pump cheating complaint"],
    brief: "Short delivery of fuel: how a customer can check the quantity and where to complain; no legal advice, no promise of outcome. Sources: Legal Metrology Act 2009 and rules; consumerhelpline.gov.in; the oil company grievance route.",
  },
  {
    id: "money-price-build-up", pillar: "money", path: `${P}/money/petrol-price-build-up/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol price breakup", "petrol price structure india", "how petrol price is decided", "dealer commission in petrol price"],
    brief: "How the retail price of a litre of petrol is built up: the dealer commission, central excise duty, VAT and the crude and refinery parts, with the figures the source states and its date; no price forecast. Sources: PPAC price build-up; PIB; petroleum.nic.in.",
  },
  {
    id: "fuels-ethanol-100", pillar: "fuels", path: `${P}/fuels/flex-fuel-and-e100/`, hi: true, type: "Explainer", wave: 2,
    queries: ["e100 petrol pump", "flex fuel vehicles india", "e20 petrol", "ethanol blended petrol"],
    brief: "Flex-fuel vehicles and E100 at the pump: what E20 and E100 are and what the government has stated about them, only figures the source states, with date. Sources: PIB; MoPNG.",
  },
  {
    id: "customers-quality-complaint", pillar: "customers", path: `${P}/customers/fuel-quality-complaint/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol quality complaint", "bad petrol complaint", "adulterated petrol complaint", "petrol pump complaint number"],
    brief: "A fuel quality complaint: what a customer can do, where the sample test is and where to write; no legal advice, no promise of outcome. Sources: oil company grievance pages; BIS; MDG sampling pages.",
  },
  {
    id: "customers-free-services", pillar: "customers", path: `${P}/customers/free-services/`, hi: true, type: "Explainer", wave: 2,
    queries: ["free air at petrol pump", "petrol pump toilet rule", "drinking water petrol pump", "free services petrol pump"],
    brief: "Free air, drinking water and toilets at a petrol pump: what the guidelines require and what is practice. Sources: oil company guidelines; link MDG toilet rules page.",
  },
  {
    id: "customers-refund", pillar: "customers", path: `${P}/customers/refund-and-consumer-court/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump refund", "consumer court petrol pump", "fuel complaint consumer forum", "petrol pump overcharging complaint"],
    brief: "Refund and consumer court for a fuel complaint: what the Consumer Protection Act 2019 and the National Consumer Helpline say; no legal advice. Sources: Consumer Protection Act 2019; consumerhelpline.gov.in.",
  },
  {
    id: "safety-mobile-phone", pillar: "safety", path: `${P}/safety/mobile-phone-at-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["mobile phone petrol pump", "can we use phone at petrol pump", "phone at petrol pump danger", "mobile phone ban at petrol pump"],
    brief: "Using a mobile phone at a petrol pump: what the rules and official safety guidance actually say, without myths. Sources: PESO; OISD; Parliament answers; oil company guidelines.",
  },
  {
    id: "running-marketing-discipline", pillar: "running", path: `${P}/running/marketing-discipline-guidelines/`, hi: true, type: "Explainer", wave: 2,
    queries: ["ms hsd control order", "petrol pump adulteration rules", "marketing discipline guidelines", "petrol pump penalty adulteration"],
    brief: "The marketing discipline guidelines and the control order that bind a dealer on adulteration, sealing and sales, as the source states them. Sources: petroleum.nic.in; indiacode.nic.in; MoPNG; PIB.",
  },
  {
    id: "site-land-size", pillar: "site", path: `${P}/site/land-size-required/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump land size in feet", "land required for petrol pump", "plot size required for petrol pump", "petrol pump ke liye jameen kitni chahiye"],
    brief: "Scope: Land size for a petrol pump: frontage and depth the oil companies ask. Sources: HPCL, BPCL, Nayara and Jio-bp dealership pages and advertisement notices; MDG 2024 guideline on petroleum.nic.in; Petroleum Rules 2002 on indiacode.nic.in; PESO.",
  },
  {
    id: "licences-petroleum-classes", pillar: "licences", path: `${P}/licences/petroleum-classes/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petroleum class a and class b", "petroleum class a b c", "class a class b petroleum products"],
    brief: "Scope: Class A, B and C petroleum: what the classes mean and which one a pump sells. Sources: Petroleum Act 1934 and Petroleum Rules 2002 on indiacode.nic.in; peso.gov.in.",
  },
  {
    id: "customers-digital-payments", pillar: "customers", path: `${P}/customers/pay-by-upi-or-card/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump upi payment", "how to pay at petrol pump", "are upi payments free", "petrol pump card payment charge"],
    brief: "Scope: Paying for petrol by UPI or card: extra charges, refunds and failed payments. Sources: RBI notifications (MDR, zero charge on UPI); PIB; MoPNG; NPCI public pages; Parliament answers.",
  },
  {
    id: "customers-bill-gst", pillar: "customers", path: `${P}/customers/petrol-bill-and-gst/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump bill receipt", "does petrol have gst", "is gst applicable on petrol pump", "petrol pump gst bill"],
    brief: "Scope: Petrol bill and GST: is there GST on petrol and what the bill shows. Sources: CBIC / cbic-gst.gov.in; GST Council PIB releases; Legal Metrology rules; Parliament answers.",
  },
  {
    id: "safety-tanker-unloading", pillar: "safety", path: `${P}/safety/tanker-unloading/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-decantation"],
    queries: ["petrol pump tanker unloading", "fuel tanker unloading procedures"],
    brief: "Scope: Tanker unloading at a petrol pump: the safety steps the rules and OISD ask for. Sources: OISD standards and guidelines (oisd.gov.in, read with curl); Petroleum Rules 2002 on indiacode.nic.in; PESO.",
  },
  {
    id: "equipment-cctv", pillar: "equipment", path: `${P}/equipment/cctv-cameras/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump cctv", "petrol pump cctv camera", "petrol pump cctv footage"],
    brief: "Scope: CCTV cameras at a petrol pump: whether any rule or guideline requires them. Sources: MDG 2024 guideline and oil company RO standards; OISD; PESO; state home department orders only if on an official site. If no primary source states a requirement, say so on the page and keep it short.",
  },
  {
    id: "running-density-check", pillar: "running", path: `${P}/running/density-check/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-density-15"],
    queries: ["petrol pump par density kaise check kare", "what is density in petrol pump", "petrol pump par density kitni honi chahie"],
    brief: "Scope: Density at a petrol pump: what it is, how it is checked and what the number means. Sources: BIS IS 2796 and IS 1460 on bis.gov.in; Marketing discipline guidelines; PPAC; PIB; MoPNG.",
  },
  {
    id: "fuels-biofuel-outlets", pillar: "fuels", path: `${P}/fuels/biodiesel-and-biofuel/`, hi: true, type: "Explainer", wave: 2,
    queries: ["biodiesel petrol pump", "biofuel petrol pump", "biodiesel petrol pump in india"],
    brief: "Scope: Biodiesel and biofuel at a petrol pump: what the policy says and what is sold. Sources: National Policy on Biofuels (petroleum.nic.in, mnre.gov.in); PIB; MoPNG; Parliament answers; oil company pages.",
  },
  {
    id: "dealership-chayan-portal", pillar: "dealership", path: `${P}/dealership/dealer-chayan-portal/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealer chayan", "petrol pump dealer chayan 2026 registration", "petrol pump dealership advertisement 2026", "petrol pump dealer chayan 2026 opening date"],
    brief: "Scope: Petrol Pump Dealer Chayan: the official portal, its advertisements and how to register. Sources: petrolpumpdealerchayan.in (read with curl if fetch fails); OMC dealer selection brochures (HPCL, BPCL pages); PIB; Parliament answers. Never state a future opening date that the portal or an OMC does not publish.",
  },
  {
    id: "dealership-fuel-companies", pillar: "dealership", path: `${P}/dealership/fuel-companies-in-india/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump company list in india", "petrol pump company name list", "fuel companies in india", "petrol station companies in india"],
    brief: "Scope: Which companies run petrol pumps in India and how many pumps each has. Sources: PPAC retail outlet / marketing infrastructure data (ppac.gov.in); MoPNG resolution on authorisation to market transportation fuels (2019) on petroleum.nic.in / egazette; PIB; Parliament answers.",
  },
  {
    id: "dealership-transfer", pillar: "dealership", path: `${P}/dealership/transfer-of-dealership/`, hi: true, type: "Explainer", wave: 2,
    queries: ["can petrol pump dealership be transferred", "petrol pump dealership transfer", "how to transfer ownership of petrol pump", "indian oil petrol pump dealership transfer"],
    brief: "Scope: Can a petrol pump dealership be transferred or sold? Reconstitution and legal heirs. Sources: OMC dealer selection brochures (clauses on reconstitution, death of dealer, legal heirs); MDG 2024; Parliament answers; Petroleum Rules 2002 on transfer of licence (indiacode). If no primary source states the transfer rule, set the topic back to needs-data.",
  },
  {
    id: "licences-peso-status-check", pillar: "licences", path: `${P}/licences/check-peso-licence-status/`, hi: true, type: "Explainer", wave: 2,
    queries: ["peso license status check online", "peso license check", "petrol pump license verification", "peso license download"],
    brief: "Scope: How to check a PESO licence and its status online. Sources: peso.gov.in online licensing pages (read with curl and pdftotext); Petroleum Rules 2002 on indiacode.nic.in; PIB on PESO online services.",
  },
  {
    id: "licences-petroleum-rules-2002", pillar: "licences", path: `${P}/licences/petroleum-rules-2002/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petroleum rules 2002", "petrol pump rules 2002", "petroleum rules 2002 rule 144", "petroleum rules 2002 latest amendment", "petrol pump rules and regulations"],
    brief: "Scope: Petroleum Rules 2002: the parts that apply to a petrol pump. Sources: Petroleum Rules 2002 on indiacode.nic.in and peso.gov.in; amendment notifications on egazette / peso.gov.in; Petroleum Act 1934.",
  },
  {
    id: "running-inspections", pillar: "running", path: `${P}/running/who-can-inspect-a-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump inspection officer", "petrol pump checking officer", "petrol pump inspection report", "petrol pump inspector"],
    brief: "Scope: Who can inspect a petrol pump and what they check. Sources: MS and HSD Order 2005 (inspection, search, sampling clauses) on ppac.gov.in / petroleum.nic.in / egazette; Legal Metrology Act 2009 s.15 on indiacode; Petroleum Rules 2002 inspection rule; MDG 2024.",
  },
  {
    id: "site-agricultural-land", pillar: "site", path: `${P}/site/agricultural-land/`, hi: true, type: "Explainer", wave: 2,
    queries: ["can we open petrol pump on agriculture land", "petrol pump on agricultural land", "petrol pump land conversion", "petrol pump land rules"],
    brief: "Scope: Can a petrol pump be built on agricultural land? Land conversion explained. Sources: OMC dealer selection brochures (land clauses: conversion to non-agricultural / commercial use and when it must be done); MDG brochure on hpcl/bpcl sites; state revenue department pages only if official; say conversion law is by state.",
  },
  {
    id: "fuels-adblue", pillar: "fuels", path: `${P}/fuels/adblue-def/`, hi: true, type: "Explainer", wave: 2,
    queries: ["adblue petrol pump", "adblue petrol pump price", "adblue fuel pump", "def at petrol pump"],
    brief: "Scope: AdBlue (diesel exhaust fluid) at petrol pumps: what it is and why BS-VI diesels need it. Sources: BIS standard for DEF (IS 17042) on bis.gov.in; MoRTH BS-VI notification on morth.nic.in / egazette; PIB; oil company product pages (HPCL, BPCL). No price unless an official page states it, dated.",
  },
  {
    id: "dealership-ex-servicemen", pillar: "dealership", path: `${P}/dealership/ex-servicemen/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump for ex servicemen", "petrol pump dealership for ex servicemen", "ex servicemen petrol pump scheme", "petrol pump allotment procedure for ex servicemen", "ex servicemen petrol pump kaise khole"],
    brief: "Scope: Petrol pump dealership for ex-servicemen: the defence category explained. Sources: Dealer selection brochure June 2023 (petrolpumpdealerchayan.in, HPCL, BPCL pages): defence category, who qualifies, groups, certificate; Directorate General Resettlement (dgrindia.gov.in) pages on oil product agencies; Parliament answers. Go deeper than the eligibility page's one line on the 8% share.",
  },
  {
    id: "dealership-rural-outlet", pillar: "dealership", path: `${P}/dealership/rural-retail-outlet/`, hi: true, type: "Explainer", wave: 2,
    queries: ["rural petrol pump dealership", "kisan seva kendra petrol pump dealership", "rural petrol pump land requirement", "rural petrol pump dealership cost", "kisan seva kendra petrol pump kaise khole"],
    brief: "Scope: Rural petrol pump dealership: how it differs from a regular one. Sources: Dealer selection brochure June 2023 and BPCL DSG 2023 (Regular vs Rural retail outlet: definitions, land, fees, security deposit, selection); Parliament answers on rural outlets and Kisan Seva Kendra (name Indian Oil in words, never link iocl.com); PIB.",
  },
  {
    id: "customers-petrol-in-bottle", pillar: "customers", path: `${P}/customers/petrol-in-bottle/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol in bottle rules", "petrol in bottle allowed or not", "petrol in bottle ban", "petrol pump bottle rule", "can i buy petrol in a can"],
    brief: "Scope: Can you buy petrol in a bottle? What the rules say. Sources: Petroleum Rules 2002 on indiacode.nic.in and peso.gov.in (Form XIV condition 16, rules on containers for petroleum class A); PESO circulars or advisories on peso.gov.in (read with curl); district or state orders only on official sites, dated.",
  },
  {
    id: "customers-no-helmet-no-petrol", pillar: "customers", path: `${P}/customers/no-helmet-no-petrol/`, hi: true, type: "Explainer", wave: 2,
    queries: ["no helmet no petrol rule", "no helmet no petrol which state", "no helmet no petrol policy", "no helmet no petrol rule comes into force in"],
    brief: "Scope: No helmet, no petrol: where the rule comes from and which places have it. Sources: Motor Vehicles Act 1988 s.129 on indiacode.nic.in; state government, transport department, police or district orders on official .gov.in / .nic.in sites only (dated); PIB; MoRTH. If no official order can be opened, set to needs-data.",
  },
  {
    id: "running-opening-hours", pillar: "running", path: `${P}/running/opening-hours/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump timing in india", "petrol pump 24 hours open", "petrol pump timing", "petrol pump working hours"],
    brief: "Scope: Petrol pump timings: what the rules say about opening hours. Sources: MDG 2024 (bharatpetroleum.in PDF): working hours, display of working hours, related irregularities; HPCL retail outlets brochure (mandatory facilities incl. display of working hours); BPCL DSG 2023; Parliament answers. Opening hours set per outlet by the oil company: say so if that is what the sources show.",
  },
  {
    id: "running-staff-uniform", pillar: "running", path: `${P}/running/staff-uniform/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump staff uniform", "petrol pump staff designation", "petrol pump uniform rules"],
    brief: "Scope: Petrol pump staff uniform: what the oil companies' guidelines ask. Sources: MDG 2024 (uniform and staff clauses, irregularity lists); HPCL / BPCL dealer pages; Petroleum Rules 2002 (rule 118 supervision; any clothing clause). If no primary source states a uniform requirement, set to needs-data.",
  },
  {
    id: "fuels-cbg-satat", pillar: "fuels", path: `${P}/fuels/compressed-biogas/`, hi: true, type: "Explainer", wave: 2,
    queries: ["cbg petrol pump", "satat scheme cbg", "satat scheme details", "compressed biogas pump", "satat scheme full form"],
    brief: "Scope: Compressed biogas (CBG) at petrol pumps and the SATAT scheme. Sources: SATAT pages on mopng.gov.in / petroleum.nic.in; PIB releases on SATAT and CBG sale at retail outlets (dated counts); Parliament answers; CBG blending obligation notifications. No plant economics or subsidy promises.",
  },
  {
    id: "fuels-lng-trucks", pillar: "fuels", path: `${P}/fuels/lng-for-trucks/`, hi: true, type: "Explainer", wave: 2,
    queries: ["lng station in india", "lng fuel station", "lng for trucks india", "lng station near me"],
    brief: "Scope: LNG for trucks at fuel stations in India. Sources: PIB releases on LNG stations (dated counts); MoPNG; PESO (Static and Mobile Pressure Vessels (Unfired) Rules 2016 on peso.gov.in / indiacode); Parliament answers; oil company pages (HPCL, BPCL). No prices unless an official dated page states them.",
  },
  {
    id: "customers-diesel-in-drum", pillar: "customers", path: `${P}/customers/diesel-in-drum-or-can/`, hi: true, type: "Explainer", wave: 2,
    queries: ["can petrol pump give diesel in bottle", "diesel in jerry can rules", "diesel in drum from petrol pump", "can petrol pump give petrol in jerry cans", "diesel pump for drum"],
    brief: "Scope: Can a petrol pump fill diesel in a drum, jerry can or bottle? What the rules say. Sources: Petroleum Rules 2002 (indiacode.nic.in / peso.gov.in): Form XIV conditions on filling containers, rules on containers for petroleum Class B (diesel), quantities a person may keep without a licence; Parliament answers or PIB on sale in loose containers. Do not repeat the petrol-in-bottle page; link to it.",
  },
  {
    id: "customers-check-fuel-price", pillar: "customers", path: `${P}/customers/check-todays-fuel-price/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol price today", "how to check petrol price", "petrol price sms", "diesel price today", "petrol price change time"],
    brief: "Scope: How to check today's petrol and diesel price at your pump, and when it changes. Sources: PPAC (ppac.gov.in) price pages; PIB on daily price revision (June 2017) and current pricing; oil companies' own price pages and SMS codes (HPCL, BPCL; Indian Oil named in words only, never link iocl.com); MDG 2024 on price display. No price figures that are not dated on an official page.",
  },
  {
    id: "customers-pump-locator", pillar: "customers", path: `${P}/customers/find-a-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump near me", "petrol pump locator hpcl", "nearest petrol pump on highway", "petrol pump near me open now", "bharat petroleum pump locator"],
    brief: "Scope: Finding a petrol pump near you: the oil companies' own locators. Sources: Oil companies' own locator pages and apps (HPCL, BPCL, Jio-bp, Nayara, Shell; Indian Oil named in words only, never link iocl.com); PIB or Parliament answers for dated outlet counts; MDG 2024 or company pages on 24-hour outlets if stated. No third-party apps.",
  },
  {
    id: "running-dry-out", pillar: "running", path: `${P}/running/dry-out-and-closure/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dry out", "petrol pump closed today", "petrol pump strike", "petrol pump running dry", "petrol pump closed news"],
    brief: "Scope: When a petrol pump runs dry or shuts: what the dealer guidelines say. Sources: MDG 2024 (bharatpetroleum.in PDF): clauses on dry outs, stock, non-operation, closure and penalties; Parliament answers and PIB releases on dry outs and supply (dated); Essential Commodities Act orders if a primary source applies. No news reporting of particular strikes; if no primary source covers a point, leave it out.",
  },
  {
    id: "running-display-boards", pillar: "running", path: `${P}/running/display-boards/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-wall-papers"],
    queries: ["petrol pump display board", "petrol pump rules and regulations for customers", "petrol pump ke niyam", "petrol pump rules in hindi", "petrol pump price display"],
    brief: "Scope: What a petrol pump must display: prices, density, timings and other boards. Sources: MDG 2024 (bharatpetroleum.in PDF): clause 1.6 and the display list (prices, density, working hours, contact numbers, complaint book, facilities); Legal Metrology rules if any apply; Petroleum Rules 2002 display conditions. Do not repeat the safety-signs page (safety signs live there); link to it.",
  },
  {
    id: "equipment-solar", pillar: "equipment", path: `${P}/equipment/solar-panels/`, hi: true, type: "Explainer", wave: 2,
    queries: ["solar petrol pump", "solar panel at petrol pump", "solarised retail outlets", "petrol pump solar power"],
    brief: "Scope: Solar panels at petrol pumps: how many outlets run on solar. Sources: PIB releases and Parliament answers on solarised retail outlets (dated counts by company); MoPNG annual report; oil companies' own sustainability pages (HPCL, BPCL). No savings or cost promises.",
  },
  {
    id: "fuels-hydrogen", pillar: "fuels", path: `${P}/fuels/hydrogen-stations/`, hi: true, type: "Explainer", wave: 2,
    queries: ["hydrogen fuel station india", "hydrogen petrol pump", "hydrogen car fuel station in india", "hydrogen refuelling station"],
    brief: "Scope: Hydrogen at fuel stations in India: where it is sold and what the rules say. Sources: PIB releases on hydrogen dispensing stations and hydrogen buses (dated); MNRE National Green Hydrogen Mission pages (mnre.gov.in); PESO notes or rules on hydrogen (Gas Cylinders Rules 2016, SMPV(U) Rules 2016) on peso.gov.in; Parliament answers. No prices unless dated on an official page.",
  },
  {
    id: "money-fleet-cards", pillar: "money", path: `${P}/money/fleet-cards/`, hi: true, type: "Explainer", wave: 2,
    queries: ["fleet card", "hp drivetrack card", "bpcl smartfleet card", "fleet card for petrol pump", "fuel card for transporters"],
    brief: "Scope: Fleet cards at petrol pumps: how transport companies pay for fuel. Sources: Oil companies' own fleet card pages (HPCL DriveTrack Plus, BPCL SmartFleet; Indian Oil XTRAPOWER named in words only, never link iocl.com); MDG 2024 on card acceptance at outlets; PIB if any. Describe what the companies publish; no fee figures unless dated on the company page; no advice.",
  },
  {
    id: "dealership-shell", pillar: "dealership", path: `${P}/dealership/shell-india/`, hi: true, type: "Explainer", wave: 2,
    queries: ["shell petrol pump dealership", "shell petrol pump dealership apply online", "shell petrol pump dealership cost", "shell petrol pump franchise", "शेल पेट्रोल पंप डीलरशिप"],
    brief: "Scope: Shell petrol pump dealership in India: what the company publishes. Sources: Shell India's own retail / dealership page (shell.in); Shell company dealer-selection notices; PIB or Parliament answers naming Shell as a private retailer (dated). Never invent a cost; say what Shell publishes and that payment to anyone for a dealership is a fraud sign.",
  },
  {
    id: "dealership-agreement-termination", pillar: "dealership", path: `${P}/dealership/dealer-agreement-and-termination/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership agreement", "petrol pump dealership terms and conditions", "petrol pump dealership cancelled", "petrol pump dealer termination", "पेट्रोल पंप डीलरशिप एग्रीमेंट"],
    brief: "Scope: Petrol pump dealership agreement: terms, and when a dealership can be terminated. Sources: MDG 2024 (bharatpetroleum.in PDF, read with curl and pdftotext): the dealership agreement, term, termination, suspension and penalty clauses; Parliament answers on dealer termination (dated). Only clauses the guideline states; no advice.",
  },
  {
    id: "running-dealer-grievance", pillar: "running", path: `${P}/running/dealer-grievance-redressal/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealer complaint", "petrol pump dealer grievance", "dealer complaint oil company", "oil company dealer dispute arbitration", "पेट्रोल पंप डीलर शिकायत"],
    brief: "Scope: Petrol pump dealer complaints against the oil company: where a dealer can go. Sources: MDG 2024 (bharatpetroleum.in PDF): grievance, dispute and arbitration clauses; Parliament answers and PIB on dealer grievance redressal (dated); the oil companies' own dealer grievance pages (HPCL, BPCL). Only what sources state.",
  },
  {
    id: "running-dealer-records", pillar: "running", path: `${P}/running/dealer-records-and-registers/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-declarations", "gen-daily-books"],
    queries: ["petrol pump registers", "petrol pump records", "petrol pump stock register", "petrol pump dip register", "पेट्रोल पंप रजिस्टर"],
    brief: "Scope: Records and registers a petrol pump dealer must keep. Sources: MDG 2024 (bharatpetroleum.in PDF): records and registers clauses (stock, dip, sales, density, complaint book); Legal Metrology rules on registers if any; Petroleum Rules 2002 records conditions. If a register is not named in a primary source, leave it out.",
  },
  {
    id: "safety-oisd-standards", pillar: "safety", path: `${P}/safety/oisd-standards-for-retail-outlets/`, hi: true, type: "Explainer", wave: 2,
    queries: ["oisd standards petrol pump", "oisd 118 layouts", "oisd standard for retail outlets", "oisd guidelines petrol pump", "OISD क्या है"],
    brief: "Scope: OISD standards for petrol pumps: what they are and which ones apply. Sources: oisd.gov.in (read with curl/pdftotext): what OISD is, the list of standards and guidelines that cover retail outlets (for example the layout and fire protection standards), with their numbers and years only as shown on the site; MoPNG page on OISD; Parliament answers. Do not repeat the fire-extinguisher, earthing or tanker-unloading pages: link to them.",
  },
  {
    id: "equipment-flameproof-fittings", pillar: "equipment", path: `${P}/equipment/flameproof-electrical-fittings/`, hi: true, type: "Explainer", wave: 2,
    queries: ["flameproof equipment petrol pump", "hazardous area petrol pump", "petrol pump electrical safety", "hazardous area classification", "पेट्रोल पंप बिजली सुरक्षा"],
    brief: "Scope: Electrical fittings at a petrol pump: hazardous areas and flameproof equipment. Sources: Petroleum Rules 2002 (indiacode.nic.in) conditions on electrical installations; PESO (peso.gov.in, curl) circulars on electrical equipment; BIS (bis.gov.in) standard titles for flameproof equipment and area classification only as listed there; OISD (oisd.gov.in). Plain words: what a hazardous area is and why fittings differ. No design figures unless a source states them.",
  },
  {
    id: "licences-cng-station", pillar: "licences", path: `${P}/licences/cng-station-licence/`, hi: true, type: "Explainer", wave: 2,
    queries: ["cng pump licence", "cng station licence", "cng pump licence process", "cng filling station licence", "सीएनजी पंप लाइसेंस"],
    brief: "Scope: CNG station licence in India: who gives it and what it covers. Sources: PESO (peso.gov.in, curl): licensing of CNG stations under the Gas Cylinders Rules 2016 / SMPV(U) Rules 2016; PNGRB (pngrb.gov.in) authorisation of CGD networks and CNG stations; PIB and Parliament answers (dated). No fees unless on the official page with date. Link to the cng-and-ev page rather than repeat it.",
  },
  {
    id: "customers-wrong-fuel", pillar: "customers", path: `${P}/customers/wrong-fuel-in-vehicle/`, hi: true, type: "Explainer", wave: 2,
    queries: ["wrong fuel filled in car petrol pump", "diesel in petrol car what to do", "petrol in diesel car", "galat fuel dalwa diya"],
    brief: "Scope: Wrong fuel in your vehicle at a petrol pump: what to do and who is responsible. Sources: Consumer Protection Act 2019 (indiacode.nic.in); consumerhelpline/NCH pages (consumerhelpline.gov.in, consumeraffairs.nic.in); oil company customer grievance pages (HPCL, BPCL); only what sources state.",
  },
  {
    id: "money-price-differs-by-state", pillar: "money", path: `${P}/money/why-petrol-price-differs-by-state/`, hi: true, type: "Explainer", wave: 2,
    queries: ["why petrol price different in different states", "petrol price in all states", "state wise petrol vat", "petrol sasta kis rajya me"],
    brief: "Scope: Why petrol and diesel prices differ from state to state: VAT and other levies. Sources: PPAC (ppac.gov.in) price build-up and state-wise VAT tables; PIB; Parliament answers on state VAT.",
  },
  {
    id: "safety-smoking", pillar: "safety", path: `${P}/safety/smoking-at-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["is smoking at petrol pump illegal", "smoking at petrol pump fine", "petrol pump me smoking"],
    brief: "Scope: Smoking at a petrol pump: what the rules say. Sources: Petroleum Rules 2002 (smoking and naked lights rule, indiacode.nic.in or peso.gov.in); COTPA 2003; OISD.",
  },
  {
    id: "running-non-fuel-retail", pillar: "running", path: `${P}/running/non-fuel-retail/`, hi: true, type: "Explainer", wave: 2,
    queries: ["convenience store at petrol pump india", "atm at petrol pump", "non fuel retail petrol pump", "petrol pump me shop"],
    brief: "Scope: Shops, ATMs and other non-fuel business at a petrol pump: what the oil companies allow. Sources: MoPNG/PIB on non-fuel revenue at retail outlets; HPCL/BPCL/Nayara/Jio-bp published pages on convenience stores; dealer guidelines.",
  },
  {
    id: "running-water-in-fuel", pillar: "running", path: `${P}/running/water-in-fuel/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-water-ingress", "gen-water-dip"],
    queries: ["water in petrol pump tank", "water in petrol at pump what to do", "water finding paste", "petrol me pani"],
    brief: "Scope: Water in petrol or diesel: how a pump checks for it and what it does. Sources: Marketing Discipline Guidelines / MDG 2024 (oil company published); OISD; PESO; HPCL/BPCL quality control pages.",
  },
  {
    id: "customers-dispenser-tampering", pillar: "customers", path: `${P}/customers/dispenser-tampering/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump chip fraud", "petrol pump pulsar cheating", "dispenser tampering penalty", "petrol pump me chori"],
    brief: "Scope: Tampered petrol pump dispensers (chip and pulsar fraud): what the law says and what happens. Sources: Legal Metrology Act 2009; MoPNG/PIB answers on tampering and action taken; MDG 2024 penalty table.",
  },
  {
    id: "dealership-pumps-by-state", pillar: "dealership", path: `${P}/dealership/petrol-pumps-by-state/`, hi: true, type: "Explainer", wave: 2,
    queries: ["how many petrol pumps in india", "state wise petrol pumps list", "petrol pumps in up", "bharat me kitne petrol pump hain"],
    brief: "Scope: How many petrol pumps are there in India, state by state. Sources: PPAC (ppac.gov.in) retail outlet counts; Parliament answers on retail outlets by state; PIB.",
  },
  {
    id: "fuels-ethanol-free-petrol", pillar: "fuels", path: `${P}/fuels/ethanol-free-petrol/`, hi: true, type: "Explainer", wave: 2,
    queries: ["ethanol free petrol india", "e0 petrol available", "ethanol free petrol pump near me", "E20 se bachne ke liye e0 petrol"],
    brief: "Scope: Is ethanol-free petrol sold in India? What the government has said. Sources: PIB and Parliament answers 2025-26 on E20 and ethanol-free petrol; MoPNG; BIS specification; only what is stated, with dates.",
  },
  {
    id: "customers-no-puc-no-fuel", pillar: "customers", path: `${P}/customers/no-puc-no-fuel/`, hi: true, type: "Explainer", wave: 2,
    queries: ["no puc no fuel", "no puc no petrol delhi", "puc certificate petrol pump", "bina puc petrol nahi"],
    brief: "Scope: No PUC, no fuel: where the rule applies and what a pump must do. Sources: Motor Vehicles Act 1988 and Central Motor Vehicles Rules 1989 (rule 115) on indiacode.nic.in / morth.nic.in; CAQM directions and Delhi government orders on official .gov.in/.nic.in sites (dated); PIB.",
  },
  {
    id: "customers-doorstep-diesel", pillar: "customers", path: `${P}/customers/doorstep-diesel-delivery/`, hi: true, type: "Explainer", wave: 2,
    queries: ["doorstep diesel delivery", "diesel home delivery legal india", "mobile fuel dispenser", "bowser diesel delivery rules"],
    brief: "Scope: Doorstep diesel delivery: is it legal and who can do it. Sources: MoPNG notification on doorstep delivery / mobile dispensing; PESO circulars and Petroleum Rules 2002 on peso.gov.in; PIB; Parliament answers.",
  },
  {
    id: "customers-cash-withdrawal", pillar: "customers", path: `${P}/customers/cash-withdrawal-at-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["cash withdrawal at petrol pump", "petrol pump atm cash", "cash from pos at petrol pump", "petrol pump se cash"],
    brief: "Scope: Cash withdrawal at a petrol pump: can you take cash on a card. Sources: RBI circulars on cash withdrawal at point of sale (rbi.org.in); NPCI; oil company published pages; PIB. Only what is stated, with dates.",
  },
  {
    id: "fuels-ev-charging-guidelines", pillar: "fuels", path: `${P}/fuels/ev-charging-station-guidelines/`, hi: true, type: "Explainer", wave: 2,
    queries: ["ev charging station guidelines india", "ev charging at petrol pump", "open ev charging station rules", "ev charging licence not required"],
    brief: "Scope: EV charging station guidelines in India: who can set one up, including at a petrol pump. Sources: Ministry of Power guidelines and standards for EV public charging infrastructure 2024 on powermin.gov.in / beeindia.gov.in; PIB; MoPNG on EV charging at retail outlets.",
  },
  {
    id: "dealership-apply-as-firm", pillar: "dealership", path: `${P}/dealership/apply-as-partnership-or-company/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership company apply", "partnership firm petrol pump", "can llp get petrol pump", "petrol pump trust society"],
    brief: "Scope: Can a company, partnership or trust apply for a petrol pump dealership. Sources: OMC dealer selection guidelines / advertisement terms on HPCL, BPCL, Nayara, Jio-bp, Shell official sites; MoPNG guidelines on dealer selection; only what they state.",
  },
  {
    id: "licences-licence-amendment", pillar: "licences", path: `${P}/licences/changes-to-a-licensed-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence amendment peso", "add dispenser petrol pump approval", "peso approval for change in layout", "petrol pump modification"],
    brief: "Scope: Adding a tank or dispenser to a licensed petrol pump: when PESO approval is needed. Sources: Petroleum Rules 2002 on indiacode.nic.in / peso.gov.in; PESO circulars and forms on peso.gov.in; only what is stated, with dates.",
  },
  {
    id: "safety-emergency-response-plan", pillar: "safety", path: `${P}/safety/emergency-response-plan/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-mock-drill"],
    queries: ["petrol pump emergency plan", "petrol pump fire what to do", "emergency procedure petrol pump", "petrol pump aag lag jaye"],
    brief: "Scope: Emergency plan at a petrol pump: what to do in a fire or leak, and what to display. Sources: OISD standards (oisd.gov.in, read with curl); Petroleum Rules 2002; OMC dealer guidelines (MDG 2024) on emergency procedures and numbers; NDMA; only what is stated.",
  },
  {
    id: "dealership-reservation", pillar: "dealership", path: `${P}/dealership/reservation-categories/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership reservation", "sc st obc petrol pump dealership", "women petrol pump dealership", "petrol pump dealership category"],
    brief: "Scope: Reservation in petrol pump dealerships: SC, ST, OBC, women and other categories. Sources: MDG 2024 guideline (bharatpetroleum.in / hindustanpetroleum.com PDF): categories and reserved shares, eligibility by category, certificates; MoPNG / PIB / Parliament answers on reservation in retail outlet dealerships (dated). Only what is stated; link to the eligibility, ex-servicemen and rural-outlet pages, do not repeat them.",
  },
  {
    id: "money-petrol-outside-gst", pillar: "money", path: `${P}/money/why-petrol-is-outside-gst/`, hi: true, type: "Explainer", wave: 2,
    queries: ["why petrol not under gst", "petrol diesel gst kab aayega", "petrol under gst council", "gst on petrol diesel"],
    brief: "Scope: Why petrol and diesel are outside GST. Sources: Constitution art 279A(5) and the 101st Amendment (indiacode.nic.in); GST Council meeting statements on PIB; Parliament answers on petrol in GST; CBIC (cbic-gst.gov.in). Only as stated with date. Link to the running-gst and price-build-up pages, do not repeat them.",
  },
  {
    id: "licences-apply-online", pillar: "licences", path: `${P}/licences/apply-for-peso-licence-online/`, hi: true, type: "Explainer", wave: 2,
    queries: ["peso licence apply online", "peso licence application process", "petrol pump licence online application", "form xiv application"],
    brief: "Scope: How to apply for a PESO licence for a petrol pump online. Sources: peso.gov.in (online licence application pages, forms, documents list, guidelines); Petroleum Rules 2002 (indiacode.nic.in): rules on application for a licence and the forms. Only what is stated; link to peso-licence, status-check and renewal pages, do not repeat them.",
  },
  {
    id: "safety-hot-work-permit", pillar: "safety", path: `${P}/safety/hot-work-permit/`, hi: true, type: "Explainer", wave: 2,
    queries: ["hot work permit petrol pump", "welding at petrol pump rules", "repair work at petrol pump safety", "work permit petrol pump"],
    brief: "Scope: Hot work and repairs at a petrol pump: why a work permit is needed. Sources: OISD standards for retail outlets and permit-to-work guidance (oisd.gov.in); Petroleum Rules 2002 rule on repairs and naked lights; PESO circulars. Only what is stated. Link to the safety hub, spill and OISD pages, do not repeat them.",
  },
  {
    id: "running-stock-loss", pillar: "running", path: `${P}/running/stock-loss-and-evaporation/`, hi: true, type: "Explainer", wave: 2,
    videos: ["gen-cost-of-a-litre", "gen-stock-variation"],
    queries: ["petrol pump evaporation loss", "petrol pump stock loss allowed", "transit loss petrol pump", "petrol pump gain loss"],
    brief: "Scope: Stock loss and evaporation at a petrol pump: what is allowed. Sources: MDG 2024 guideline (oil company PDF): permissible losses, shortage claims, stock reconciliation; Legal Metrology rules on temperature correction if stated; PIB/Parliament answers. Only what is stated; link to density-check and short-delivery pages.",
  },
  {
    id: "fuels-bharat-stage-vi", pillar: "fuels", path: `${P}/fuels/bharat-stage-vi-fuel/`, hi: true, type: "Explainer", wave: 2,
    queries: ["bs6 petrol diesel difference", "bs6 fuel india", "bharat stage vi fuel sulphur", "bs4 to bs6 fuel switch"],
    brief: "Scope: BS-VI petrol and diesel: what changed and what the standard says. Sources: PIB and MoPNG releases on the April 2020 BS-VI fuel switch; BIS fuel standards IS 2796 and IS 1460 as listed on bis.gov.in; Parliament answers. Only figures as stated, with date; link to premium-petrol, diesel-grades and ethanol pages.",
  },
  {
    id: "customers-loyalty-programmes", pillar: "customers", path: `${P}/customers/fuel-loyalty-and-reward-programmes/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump reward points", "hp pay loyalty", "bpcl smartdrive points", "fuel loyalty program india"],
    brief: "Scope: Fuel loyalty and reward programmes: how the oil companies' schemes work. Sources: Hindustan Petroleum and Bharat Petroleum own published programme pages and terms; Indian Oil named in words only, never link iocl.com; PIB if any. Only what the programme page states, dated; no 'best' claims. Link to digital-payments and fleet-cards pages.",
  },
  // 26 Nov 2026: 17 topics for people planning a new pump (the steps of a dealership
  // application, land, money, other kinds of outlet), written for the questions
  // asked before opening a pump and put out together that day (pump-guide/schedule.ts).
  {
    id: "dealership-reading-advertisement", pillar: "dealership", path: `${P}/dealership/reading-the-advertisement/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump advertisement 2026 pdf download", "petrol pump tender 2026", "petrol pump tender in bihar", "petrol pump dealership 2026 location", "petrol pump dealer chayan 2026 location", "petrol pump advertisement 2026 maharashtra"],
    brief: "Scope: Petrol pump dealership advertisement (tender): how to read the location list, site type, category and fees. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page; advertisement PDFs listed on the portal.",
  },
  {
    id: "dealership-application-form", pillar: "dealership", path: `${P}/dealership/application-form/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump application form", "petrol pump application form pdf download", "पेट्रोल पंप एप्लीकेशन फॉर्म", "petrol pump affidavit", "appendix iii petrol pump affidavit", "petrol pump apply kaise kare"],
    brief: "Scope: Petrol pump dealership application form: filling it online, the affidavit and the fee. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (Appendix affidavits XA/XB, application clauses).",
  },
  {
    id: "dealership-land-groups", pillar: "dealership", path: `${P}/dealership/land-group-1-and-group-2/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump ke liye jameen apni honi chahiye", "petrol pump land group 1 group 2", "petrol pump land family member", "petrol pump firm offer land"],
    brief: "Scope: Group 1 and Group 2 land in a petrol pump application: own land, family land and a firm offer. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (land clauses, cl.14(H) group priority, cl.16 time to hand over land).",
  },
  {
    id: "dealership-without-land", pillar: "dealership", path: `${P}/dealership/without-own-land/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump without land", "petrol pump dealership without land", "petrol pump investment without land", "petrol pump cost without land", "petrol pump cc site"],
    brief: "Scope: Petrol pump dealership without your own land: company-owned (CC) sites and how they are allotted. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (site types A/CC, bidding, minimum bid).",
  },
  {
    id: "dealership-corpus-fund-scheme", pillar: "dealership", path: `${P}/dealership/corpus-fund-scheme/`, hi: true, type: "Explainer", wave: 2,
    queries: ["corpus fund scheme petrol pump", "corpus fund scheme petrol pump apply online", "cfs site in petrol pump", "cfs petrol pump meaning"],
    brief: "Scope: Corpus Fund scheme (CFS) petrol pumps for SC/ST applicants: what it is and how to apply. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (Corpus Fund clauses and loan repayment); MoPNG circular 6 Sep 2006 if on petroleum.nic.in; Parliament answers.",
  },
  {
    id: "money-loan-schemes", pillar: "money", path: `${P}/money/government-loan-schemes/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump loan subsidy", "petrol pump loan scheme", "petrol pump loan scheme in hindi", "पेट्रोल पंप लोन", "mudra loan for petrol pump", "petrol pump ke liye bank se loan kaise le"],
    brief: "Scope: Petrol pump loan subsidy and government schemes: what Mudra, Stand-Up India and the Corpus Fund say. Sources: mudra.org.in; standupmitra.in; BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (Corpus Fund loan terms).",
  },
  {
    id: "dealership-interview", pillar: "dealership", path: `${P}/dealership/is-there-an-interview/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership interview questions", "petrol pump dealership interview questions pdf", "petrol pump interview questions", "petrol pump dealership exam"],
    brief: "Scope: Is there an interview for a petrol pump dealership? How selection works now. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (cl.14 selection procedure); Parliament answers on the move to draw of lots (eparlib.sansad.in).",
  },
  {
    id: "dealership-draw-result", pillar: "dealership", path: `${P}/dealership/draw-of-lots-and-result/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealer chayan result", "petrol pump dealer chayan draw result", "petrol pump result", "petrol pump draw of lots"],
    brief: "Scope: Petrol pump draw of lots and result: where the draw is held and where the result appears. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (cl.14(H), cl.17 redraw).",
  },
  {
    id: "dealership-bidding-process", pillar: "dealership", path: `${P}/dealership/bidding-process/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump bidding process", "bidding process for petrol pump dealership", "petrol pump bidding"],
    brief: "Scope: Bidding for a petrol pump dealership: how a bid works, the minimum bid and ties. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (cl.13, cl.14 bidding, cl.17 next highest bidder).",
  },
  {
    id: "dealership-field-verification", pillar: "dealership", path: `${P}/dealership/field-verification/`, hi: true, type: "Explainer", wave: 2,
    queries: ["fvc petrol pump", "petrol pump field verification", "land evaluation committee petrol pump"],
    brief: "Scope: Land check and field verification (FVC) after selection: what the oil company checks. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (cl.14(I) land evaluation, cl.15 FVC).",
  },
  {
    id: "dealership-letter-of-intent", pillar: "dealership", path: `${P}/dealership/letter-of-intent/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump loi", "petrol pump loi full form", "letter of intent petrol pump", "petrol pump approval letter", "petrol pump loi for sale"],
    brief: "Scope: Letter of intent (LOI) for a petrol pump: what it is, its deadlines, and when it is withdrawn. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (cl.16 LOI and withdrawal, cl.17).",
  },
  {
    id: "dealership-appointment-and-commissioning", pillar: "dealership", path: `${P}/dealership/appointment-and-commissioning/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump construction process", "petrol pump kaise banta hai", "petrol pump lagane ka process", "petrol pump opening process", "petrol pump construction"],
    brief: "Scope: From LOI to opening day: building a petrol pump, the letter of appointment and commissioning. Sources: BPCL dealer selection brochure June 2023 (bharatpetroleum.in PDF); petrolpumpdealerchayan.in; HPCL dealership page (cl.19 commissioning, cl.20 security deposit); peso.gov.in Petroleum Rules 2002 licence steps.",
  },
  {
    id: "dealership-cng-pump", pillar: "dealership", path: `${P}/dealership/cng-station-dealership/`, hi: true, type: "Explainer", wave: 2,
    queries: ["cng pump dealership", "cng pump dealership kaise le", "cng pump kaise khole", "adani cng pump dealership", "igl cng pump dealership", "cng pump ke liye kitni jameen chahiye", "cng pump dealership cost"],
    brief: "Scope: CNG pump dealership: how city gas companies pick dealers, land and what they ask. Sources: city gas companies' own DODO EOI notices (e.g. Indian Oil-Adani Gas ioagpl.com, Bengal Gas bgcl.co.in, Vadodara Gas vgl.co.in, MNGL mngl.in); PNGRB authorised areas list (pngrb.gov.in); peso.gov.in Gas Cylinders Rules.",
  },
  {
    id: "dealership-mini-petrol-pump", pillar: "dealership", path: `${P}/dealership/mini-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["mini petrol pump", "mini petrol pump kaise khole", "मिनी पेट्रोल पंप", "mini petrol pump government scheme", "mini petrol pump licence", "portable petrol pump dealership", "mobile petrol pump dealership"],
    brief: "Scope: Mini petrol pump: what the rules allow and the 'government scheme' offers to check. Sources: MS and HSD Control Order 2005 (petroleum.nic.in / indiacode.nic.in); Petroleum Rules 2002 licensing (peso.gov.in); MoPNG fuel retail authorisation (PIB); oil companies' fraud notices.",
  },
  {
    id: "dealership-private-petrol-pump", pillar: "dealership", path: `${P}/dealership/private-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["private petrol pump kaise khole", "how to open private petrol pump", "how to open own petrol pump", "private petrol pump dealership", "own petrol pump price"],
    brief: "Scope: Can you open a private petrol pump of your own brand? The fuel retail authorisation rules. Sources: PIB releases on the Oct 2019 cabinet decision and Aug 2020 authorisation (pib.gov.in); MoPNG resolution on marketing transportation fuels (petroleum.nic.in / egazette.gov.in); private companies' own dealership pages.",
  },
  {
    id: "site-offer-land-to-oil-company", pillar: "site", path: `${P}/site/offer-land-to-an-oil-company/`, hi: true, type: "Explainer", wave: 2,
    queries: ["bpcl land advertisement", "bpcl coco land advertisement", "land lease for petrol pump", "petrol pump ke liye jameen kiraye par dena"],
    brief: "Scope: Offering your land to an oil company for a petrol pump: land notices, sale or lease. Sources: HPCL land-for-retail-outlet notices (hindustanpetroleum.com); BPCL land procurement terms (bharatpetroleum.in); Nayara/Jio-bp land pages if published.",
  },
  {
    id: "site-nhai-wayside-amenities", pillar: "site", path: `${P}/site/nhai-wayside-amenities/`, hi: true, type: "Explainer", wave: 2,
    queries: ["wayside amenities nhai", "wayside amenities nhai tender 2026", "wayside amenities guidelines", "wayside amenities meaning"],
    brief: "Scope: NHAI wayside amenities: fuel stations on highway land, the lease and the tenders. Sources: MoRTH policy guidelines for wayside amenities 11 Feb 2021 (morth.gov.in circular 701.15); NHAI WSA tender documents (nhai.gov.in).",
  },
  {
    id: "licences-tanker-licence", pillar: "licences", path: `${P}/licences/petroleum-tanker-licence/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petroleum tanker licence", "petrol tanker licence", "fuel tanker licence", "peso tanker licence", "tanker licence kaise banaye"],
    brief: "Scope: Petroleum tanker licence: the PESO licence to carry petrol and diesel by road. Sources: Petroleum Rules 2002 chapter on transport by road and the tank-vehicle licence form (peso.gov.in); PESO Petroleum Rules SOP / licence fee schedule (peso.gov.in).",
  },
  {
    id: "licences-diesel-storage", pillar: "licences", path: `${P}/licences/diesel-storage-licence/`, hi: true, type: "Explainer", wave: 2,
    queries: ["diesel storage licence", "how much diesel can be stored without license in india", "license required for storage of diesel", "diesel storage license limit in india", "diesel tank for factory"],
    brief: "Scope: Diesel storage licence: how much diesel can be stored without a PESO licence. Sources: Petroleum Rules 2002 exemption rules and licence forms (peso.gov.in / indiacode.nic.in); PESO Petroleum Rules SOP (peso.gov.in).",
  },
  {
    id: "fuels-lubricants", pillar: "fuels", path: `${P}/fuels/engine-oil-and-lubricants/`, hi: true, type: "Explainer", wave: 2,
    queries: ["engine oil petrol pump", "lubes in petrol pump", "engine oil change petrol pump", "petrol pump oil price", "mobil oil petrol pump"],
    brief: "Scope: Engine oil and lubricants at a petrol pump: brands, standards, MRP and GST. Sources: BIS standard for engine oils IS 13656 (bis.gov.in); Legal Metrology (Packaged Commodities) Rules 2011 on MRP (consumeraffairs.nic.in); GST rate on lubricating oils (cbic-gst.gov.in); HPCL and BPCL lubricant pages.",
  },
  {
    id: "fuels-kerosene", pillar: "fuels", path: `${P}/fuels/kerosene/`, hi: true, type: "Explainer", wave: 2,
    queries: ["kerosene petrol pump", "kerosene petrol pump near me", "kerosene kahan milta hai", "kerosene oil dealership", "kerosene price today"],
    brief: "Scope: Kerosene and petrol pumps: who sells kerosene in India now. Sources: PIB and MoPNG statements on PDS kerosene allocation and kerosene-free states; Parliament answers (sansad.in); PPAC kerosene price data (ppac.gov.in).",
  },
  {
    id: "dealership-consumer-pump", pillar: "dealership", path: `${P}/dealership/consumer-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["consumer pump", "consumer pump meaning", "consumer pump guidelines", "consumer pump diesel price", "bulk diesel price"],
    brief: "Scope: Consumer pump: buying diesel in bulk for a factory, fleet or site. Sources: HPCL and BPCL direct / institutional sales pages; PESO licence for a consumer installation (peso.gov.in); PIB and Parliament answers on bulk versus retail diesel prices.",
  },
  {
    id: "customers-refusal-to-sell", pillar: "customers", path: `${P}/customers/can-a-petrol-pump-refuse-fuel/`, hi: true, type: "Explainer", wave: 2,
    queries: ["can petrol pump refuse to give petrol", "can a petrol station refuse cash", "petrol pump refuse to give petrol", "petrol pump coins not accepted", "petrol pump no stock board"],
    brief: "Scope: Can a petrol pump refuse to sell petrol or diesel? What the rules say. Sources: MS and HSD Control Order 2005 (petroleum.nic.in / egazette); MDG 2024 (bharatpetroleum.in PDF); RBI on legal tender coins (rbi.org.in); Consumer Protection Act 2019.",
  },
  {
    id: "money-cng-dealer-margin", pillar: "money", path: `${P}/money/cng-dealer-margin/`, hi: true, type: "Explainer", wave: 2,
    queries: ["dealer margin on cng", "dealer margin in cng pump", "cng pump commission per kg", "cng pump profit", "cng dealer commission"],
    brief: "Scope: Dealer margin on CNG: how a CNG station dealer is paid. Sources: City gas companies' DODO CNG station EOI documents (igl.co.in / mahanagargas.com / mngl.in / adanigas.com / gailgas.com); PNGRB (pngrb.gov.in); Parliament answers on CNG dealer commission.",
  },
  {
    id: "fuels-cng-cylinder-testing", pillar: "fuels", path: `${P}/fuels/cng-cylinder-testing/`, hi: true, type: "Explainer", wave: 2,
    queries: ["cng cylinder testing", "cng cylinder hydro test", "cng cylinder validity", "cng cylinder expiry 3 years", "cng kit cylinder retest"],
    brief: "Scope: CNG cylinder in a vehicle: retesting, validity and the rules. Sources: PESO Gas Cylinders Rules 2016 (peso.gov.in / indiacode.nic.in); Motor Vehicles rules on CNG kits (morth.nic.in); PIB / Parliament answers on CNG cylinder testing.",
  },
  {
    id: "fuels-e20-petrol", pillar: "fuels", path: `${P}/fuels/e20-petrol/`, hi: true, type: "Explainer", wave: 2,
    queries: ["e20 petrol meaning", "e20 petrol kya hai", "e20 petrol mileage", "e20 petrol india", "e20 petrol vehicles"],
    brief: "Scope: E20 petrol: what it is, where it is sold and what the government says. Sources: PIB releases and MoPNG / PPAC ethanol blending data (pib.gov.in, ppac.gov.in); Parliament answers on E20; BIS fuel specifications (bis.gov.in).",
  },
  {
    id: "customers-daily-price-revision", pillar: "customers", path: `${P}/customers/why-fuel-price-changes-daily/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol price change daily", "petrol price kab change hota hai", "daily price revision petrol", "petrol diesel price 6 am", "dynamic fuel pricing india"],
    brief: "Scope: Why petrol and diesel prices are revised every day: daily price revision. Sources: PIB and Parliament answers on daily price revision since June 2017 (pib.gov.in, sansad.in); PPAC price pages (ppac.gov.in); MoPNG statements.",
  },
  {
    id: "licences-storing-petrol-at-home", pillar: "licences", path: `${P}/licences/storing-petrol-at-home/`, hi: true, type: "Explainer", wave: 2,
    queries: ["how much petrol can i store at home", "petrol storage limit without licence", "can i store diesel at home", "petrol storage in shop licence", "petrol rakhna kitna allowed"],
    brief: "Scope: How much petrol or diesel can you store at home or in a shop without a licence. Sources: Petroleum Rules 2002 and Petroleum Act 1934 (indiacode.nic.in, peso.gov.in); PESO circulars and FAQs on exempt quantities.",
  },
  {
    id: "safety-accident-reporting", pillar: "safety", path: `${P}/safety/accident-reporting/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump accident reporting", "petroleum rules accident report", "peso accident intimation", "petrol pump fire report who to inform"],
    brief: "Scope: Reporting a fire, spill or accident at a petrol pump: who must be told and how soon. Sources: Petroleum Rules 2002 accident-reporting rule (indiacode.nic.in, peso.gov.in); Petroleum Act 1934; OISD standards (oisd.gov.in).",
  },
  {
    id: "running-udyam-msme", pillar: "running", path: `${P}/running/is-a-petrol-pump-an-msme/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump udyam registration", "is petrol pump msme", "petrol pump msme loan", "petrol pump udyam certificate", "retail trade msme"],
    brief: "Scope: Is a petrol pump an MSME? Udyam registration for a petrol pump. Sources: MSME ministry notifications and Udyam portal FAQs on retail trade (msme.gov.in, udyamregistration.gov.in); RBI master direction on priority sector lending (rbi.org.in).",
  },
  {
    id: "money-diesel-vs-petrol-price", pillar: "money", path: `${P}/money/why-diesel-is-cheaper-than-petrol/`, hi: true, type: "Explainer", wave: 2,
    queries: ["why diesel cheaper than petrol", "diesel petrol price difference", "diesel price vs petrol india", "petrol se diesel sasta kyu"],
    brief: "Scope: Why diesel costs less than petrol in India. Sources: PPAC price build-up and tax tables (ppac.gov.in); PIB and Parliament answers on central excise on petrol and diesel (pib.gov.in, sansad.in).",
  },
  {
    id: "dealership-nri-foreign-applicant", pillar: "dealership", path: `${P}/dealership/nri-and-foreign-applicants/`, hi: true, type: "Explainer", wave: 2,
    queries: ["nri petrol pump dealership", "can nri apply petrol pump", "foreign citizen petrol pump india", "oci petrol pump dealership"],
    brief: "Scope: Can an NRI or a foreign citizen get a petrol pump dealership?. Sources: MDG 2024 eligibility (OMC dealership pages, e.g. hindustanpetroleum.com / bharatpetroleum.in); Parliament answers on eligibility.",
  },
  {
    id: "safety-engine-off-refuelling", pillar: "safety", path: `${P}/safety/engine-off-while-refuelling/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump engine off", "switch off engine at petrol pump", "engine on while filling petrol", "petrol pump engine off rule", "petrol pump me engine band"],
    brief: "Scope: Why you must switch the engine off while refuelling: what the rules say. Sources: OISD standards for retail outlets (oisd.gov.in); Petroleum Rules 2002 (indiacode.nic.in, peso.gov.in); oil company customer safety notices.",
  },
  {
    id: "running-pf-esi-staff", pillar: "running", path: `${P}/running/pf-and-esi-for-staff/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump pf esi", "pf for petrol pump workers", "esi petrol pump employees", "pf registration petrol pump"],
    brief: "Scope: PF and ESI for petrol pump staff: when they apply. Sources: EPFO and ESIC official pages (epfindia.gov.in, esic.gov.in); Employees' Provident Funds Act 1952 and ESI Act 1948 (indiacode.nic.in).",
  },
  {
    id: "money-tds-dealer-commission", pillar: "money", path: `${P}/money/tds-on-dealer-commission/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump tds", "tds on dealer commission", "section 194h petrol pump", "tds on petrol pump commission rate"],
    brief: "Scope: TDS on petrol pump dealer commission: what the Income Tax Act says. Sources: Income Tax Act 1961 section 194H (incometax.gov.in, indiacode.nic.in); CBDT circulars on commission and brokerage.",
  },
  {
    id: "licences-petroleum-act-1934", pillar: "licences", path: `${P}/licences/petroleum-act-1934/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petroleum act 1934", "petroleum act 1934 and petroleum rules 2002", "petroleum act 1934 in hindi", "petroleum act 1934 latest amendment"],
    brief: "Scope: The Petroleum Act 1934 in plain words: what it covers and how it relates to the 2002 Rules. Sources: Petroleum Act 1934 (indiacode.nic.in); PESO pages (peso.gov.in).",
  },
  {
    id: "site-environmental-clearance", pillar: "site", path: `${P}/site/environmental-clearance/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump environmental clearance", "petrol pump eia", "petrol pump moef clearance", "petrol pump environment rules"],
    brief: "Scope: Does a petrol pump need environmental clearance? What the EIA rules say. Sources: EIA Notification 2006 and its schedule (parivesh.nic.in, moef.gov.in, egazette.gov.in); CPCB siting guidance (cpcb.nic.in).",
  },
  {
    id: "fuels-methanol-blending", pillar: "fuels", path: `${P}/fuels/methanol-blending/`, hi: true, type: "Explainer", wave: 2,
    queries: ["methanol petrol", "methanol petrol mix", "methanol blended petrol india", "methanol petroleum class"],
    brief: "Scope: Methanol-blended petrol in India: what the government has said. Sources: PIB and Parliament answers on methanol blending (pib.gov.in, sansad.in); MoPNG; BIS standard for M15 (bis.gov.in); PESO classification.",
  },
  {
    id: "customers-overcharging-at-pump", pillar: "customers", path: `${P}/customers/overcharging-at-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump overcharging", "petrol pump charged extra", "petrol pump price above rsp", "petrol pump complaint overcharging"],
    brief: "Scope: Charged more than the displayed price at a petrol pump: your rights and where to complain. Sources: Legal Metrology Act 2009 (indiacode.nic.in); Consumer Protection Act 2019 (consumeraffairs.nic.in); OMC dealer guidelines on pricing; PPAC.",
  },
  {
    id: "dealership-dealer-death-succession", pillar: "dealership", path: `${P}/dealership/dealer-death-and-succession/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealer death", "dealership after death of dealer", "petrol pump legal heir", "petrol pump dealership succession"],
    brief: "Scope: What happens to a petrol pump dealership when the dealer dies. Sources: MDG 2024 and OMC dealership guidelines on death of dealer and nominee (oil company sites, e.g. hindustanpetroleum.com / bharatpetroleum.in); Parliament answers.",
  },
  {
    id: "dealership-fraud-signs", pillar: "dealership", path: `${P}/dealership/fake-dealership-offers-and-fraud/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence for sale", "fake petrol pump dealership", "petrol pump dealership fraud", "petrol pump dealership advance payment fraud"],
    brief: "Scope: Petrol pump dealership fraud: how to spot a fake offer and where to report it. Sources: OMC public notices on fake dealership offers (hindustanpetroleum.com, bharatpetroleum.in); MoPNG/PIB notices; cybercrime.gov.in; MDG 2024 guideline on how selection is advertised.",
  },
  {
    id: "fuels-octane-number", pillar: "fuels", path: `${P}/fuels/octane-number-explained/`, hi: true, type: "Explainer", wave: 2,
    queries: ["what is octane number petrol", "ron petrol meaning", "91 octane 95 octane petrol", "octane rating petrol india"],
    brief: "Scope: What the octane number (RON) on petrol means. Sources: BIS petrol specification IS 2796 (bis.gov.in); PPAC and MoPNG pages on petrol grades; oil company premium petrol pages (hindustanpetroleum.com, bharatpetroleum.in).",
  },
  {
    id: "dealership-dealer-training", pillar: "dealership", path: `${P}/dealership/dealer-training-and-induction/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealer training", "dealer induction training oil company", "petrol pump dealer training period"],
    brief: "Scope: Training a new petrol pump dealer must do before the pump opens. Sources: MDG 2024 and OMC dealership guidelines on training (hindustanpetroleum.com, bharatpetroleum.in); PPAC.",
  },
  {
    id: "money-cng-price-setting", pillar: "money", path: `${P}/money/how-cng-price-is-set/`, hi: true, type: "Explainer", wave: 2,
    queries: ["how cng price is decided", "cng price kaise tay hota hai", "cng price per kg why different", "apm gas price cng"],
    brief: "Scope: How the price of CNG at the pump is set in India. Sources: PPAC natural gas pricing pages (ppac.gov.in); PIB releases on domestic gas pricing; PNGRB (pngrb.gov.in).",
  },
  {
    id: "running-ms-hsd-order", pillar: "running", path: `${P}/running/ms-hsd-control-order/`, hi: true, type: "Explainer", wave: 2,
    queries: ["ms hsd control order 2005", "petrol pump malpractice order", "motor spirit and high speed diesel order", "petrol pump adulteration penalty law"],
    brief: "Scope: What the MS and HSD Order 2005 says dealers and oil companies must and must not do (supply, stock, quality, sealing, action for malpractice). Sources: the Order itself and the Essential Commodities Act on the official sites.",
  },
  {
    id: "running-labour-codes", pillar: "running", path: `${P}/running/labour-codes-for-pump-staff/`, hi: true, type: "Explainer", wave: 2,
    queries: ["labour codes petrol pump", "gratuity petrol pump employees", "bonus for petrol pump workers", "pump staff working hours overtime"],
    brief: "Scope: What the labour codes now in force mean for a pump employer: minimum wages, bonus, gratuity, hours, overtime, appointment letters; point the reader to the state notification for figures. Sources: labour.gov.in, PIB, indiacode. No legal advice.",
  },
  {
    id: "customers-mobile-number", pillar: "customers", path: `${P}/customers/mobile-number-at-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump asking mobile number", "is mobile number mandatory at petrol pump", "petrol pump mobile number privacy", "petrol pump otp mobile number"],
    brief: "Scope: Whether a pump may insist on a customer's mobile number at billing or for a loyalty or payment step, what the data protection law says about consent and purpose, and what a customer can do. Sources: MeitY, indiacode, PIB. No legal advice; say what is practice.",
  },
  {
    id: "dealership-more-than-one-pump", pillar: "dealership", path: `${P}/dealership/more-than-one-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["can one person have two petrol pumps", "multiple petrol pump dealership", "two petrol pumps same owner", "dealer owning more than one retail outlet"],
    brief: "Scope: What the public sector and other oil company guidelines say about an applicant or dealer holding more than one outlet, same-family applications, and what the reader should check with the oil company. Sources: oil company guideline pages only; show differences by company.",
  },
  {
    id: "money-price-deregulation", pillar: "money", path: `${P}/money/petrol-diesel-price-deregulation/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol price deregulation date", "when was diesel price deregulated", "petrol price decontrol 2010", "administered price mechanism petrol diesel"],
    brief: "Scope: A dated timeline of how petrol and diesel pricing moved from administered price to market-linked prices (petrol June 2010, diesel Oct 2014, daily revision June 2017) and what it means at the pump. Sources: PPAC, PIB, Parliament answers only.",
  },
  {
    id: "running-puc-centre", pillar: "running", path: `${P}/running/puc-centre-at-a-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["puc centre at petrol pump", "puc centre licence", "how to open puc centre", "pollution under control centre rules"],
    brief: "Scope: How a PUC testing centre is authorised, who authorises it (the state), basic equipment and validity rules the Central Motor Vehicles Rules state, and whether a pump needs anything extra. Sources: morth.gov.in, indiacode, parivahan; point to the state transport department for fees and forms.",
  },
  {
    id: "licences-state-maharashtra", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-maharashtra/`, hi: true, type: "Explainer", wave: 3,
    queries: ["how to get petrol pump licence in maharashtra", "petrol pump licence price in maharashtra", "petrol pump dealership maharashtra", "petrol pump dealer chayan maharashtra"],
    brief: "Scope: which offices handle a petrol pump in Maharashtra: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 2 Dec 2026 as the pilot of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "licences-state-tamil-nadu", pillar: "licences", path: `${P}/licences/petrol-bunk-licence-in-tamil-nadu/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol bunk license cost in tamilnadu", "petrol bunk dealership in tamil nadu", "petrol pump dealer chayan tamil nadu 2023", "hp petrol bunk dealership in tamil nadu"],
    brief: "Scope: which offices handle a petrol pump in Tamil Nadu: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 2 Dec 2026 as the pilot of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "licences-state-gujarat", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-gujarat/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol pump dealership gujarat", "petrol pump dealer chayan gujarat 2023", "petrol pump dealership advertisement 2026 gujarat", "indian oil petrol pump dealership in gujarat"],
    brief: "Scope: which offices handle a petrol pump in Gujarat: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 2 Dec 2026 as the pilot of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "dealership-indian-oil", pillar: "dealership", path: `${P}/dealership/indian-oil/`, hi: true, type: "Explainer", wave: 2,
    queries: ["indian oil petrol pump dealership", "indian oil petrol pump dealership cost", "indian oil petrol pump dealership apply online", "indian oil petrol pump dealership cost in rural areas", "indian oil dealership application form 2026"],
    brief: "Scope: Indian Oil petrol pump dealership: how to apply, who can apply and what it costs. Sources: petrolpumpdealerchayan.in (the common portal of the public sector oil companies: advertisements, brochure, fees); BPCL dealer selection brochure June 2023 and HPCL dealership page for the shared public sector terms; PPAC and Parliament answers for dated Indian Oil outlet counts; PIB. Never link iocl.com; name Indian Oil in words only. No cost figures unless stated on the portal or brochure with date; payment to anyone for a dealership is a fraud sign",
  },
  {
    id: "dealership-mrpl", pillar: "dealership", path: `${P}/dealership/mrpl/`, hi: true, type: "Explainer", wave: 2,
    queries: ["mrpl petrol pump dealership", "mrpl petrol pump dealership apply online", "mrpl petrol pump dealership cost", "mrpl petrol pump full form", "mrpl petrol pump near me"],
    brief: "Scope: MRPL petrol pump dealership: who runs it and how to apply. Sources: mrpl.co.in (company profile, retail outlet / dealership pages and notices); PIB and Parliament answers naming MRPL retail outlets (dated); PPAC retail outlet counts by company. Only what MRPL publishes; if no current dealership advertisement is published, say so and say where to watch",
  },
  {
    id: "licences-state-uttar-pradesh", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-uttar-pradesh/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership in up", "petrol pump licence in up", "petrol pump dealer chayan in up", "petrol pump licence kaise le uttar pradesh"],
    brief: "Scope: Petrol pump licence in Uttar Pradesh: which offices handle it. Sources: peso.gov.in (circle office for Uttar Pradesh: order of 2 Aug 2021 and contact page; read with curl); the state legal metrology office site (official .gov.in / .nic.in); UP Pollution Control Board (uppcb.up.gov.in); cpcb.nic.in. Same pattern as the Maharashtra page: only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "licences-state-bihar", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-bihar/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership in bihar", "petrol pump licence bihar", "petrol pump dealer chayan in bihar", "gramin petrol pump dealership in bihar"],
    brief: "Scope: Petrol pump licence in Bihar: which offices handle it. Sources: peso.gov.in (circle office covering Bihar: order of 2 Aug 2021 and contact page; read with curl); Bihar legal metrology office (official site); Bihar State Pollution Control Board (bspcb.bihar.gov.in); cpcb.nic.in. Same pattern as the Maharashtra page; only facts opened on the day",
  },
  {
    id: "licences-state-rajasthan", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-rajasthan/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership in rajasthan", "petrol pump licence rajasthan", "petrol pump dealer chayan in rajasthan 2023", "new petrol pump dealership in rajasthan"],
    brief: "Scope: Petrol pump licence in Rajasthan: which offices handle it. Sources: peso.gov.in (circle office covering Rajasthan: order of 2 Aug 2021 and contact page; read with curl); Rajasthan legal metrology office (official site); Rajasthan State Pollution Control Board (environment.rajasthan.gov.in); cpcb.nic.in. Same pattern as the Maharashtra page; only facts opened on the day",
  },
  {
    id: "running-women-staff", pillar: "running", path: `${P}/running/women-staff-and-night-shifts/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump female staff", "can women work night shift at petrol pump", "petrol pump night shift jobs", "women employees night shift rules india"],
    brief: "Scope: Women staff at a petrol pump: night shifts, consent and safety under the labour codes. Sources: Occupational Safety, Health and Working Conditions Code 2020 (indiacode.nic.in; labour.gov.in) section on employment of women and night work conditions; PIB on the labour codes coming into force 21 Nov 2025; state rules only if an official page is found. Link to labour-codes and pf-esi pages; no advice",
  },
  {
    id: "customers-fastag", pillar: "customers", path: `${P}/customers/fastag-at-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["fastag petrol pump", "fastag available petrol pump near me", "can i pay for petrol with fastag", "fastag petrol pump list"],
    brief: "Scope: FASTag at a petrol pump: buying one and paying for fuel with it. Sources: NPCI NETC FASTag pages (npci.org.in); IHMCL (ihmcl.co.in) and NHAI on where FASTag is sold; BPCL and HPCL pages on FASTag fuel payment if published; PIB. Only what sources state; link to pay-by-upi-or-card",
  },
  {
    id: "fuels-winter-diesel", pillar: "fuels", path: `${P}/fuels/winter-grade-diesel/`, hi: true, type: "Explainer", wave: 2,
    queries: ["winter diesel", "winter diesel vs summer diesel", "diesel freezing in winter india", "winter grade diesel ladakh"],
    brief: "Scope: Winter-grade diesel: why diesel thickens in the cold and where special diesel is sold. Sources: PIB releases on winter-grade diesel for Ladakh and high-altitude areas (dated); BIS IS 1460 listing on bis.gov.in (title and grade names only as listed); Parliament answers; oil company pages (HPCL/BPCL) if published. Never link iocl.com. Link to diesel-grades and bharat-stage-vi-fuel pages",
  },
  {
    id: "licences-state-west-bengal", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-west-bengal/`, hi: true, type: "Explainer", wave: 3,
    queries: ["how to get petrol pump licence in west bengal", "petrol pump licence in west bengal price", "petrol pump dealer chayan west bengal", "petrol pump dealership advertisement 2026 west bengal"],
    brief: "Scope: which offices handle a petrol pump in West Bengal: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 7 Dec 2026, second batch of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "licences-state-karnataka", pillar: "licences", path: `${P}/licences/petrol-bunk-licence-in-karnataka/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol bunk license in karnataka", "petrol pump licence price in karnataka", "petrol pump dealer chayan karnataka 2023", "petrol pump dealership advertisement 2026 karnataka"],
    brief: "Scope: which offices handle a petrol pump in Karnataka: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 7 Dec 2026, second batch of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "licences-state-kerala", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-kerala/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol pump dealership kerala", "petrol pump dealership advertisement 2026 kerala", "new petrol pump dealership in kerala", "mrpl petrol pump dealership kerala"],
    brief: "Scope: which offices handle a petrol pump in Kerala: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 7 Dec 2026, second batch of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "licences-state-telangana", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-telangana/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol pump dealership telangana", "petrol bunk dealership in telangana", "petrol pump dealership advertisement 2026 telangana"],
    brief: "Scope: which offices handle a petrol pump in Telangana: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 8 Dec 2026, third batch of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "licences-state-odisha", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-odisha/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol pump dealership odisha", "petrol pump license cost in odisha", "indian oil petrol pump dealership odisha", "petrol pump dealership advertisement 2026 odisha"],
    brief: "Scope: which offices handle a petrol pump in Odisha: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 8 Dec 2026, third batch of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "licences-state-haryana", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-haryana/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol pump dealership haryana", "petrol pump dealer chayan haryana 2024", "petrol pump dealership advertisement 2026 haryana", "shell petrol pump dealership in haryana"],
    brief: "Scope: which offices handle a petrol pump in Haryana: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 8 Dec 2026, third batch of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "licences-state-madhya-pradesh", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-madhya-pradesh/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol pump dealership madhya pradesh", "petrol pump licence in madhya pradesh", "petrol pump dealership advertisement 2026 madhya pradesh"],
    brief: "Scope: which offices handle a petrol pump in Madhya Pradesh: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 9 Dec 2026, fourth batch of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "licences-state-andhra-pradesh", pillar: "licences", path: `${P}/licences/petrol-bunk-licence-in-andhra-pradesh/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol bunk dealership in andhra pradesh", "petrol bunk licence in andhra pradesh", "petrol pump dealership advertisement 2026 andhra pradesh"],
    brief: "Scope: which offices handle a petrol pump in Andhra Pradesh: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the address), the state's legal metrology office and how to reach it, and the state pollution board; only facts opened on the day, no figure without a primary source, no state tax, fire or land rules unless an official page is found. Written 9 Dec 2026, fourth batch of state pages (local search). Sources: peso.gov.in, the state department sites, cpcb.nic.in.",
  },
  {
    id: "customers-toilet-at-petrol-pump", pillar: "customers", path: `${P}/customers/toilet-at-petrol-pump/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol pump toilet rules", "petrol pump toilet complaint", "petrol pump toilet for public", "petrol pump toilet rules in india"],
    brief: "Scope: what rules say about toilets at a petrol pump: whether a public toilet is a duty of the pump, what the oil companies' own published guidelines or customer-charter pages and any government order say, who a customer complains to; only facts opened on the day from primary sources, and if no primary source states a duty, say what to ask and where instead of guessing. Written 9 Dec 2026. Sources: oil company guideline and charter pages (never iocl.com), pib.gov.in, petroleum.nic.in, Parliament answers.",
  },
  {
    id: "fuels-cetane-number", pillar: "fuels", path: `${P}/fuels/cetane-number-of-diesel/`, hi: true, type: "Explainer", wave: 2,
    queries: ["cetane number of diesel", "cetane number of diesel in india", "cetane number vs octane number", "cetane number meaning"],
    brief: "Scope: what the cetane number of diesel means, the minimum the Indian diesel standard sets, and how it differs from the octane number of petrol. Sources: BIS IS 1460 listing (bis.gov.in, title and grade only as listed); PIB releases on BS-VI fuel specifications; MoPNG/PPAC pages; oil company product pages (hindustanpetroleum.com, bharatpetroleum.in). Never link iocl.com. Link to diesel-grades and octane-number-explained.",
  },
  {
    id: "fuels-e27-e30-petrol", pillar: "fuels", path: `${P}/fuels/e27-and-e30-petrol/`, hi: true, type: "Explainer", wave: 2,
    queries: ["e27 petrol launch date in india", "e30 petrol india", "e27 petrol news", "e27 petrol compatible cars"],
    brief: "Scope: E27 and E30 petrol: what the government has officially said about ethanol blending beyond E20, dated; no launch date unless officially announced. Sources: PIB releases and Parliament answers (eparlib.sansad.in, sansad.in) on blending beyond E20; MoPNG roadmap pages (mopng.gov.in); BIS standards listings for E27/E30 if published. Link to e20-petrol and flex-fuel pages.",
  },
  {
    id: "customers-5kg-lpg-cylinder", pillar: "customers", path: `${P}/customers/5-kg-lpg-cylinder-at-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["5 kg cylinder at petrol pump", "5 kg gas cylinder in petrol pump", "how can i get 5 kg gas cylinder", "5kg ftl cylinder"],
    brief: "Scope: 5 kg free trade LPG (FTL) cylinders sold at petrol pumps: who sells them, what a buyer needs (identity, no address proof if the source says so), refill. Sources: PIB releases; HPCL and BPCL pages on their 5 kg FTL cylinders (hindustanpetroleum.com, bharatpetroleum.in); Parliament answers; petroleum.nic.in. Never link iocl.com; name Indian Oil in words only. No price unless the source states it with date.",
  },
  {
    id: "equipment-dg-set", pillar: "equipment", path: `${P}/equipment/diesel-generator-at-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump generator", "diesel generator noise level standard", "dg set rules cpcb", "petrol bunk generator"],
    brief: "Scope: a diesel generator (DG set) at a petrol pump: the noise and emission limits for DG sets and what the petroleum and OISD rules say about where it may stand on an outlet. Sources: Environment (Protection) Rules 1986 schedule entries for DG sets and CPCB notifications (cpcb.nic.in, read with curl and pdftotext); Petroleum Rules 2002 (peso.gov.in) and OISD-STD-118 (oisd.gov.in) only for what they state on generators.",
  },
  {
    id: "running-vat-for-dealer", pillar: "running", path: `${P}/running/vat-for-petrol-pump-dealers/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump vat registration", "petrol pump vat return", "petrol pump vat rates", "how to file petrol pump vat return"],
    brief: "Scope: why a petrol pump dealer deals with state VAT (petrol and diesel outside GST), what registration and returns mean in general, where state VAT rates are published; no tax advice, ask a chartered accountant. Sources: Constitution Article 366(12A) and Seventh Schedule List II Entry 54 (legislative.gov.in / indiacode.nic.in); CGST Act 2017 section 9(2) (cbic-gst.gov.in); PPAC state VAT table (ppac.gov.in); state commercial tax department pages only if official. Link to gst, why-petrol-is-outside-gst and why-petrol-price-differs-by-state.",
  },
  {
    id: "licences-state-punjab", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-punjab/`, hi: true, type: "Explainer", wave: 3,
    queries: ["petrol pump dealership punjab", "petrol pump licence punjab", "petrol pump dealership advertisement 2026 punjab"],
    brief: "Scope: which offices handle a petrol pump in Punjab: the PESO circle office that covers the state (order of 2 Aug 2021, contact page for the Chandigarh sub-circle address) and the state pollution board; the state legal metrology website could not be opened on 12 Dec 2026, so that office, its fee and every unsourced state rule are left out and the page says so. Written 12 Dec 2026, fourth state page batch (local search). Sources: peso.gov.in, ppcb.punjab.gov.in, cpcb.nic.in.",
  },
  {
    id: "licences-state-assam", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-assam/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in assam", "petrol pump dealership assam", "petrol pump licence price in assam", "petrol pump dealership advertisement in assam"],
    brief: "Scope: Petrol pump licence in Assam: which offices handle it. Sources: peso.gov.in (circle office covering Assam: order of 2 Aug 2021 and contact page; read with curl); Assam legal metrology office (official .gov.in / .nic.in site); Pollution Control Board Assam (pcbassam.org or official site); cpcb.nic.in. Same pattern as the Bihar page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "licences-state-jharkhand", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-jharkhand/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership in jharkhand", "petrol pump dealer chayan jharkhand", "petrol pump licence jharkhand"],
    brief: "Scope: Petrol pump licence in Jharkhand: which offices handle it. Sources: peso.gov.in (circle office covering Jharkhand: order of 2 Aug 2021 and contact page; read with curl); Jharkhand legal metrology office (official site); Jharkhand State Pollution Control Board (jspcb.nic.in or official site); cpcb.nic.in. Same pattern as the Bihar page; only facts opened on the day",
  },
  {
    id: "licences-state-chhattisgarh", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-chhattisgarh/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership in chhattisgarh", "petrol pump licence chhattisgarh", "petrol pump dealership advertisement chhattisgarh"],
    brief: "Scope: Petrol pump licence in Chhattisgarh: which offices handle it. Sources: peso.gov.in (circle office covering Chhattisgarh: order of 2 Aug 2021 and contact page; read with curl); Chhattisgarh legal metrology office (official site); Chhattisgarh Environment Conservation Board (enviscecb.org or official site); cpcb.nic.in. Same pattern as the Bihar page; only facts opened on the day",
  },
  {
    id: "running-itr-business-code", pillar: "running", path: `${P}/running/income-tax-business-code-for-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump itr code", "petrol pump business code in income tax", "petrol pump income tax code", "petrol pump income tax return"],
    brief: "Scope: Which business code a petrol pump uses in the income tax return. Sources: Income Tax Department list of business codes for ITR (incometax.gov.in, the ITR forms and instructions for the current assessment year; the code for retail sale of automotive fuel); Income-tax Act sections only as the official forms state them. No tax advice; say ask a chartered accountant. Link to tds-on-dealer-commission, gst, is-a-petrol-pump-an-msme",
  },
  {
    id: "running-fssai-food-at-pump", pillar: "running", path: `${P}/running/fssai-for-food-at-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["fssai licence for petrol pump shop", "fssai registration convenience store", "food licence for petrol pump", "fssai basic registration limit"],
    brief: "Scope: Selling food or drinks at a petrol pump shop: FSSAI registration or licence. Sources: FSS Act 2006 and FSS (Licensing and Registration of Food Businesses) Regulations 2011 with amendments (fssai.gov.in, indiacode.nic.in) for the registration and licence turnover limits; FoSCoS portal (foscos.fssai.gov.in) for how to apply. Only what sources state, dated. Link to non-fuel-retail",
  },
  {
    id: "fuels-cng-station-types", pillar: "fuels", path: `${P}/fuels/cng-mother-online-and-daughter-stations/`, hi: true, type: "Explainer", wave: 2,
    queries: ["cng mother station", "cng daughter booster station", "daughter booster cng station meaning", "cng online station", "cng mother station meaning"],
    brief: "Scope: CNG mother, online and daughter booster stations: what each one is. Sources: PNGRB technical standards for CNG (T4S) regulations (pngrb.gov.in); PESO Gas Cylinder Rules 2016 / CNG dispensing station guidelines (peso.gov.in, read with curl); PIB releases on CNG station numbers (dated); city gas company EOIs only as examples. Link to cng-and-ev-charging, cng-station-dealership, cng-station-licence",
  },
  {
    id: "fuels-light-diesel-oil", pillar: "fuels", path: `${P}/fuels/light-diesel-oil-vs-diesel/`, hi: true, type: "Explainer", wave: 2,
    queries: ["light diesel oil", "ldo vs hsd", "ldo and hsd difference", "light diesel oil uses", "light diesel oil price in india"],
    brief: "Scope: Light diesel oil (LDO) and high speed diesel (HSD): how they differ. Sources: BIS listing of IS 15770 (light diesel oil) and IS 1460 (diesel) on bis.gov.in (titles only as listed); PPAC pages on LDO prices and consumption (ppac.gov.in); HPCL and BPCL LDO product pages (hindustanpetroleum.com, bharatpetroleum.in); MS and HSD Order 2005 / Parliament answers on LDO misuse if published. Never link iocl.com. Link to diesel-grades and kerosene",
  },
  {
    id: "licences-state-uttarakhand", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-uttarakhand/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership in uttarakhand", "petrol pump licence uttarakhand", "petrol pump dealer chayan uttarakhand"],
    brief: "Scope: Petrol pump licence in Uttarakhand: which offices handle it. Sources: peso.gov.in circle office order of 2 Aug 2021 and contact page (read with curl); the state's official legal metrology office site; the state's official pollution board site; CPCB January 2025 classification (oldwebsite.cpcb.gov.in) and MoEFCC White-category schedules G.S.R. 762(E) (17 Oct 2025) and G.S.R. 598(E) (8 Jul 2026) on egazette.gov.in. Same pattern as the Assam page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "licences-state-himachal-pradesh", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-himachal-pradesh/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership in himachal pradesh", "petrol pump licence himachal pradesh", "petrol pump himachal pradesh"],
    brief: "Scope: Petrol pump licence in Himachal Pradesh: which offices handle it. Sources: peso.gov.in circle office order of 2 Aug 2021 and contact page (read with curl); the state's official legal metrology office site; the state's official pollution board site; CPCB January 2025 classification (oldwebsite.cpcb.gov.in) and MoEFCC White-category schedules G.S.R. 762(E) (17 Oct 2025) and G.S.R. 598(E) (8 Jul 2026) on egazette.gov.in. Same pattern as the Assam page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "licences-state-jammu-kashmir", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-jammu-and-kashmir/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump dealership jammu and kashmir", "petrol pump dealership in jammu", "petrol pump dealership advertisement jammu and kashmir"],
    brief: "Scope: Petrol pump licence in Jammu and Kashmir: which offices handle it. Sources: peso.gov.in circle office order of 2 Aug 2021 and contact page (read with curl); the state's official legal metrology office site; the state's official pollution board site; CPCB January 2025 classification (oldwebsite.cpcb.gov.in) and MoEFCC White-category schedules G.S.R. 762(E) (17 Oct 2025) and G.S.R. 598(E) (8 Jul 2026) on egazette.gov.in. Same pattern as the Assam page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "money-cash-rules", pillar: "money", path: `${P}/money/cash-rules-for-petrol-pump-dealers/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump cash limit", "section 269st petrol pump", "cash payment limit business", "cash sale limit income tax"],
    brief: "Scope: Cash at a petrol pump: the income tax rules on taking and paying cash. Sources: Income-tax Act 1961 sections 269ST, 269SS, 269T and 40A(3) and rule 6DD as published on incometax.gov.in / indiacode.nic.in (note the Income-tax Act 2025 and its start date if the official site states it); CBDT circulars on 269ST. No tax advice; say ask a chartered accountant. Link to working-capital, pay-by-upi-or-card, tds-on-dealer-commission",
  },
  {
    id: "running-job-age-qualification", pillar: "running", path: `${P}/running/petrol-pump-job-age-and-qualification/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump job age limit", "petrol pump job qualification", "petrol pump job requirements", "petrol pump par job kaise kare"],
    brief: "Scope: Petrol pump job: minimum age and qualification, and what the law says. Sources: Child and Adolescent Labour (Prohibition and Regulation) Act 1986 and its Schedule (indiacode.nic.in / labour.gov.in): age limits and whether petroleum or flammable work is a listed hazardous occupation; Petroleum Rules 2002 on persons employed; OSH Code 2020 if in force; oil company published guidelines on attendants. Qualification only if a source states it. Link to attendant-duties, manager-duties, labour-codes, women-staff",
  },
  {
    id: "fuels-consumption-india", pillar: "fuels", path: `${P}/fuels/petrol-and-diesel-consumption-in-india/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol consumption in india per day", "petrol consumption in india per year", "petrol consumption in india year wise", "diesel consumption in india", "petrol consumption in india per day in litres"],
    brief: "Scope: How much petrol and diesel India uses: per day, per month and per year. Sources: PPAC consumption tables (ppac.gov.in) and PPAC Ready Reckoner or monthly snapshot; PIB or Parliament answers with dated figures. State tonnes as published; show any litre conversion as our own sum with the density used and its source. Link to pumps-by-state, diesel-grades, e20",
  },
  {
    id: "site-forest-clearance", pillar: "site", path: `${P}/site/forest-noc-for-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["forest noc for petrol pump", "petrol pump forest clearance", "forest clearance for approach road petrol pump"],
    brief: "Scope: Forest NOC for a petrol pump: when forest clearance is needed. Sources: Van (Sanrakshan Evam Samvardhan) Adhiniyam 1980 and 2023 rules (indiacode.nic.in, moef.gov.in, parivesh.nic.in); the ministry's consolidated guidelines, handbook or clarifications that name petrol pumps or approach access on roadside strip plantation; HPCL land notice on forest land. Link to highway-access, environmental-clearance, agricultural-land, offer-land",
  },
  {
    id: "fuels-battery-swapping", pillar: "fuels", path: `${P}/fuels/ev-battery-swapping-station-guidelines/`, hi: true, type: "Explainer", wave: 2,
    queries: ["ev battery swapping station", "ev battery swapping station cost", "ev battery swapping station franchise", "ev battery swapping stations in india"],
    brief: "Scope: EV battery swapping station: the guidelines and who can set one up. Sources: Ministry of Power battery swapping and charging station guidelines of 10 January 2025 (powermin.gov.in / beeindia.gov.in); PM E-Drive operational guidelines on swapping stations; PIB releases and Parliament answers. No cost figure unless officially published. Do not repeat the EV charging guidelines page; link to it and to cng-and-ev-charging",
  },
  {
    id: "licences-state-delhi", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-delhi/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in delhi", "petrol pump dealership delhi", "petrol pump licence delhi fire noc", "delhi petrol pump licence fee"],
    brief: "Scope: Petrol pump licence in Delhi: which offices handle it. Sources: peso.gov.in (circle office covering Delhi: order of 2 Aug 2021 and contact page; read with curl); Delhi legal metrology department (official delhi.gov.in site); Delhi Pollution Control Committee (dpcc.delhigovt.nic.in); cpcb.nic.in. Same pattern as the Assam page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "licences-state-goa", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-goa/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in goa", "petrol pump dealership goa", "goa petrol pump licence process", "goa petrol pump noc"],
    brief: "Scope: Petrol pump licence in Goa: which offices handle it. Sources: peso.gov.in (circle office covering Goa: order of 2 Aug 2021 and contact page; read with curl); Goa legal metrology office (official goa.gov.in site); Goa State Pollution Control Board (goaspcb.gov.in); cpcb.nic.in. Same pattern as the Assam page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "licences-state-tripura", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-tripura/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in tripura", "petrol pump dealership tripura", "tripura petrol pump licence process", "tripura petrol pump noc"],
    brief: "Scope: Petrol pump licence in Tripura: which offices handle it. Sources: peso.gov.in (circle office covering Tripura: order of 2 Aug 2021 and contact page; read with curl); Tripura legal metrology office (official tripura.gov.in site); Tripura State Pollution Control Board (official site); cpcb.nic.in. Same pattern as the Assam page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "money-petrol-price-history", pillar: "money", path: `${P}/money/petrol-and-diesel-price-in-india-year-wise/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol price in india year wise", "petrol price history india", "diesel price history india", "petrol price in 2014 vs now", "petrol price in india since 2000"],
    brief: "Scope: Petrol and diesel price in India year wise: Delhi retail price history. Sources: PPAC (ppac.gov.in) retail selling price history tables for Delhi, and the price build-up; PIB or Parliament answers with dated prices. State prices exactly as published with their dates; no averages or forecasts. Link to petrol-price-build-up, petrol-diesel-price-deregulation, why-fuel-price-changes-daily",
  },
  {
    id: "running-essential-commodities-act", pillar: "running", path: `${P}/running/essential-commodities-act-and-petrol-pumps/`, hi: true, type: "Explainer", wave: 2,
    queries: ["essential commodities act petrol pump", "petrol hoarding law india", "petrol black marketing penalty", "petroleum control order hoarding"],
    brief: "Scope: Essential Commodities Act and petrol pumps: stock, hoarding and black marketing. Sources: Essential Commodities Act 1955 (indiacode.nic.in) sections 3, 7 and the Schedule entry on petroleum products; MS HSD Control Order 2005 (petroleum.nic.in / egazette); Parliament answers on hoarding. Penalties only as the Act states them. No legal advice. Link to ms-hsd-control-order, can-a-petrol-pump-refuse-fuel, marketing-discipline-guidelines",
  },
  {
    id: "fuels-auto-lpg", pillar: "fuels", path: `${P}/fuels/auto-lpg/`, hi: true, type: "Explainer", wave: 2,
    queries: ["auto lpg in india", "auto lpg station", "auto lpg dispensing station licence", "autogas india", "lpg for cars india"],
    brief: "Scope: Auto LPG in India: what it is and where it can be filled. Sources: MoPNG notifications and PIB on auto LPG; Gas Cylinders Rules 2016 and Static and Mobile Pressure Vessels Rules (peso.gov.in / indiacode.nic.in); Motor Vehicles Act rules on LPG kits (morth.gov.in); PPAC auto LPG data. No price or availability claims unless published and dated. Link to cng-and-ev-charging, 5-kg-lpg-cylinder-at-petrol-pump",
  },
  {
    id: "safety-hazardous-driving-licence", pillar: "safety", path: `${P}/safety/hazardous-goods-driving-licence/`, hi: true, type: "Explainer", wave: 2,
    queries: ["hazardous driving licence", "hazardous driving licence in india", "hazardous driving licence validity", "hazardous driving licence apply", "tanker driver licence"],
    brief: "Scope: Hazardous goods driving licence for tanker drivers: what the motor vehicle rules ask. Sources: Central Motor Vehicles Rules 1989 rule 9 and rules 129-137 on dangerous goods (morth.gov.in / indiacode.nic.in); Petroleum Rules 2002 transport chapter (peso.gov.in). Only what the rules state; fees and test details only if on an official page that day. Link to tanker-unloading, petroleum-tanker-licence",
  },
  {
    id: "equipment-lightning-protection", pillar: "equipment", path: `${P}/equipment/lightning-protection/`, hi: true, type: "Explainer", wave: 2,
    queries: ["lightning protection petrol pump", "lightning arrestor petrol station", "petrol pump thunderstorm safety", "canopy lightning"],
    brief: "Scope: Lightning protection for a petrol pump: what the standards ask. Sources: OISD standards on retail outlets (oisd.gov.in, read with curl and pdftotext); PESO conditions; BIS IS/IEC 62305 only if a bis.gov.in page states it. Only clauses opened that day. Link to earthing-and-bonding, oisd-standards-for-retail-outlets, flameproof-electrical-fittings",
  },
  {
    id: "safety-drills", pillar: "safety", path: `${P}/safety/mock-drills-and-training/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump mock drill", "petrol pump safety training", "fire mock drill petrol pump", "oisd mock drill retail outlet"],
    brief: "Scope: Mock drills and safety training at a petrol pump: what OISD and PESO ask. Sources: OISD standards on retail outlets and emergency response (oisd.gov.in, read with curl and pdftotext); Petroleum Rules 2002 (peso.gov.in). Only clauses opened that day. Link to emergency-response-plan, oisd-standards-for-retail-outlets, fire-extinguishers",
  },
  {
    id: "money-excise-duty", pillar: "money", path: `${P}/money/excise-duty-on-petrol-and-diesel/`, hi: true, type: "Explainer", wave: 2,
    queries: ["excise duty on petrol", "central excise duty on diesel per litre", "petrol excise duty latest", "petrol par excise duty kitni"],
    brief: "Scope: Excise duty on petrol and diesel: the rates and who gets the money. Sources: CBIC / finance ministry notifications on the central excise duty rates (cbic.gov.in, incometaxindia or finmin sites); PIB; Parliament answers; PPAC price build-up. Figures only as stated, with date",
  },
  {
    id: "licences-state-chandigarh", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-chandigarh/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in chandigarh", "chandigarh petrol pump dealership", "chandigarh petrol pump noc"],
    brief: "Scope: Petrol pump licence in Chandigarh: which offices handle it. Sources: peso.gov.in (circle office covering Chandigarh and its contact page; read with curl); Chandigarh administration legal metrology office and pollution control committee official sites (chandigarh.gov.in); CPCB January 2025 classification (oldwebsite.cpcb.gov.in) and MoEFCC G.S.R. 598(E) (8 Jul 2026) on egazette.gov.in. Same pattern as the Tripura page; only facts opened on the day; no tax, fire or land rules unless an official page is found",
  },
  {
    id: "licences-state-puducherry", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-puducherry/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in puducherry", "pondicherry petrol pump dealership", "puducherry petrol bunk licence", "puducherry petrol pump noc"],
    brief: "Scope: Petrol pump licence in Puducherry: which offices handle it. Sources: peso.gov.in (circle office covering Puducherry and its contact page; read with curl); Puducherry government legal metrology office and pollution control committee official sites (py.gov.in); CPCB January 2025 classification (oldwebsite.cpcb.gov.in) and MoEFCC G.S.R. 598(E) (8 Jul 2026) on egazette.gov.in. Same pattern as the Tripura page; only facts opened on the day",
  },
  {
    id: "licences-state-meghalaya", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-meghalaya/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in meghalaya", "meghalaya petrol pump dealership", "shillong petrol pump licence", "meghalaya petrol pump noc"],
    brief: "Scope: Petrol pump licence in Meghalaya: which offices handle it. Sources: peso.gov.in (circle office covering Meghalaya and its contact page; read with curl); Meghalaya legal metrology office and Meghalaya State Pollution Control Board official sites (meghalaya.gov.in); CPCB January 2025 classification (oldwebsite.cpcb.gov.in) and MoEFCC G.S.R. 598(E) (8 Jul 2026) on egazette.gov.in. Same pattern as the Tripura page; only facts opened on the day",
  },
  {
    id: "money-state-vat", pillar: "money", path: `${P}/money/state-vat-on-petrol-and-diesel/`, hi: true, type: "Explainer", wave: 2,
    queries: ["vat on petrol by state", "state vat on petrol and diesel", "petrol vat rate in india", "petrol par vat kitna"],
    brief: "Scope: State VAT on petrol and diesel: how the rate differs by state. Sources: PPAC (ppac.gov.in) price build-up and state VAT rate tables; Parliament answers on state VAT; PIB. Show only rates the source states, with the date; no state ranking claims. Link to petrol-price-build-up, why-petrol-price-differs-by-state, excise-duty",
  },
  {
    id: "customers-omc-helplines", pillar: "customers", path: `${P}/customers/oil-company-customer-helplines/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump complaint number", "indian oil toll free number", "bharat petroleum customer care", "hp petrol pump complaint number", "petrol pump complaint online"],
    brief: "Scope: Oil company customer helplines for a petrol pump complaint. Sources: Hindustan Petroleum, Bharat Petroleum, Nayara, Jio-bp, Shell official customer-care pages (never link iocl.com; name Indian Oil in words only, cite a Parliament answer or consumer affairs page for it); consumerhelpline / consumeraffairs.nic.in; CPGRAMS (pgportal.gov.in). Numbers only as the official page shows them that day. Link to fuel-quality-complaint, short-delivery, overcharging-at-petrol-pump",
  },
  {
    id: "fuels-crude-import-dependence", pillar: "fuels", path: `${P}/fuels/india-crude-oil-import-dependence/`, hi: true, type: "Explainer", wave: 2,
    queries: ["india crude oil import dependence", "how much oil does india import", "india oil import percentage", "india refining capacity"],
    brief: "Scope: How much of India's crude oil is imported: petrol and diesel supply. Sources: PPAC (ppac.gov.in) import dependence and refining capacity tables; PIB; Parliament answers. Figures only as stated with year; no forecasts or opinions. Link to petrol-and-diesel-consumption-in-india, petrol-diesel-price-deregulation",
  },
  {
    id: "licences-state-arunachal", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-arunachal-pradesh/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in arunachal pradesh", "petrol pump dealership arunachal pradesh", "arunachal pradesh petrol pump licence process", "arunachal petrol pump noc"],
    brief: "Scope: Petrol pump licence in Arunachal Pradesh: which offices handle it. Sources: peso.gov.in (circle office covering Arunachal Pradesh: order of 2 Aug 2021 and contact page; read with curl); Arunachal Pradesh legal metrology office (official arunachal.gov.in site); Arunachal Pradesh State Pollution Control Board (official site); cpcb.nic.in. Same pattern as the Tripura page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "licences-state-manipur", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-manipur/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in manipur", "petrol pump dealership manipur", "manipur petrol pump licence process", "manipur petrol pump noc"],
    brief: "Scope: Petrol pump licence in Manipur: which offices handle it. Sources: peso.gov.in (circle office covering Manipur: order of 2 Aug 2021 and contact page; read with curl); Manipur legal metrology office (official manipur.gov.in site); Pollution Control Board Manipur (official site); cpcb.nic.in. Same pattern as the Tripura page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "licences-state-nagaland", pillar: "licences", path: `${P}/licences/petrol-pump-licence-in-nagaland/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump licence in nagaland", "petrol pump dealership nagaland", "nagaland petrol pump licence process", "nagaland petrol pump noc"],
    brief: "Scope: Petrol pump licence in Nagaland: which offices handle it. Sources: peso.gov.in (circle office covering Nagaland: order of 2 Aug 2021 and contact page; read with curl); Nagaland legal metrology office (official nagaland.gov.in site); Nagaland Pollution Control Board (official site); cpcb.nic.in. Same pattern as the Tripura page; only facts opened on the day; no state tax, fire or land rules unless an official page is found",
  },
  {
    id: "safety-ppe-at-pump", pillar: "safety", path: `${P}/safety/protective-equipment-for-pump-staff/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump safety shoes", "petrol pump staff safety equipment", "petrol pump uniform antistatic", "petrol pump safety equipment list"],
    brief: "Scope: Safety shoes, clothing and protective gear for petrol pump staff: what the safety standards ask. Sources: OISD standards for retail outlets (oisd.gov.in; read with curl and pdftotext), the oil companies' own dealer safety guidelines on their official sites, BIS (bis.gov.in) for the safety footwear standard if named by OISD. Say what the standard asks for staff clothing, footwear, antistatic wear, gloves, eye protection at unloading; no product recommendations. Link to safety/oisd-standards-for-retail-outlets, running/staff-uniform, safety/tanker-unloading",
  },
  {
    id: "customers-complain-to-government", pillar: "customers", path: `${P}/customers/complain-to-the-government-about-a-petrol-pump/`, hi: true, type: "Explainer", wave: 2,
    queries: ["petrol pump complaint number government", "petrol pump complaint online", "national consumer helpline petrol pump", "petrol pump complaint toll free number"],
    brief: "Scope: Complain to the government about a petrol pump: CPGRAMS, National Consumer Helpline and consumer commission. Sources: consumerhelpline.gov.in (National Consumer Helpline 1915 and the NCH app); pgportal.gov.in (CPGRAMS); consumeraffairs.nic.in; e-daakhil.nic.in; petroleum.nic.in grievance page. Which door for which complaint (quantity, price, quality, behaviour, bill), what to keep as proof, and where the oil company's own helpline fits. No legal advice; no promised outcomes. Link to customers/oil-company-customer-helplines, customers/fuel-quality-complaint, customers/refund-and-consumer-court, customers/short-delivery",
  },
  {
    id: "fuels-ethanol-blending-progress", pillar: "fuels", path: `${P}/fuels/ethanol-blending-in-petrol-year-wise/`, hi: true, type: "Explainer", wave: 2,
    queries: ["ethanol blending percentage in india year wise", "ethanol blending in petrol india", "ethanol supply year", "e20 target 2025"],
    brief: "Scope: Ethanol blending in petrol in India: blending percentage year by year. Sources: PIB (pib.gov.in) releases and Parliament answers (sansad.in) on ethanol supply year blending; PPAC (ppac.gov.in) ethanol blending tables; petroleum.nic.in. Only figures the source states, each with its ethanol supply year; no forecasts or opinions. Link to fuels/e20-petrol, fuels/e27-and-e30-petrol, fuels/flex-fuel-and-e100, fuels/ethanol-free-petrol",
  },
  {
    id: "money-crude-price-and-petrol-price", pillar: "money", path: `${P}/money/how-crude-oil-price-affects-petrol-price/`, hi: true, type: "Explainer", wave: 2,
    queries: ["crude oil price vs petrol price", "why petrol price not falling when crude falls", "indian basket crude price", "how crude price affects petrol price india"],
    brief: "Scope: How crude oil price affects the petrol price at the pump. Sources: PPAC (ppac.gov.in) Indian basket crude price and price build-up pages; PIB and Parliament answers on retail fuel pricing; petroleum.nic.in. Explain with the source's own build-up figures and date: crude cost, refining, freight, dealer commission, excise, state VAT; a worked example only from a source's published build-up, labelled as of that date; no price forecasts. Link to money/petrol-price-build-up, customers/why-fuel-price-changes-daily, money/petrol-diesel-price-deregulation",
  },
  {
    id: "fuels-refineries-in-india", pillar: "fuels", path: `${P}/fuels/refineries-in-india/`, hi: true, type: "Explainer", wave: 2,
    queries: ["refineries in india", "list of refineries in india", "india refining capacity", "largest refinery in india"],
    brief: "Scope: Oil refineries in India: how many there are and how much they can process. Sources: PPAC (ppac.gov.in) refinery list and installed capacity table; PIB; Parliament answers. The list and capacity only as the source states, with its date; no company ranking claims or opinions. Link to fuels/india-crude-oil-import-dependence, fuels/petrol-and-diesel-consumption-in-india, dealership/fuel-companies-in-india",
  },
];

applyTranslations(PUMP_PAGES, PUMP_TRANSLATIONS);
