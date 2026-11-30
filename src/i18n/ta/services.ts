import type { services as EN } from "../en/services";

/* Chip text stays short. Portal, scheme and instrument names (SDMS, DSR, DAR,
   Dhruva, MDT, QRC, AAC, DOD, XTRA) stay in Latin letters, as on the screens
   a dealer already uses. */
export const services: typeof EN = {
  eyebrow: "app-க்குள்",

  /* The trailing space on the lead is the only gap between the two halves. */
  headingLead: "ஒன்பது பணிகள், ",
  headingAccent: "app உங்களுக்காகச் சரியான நேரத்தில் கவனித்துக்கொள்கிறது.",

  intro: "உங்கள் பங்க்கிற்குத் தேவையானதை மட்டும் இயக்குங்கள். மற்றவை அணைந்தே இருக்கட்டும்.",

  labelDeva: "சேவைகள்",
  /* `undefined`, not "", as on the Hindi page: the Latin gloss would repeat the word. */
  labelLatin: undefined,

  items: {
    sdms: {
      title: "SDMS compliance",
      blurb:
        "SDMS-இன் ஒவ்வொரு entry-ஐயும் பதிவு செய்து, புதுப்பித்து, பின்தொடர்கிறோம்; அதனால் உங்கள் dealership நல்ல நிலையில் இருக்கும்.",
      covers: ["மானியம்", "Work permit", "Safety & Swachhta", "மாதாந்திரச் சம்பளம்", "Declaration", "DAR automation"],
      metric: "விடுபடும் filing எதுவும் இல்லை",
    },
    mdg: {
      title: "MDG compliance",
      blurb: "stock, density தினமும் கண்காணிக்கப்படும். variation, notice ஆவதற்கு முன்பே பிடிபடும்.",
      covers: ["Stock variation கண்காணிப்பு", "DSR", "Density சோதனை", "கழிப்பறைப் பராமரிப்பு", "Sample inspection"],
      metric: "variation முன்கூட்டியே கண்டறியப்படும்",
    },
    inspection: {
      title: "Inspection compliance",
      blurb:
        "பதிவேடுகள், log-கள், sample-கள் ஆண்டு முழுவதும் inspection-க்குத் தயாராக இருக்கும். inspection குழு வரும்போது எதுவும் விடுபட்டிருக்காது.",
      covers: ["Dhruva", "MDT", "QRC", "AAC", "Mobile lab", "DO குழு"],
      metric: "எப்போதும் inspection-க்குத் தயார்",
    },
    reminder: {
      title: "ஆவண நினைவூட்டல்கள்",
      blurb:
        "ஒவ்வொரு licence, renewal, filing காலமும் கண்காணிக்கப்படுகிறது. எதுவும் காலாவதியாகும் முன் தெளிவான நினைவூட்டல் வரும்.",
      covers: ["Licence-கள்", "Renewal-கள்", "Fire NOC", "Weights & measures", "Explosives"],
      metric: "22 கடைசித் தேதிகள் கண்காணிப்பில்",
    },
    automation: {
      title: "Automation support",
      blurb:
        "ஞாயிற்றுக்கிழமை இரவு automation நின்றுவிட்டால், அது உடனே கண்டறியப்பட்டு, மீண்டும் இயங்கும் வரை கண்காணிக்கப்படும்.",
      covers: ["கோளாறு கண்டறிதல்", "Vendor ஒருங்கிணைப்பு", "விதிப்படியான அமைப்பு", "இயங்கும் நேரக் கண்காணிப்பு"],
      metric: "நின்றது உடனே தெரியும்; தாமதமாகக் கண்டுபிடிக்கும் நிலை இல்லை",
    },
    webportal: {
      title: "Web portal support",
      blurb:
        "nozzle, tank, pipeline என எதுவாக இருந்தாலும் புகார் சரியான portal-இல் பதிவு செய்யப்பட்டுப் பின்தொடரப்படுகிறது. Mock drill, நிரப்புதல் ஆகியவையும் log செய்யப்படுகின்றன.",
      covers: ["புகார் பதிவு", "Nozzle / tank / pipeline", "Mock drill", "ATR நிரப்புதல்"],
      metric: "பதிவு முதல் தீர்வு வரை கண்காணிப்பு",
    },
    xtra: {
      title: "XTRA campaign support",
      blurb:
        "XTRA Rewards வாடிக்கையாளர் பதிவு, OMC-இன் விளம்பர campaign-கள்; பதிவும் campaign முன்னேற்றமும் ஒரே இடத்தில் தெரியும்.",
      covers: ["வாடிக்கையாளர் பதிவு", "விளம்பர நடவடிக்கை", "Target பின்தொடர்தல்", "Campaign report"],
      metric: "பதிவும் முன்னேற்றமும் ஒரே இடத்தில்",
    },
    dod: {
      title: "D.O.D மற்றும் stock நேரந்தவறாமை",
      blurb:
        "DOD வசதி கையாளப்படுகிறது, கையிருப்பில் உள்ள stock கண்காணிக்கப்படுகிறது; delivery-கள் குறித்த நேரத்தில் வர நினைவூட்டல்களும் உண்டு.",
      covers: ["DOD வசதி நிர்வாகம்", "Stock கண்காணிப்பு", "Delivery நினைவூட்டல்கள்", "பொருத்திப் பார்த்தல்"],
      metric: "நேற்றைய கணக்கு காலைக்குள் பொருத்திப் பார்க்கப்படும்",
    },
    preparepro: {
      title: "Prepare Pro Manager",
      blurb:
        "துறை நிபுணத்துவம் உங்கள் குழுவிலேயே உருவாகிறது: தலைமைத்துவம், நிர்வாகம், பங்க்கை நன்றாக நடத்தத் தேவையான முடிவுகள்.",
      covers: ["துறை நிபுணத்துவம்", "தலைமைத்துவ வளர்ச்சி", "குழு நிர்வாகம்", "முடிவெடுத்தல்"],
      metric: "உங்கள் குழுவிலேயே உருவாகும்",
    },
  },
};
