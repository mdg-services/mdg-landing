import type { numbers as EN } from "../en/numbers";

export const numbers: typeof EN = {
  ariaLabel: "આંકડામાં",
  eyebrow: "આંકડામાં",
  headingLine1: "આંકડા, જેનો પુરાવો",
  headingLine2: "તમે અમારી પાસે માગી શકો.",
  stats: {
    /* `hi` stays undefined: the small Devanagari gloss is only for a Hindi reader on the English page. */
    matched: {
      label: "જે આંકડા dealer ના પોતાના ચોપડા સાથે મળ્યા",
      hi: undefined,
      note: "557 માંથી, જેને અમે dealers ના પોતાના record સાથે સરખાવ્યા. જે અલગ નીકળે, તે પણ અમે તમને બતાવીએ છીએ.",
    },
    items: {
      label: "compliance નાં કામ, જેના પર ઘડિયાળ ચાલુ છે",
      hi: undefined,
      note: "દરેક outlet પર, 9 અલગ અલગ ચક્રમાં, રોજના કામથી લઈને બે વર્ષમાં એક વાર આવતા કામ સુધી",
    },
    cycles: {
      label: "ચક્ર, જેના પર નજર રાખીએ છીએ",
      hi: undefined,
      note: "રોજની એક તપાસથી લઈને બે વર્ષમાં એક વાર આવતા licence સુધી",
    },
    languages: {
      label: "ભાષાઓ, બધે",
      hi: undefined,
      note: "દરેક screen, દરેક report અને દરેક તાલીમ video, હિન્દી અને અંગ્રેજી બંનેમાં",
    },
  },
};
