import type { shuruaat as EN } from "../en/shuruaat";

/* Kavach Shuruaat blocks (see the English file for the rules). No dealership, licence or
   approval is promised anywhere: the oil company selects dealers. No free month: the sale is "free for a limited time". */
export const shuruaat: typeof EN = {
  ad: "જાહેરાત",

  strip: {
    text: "આ વિશે કોઈ સવાલ છે? Dealer Kavach app માં Kavach Shuruaat માં પૂછો.",
    link: "તમારો સવાલ પૂછો",
  },

  box: {
    title: "નવો petrol pump ખોલવાની યોજના છે, કે કોઈ ઓળખીતાની?",
    text: "Dealer Kavach app માં Kavach Shuruaat petrol pump ખોલવા અંગેના સવાલોના જવાબ સત્તાવાર નિયમ-પુસ્તકોમાંથી આપે છે, હિન્દી કે અંગ્રેજીમાં, થોડા સમય માટે મફત. તે નિયમો સમજાવે છે; dealer કોણ બનશે તે તેલ કંપની નક્કી કરે છે.",
    link: "Kavach Shuruaat માં પૂછો",
  },

  line: {
    text: "નવો petrol pump ખોલવાની યોજના છે?",
    link: "તમારા સવાલ Kavach Shuruaat માં પૂછો",
  },

  card: {
    kicker: "petrol pump ખોલવાની યોજના કરનાર દરેક માટે",
    title: "petrol pump ખોલવા વિશે સવાલ છે? Kavach Shuruaat માં પૂછો.",
    text: "જમીન, highway પર અંતર, licence, dealer ની પસંદગી, pump નું બાંધકામ: Dealer Kavach app માં Kavach Shuruaat સત્તાવાર નિયમ-પુસ્તકોમાંથી જવાબ આપે છે, હિન્દી કે અંગ્રેજીમાં. થોડા સમય માટે મફત. તે કોઈને dealership અપાવતું નથી; dealer ની પસંદગી તેલ કંપની કરે છે.",
    link: "Kavach Shuruaat માં પૂછો",
    more: "તે શું છે અને તેનો ખર્ચ કેટલો છે",
  },

  llms: {
    questionsTitle: "petrol pump ખોલતાં પહેલાં લોકો જે સવાલો પૂછે છે",
    questionsText:
      "ભારતમાં petrol pump ખોલવા વિશે લગભગ 30 ટૂંકા જવાબ (કોણ અરજી કરી શકે, જમીન અને જગ્યા, પૈસા અને કાગળો, licence અને મંજૂરીઓ, પસંદગી અને તે પછી), દરેક જવાબ સાથે તે guide પાનાની link, જ્યાં પૂરો જવાબ છે. આગળનો કોઈ પણ સવાલ Kavach Shuruaat માં પૂછો.",
  },
};
