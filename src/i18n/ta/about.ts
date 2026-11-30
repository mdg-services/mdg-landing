import { cards, facts, note, p } from "../doc";
import type { about as EN } from "../en/about";

/* /ta/about. The company's name, CIN and address stay in Latin letters, as on
   the company's own papers. */
export const about: typeof EN = {
  pageTitle: "எங்களைப் பற்றி · MDG Services",
  metaDescription:
    "MDG Services என்பது இந்தியாவின் குருகிராமில் உள்ள VRUOOM PRIVATE LIMITED நிறுவனத்தின் வணிகப் பெயர். பெட்ரோல் பங்க் dealer-களுக்காக Dealer's Kavach, transporter-களுக்குக் கடனுக்கு எரிபொருள் வழங்கும் பங்க்குகளுக்காக Khata Kavach ஆகியவற்றை நாங்கள் உருவாக்குகிறோம்.",
  eyebrow: "எங்களைப் பற்றி",
  eyebrowDeva: undefined,
  heading: "இந்தியாவின் பெட்ரோல் பங்க்குகளை நடத்துபவர்களுக்கான software.",
  intro:
    "{legalName} என்பது குருகிராம், ஹரியானாவில் உள்ள ஒரு private limited நிறுவனம்; MDG Services அதன் வணிகப் பெயர். நாங்கள் இந்தி, ஆங்கிலம் ஆகிய மொழிகளில் இரண்டு app உருவாக்குகிறோம்: பெட்ரோல் பங்க் dealer-களுக்கு Dealer's Kavach; தங்கள் transporter-களுக்குக் கடனுக்கு எரிபொருள் வழங்கும் பங்க்குகளுக்கு Khata Kavach.",
  updated: "23 அக்டோபர் 2026",
  legal: false,
  sections: [
    {
      id: "company",
      heading: "நிறுவனம்",
      blocks: [
        p("இவை அனைத்தும் பொதுப் பதிவில் உள்ளன; யார் வேண்டுமானாலும் சரிபார்க்கலாம்."),
        facts([
          ["பதிவு செய்யப்பட்ட பெயர்", "{legalName}"],
          ["CIN", "{cin}"],
          ["நிறுவனமாகப் பதிவான நாள்", "13 அக்டோபர் 2021"],
          ["பதிவாளர்", "RoC டெல்லி"],
          ["பதிவு செய்யப்பட்ட அலுவலகம்", "{office}"],
          ["வணிகப் பெயர்", "MDG Services, {site}"],
          ["Email", "[{email}](mailto:{email})"],
          ["Phone", "[{tollFree}]({tollFreeHref}), toll-free, {hours}"],
        ]),
      ],
    },
    {
      id: "apps",
      heading: "நாங்கள் உருவாக்குபவை",
      blocks: [
        cards([
          {
            kicker: "பெட்ரோல் பங்க் dealer-களுக்கு",
            title: "Dealer's Kavach",
            body: "எண்ணெய் நிறுவனத்துக்கும் அதிகார அமைப்புகளுக்கும் ஒரு dealer செய்ய வேண்டிய filing, renewal, inspection, தினசரி report ஆகிய அனைத்தும் ஒரே app-இல் சரியான நேரத்தில் செய்து முடிக்கப்படும்; உதவி தேவைப்படும்போது அழைக்க ஒரு மனிதரும் இருப்பார்.",
            link: { label: "விலையைப் பாருங்கள்", href: "route:/pricing" },
          },
          {
            kicker: "கடனுக்கு எரிபொருள் வழங்கும் பங்க்குகளுக்கு",
            title: "Khata Kavach",
            body: "ஒரு பங்க்கிற்கும் அதன் transporter-களுக்கும் பொதுவான ஒரே கணக்குப் புத்தகம். இரு தரப்பும் ஒவ்வொரு நிரப்புதலையும் பார்க்கலாம்; பங்க் எண் இடப்பட்ட bill-களை உருவாக்கும். இது பதிவேடுகளை மட்டுமே வைத்திருக்கும்: பணம் கடனாகக் கொடுக்காது; பணத்தை வைத்திருக்கவோ மாற்றவோ செய்யாது.",
            link: { label: "Khata Kavach பற்றி", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "independent",
      heading: "எண்ணெய் நிறுவனங்களிலிருந்து சார்பற்றது",
      blocks: [
        note(
          "MDG Services என்பது IndianOil, BPCL, HPCL ஆகியவற்றின் ஒரு பகுதி அல்ல; அவற்றில் எதுவும் எங்களை ஆதரிக்கவும் இல்லை. எந்த dealer-களுக்கு நாங்கள் சேவை செய்கிறோம் என்பதைச் சொல்வதற்காக மட்டுமே அவற்றின் பெயர்கள் இந்த website-இல் பயன்படுத்தப்படுகின்றன.",
        ),
      ],
    },
    {
      id: "reach",
      heading: "எங்களுடன் பேசுங்கள்",
      blocks: [
        p(
          "அழைத்தால் ஒரு மனிதர் பதிலளிப்பார், இந்தியிலோ ஆங்கிலத்திலோ. விவரங்கள் [தொடர்புக்கு](route:/contact) பக்கத்தில் உள்ளன; புகாரை [புகார் பக்கத்தில்](route:/grievance) தெரிவிக்கலாம்.",
        ),
      ],
    },
  ],
};
