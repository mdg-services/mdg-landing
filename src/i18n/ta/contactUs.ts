import { cards, facts, p } from "../doc";
import type { contactUs as EN } from "../en/contactUs";

/* /ta/contact. The phone number, the hours and the email are the same as on
   the home page, so they are placeholders here too. */
export const contactUs: typeof EN = {
  pageTitle: "தொடர்புக்கு · MDG Services",
  metaDescription:
    "toll-free எண்ணில் அழையுங்கள், எங்களுக்கு எழுதுங்கள், அல்லது உங்கள் எண்ணைத் தாருங்கள்; நாங்கள் திரும்ப அழைப்போம். MDG Services என்பது குருகிராம், ஹரியானாவில் உள்ள VRUOOM PRIVATE LIMITED நிறுவனத்தின் வணிகப் பெயர்.",
  eyebrow: "தொடர்புக்கு",
  eyebrowDeva: undefined,
  heading: "ஒரு மனிதரிடம் பேசுங்கள்.",
  intro:
    "எங்களை அழையுங்கள், எங்களுக்கு எழுதுங்கள், அல்லது உங்கள் எண்ணைத் தாருங்கள்; நாங்கள் திரும்ப அழைப்போம். இந்தியிலோ ஆங்கிலத்திலோ ஒரு மனிதர் பதிலளிப்பார்.",
  updated: "23 அக்டோபர் 2026",
  legal: false,
  sections: [
    {
      id: "ways",
      heading: "எங்களைத் தொடர்பு கொள்ள",
      blocks: [
        cards([
          {
            kicker: "அழையுங்கள், toll-free",
            title: "{tollFree}",
            body: "{hours} இயங்கும். அழைப்பு இலவசம்.",
            link: { label: "இப்போதே அழையுங்கள்", href: "{tollFreeHref}" },
          },
          {
            kicker: "எங்களுக்கு எழுதுங்கள்",
            title: "{email}",
            body: "கேள்விகள், bill மற்றும் பணம் செலுத்துதல் தொடர்பானவை, எழுத்து மூலம் இருக்க வேண்டும் என்று நீங்கள் விரும்பும் எதற்கும் எழுதுங்கள். பணம் செலுத்துதல் பற்றி என்றால், உங்கள் ரசீதில் உள்ள குறிப்பு எண்ணைச் சேர்த்துத் தாருங்கள்.",
            link: { label: "Email அனுப்புங்கள்", href: "mailto:{email}" },
          },
          {
            kicker: "திரும்ப அழைப்பு வேண்டுமா?",
            title: "உங்கள் எண்ணைத் தாருங்கள்",
            body: "உங்கள் பெயரையும் mobile எண்ணையும் தாருங்கள்; எங்கள் குழுவில் ஒருவர் ஒரு மணி நேரத்துக்குள் திரும்ப அழைப்பார் ({hours}).",
            link: { label: "திரும்ப அழைப்பு கேளுங்கள்", href: "home:contact" },
          },
        ]),
      ],
    },
    {
      id: "office",
      heading: "பதிவு செய்யப்பட்ட அலுவலகம்",
      blocks: [
        facts([
          ["நிறுவனம்", "{legalName}"],
          ["CIN", "{cin}"],
          ["வணிகப் பெயர்", "MDG Services, {site}"],
          ["முகவரி", "{office}"],
          ["Phone", "[{tollFree}]({tollFreeHref}), toll-free"],
          ["நேரம்", "{hours}"],
          ["Email", "[{email}](mailto:{email})"],
        ]),
        p(
          "எங்கள் சேவை online-இலும் phone-இலும் வழங்கப்படுகிறது. நேரம் முடிந்த பிறகு வருவது எதுவாக இருந்தாலும் மறுநாள் காலையிலேயே முதல் வேலையாகக் கவனிக்கப்படும்.",
        ),
      ],
    },
    {
      id: "grievance",
      heading: "ஏதாவது தவறு நடந்ததா?",
      blocks: [
        p(
          "எங்கள் சேவை, app, bill நடைமுறை, ஊழியர்கள், அல்லது உங்கள் data-ஐ நாங்கள் கையாளும் விதம் குறித்து உங்களுக்குத் திருப்தி இல்லையென்றால், [புகார் பக்கத்தில்](route:/grievance) தெரிவியுங்கள். உங்களுக்கு உடனே ஒரு புகார் எண் வழங்கப்படும்; எங்கள் குழுவில் ஒருவர் அதைப் பார்த்துப் பதிலளிப்பார்.",
        ),
      ],
    },
  ],
};
