import type { Lang } from "./lang";

/**
 * The words of the Kavach Shuruaat sale (owner, 2 Dec 2026): free for a limited time.
 *
 * One line of copy per language for each thing the pages say about it, filled into the
 * page text as facts (`docFacts` in lib/docText.ts: {newPumpFree}, {newPumpSale},
 * {newPumpOffer} and the rest), so a page never types the sale. The usual price still comes
 * from NEW_PUMP (data/content.ts) and is shown struck through, never deleted: the sale
 * ends one day and these lines go with it.
 *
 *   free     the one word, "Free"
 *   freeFor  "free for a limited time", to stand where a price phrase stood in a sentence
 *   sale     the sale in one sentence
 *   nothing  there is nothing to pay
 *   begins   the plan starts at sign-up
 *   later    if charging ever starts: told first, never without approval
 *   usual    the usual price, as what the sale takes off ({p} price, {g} GST rate, {t} total)
 *   was      the usual price as the old copy wrote it, with {p}; shown struck through
 *
 * Written by us, not yet read by a native speaker of the ten newer languages, like the rest
 * of their pages (see each language's REVIEW.md).
 */
export type SaleWords = {
  free: string;
  freeFor: string;
  sale: string;
  nothing: string;
  begins: string;
  later: string;
  usual: string;
  was: string;
};

