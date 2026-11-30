import { p, steps, table, ul } from "../doc";
import type { shipping as EN } from "../en/shipping";

/* /ta/shipping. A translation of the English page. The English text is the
   binding one, and the page says so through docs.bindingNotice. */
export const shipping: typeof EN = {
  pageTitle: "Shipping மற்றும் delivery · MDG Services",
  metaDescription:
    "Dealer's Kavach, Khata Kavach ஆகியவை online software. எதுவும் அனுப்பப்படுவதில்லை; delivery கட்டணமும் இல்லை. உங்கள் outlet set up செய்யப்பட்டதும் பயன்படுத்தும் வசதி தொடங்கும்.",
  eyebrow: "Shipping மற்றும் delivery",
  eyebrowDeva: undefined,
  heading: "அனுப்ப எதுவும் இல்லை. பயன்படுத்தும் வசதி online-இல் தொடங்கும்.",
  intro:
    "Dealer's Kavach, Khata Kavach ஆகியவை online software. கையில் பெறும் பொருள் எதுவும் இல்லை, courier-உம் இல்லை, delivery கட்டணமும் இல்லை.",
  updated: "23 அக்டோபர் 2026",
  legal: true,
  sections: [
    {
      id: "access",
      heading: "பயன்படுத்தும் வசதி எப்படித் தொடங்குகிறது",
      blocks: [
        table(
          ["App", "பயன்படுத்தும் வசதி எப்போது கிடைக்கும்", "Delivery கட்டணம்"],
          [
            [
              "Dealer's Kavach",
              "ஏற்பாடு எழுத்து மூலம் ஒப்புக்கொள்ளப்பட்ட ஏழு நாட்களுக்குள் உங்கள் outlet set up செய்யப்படும்.",
              "இல்லை",
            ],
            [
              "Khata Kavach",
              "உடனே: Khata Kavach Pump app-இல் சுமார் ஒரு நிமிடத்தில் உங்கள் பங்க்கை set up செய்யுங்கள்; பிறகு WhatsApp மூலம் உங்கள் transporter-களைச் சேர்த்திடுங்கள்.",
              "இல்லை",
            ],
          ],
        ),
      ],
    },
    {
      id: "steps",
      heading: "என்ன நடக்கும்",
      blocks: [
        steps([
          [
            "நீங்கள் பதிவு செய்கிறீர்கள்",
            "இந்த website அல்லது app மூலம், இந்தி அல்லது ஆங்கிலத்தில் உங்கள் outlet-ஐப் பதிவு செய்யுங்கள்.",
          ],
          [
            "நாங்கள் set up செய்கிறோம்",
            "Dealer's Kavach என்றால், உங்கள் outlet-ஐ நாங்கள் set up செய்து, அடுத்ததைத் தொடங்கும் முன் சரிபார்க்கிறோம். Khata Kavach என்றால், எங்கள் தரப்பில் set up எதுவும் தேவையில்லை.",
          ],
          [
            "நீங்கள் பயன்படுத்தத் தொடங்குகிறீர்கள்",
            "உங்கள் phone-இலோ web browser-இலோ login செய்யுங்கள். முதல் மாதம் உங்களுக்குப் பொருந்தவில்லை என்றால், அந்த மாதத்துக்குச் செலுத்திய பணம் உங்களுக்குத் திரும்பக் கிடைக்கும்.",
          ],
        ]),
      ],
    },
    {
      id: "good-to-know",
      heading: "தெரிந்துகொள்ள வேண்டியவை",
      blocks: [
        ul([
          "internet இணைப்பு உள்ள இந்தியாவின் எந்த இடத்திலும்.",
          "delivery, courier, கையாளுதல் கட்டணம் எதுவும் இல்லை. [விலை](route:/pricing) பக்கத்தில் உள்ள subscription விலை மட்டுமே கட்டணம்.",
          "நாங்கள் சொன்ன நேரத்தில் உங்கள் பயன்படுத்தும் வசதி தொடங்கவில்லை என்றால், [{tollFree}]({tollFreeHref}) எண்ணை அழையுங்கள் அல்லது [{email}](mailto:{email}) முகவரிக்கு எழுதுங்கள்; நாங்கள் அதைச் சரிசெய்வோம்.",
        ]),
        p(
          "புகாரை [புகார் பக்கத்தில்](route:/grievance) தெரிவிக்கலாம். ரத்து செய்வது பற்றியும் refund பற்றியும் [Refund மற்றும் ரத்து கொள்கை](route:/refund-policy) பக்கத்தில் உள்ளது.",
        ),
      ],
    },
  ],
};
