import { cards, p, steps, table, ul } from "../doc";
import type { pricing as EN } from "../en/pricing";

/* /ta/pricing. The figures are the same as on the English page: both come from
   PRICING and NEW_PUMP (data/content.ts), so the rupee amounts are placeholders. */
export const pricing: typeof EN = {
  pageTitle: "விலை · MDG Services",
  metaDescription:
    "Dealer's Kavach மாதத்திற்கு {standard} மற்றும் {gstPercent} GST கூடுதலாக; முதல் மாதம் உங்களுக்குத் திருப்தி இல்லையென்றால் அந்த மாதப் பணம் திரும்பக் கிடைக்கும். விலைகள் ரூபாயில்; பணம் Razorpay மூலம் online-இல் செலுத்தப்படும்: UPI, card, netbanking அல்லது wallet.",
  eyebrow: "விலை",
  eyebrowDeva: undefined,
  heading: "எளிய மாதாந்திர விலை, ரூபாயில்.",
  intro:
    "Dealer's Kavach ஒரு மாதாந்திர subscription; முதல் மாதம் உங்களுக்குப் பொருந்தவில்லை என்றால், அந்த மாதத்துக்குச் செலுத்திய பணம் திரும்பக் கிடைக்கும். விலைகள் இந்திய ரூபாயில் உள்ளன; GST கூடுதலாகச் சேர்க்கப்படும்; ஒப்புக்கொள்ளப்படுவது எல்லாம் நீங்கள் தொடங்கும் முன் எழுத்து மூலம் பதிவு செய்யப்படும்.",
  updated: "26 நவம்பர் 2026",
  legal: true,
  sections: [
    {
      id: "plans",
      heading: "Plan-கள்",
      blocks: [
        cards([
          {
            kicker: "Dealer's Kavach",
            title: "Standard சேவைகள்",
            price: "{standard}",
            priceNote: "மாதத்திற்கு, {gstPercent} GST கூடுதலாக (மொத்தம் {standardTotal})",
            body: "ஒரு outlet-க்கான ஒன்பது standard சேவைகள். முதல் மாதம் உங்களுக்குத் திருப்தி இல்லையா? அந்த மாதத்துக்குச் செலுத்திய பணம் திரும்பக் கிடைக்கும்.",
            items: [
              "SDMS, MDG மற்றும் inspection compliance",
              "ஆவணம் மற்றும் renewal நினைவூட்டல்கள்",
              "Automation, web portal மற்றும் XTRA campaign support",
              "DOD மற்றும் stock நேரந்தவறாமை",
              "Prepare Pro Manager",
            ],
          },
          {
            kicker: "Dealer's Kavach",
            title: "எல்லாமும், premium சேவைகளுடன்",
            price: "சுமார் {everythingAround}",
            priceNote: "மாதத்திற்கு, GST கூடுதலாக; பணியைப் பொறுத்து விலை கூறப்படும்",
            body: "standard சேவைகளுடன் நான்கு premium சேவைகளும். உங்கள் outlet-க்கான சரியான தொகை நீங்கள் தொடங்கும் முன் எழுத்து மூலம் ஒப்புக்கொள்ளப்படும்.",
            items: [
              "பாதுகாப்புக்கு உடனடி நடவடிக்கை",
              "Digital payment பொருத்திப் பார்த்தல்",
              "கணக்கு உதவி",
              "Cyber security",
            ],
          },
          {
            kicker: "Khata Kavach",
            title: "புதிதாக இருக்கும் வரை இலவசம்",
            price: "₹0",
            priceNote: "மாதத்திற்கு, Khata Kavach புதிதாக இருக்கும் வரை",
            body: "app-இலிருந்தே பதிவு செய்து, கட்டணம் இல்லாமல் பயன்படுத்துங்கள். இது எப்போதாவது மாறினால், எதற்காவது கட்டணம் வசூலிக்கப்படுவதற்கு மிகவும் முன்பே உங்களுக்குத் தெரிவிப்போம்.",
            link: { label: "Khata Kavach பற்றி", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "new-pump",
      heading: "Kavach Shuruaat, பங்க் தொடங்கத் திட்டமிடுவோருக்கு",
      blocks: [
        cards([
          {
            kicker: "Dealer Kavach app-இல்",
            title: "Kavach Shuruaat",
            price: "{newPumpPrice}",
            priceNote: "மாதத்திற்கு, {newPumpGstPercent} GST கூடுதலாக (மொத்தம் {newPumpTotal})",
            body: "பெட்ரோல் பங்க் தொடங்குவது, நடத்துவது பற்றிய உங்கள் கேள்விகளுக்கு, அதிகாரப்பூர்வ விதிப் புத்தகங்களிலிருந்து பதில்கள். WhatsApp அல்லது SMS-இல் வரும் link வழியாக autopay மூலம் செலுத்தப்படும்; முதல் முறை பணம் செலுத்தப்பட்டதும் தொடங்கும்.",
            items: [
              "எப்போது வேண்டுமானாலும் ரத்து செய்யலாம்; நீங்கள் பணம் செலுத்திய மாதம் முடியும் வரை பயன்படுத்தும் வசதி தொடரும்",
              "தொடங்கிவிட்ட மாதத்துக்கு refund செய்யப்படாது (முதல் மாதப் பணம் திரும்பக் கிடைக்கும் வாக்குறுதி Dealer's Kavach-க்கு மட்டுமே)",
              "உங்கள் பங்க் திறந்து நீங்கள் Dealer's Kavach-க்கு மாறும்போது இது தானாகவே நின்றுவிடும்",
              "பொது வழிகாட்டுதல் மட்டுமே, சட்ட ஆலோசனை அல்ல; இது உங்களுக்கு dealership பெற்றுத் தராது",
            ],
            link: { label: "Kavach Shuruaat பற்றி", href: "route:/new-pump" },
          },
        ]),
      ],
    },
    {
      id: "example",
      heading: "ஒரு மாதத்தில் நீங்கள் செலுத்துவது",
      blocks: [
        p("ஒரு outlet-இன் standard சேவைகளுக்கு:"),
        table(
          ["ஒரு outlet-க்கு, ஒரு மாதத்தில்", "தொகை"],
          [
            ["Dealer's Kavach, standard சேவைகள்", "{standard}"],
            ["{gstPercent} GST", "{gst}"],
            ["**நீங்கள் செலுத்துவது**", "**{standardTotal}**"],
          ],
        ),
        p(
          "முதல் மாதத்துக்கு நீங்கள் {standardTotal} செலுத்துவீர்கள். அது உங்களுக்குத் திருப்தி இல்லையென்றால், எந்தக் காரணத்துக்காகவும், அந்த மாதம் முடிவதற்குள் எங்களிடம் தெரிவியுங்கள்; முழுத் தொகையான {standardTotal} refund செய்வோம். இது ஒரு dealer-க்கு ஒரு முறை, முதல் மாதத்துக்கு மட்டுமே.",
        ),
      ],
    },
    {
      id: "pay",
      heading: "எப்படிப் பணம் செலுத்துவது",
      blocks: [
        steps([
          [
            "பணம் செலுத்தும் link கிடைக்கும்",
            "தொகையும், எதற்கானது என்பதும் குறிப்பிடப்பட்டு, அது SMS, email அல்லது WhatsApp மூலம் வரும். web browser வழியாக உங்கள் account-இலிருந்தும் செலுத்தலாம்.",
          ],
          [
            "உங்களுக்கு வசதியான முறையில் செலுத்துங்கள்",
            "Razorpay-இன் பாதுகாப்பான பக்கத்தில் UPI, debit அல்லது credit card, netbanking அல்லது wallet மூலம் செலுத்தலாம். உங்கள் card எண், UPI PIN, வங்கி login ஆகியவற்றை நாங்கள் ஒருபோதும் பார்ப்பதோ சேமிப்பதோ இல்லை.",
          ],
          [
            "ரசீது பெறுங்கள்",
            "Razorpay பணம் செலுத்தப்பட்டதை எங்களுக்கு உறுதி செய்யும்; உங்களுக்கு ஓர் உறுதிப்படுத்தலும், அந்தத் தொகைக்கான GST invoice-உம் கிடைக்கும்.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "தெரிந்துகொள்ள வேண்டியவை",
      blocks: [
        ul([
          "எல்லா விலைகளும் இந்திய ரூபாயில் (INR) உள்ளன. அதன்மேல் {gstPercent} GST சேர்க்கப்படும்.",
          "Dealer's Kavach-இன் முதல் மாதம் எந்தக் காரணத்துக்காகவும் உங்களுக்குத் திருப்தி இல்லையா? அது முடிவதற்குள் எங்களிடம் தெரிவியுங்கள்; GST உட்பட அந்த மாதத் தொகையை முழுமையாக refund செய்வோம். ஒரு dealer-க்கு ஒரு முறை, முதல் மாதத்துக்கு மட்டும்.",
          "விலை நீங்கள் தொடங்கும் முன் எழுத்து மூலம் பதிவு செய்யப்படும்; ஒப்புக்கொண்டதன் நடுவில் அது உயராது. எதிர்பாராத கட்டணங்கள் எதுவும் இல்லை.",
          "எப்போது வேண்டுமானாலும் ரத்து செய்யலாம். Kavach Shuruaat-க்கு முதல் மாதப் பணம் திரும்பக் கிடைக்கும் வாக்குறுதி இல்லை; தொடங்கிவிட்ட மாதத்துக்கு refund செய்யப்படாது. ஒவ்வொரு refund கோரிக்கையையும் எங்கள் குழு கையாளும்; [Refund மற்றும் ரத்து கொள்கை](route:/refund-policy) பக்கத்தைப் பாருங்கள்.",
          "subscription என்பது online-இல் வழங்கப்படும் software-க்கானது. அனுப்ப எதுவும் இல்லை; [Shipping மற்றும் delivery](route:/shipping) பக்கத்தைப் பாருங்கள்.",
          "ஒவ்வொரு subscription-க்கும் எங்கள் [விதிமுறைகள் மற்றும் நிபந்தனைகள்](route:/terms) பொருந்தும்.",
        ]),
      ],
    },
  ],
};
