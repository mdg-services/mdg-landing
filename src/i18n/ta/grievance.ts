import type { grievance as EN } from "../en/grievance";

/* The grievance page at /grievance. Plain, polite written Tamil. Product and document
   names (Dealer Kavach, SAP) keep their own spelling. */
export const grievance: typeof EN = {
  pageTitle: "புகார் தெரிவியுங்கள் · MDG Services",

  backToHome: "முகப்புக்குத் திரும்புங்கள்",

  /* Tamil has one word here, so the Devanagari accent line is not used. */
  eyebrow: "புகார்கள்",
  eyebrowDeva: undefined,
  heading: "ஏதேனும் தவறு நடந்ததா? எங்களிடம் சொல்லுங்கள்.",
  intro:
    "எங்கள் சேவை, Dealer Kavach app, bill அல்லது பணம் செலுத்துதல், எங்கள் ஊழியர்கள், அல்லது உங்கள் data-வை நாங்கள் கையாளும் விதம் பற்றிய பிரச்சினையைத் தெரிவியுங்கள். என்ன நடந்தது என்று எழுதுங்கள். எங்கள் குழுவில் ஒருவர் இதைப் பார்த்து உங்களுக்குப் பதிலளிப்பார்.",
  metaDescription:
    "எங்கள் சேவை, Dealer Kavach app, bill, ஊழியர்கள் அல்லது உங்கள் data கையாளுதல் பற்றிய பிரச்சினையைத் தெரிவியுங்கள். எங்கள் குழுவில் ஒருவர் பார்த்துப் பதிலளிப்பார்.",
  callLead: "யாருடனாவது பேச விரும்புகிறீர்களா?",
  callLink: "எங்களை அழையுங்கள்",
  callEnd: ".",

  sectionAria: "புகார் படிவம்",
  formAria: "புகார் தெரிவியுங்கள்",
  /* The gold asterisk sits between these two halves: "Where the * mark is, those are required." */
  requiredLead: "எந்தப் பெட்டிகளில்",
  requiredTail: "குறி உள்ளதோ, அவை கட்டாயம்.",

  fields: {
    name: { label: "உங்கள் பெயர்", placeholder: "ரமேஷ் குமார்" },
    mobile: { label: "உங்கள் mobile எண்", placeholder: "உங்கள் mobile எண்" },
    email: {
      label: "உங்கள் email",
      placeholder: "உங்கள் email-ஐ உள்ளிடுங்கள்",
      hint: "உங்கள் புகார் எண் இந்த முகவரிக்கு அனுப்பப்படும்.",
    },
    outlet: {
      label: "பங்க்கின் பெயர் அல்லது SAP code",
      placeholder: "சாய் பெட்ரோலியம்ஸ், அலிகர்",
      hint: "நீங்கள் பங்க் நடத்துபவராக இருந்தால்.",
    },
    message: {
      label: "என்ன நடந்தது",
      placeholder:
        "என்ன தவறு நடந்தது, எப்போது நடந்தது என்று எழுதுங்கள். எவ்வளவு விவரமாக எழுதுகிறீர்களோ, அவ்வளவு எளிதாக நாங்கள் உதவ முடியும்.",
    },
  },

  categoryLegend: "எதைப் பற்றியது",
  categories: {
    service: "எங்கள் சேவை",
    app: "Dealer Kavach app",
    billing: "bill அல்லது பணம் செலுத்துதல்",
    staff: "எங்கள் ஊழியர்கள்",
    privacy: "தனியுரிமை அல்லது உங்கள் data",
    other: "வேறு ஏதாவது",
  },

  messageCount: "{n} / {max}",
  messageShort: "தயவுசெய்து இன்னும் சிறிது எழுதுங்கள், குறைந்தது 10 எழுத்துகள்.",

  errorGeneric: "உங்கள் புகாரை எங்களால் அனுப்ப முடியவில்லை. தயவுசெய்து மீண்டும் முயலுங்கள்.",
  errorBusy: "இப்போது உங்களிடமிருந்து இன்னொரு புகாரை எங்களால் ஏற்க முடியாது. தயவுசெய்து சிறிது நேரம் கழித்து மீண்டும் முயலுங்கள்.",
  errorCallLink: "அல்லது இப்போதே எங்களை அழையுங்கள்",
  errorEnd: ".",
  errorField: {
    email: "email முகவரி சரியாகத் தெரியவில்லை. தயவுசெய்து சரிபாருங்கள்.",
    mobile: "mobile எண் சரியாகத் தெரியவில்லை. தயவுசெய்து சரிபாருங்கள்.",
    message: "தயவுசெய்து “என்ன நடந்தது” பெட்டியில் எழுதியதைச் சரிபாருங்கள்.",
  },

  privacy: "உங்கள் விவரங்களை இதைப் பார்த்து உங்களுக்குப் பதிலளிக்க மட்டுமே பயன்படுத்துகிறோம்.",
  submit: "புகாரை அனுப்புங்கள்",
  submitting: "அனுப்பப்படுகிறது…",

  success: {
    badge: "புகார் கிடைத்தது",
    heading: "நன்றி. உங்கள் புகார் எங்களுக்குக் கிடைத்துவிட்டது.",
    numberLabel: "உங்கள் புகார் எண்",
    emailed:
      "உங்கள் புகார் எண்ணை {email} என்ற முகவரிக்கு அனுப்பியுள்ளோம். அது வரவில்லை என்றால், spam பெட்டியில் பாருங்கள்.",
    notEmailed: "தயவுசெய்து இந்த எண்ணைக் குறித்து வைத்துக்கொள்ளுங்கள். {email} முகவரிக்கு email வரவில்லை என்றாலும், இந்த எண் மட்டுமே உங்களுக்குப் போதும்.",
    keep: "இதுபற்றி எங்களை அழைக்கும்போதோ எழுதும்போதோ இந்த எண்ணைச் சொல்லுங்கள்.",
    bodyLead: "எங்கள் குழுவில் ஒருவர் இதைப் பார்த்து உங்களுக்குப் பதிலளிப்பார். காத்திருக்க முடியவில்லையா?",
    callLink: "எங்களை நேரடியாக அழையுங்கள்",
    bodyEnd: ".",
  },
};
