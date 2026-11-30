import type { numbers as EN } from "../en/numbers";

export const numbers: typeof EN = {
  ariaLabel: "കണക്കുകളിൽ",
  eyebrow: "കണക്കുകളിൽ",
  headingLine1: "തെളിവ് ചോദിക്കാവുന്ന",
  headingLine2: "കണക്കുകൾ.",
  stats: {
    /* `hi` stays undefined: the small Devanagari gloss is only for a Hindi reader on the English page. */
    matched: {
      label: "dealer-ന്റെ സ്വന്തം പുസ്തകവുമായി ഒത്തുവന്ന കണക്കുകൾ",
      hi: undefined,
      note: "ഞങ്ങൾ dealer-മാരുടെ സ്വന്തം രേഖകളുമായി ഒത്തുനോക്കിയ 557 എണ്ണത്തിൽ. വ്യത്യാസമുള്ളവ ഏതെങ്കിലുമുണ്ടെങ്കിൽ അതും ഞങ്ങൾ നിങ്ങളെ കാണിക്കും.",
    },
    items: {
      label: "സമയപരിധി നിരീക്ഷിക്കുന്ന compliance കാര്യങ്ങൾ",
      hi: undefined,
      note: "ഓരോ outlet-ലും, 9 വ്യത്യസ്ത ആവർത്തന ചക്രങ്ങളിലായി, ദിവസേന മുതൽ രണ്ടു വർഷത്തിൽ ഒരിക്കൽ വരെ",
    },
    cycles: {
      label: "നിരീക്ഷിക്കുന്ന ആവർത്തന ചക്രങ്ങൾ",
      hi: undefined,
      note: "ദിവസേനയുള്ള പരിശോധന മുതൽ രണ്ടു വർഷത്തിൽ ഒരിക്കൽ വരുന്ന licence വരെ",
    },
    languages: {
      label: "ഭാഷകൾ, എല്ലായിടത്തും",
      hi: undefined,
      note: "എല്ലാ screen, എല്ലാ report, എല്ലാ പരിശീലന video, ഹിന്ദിയിലും ഇംഗ്ലീഷിലും",
    },
  },
};
