import type { services as EN } from "../en/services";

export const services: typeof EN = {
  eyebrow: "app-നുള്ളിൽ",

  /* The trailing space on the lead is the only gap between the two halves. */
  headingLead: "ഒമ്പത് ജോലികൾ, app ",
  headingAccent: "നിങ്ങൾക്കായി കൃത്യമായി നോക്കുന്നു.",

  intro: "pump-ന് ആവശ്യമുള്ളവ മാത്രം പ്രവർത്തിപ്പിക്കുക, ബാക്കി വിട്ടേക്കുക.",

  labelDeva: "സേവനങ്ങൾ",
  /* `undefined`, not "": the Latin gloss would repeat the word. */
  labelLatin: undefined,

  items: {
    sdms: {
      title: "SDMS compliance",
      blurb: "SDMS-ലെ ഓരോ entry-യും file ചെയ്യുന്നു, പുതുക്കുന്നു, തുടർനടപടി എടുക്കുന്നു; അങ്ങനെ നിങ്ങളുടെ dealership നല്ല നിലയിൽ തുടരുന്നു.",
      covers: ["Subsidy", "Work permit", "Safety & Swachhta", "പ്രതിമാസ വേതനം", "Declaration", "DAR automation"],
      metric: "ഒന്നും file ചെയ്യാതെ ബാക്കിയില്ല",
    },
    mdg: {
      title: "MDG compliance",
      blurb: "stock, density എന്നിവ ദിവസവും നിരീക്ഷിക്കുന്നു; variation notice ആകുന്നതിന് മുമ്പ് തന്നെ കണ്ടെത്തുന്നു.",
      covers: ["Stock variation നിരീക്ഷണം", "DSR", "Density പരിശോധന", "Toilet പരിപാലനം", "Sample inspection"],
      metric: "variation നേരത്തേ കണ്ടെത്തുന്നു",
    },
    inspection: {
      title: "Inspection compliance",
      blurb: "രേഖകൾ, log, sample എന്നിവ വർഷം മുഴുവൻ inspection-ന് തയ്യാറായി സൂക്ഷിക്കുന്നു. team എത്തുമ്പോൾ ഒന്നും കുറവുണ്ടാകില്ല.",
      covers: ["Dhruva", "MDT", "QRC", "AAC", "Mobile lab", "DO team"],
      metric: "എപ്പോഴും inspection-ന് തയ്യാർ",
    },
    reminder: {
      title: "രേഖകളുടെ ഓർമ്മപ്പെടുത്തൽ",
      blurb: "ഓരോ licence, പുതുക്കൽ, filing തീയതി എന്നിവ നിരീക്ഷിക്കുന്നു. കാലാവധി തീരുന്നതിന് മുമ്പ് വ്യക്തമായ ഓർമ്മപ്പെടുത്തൽ ലഭിക്കും.",
      covers: ["Licence-കൾ", "പുതുക്കൽ", "Fire NOC", "Weights & measures", "സ്ഫോടകവസ്തുക്കൾ"],
      metric: "22 അവസാന തീയതികൾ നിരീക്ഷിക്കുന്നു",
    },
    automation: {
      title: "Automation support",
      blurb: "ഞായറാഴ്ച രാത്രി automation നിലച്ചാൽ അപ്പോൾ തന്നെ അറിയിക്കുകയും, വീണ്ടും പ്രവർത്തിക്കുന്നത് വരെ പിന്തുടരുകയും ചെയ്യും.",
      covers: ["തകരാർ കണ്ടെത്തൽ", "Vendor-മായി ഏകോപനം", "നിയമം പാലിക്കുന്ന config", "പ്രവർത്തന സമയ നിരീക്ഷണം"],
      metric: "നിലയ്ക്കുന്നത് അറിയിക്കും, കണ്ടെത്തേണ്ടി വരില്ല",
    },
    webportal: {
      title: "Web portal support",
      blurb: "nozzle, tank, pipeline എന്നിവ ഏതായാലും, പരാതി ശരിയായ portal-ൽ നൽകുകയും പരിഹാരം വരെ പിന്തുടരുകയും ചെയ്യുന്നു. Drill, fillup എന്നിവയും log ചെയ്യുന്നു.",
      covers: ["പരാതി register ചെയ്യൽ", "Nozzle / tank / pipeline", "Mock drill", "ATR fillups"],
      metric: "നൽകുന്നത് മുതൽ പരിഹാരം വരെ നിരീക്ഷണം",
    },
    xtra: {
      title: "XTRA campaign support",
      blurb: "XTRA Rewards ചേർക്കലും OMC promotion പരിപാടികളും; ചേർക്കലിന്റെയും campaign-ന്റെയും പുരോഗതി ഒരിടത്ത് കാണാം.",
      covers: ["customer ചേർക്കൽ", "promotion പ്രവർത്തനങ്ങൾ", "target പിന്തുടരൽ", "Campaign report"],
      metric: "ചേർക്കലും പുരോഗതിയും ഒരിടത്ത്",
    },
    dod: {
      title: "DOD, stock സമയനിഷ്ഠ",
      blurb: "DOD സൗകര്യം കൈകാര്യം ചെയ്യുന്നു, കൈവശമുള്ള stock നിരീക്ഷിക്കുന്നു, delivery കൃത്യസമയത്ത് എത്താനുള്ള ഓർമ്മപ്പെടുത്തലുകൾ നൽകുന്നു.",
      covers: ["DOD സൗകര്യ നടത്തിപ്പ്", "Stock നിരീക്ഷണം", "Delivery ഓർമ്മപ്പെടുത്തലുകൾ", "കണക്ക് ഒത്തുനോക്കൽ"],
      metric: "ഇന്നലത്തെ കണക്ക് രാവിലെ ഒത്തുനോക്കിയിരിക്കും",
    },
    preparepro: {
      /* The module's own name, so it stays Latin the way a dealer sees it in the app. */
      title: "Prepare Pro Manager",
      blurb: "ഈ മേഖലയിലെ വൈദഗ്ധ്യം നിങ്ങളുടെ team-ന്റെ ഭാഗമാകുന്നു: നേതൃത്വം, management, pump നന്നായി നടത്താനുള്ള തീരുമാനങ്ങൾ.",
      covers: ["മേഖലയിലെ വൈദഗ്ധ്യം", "നേതൃപാടവ വികസനം", "Team management", "തീരുമാനമെടുക്കൽ"],
      metric: "team-ന്റെ ഭാഗമായി",
    },
  },
};
