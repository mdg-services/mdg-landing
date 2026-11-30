import type { numbers as EN } from "../en/numbers";

export const numbers: typeof EN = {
  ariaLabel: "எண்களில்",
  eyebrow: "எண்களில்",
  headingLine1: "நிரூபிக்கும்படி நீங்கள்",
  headingLine2: "எங்களிடம் கேட்கக்கூடிய எண்கள்.",
  stats: {
    /* `hi` stays undefined, as on the Hindi page: the small Devanagari
       gloss is only for a Hindi reader on the English page. */
    matched: {
      label: "dealer-இன் சொந்தப் புத்தகத்துடன் பொருந்திய எண்கள்",
      hi: undefined,
      note: "dealer-களின் சொந்தப் பதிவேடுகளுடன் நாங்கள் சரிபார்த்த 557-இல். வேறுபடும் எதையும் உங்களுக்குக் காட்டுகிறோம்.",
    },
    items: {
      label: "நேரக் கண்காணிப்பில் உள்ள compliance பணிகள்",
      hi: undefined,
      note: "ஒவ்வொரு outlet-க்கும், தினசரி முதல் இரண்டு ஆண்டுகளுக்கு ஒருமுறை வரை உள்ள 9 வெவ்வேறு சுழற்சிகளில்",
    },
    cycles: {
      label: "கண்காணிக்கும் சுழற்சிகள்",
      hi: undefined,
      note: "தினசரி சோதனை முதல் இரண்டு ஆண்டுகளுக்கு ஒருமுறை வரும் licence வரை",
    },
    languages: {
      label: "மொழிகள், எல்லா இடங்களிலும்",
      hi: undefined,
      note: "ஒவ்வொரு திரை, ஒவ்வொரு report, ஒவ்வொரு பயிற்சி video-வும், இந்தியிலும் ஆங்கிலத்திலும்",
    },
  },
};