export const SALE: Record<Lang, SaleWords> = {
  en: {
    free: "Free",
    freeFor: "free for a limited time",
    sale: "Special sale: free for a limited time.",
    nothing: "There is nothing to pay, and no autopay to set up.",
    begins: "The plan starts as soon as you sign up.",
    later: "If we start charging later, we will tell you in the app and on WhatsApp first, and nothing is charged unless you approve it.",
    usual: "Its usual price is {p} a month plus {g} GST ({t} in all); nothing is charged while the sale lasts.",
    was: "{p} + GST a month",
  },
  hi: {
    free: "मुफ़्त",
    freeFor: "कुछ समय के लिए मुफ़्त",
    sale: "स्पेशल सेल: कुछ समय के लिए मुफ़्त।",
    nothing: "कुछ भी भुगतान नहीं करना है, और ऑटोपे भी नहीं लगाना है।",
    begins: "साइन अप करते ही प्लान शुरू हो जाता है।",
    later: "आगे चलकर अगर हम पैसे लेना शुरू करेंगे, तो पहले ऐप में और WhatsApp पर बताएँगे, और आपकी मंज़ूरी के बिना कुछ नहीं लिया जाएगा।",
    usual: "इसकी सामान्य क़ीमत {p} महीना और {g} GST है (कुल {t}); सेल चलने तक कुछ नहीं लिया जाता।",
    was: "{p} + GST महीना",
  },
  bn: {
    free: "বিনামূল্যে",
    freeFor: "কিছু সময়ের জন্য বিনামূল্যে",
    sale: "স্পেশাল সেল: কিছু সময়ের জন্য বিনামূল্যে।",
    nothing: "কিছুই payment করতে হবে না, autopay-ও চালু করতে হবে না।",
    begins: "sign up করার সঙ্গে সঙ্গেই plan শুরু হয়।",
    later: "পরে আমরা টাকা নেওয়া শুরু করলে আগে app-এ আর WhatsApp-এ জানাব, আর আপনার অনুমোদন ছাড়া কিছুই কাটা হবে না।",
    usual: "এর সাধারণ দাম মাসে {p} আর {g} GST (মোট {t}); সেল চলার সময় কিছুই নেওয়া হয় না।",
    was: "মাসে {p} + GST",
  },
  mr: {
    free: "मोफत",
    freeFor: "काही काळासाठी मोफत",
    sale: "स्पेशल सेल: काही काळासाठी मोफत.",
    nothing: "काहीही भरायचे नाही, आणि autopay सुरू करण्याचीही गरज नाही.",
    begins: "साइन अप करताच plan सुरू होतो.",
    later: "पुढे आम्ही पैसे घ्यायला सुरुवात केली, तर आधी app मध्ये आणि WhatsApp वर कळवू, आणि तुमच्या मंजुरीशिवाय काहीही आकारले जाणार नाही.",
    usual: "याची नेहमीची किंमत दरमहा {p} आणि {g} GST आहे (एकूण {t}); सेल सुरू असेपर्यंत काहीही आकारले जात नाही.",
    was: "दरमहा {p} + GST",
  },
  te: {
    free: "ఉచితం",
    freeFor: "కొంతకాలం ఉచితం",
    sale: "ప్రత్యేక సేల్: కొంతకాలం ఉచితం.",
    nothing: "ఏమీ చెల్లించాల్సిన అవసరం లేదు, autopay కూడా పెట్టాల్సిన అవసరం లేదు.",
    begins: "sign up చేయగానే plan మొదలవుతుంది.",
    later: "తర్వాత మేము డబ్బు తీసుకోవడం మొదలుపెడితే, ముందుగా app లో, WhatsApp లో చెబుతాం; మీరు అనుమతి ఇస్తేనే తప్ప ఏమీ తీసుకోం.",
    usual: "దీని సాధారణ ధర నెలకు {p} మరియు {g} GST (మొత్తం {t}); సేల్ ఉన్నంతవరకు ఏమీ తీసుకోరు.",
    was: "నెలకు {p} + GST",
  },
  ta: {
    free: "இலவசம்",
    freeFor: "குறிப்பிட்ட காலத்திற்கு இலவசம்",
    sale: "சிறப்பு சலுகை: குறிப்பிட்ட காலத்திற்கு இலவசம்.",
    nothing: "எதுவும் செலுத்த வேண்டியதில்லை; autopay அமைக்கவும் வேண்டியதில்லை.",
    begins: "sign up செய்ததும் plan உடனே தொடங்கும்.",
    later: "பின்னர் நாங்கள் கட்டணம் வசூலிக்கத் தொடங்கினால், முதலில் app-இலும் WhatsApp-இலும் தெரிவிப்போம்; உங்கள் ஒப்புதல் இல்லாமல் எதுவும் வசூலிக்கப்படாது.",
    usual: "இதன் வழக்கமான கட்டணம் மாதத்திற்கு {p} மற்றும் {g} GST (மொத்தம் {t}); சலுகை நடக்கும் வரை எதுவும் வசூலிக்கப்படாது.",
    was: "மாதத்திற்கு {p} + GST",
  },
  gu: {
    free: "મફત",
    freeFor: "થોડા સમય માટે મફત",
    sale: "સ્પેશિયલ સેલ: થોડા સમય માટે મફત.",
    nothing: "કંઈ ચૂકવવાનું નથી, અને autopay પણ ગોઠવવાની જરૂર નથી.",
    begins: "sign up કરતાં જ plan શરૂ થઈ જાય છે.",
    later: "આગળ જતાં અમે પૈસા લેવાનું શરૂ કરીએ, તો પહેલાં app માં અને WhatsApp પર જણાવીશું, અને તમારી મંજૂરી વિના કંઈ લેવામાં આવશે નહીં.",
    usual: "તેની સામાન્ય કિંમત દર મહિને {p} અને {g} GST છે (કુલ {t}); સેલ ચાલે ત્યાં સુધી કંઈ લેવામાં આવતું નથી.",
    was: "{p} + GST દર મહિને",
  },
  ur: {
    free: "مفت",
    freeFor: "کچھ وقت کے لیے مفت",
    sale: "اسپیشل سیل: کچھ وقت کے لیے مفت۔",
    nothing: "کچھ بھی ادا نہیں کرنا، اور autopay لگانے کی بھی ضرورت نہیں۔",
    begins: "sign up کرتے ہی پلان شروع ہو جاتا ہے۔",
    later: "آگے چل کر اگر ہم پیسے لینا شروع کریں گے تو پہلے app میں اور WhatsApp پر بتائیں گے، اور آپ کی منظوری کے بغیر کچھ نہیں لیا جائے گا۔",
    usual: "اس کی عام قیمت ماہانہ {p} اور {g} GST ہے (کل {t})؛ سیل چلنے تک کچھ نہیں لیا جاتا۔",
    was: "ماہانہ {p} + GST",
  },
  kn: {
    free: "ಉಚಿತ",
    freeFor: "ಸ್ವಲ್ಪ ಕಾಲ ಉಚಿತ",
    sale: "ವಿಶೇಷ ಸೇಲ್: ಸ್ವಲ್ಪ ಕಾಲ ಉಚಿತ.",
    nothing: "ಏನನ್ನೂ ಪಾವತಿಸಬೇಕಿಲ್ಲ, autopay ಕೂಡ ಹೊಂದಿಸಬೇಕಿಲ್ಲ.",
    begins: "sign up ಮಾಡಿದ ತಕ್ಷಣ plan ಶುರುವಾಗುತ್ತದೆ.",
    later: "ಮುಂದೆ ನಾವು ಹಣ ತೆಗೆದುಕೊಳ್ಳಲು ಶುರು ಮಾಡಿದರೆ, ಮೊದಲು app ನಲ್ಲಿ ಮತ್ತು WhatsApp ನಲ್ಲಿ ತಿಳಿಸುತ್ತೇವೆ; ನೀವು ಒಪ್ಪಿಗೆ ನೀಡದ ಹೊರತು ಏನನ್ನೂ ಕಡಿತ ಮಾಡುವುದಿಲ್ಲ.",
    usual: "ಇದರ ಸಾಮಾನ್ಯ ಬೆಲೆ ತಿಂಗಳಿಗೆ {p} ಮತ್ತು {g} GST (ಒಟ್ಟು {t}); ಸೇಲ್ ಇರುವವರೆಗೆ ಏನನ್ನೂ ತೆಗೆದುಕೊಳ್ಳುವುದಿಲ್ಲ.",
    was: "ತಿಂಗಳಿಗೆ {p} + GST",
  },
  or: {
    free: "ମାଗଣା",
    freeFor: "କିଛି ସମୟ ପାଇଁ ମାଗଣା",
    sale: "ସ୍ପେଶାଲ ସେଲ୍: କିଛି ସମୟ ପାଇଁ ମାଗଣା।",
    nothing: "କିଛି ପେମେଣ୍ଟ କରିବାକୁ ନାହିଁ, ଅଟୋପେ ମଧ୍ୟ ସେଟ ଅପ କରିବାକୁ ପଡ଼େ ନାହିଁ।",
    begins: "ସାଇନ ଅପ କଲେ ପ୍ଲାନ ତୁରନ୍ତ ଆରମ୍ଭ ହୁଏ।",
    later: "ପରେ ଯଦି ଆମେ ଟଙ୍କା ନେବା ଆରମ୍ଭ କରୁ, ତେବେ ଆଗରୁ ଆପ ଓ WhatsApp ରେ ଜଣାଇବୁ, ଏବଂ ଆପଣ ଅନୁମତି ନ ଦେଲେ କିଛି କଟିବ ନାହିଁ।",
    usual: "ଏହାର ସାଧାରଣ ମୂଲ୍ୟ ମାସକୁ {p} ଏବଂ {g} GST (ମୋଟ {t}); ସେଲ୍ ଚାଲିଥିବା ପର୍ଯ୍ୟନ୍ତ କିଛି ନିଆଯାଏ ନାହିଁ।",
    was: "ମାସକୁ {p} + GST",
  },
  ml: {
    free: "സൗജന്യം",
    freeFor: "കുറച്ചുകാലത്തേക്ക് സൗജന്യം",
    sale: "സ്പെഷ്യൽ സെയിൽ: കുറച്ചുകാലത്തേക്ക് സൗജന്യം.",
    nothing: "ഒന്നും അടയ്ക്കേണ്ടതില്ല, autopay സജ്ജമാക്കുകയും വേണ്ട.",
    begins: "sign up ചെയ്താലുടൻ plan തുടങ്ങും.",
    later: "പിന്നീട് ഞങ്ങൾ പണം ഈടാക്കിത്തുടങ്ങിയാൽ, ആദ്യം app-ലും WhatsApp-ലും അറിയിക്കും; നിങ്ങൾ അനുമതി നൽകാതെ ഒന്നും ഈടാക്കില്ല.",
    usual: "ഇതിന്റെ സാധാരണ വില മാസം {p} + {g} GST (ആകെ {t}); സെയിൽ ഉള്ളിടത്തോളം ഒന്നും ഈടാക്കില്ല.",
    was: "മാസം {p} + GST",
  },
  pa: {
    free: "ਮੁਫ਼ਤ",
    freeFor: "ਥੋੜ੍ਹੇ ਸਮੇਂ ਲਈ ਮੁਫ਼ਤ",
    sale: "ਸਪੈਸ਼ਲ ਸੇਲ: ਥੋੜ੍ਹੇ ਸਮੇਂ ਲਈ ਮੁਫ਼ਤ।",
    nothing: "ਕੁਝ ਵੀ ਭਰਨ ਦੀ ਲੋੜ ਨਹੀਂ, ਅਤੇ autopay ਲਗਾਉਣ ਦੀ ਵੀ ਲੋੜ ਨਹੀਂ।",
    begins: "sign up ਕਰਦਿਆਂ ਹੀ plan ਸ਼ੁਰੂ ਹੋ ਜਾਂਦਾ ਹੈ।",
    later: "ਅੱਗੇ ਜਾ ਕੇ ਜੇ ਅਸੀਂ ਪੈਸੇ ਲੈਣੇ ਸ਼ੁਰੂ ਕੀਤੇ, ਤਾਂ ਪਹਿਲਾਂ app ਵਿੱਚ ਅਤੇ WhatsApp 'ਤੇ ਦੱਸਾਂਗੇ, ਅਤੇ ਤੁਹਾਡੀ ਮਨਜ਼ੂਰੀ ਤੋਂ ਬਿਨਾਂ ਕੁਝ ਨਹੀਂ ਲਿਆ ਜਾਵੇਗਾ।",
    usual: "ਇਸ ਦੀ ਆਮ ਕੀਮਤ ਹਰ ਮਹੀਨੇ {p} ਅਤੇ {g} GST ਹੈ (ਕੁੱਲ {t}); ਸੇਲ ਚੱਲਣ ਤੱਕ ਕੁਝ ਨਹੀਂ ਲਿਆ ਜਾਂਦਾ।",
    was: "ਹਰ ਮਹੀਨੇ {p} + GST",
  },
};
