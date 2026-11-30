import type { services as EN } from "../en/services";

export const services: typeof EN = {
  eyebrow: "app ની અંદર",

  /* The trailing space on the lead is the only gap between the two halves. */
  headingLead: "નવ કામ, જે app ",
  headingAccent: "તમારા માટે સંભાળે છે.",

  intro: "તમારા pump ને જે જોઈએ તે ચાલુ કરો, બાકીનું બંધ રહેવા દો.",

  labelDeva: "સેવાઓ",
  /* `undefined`, not "": the Latin gloss would repeat the word. */
  labelLatin: undefined,

  items: {
    sdms: {
      title: "SDMS નું બધું કામ",
      blurb: "SDMS ની દરેક entry ભરાય છે, update થાય છે અને તેનું follow-up થાય છે, જેથી તમારી dealership ની સ્થિતિ સારી રહે.",
      covers: ["Subsidy", "Work permit", "Safety & Swachhta", "મહિનાનો પગાર", "Declaration", "DAR automation"],
      metric: "કોઈ filing બાકી નહીં",
    },
    mdg: {
      title: "MDG ની રોજની તપાસ",
      blurb: "stock અને density પર રોજ નજર; variation notice બને તે પહેલાં જ પકડાઈ જાય છે.",
      covers: ["stock variation પર દેખરેખ", "DSR", "Density ની તપાસ", "Toilet ની જાળવણી", "Sample inspection"],
      metric: "variation વહેલું પકડાય છે",
    },
    inspection: {
      title: "inspection ની તૈયારી",
      blurb: "record, log અને sample આખું વર્ષ inspection માટે તૈયાર રહે છે. ટીમ આવે ત્યારે કંઈ ખૂટતું નથી.",
      covers: ["Dhruva", "MDT", "QRC", "AAC", "Mobile lab", "DO team"],
      metric: "inspection માટે હંમેશાં તૈયાર",
    },
    reminder: {
      title: "કાગળોના reminder",
      blurb: "દરેક licence, renewal અને filing ની તારીખ પર નજર. કંઈ પણ પૂરું થાય તે પહેલાં સ્પષ્ટ reminder.",
      covers: ["Licences", "Renewals", "Fire NOC", "Weights & measures", "વિસ્ફોટક licence"],
      metric: "22 છેલ્લી તારીખ પર નજર",
    },
    automation: {
      title: "Automation support",
      blurb: "રવિવારે રાત્રે automation બંધ પડે, તો તરત તેની જાણ થાય છે અને તે ફરી ચાલુ ન થાય ત્યાં સુધી તેના પર નજર રહે છે.",
      covers: ["ખામીની તપાસ", "Vendor સાથે તાલમેળ", "નિયમ મુજબ ગોઠવણી", "ચાલુ રહેવા પર નજર"],
      metric: "બંધ પડે તો તરત જાણ, શોધવું ન પડે",
    },
    webportal: {
      title: "Web portal support",
      blurb: "nozzle, tank કે pipeline ની ફરિયાદ સાચા portal પર નોંધાય છે અને ઉકેલ ન આવે ત્યાં સુધી અમે તેની પાછળ લાગીએ છીએ. Drill અને fillup ની નોંધ રખાય છે.",
      covers: ["ફરિયાદ નોંધાવવી", "Nozzle / tank / pipeline", "Mock drill", "ATR fillups"],
      metric: "નોંધાવવાથી ઉકેલાય ત્યાં સુધી નજર",
    },
    xtra: {
      title: "XTRA campaign support",
      blurb: "XTRA Rewards ની નોંધણી અને OMC ના પ્રચાર અભિયાન, અને નોંધણી તથા campaign ની પ્રગતિ એક જ જગ્યાએ દેખાય છે.",
      covers: ["ગ્રાહકની નોંધણી", "પ્રચારની પ્રવૃત્તિ", "Target ની પાછળ લાગવું", "Campaign નો report"],
      metric: "નોંધણી અને પ્રગતિ એક જ જગ્યાએ",
    },
    dod: {
      title: "DOD અને સમયસર stock",
      blurb: "DOD ની સુવિધા સંભાળાય છે, pump માં રહેલા stock પર નજર રહે છે, અને માલ સમયસર આવે તે માટેના reminder મળે છે.",
      covers: ["DOD ની સુવિધા સંભાળવી", "Stock પર દેખરેખ", "માલ આવવાના reminder", "મેળ"],
      metric: "ગઈકાલનો મેળ સવાર સુધીમાં થઈ જાય",
    },
    preparepro: {
      title: "Prepare Pro Manager",
      blurb: "આ ક્ષેત્રનો અનુભવ તમારી ટીમમાં ઉતારેલો છે: leadership, management અને pump ને સારી રીતે ચલાવતા નિર્ણયો.",
      covers: ["આ ક્ષેત્રનો અનુભવ", "Leadership નો વિકાસ", "ટીમ management", "નિર્ણય લેવાની ક્ષમતા"],
      metric: "ટીમમાં ઉતારેલું",
    },
  },
};
