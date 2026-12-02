import type { register as EN } from "../en/register";

/* The enrolment page and the Terms & Conditions behind its checkbox, in Gujarati.

   Portal, document and product names (SDMS, SAP, Annexure-I, PESO, OMC, GST,
   UPI, Type A / Type B) stay in Latin letters, as on the Hindi page.

   The clauses below are a courtesy translation. The agreement a dealer signs
   is the English one, so the modal says so and offers the English original;
   where a legal term has no everyday Gujarati word, the English term is kept
   in brackets after the Gujarati. */
export const register: typeof EN = {
  pageTitle: "Dealer Kavach app મેળવો · MDG Services",

  backToHome: "મુખ્ય પાના પર પાછા",

  eyebrow: "app મેળવો",
  eyebrowDeva: undefined,
  heading: "Dealer Kavach app માં નોંધણી કરો.",
  intro:
    "App Store અથવા Google Play પરથી app download કરો અને તમારા મોબાઇલ નંબરથી app માં જ નોંધણી કરો. નોંધણી પૂરી થતાં જ તમે login થઈ જાઓ છો, અને તમારી સેવાઓ તમે ત્યાં જ પસંદ કરો છો.",

  appLead: "શરૂ કરતાં પહેલાં કોઈ સવાલ છે? toll-free નંબર પર ફોન કરો, સવારે 9 થી રાત્રે 9, દરરોજ.",
  appLink: "ફોન કરો",
  appStoreAria: "App Store પર Dealer Kavach app download કરો",
  playAria: "Google Play પર Dealer Kavach app મેળવો",
  stepsHeading: "ત્રણ પગલાં",
  steps: [
    { title: "app download કરો", body: "iPhone માં App Store નું button દબાવો, Android ફોનમાં Google Play નું. app મફત છે." },
    { title: "app માં જ નોંધણી કરો", body: "તમારું નામ, મોબાઇલ નંબર અને pump ની માહિતી આપો. આ website પર કંઈ ભરવાનું નથી." },
    { title: "તમારી સેવાઓ પસંદ કરો", body: "જે જોઈએ તે પસંદ કરો. અમે કામ શરૂ કરીએ તે પહેલાં તમારી કિંમત લેખિતમાં નક્કી કરવામાં આવે છે." },
  ],
  computerNote: "computer પર છો? આ પાનું તમારા ફોન પર ખોલો, અથવા તમારા ફોનના store માં Dealer Kavach શોધો.",

  sectionAria: "નોંધણી form",
  formAria: "dealer ની નોંધણી",
  requiredLead: "જે ખાનામાં",
  requiredTail: "નું નિશાન હોય, તે જરૂરી છે.",

  fields: {
    name: { label: "તમારું નામ", placeholder: "રમેશ કુમાર" },
    mobile: { label: "તમારો મોબાઇલ", placeholder: "તમારો મોબાઇલ નંબર" },
    email: { label: "તમારો email", placeholder: "તમારો email લખો" },
    pumpName: { label: "pump નું નામ", placeholder: "તમારા pump નું નામ" },
    sapCode: { label: "SAP code", placeholder: "તમારો SAP code" },
    password: {
      label: "password પસંદ કરો",
      placeholder: "ઓછામાં ઓછા 8 અક્ષર",
      hint: "Dealer Kavach app માં તમે તમારા મોબાઇલ નંબર અને આ password થી login કરશો. MDG માં કોઈ તેને જોઈ શકતું નથી.",
    },
    passwordConfirm: { label: "password ફરી લખો", placeholder: "એ જ password ફરી" },
  },

  passwordShow: "બતાવો",
  passwordHide: "છુપાવો",
  passwordShowAria: "password બતાવો",
  passwordHideAria: "password છુપાવો",
  passwordShort: "ઓછામાં ઓછા 8 અક્ષર રાખો.",
  passwordMismatch: "બંને password એકસરખા નથી.",

  siteTypeLegend: "site નો પ્રકાર",
  siteTypes: {
    "Type A": "Type A",
    "Type B": "Type B",
  },

  agreeLead: "મેં",
  termsLink: "નિયમો અને શરતો",
  agreeTail: " વાંચ્યા છે અને હું સંમત છું, તેમજ મારા ખાતા અંગે WhatsApp પર message આવે તેમાં પણ હું સંમત છું.",
  agreeAria: "હું નિયમો અને શરતો સાથે સંમત છું, અને મારા ખાતા અંગે WhatsApp પર message આવે તેમાં પણ સંમત છું",

  errorGeneric: "અમે તમારી નોંધણી પૂરી કરી શક્યા નહીં. કૃપા કરીને ફરી પ્રયત્ન કરો, અથવા",
  errorBusy: "અત્યારે અમે તમારી બીજી નોંધણી સ્વીકારી શકતા નથી. કૃપા કરીને પછીથી ફરી પ્રયત્ન કરો, અથવા",
  errorCallLink: "હમણાં જ ફોન કરો",
  errorEnd: ".",

  privacy: "અમે તમારી માહિતી ક્યારેય કોઈની સાથે વહેંચીશું નહીં.",
  submit: "મોકલો",
  submitting: "મોકલાઈ રહ્યું છે…",

  hours: "સવારે 9 થી રાત્રે 9, દરરોજ",

  success: {
    ready: {
      badge: "ખાતું તૈયાર છે",
      heading: "તમારું Dealer Kavach ખાતું તૈયાર છે.",
      promise: "Dealer Kavach app મેળવો અને તમારા મોબાઇલ નંબર તથા અહીં પસંદ કરેલા password થી login કરો.",
      next: "app ની chat માં તમને આગળનાં પગલાં દેખાશે, અને MDG ની ટીમ તમને ત્યાં જ જવાબ આપશે.",
    },
    existing: {
      badge: "પહેલેથી નોંધાયેલું",
      heading: "આ મોબાઇલ નંબર પર Dealer Kavach ખાતું પહેલેથી છે.",
      promise: "તેનાથી Dealer Kavach app માં login કરો. password ભૂલી ગયા? login ના પાના પર “password ભૂલી ગયા?” દબાવો.",
      next: "જો આ તમારો બીજો pump હોય, તો MDG ની ટીમ તેને તમારા ખાતામાં ઉમેરવા માટે તમારો સંપર્ક કરશે.",
    },
    waiting: {
      badge: "નોંધણી મળી ગઈ",
      heading: "આભાર. તમારી નોંધણી અમારી પાસે આવી ગઈ છે.",
      promise: "MDG ની ટીમ ટૂંક સમયમાં તમારો સંપર્ક કરશે.",
      next: "તમારું ખાતું તૈયાર થતાં જ WhatsApp પર તમને message મળશે. પછી Dealer Kavach app માં તમારા મોબાઇલ નંબર અને અહીં પસંદ કરેલા password થી login કરો.",
    },
    appButton: "Dealer Kavach app મેળવો",
    bodyLead: "રાહ જોઈ શકતા નથી? અમારો ફોન {hours} ચાલુ રહે છે.",
    callLink: "સીધો ફોન કરો",
    bodyEnd: ".",
  },

  termsEyebrow: "આ કરાર",
  termsTitle: "નિયમો અને શરતો",
  close: "બંધ કરો",
  agreeContinue: "સંમત છું, આગળ વધો",

  annexureLead: "સેવાઓ અને તેના દર",
  annexureTail:
    " માં આપેલા છે; તેની બહારની કોઈ પણ બાબત બંને પક્ષો પરસ્પર વાતચીત કરીને નક્કી કરે છે. સહી કરતાં પહેલાં કોઈ સવાલ છે?",
  annexureCallLink: "ફોન કરો",
  annexureEnd: ".",

  /* showHindi is the key's name only; here it labels the Gujarati text. */
  bindingNotice: "આ ગુજરાતી અનુવાદ ફક્ત તમારી સગવડ માટે છે. કાયદાની રીતે અંગ્રેજી લખાણ જ માન્ય રહેશે.",
  showEnglish: "અંગ્રેજી મૂળ વાંચો",
  showHindi: "ગુજરાતીમાં વાંચો",

  /* The ten clauses, in the same order as the English. */
  terms: [
    "સેવાઓ કરવા માટે, બંને પક્ષોએ પરસ્પર નક્કી કર્યા મુજબ, dealer User ID અને Password સેવા આપનાર (Service Provider) ને આપશે. સેવા આપનાર dealer ને જે સેવાઓ આપશે તેની યાદી, અને દરેક સેવા માટેની ફી/દર (charges/rates), Annexure-I માં દર્શાવેલ છે. Annexure-I માં ન આવતી કોઈ પણ સેવા અંગે બંને પક્ષો (Parties) પરસ્પર વાતચીત કરીને નક્કી કરશે.",
    "બંને પક્ષો એકબીજાને આપેલી માહિતી ગોપનીય રાખવા સંમત છે. આવી ગોપનીય માહિતી (Confidential Information) મેળવનાર પક્ષ, માહિતી આપનાર પક્ષ (Disclosing Party) ની અગાઉથી લેખિત સંમતિ વગર આ માહિતી કોઈને જણાવશે નહીં.",
    "સેવા આપનાર dealer ને બધી સેવાઓ ફક્ત internet દ્વારા (Online services) આપશે. જોકે, dealer ની તાત્કાલિક વિનંતી હોય ત્યારે, માણસો ઉપલબ્ધ હોય અને dealer ની જગ્યાએ પહોંચી શકાય તેમ હોય તો, સેવા આપનાર રૂબરૂ ત્યાં જઈને પણ સેવા આપશે. dealer ની જગ્યાએ રૂબરૂ આવી સેવા આપવાનો ખર્ચ બંને પક્ષો પરસ્પર વાતચીત કરીને નક્કી કરશે.",
    "dealer સ્વીકારે છે અને પુષ્ટિ કરે છે કે dealer ને સેવાઓ આપવા માટે જરૂરી માહિતી અને કાગળો માટે સેવા આપનાર પૂરેપૂરો dealer પર આધાર રાખે છે. dealer એ પણ સ્વીકારે છે અને પુષ્ટિ કરે છે કે આવી માહિતી અને કાગળો અસલી અને સાચા છે કે નહીં તે ચકાસવાની કોઈ વ્યવસ્થા સેવા આપનાર પાસે નથી; તેથી dealer એ સેવા આપનારને આપેલી ખોટી કે ભૂલભરેલી માહિતી કે કાગળોને કારણે સેવામાં કોઈ ખામી રહે, તો તે માટે સેવા આપનાર જવાબદાર રહેશે નહીં.",
    "બંને પક્ષો સંમત છે કે સેવાઓ સેવા આપનાર internet દ્વારા આપે છે, તેથી નબળા internet network, dealer ના સહકારના અભાવ, spare parts ન મળવા, તેમજ પૂર, હડતાળ, lockdown, ભૂકંપ, સરકારી રજાઓ, તોફાનો વગેરે જેવા કાબૂ બહારના સંજોગો (FORCE MAJEURE) ને કારણે સેવામાં કોઈ વિલંબ કે ખામી થાય, તો PESO, OMC કે સરકારના નિયમો અને માર્ગદર્શિકાનું પાલન ન થવા, મોડું થવા કે પાલન કરવામાં ચૂક થવા બદલ dealer પર જે દંડ લાગે, તે માટે સેવા આપનાર જવાબદાર રહેશે નહીં.",
    "dealer સ્વીકારે છે અને પુષ્ટિ કરે છે કે સેવા આપનાર જે બધી સેવાઓ કરે છે તે dealer માટે અને dealer વતી કરે છે, અને સેવા આપનાર સ્વતંત્ર સલાહકાર (independent Consultant) તરીકે કામ કરશે; તેથી PESO, OMC કે સરકારના નિયમો અને માર્ગદર્શિકાનું પાલન કરવામાં dealer દ્વારા થયેલા કોઈ પણ કૃત્ય કે ચૂક માટે સેવા આપનાર જવાબદાર રહેશે નહીં.",
    "dealer સેવા આપનારને બધા payment બૅંક transfer કે UPI transfer દ્વારા, અથવા બંને પક્ષોએ નક્કી કરેલી કોઈ પણ બીજી રીતે કરશે. સેવા આપનાર લાગુ પડતો GST ઉમેરીને dealer ના નામે invoice બનાવશે. invoice મળ્યાના 10 દિવસમાં payment કરવાનું રહેશે. આ સમય કરતાં વધુ મોડું થાય તો સેવા આપનારને વાર્ષિક 18% ના દરે વ્યાજ લેવાનો અધિકાર રહેશે.",
    "OMC, PESO કે સરકારી સત્તાવાળાઓ સમયે સમયે જે નિયમોની જોગવાઈઓ અને કાયદાકીય માર્ગદર્શિકા જાહેર કરે, તેનું પાલન કરવામાં dealer ચૂકે તો તેના કારણે જે કેસ, કાર્યવાહી, દંડ અને જવાબદારીઓ ઊભી થાય, તે બધાની સામે dealer સેવા આપનારનો બચાવ કરશે અને તેને થયેલા નુકસાનની ભરપાઈ કરશે (defend and indemnify).",
    "આ કરાર સહી કર્યાની તારીખ (Signing Date) થી 1 વર્ષ સુધી માન્ય રહેશે, અને ત્યાર પછી દર વખતે 1 (એક) વર્ષ માટે renew થઈ શકશે, સિવાય કે કોઈ પક્ષ બીજા પક્ષને 30 દિવસની અગાઉથી લેખિત notice આપીને તેને પૂરો કરે. જોકે, invoice માં લખેલા સમયમાં payment ન મળે તો સેવા આપનારને આ કરાર તરત પૂરો કરવાનો અધિકાર રહેશે.",
    "બંને પક્ષો સંમત છે કે આ કરાર હેઠળ સેવા આપનાર દ્વારા અપાતી સેવાઓને લગતી બધી તકરારો ફક્ત દિલ્હીની અદાલતોના અધિકારક્ષેત્ર (exclusive jurisdiction) માં આવશે.",
  ],

  /* Kavach Shuruaat's own terms (ADR 0058 §6, §13.2, §13.3). The English text is the binding one. */
  plannerTerms: [
    "સ્પેશિયલ સેલ: થોડા સમય માટે મફત. તેની સામાન્ય કિંમત દર મહિને ₹199 અને 18% GST છે (કુલ ₹234.82); સેલ ચાલે ત્યાં સુધી કંઈ લેવામાં આવતું નથી.",
    "sign up કરતાં જ plan શરૂ થઈ જાય છે. કંઈ ચૂકવવાનું નથી, અને autopay પણ ગોઠવવાની જરૂર નથી. આગળ જતાં અમે પૈસા લેવાનું શરૂ કરીએ, તો પહેલાં app માં અને WhatsApp પર જણાવીશું, અને તમારી મંજૂરી વિના કંઈ લેવામાં આવશે નહીં.",
    "તેને ગમે ત્યારે રદ કરી શકાય છે. ભરાઈ ગયેલા મહિનાના અંત સુધી ઉપયોગ ચાલુ રહે છે. શરૂ થઈ ગયેલા મહિનાના પૈસા પાછા આપવામાં આવતા નથી, અને પહેલા મહિનાના પૈસા પાછા મળતા નથી: Dealer's Kavach ના પહેલા મહિનાના પૈસા પાછા મળવાનો નિયમ Kavach Shuruaat ને લાગુ પડતો નથી.",
    "અમે app માં જણાવીને ગમે ત્યારે સેલ પૂરો કરી શકીએ છીએ. સેલ પૂરો થયા પછી તમે ચાર્જની મંજૂરી ન આપો, તો તમે આગળ વધવાનું નક્કી ન કરો ત્યાં સુધી plan અટકેલો રહે છે.",
    "જવાબો સત્તાવાર કાગળોમાંથી વાંચીને અપાયેલું સામાન્ય માર્ગદર્શન છે. તે કાયદાકીય સલાહ નથી, અને મંજૂરી પણ નથી: નિર્ણય તેલ કંપની, PESO, highway નું સરકારી તંત્ર અને બીજી સંબંધિત ઑફિસો કરે છે.",
    "MDG Services dealership, licence કે મંજૂરીનું વચન આપતી નથી, તેને વેચતી નથી, ફાળવતી નથી કે ગોઠવી આપતી નથી.",
    "જ્યારે pump ખૂલે અને ખાતું Dealer's Kavach પર જાય, ત્યારે Kavach Shuruaat અને તેનો autopay બંધ થઈ જાય છે, અને ત્યારથી Dealer's Kavach ની કિંમત અને શરતો લાગુ પડે છે.",
    "mdgservices.in પર પ્રસિદ્ધ કરેલા નિયમો અને શરતો તથા Refund અને રદ કરવા અંગેની નીતિ પણ લાગુ પડે છે.",
  ],
};
