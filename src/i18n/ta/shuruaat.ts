import type { shuruaat as EN } from "../en/shuruaat";

/* The Kavach Shuruaat blocks on pages about something else. The English file's rules
   hold here: no promise or hint of a dealership, a licence, an approval or an income;
   the oil company selects dealers; no free month (the sale is free for a limited time); no price is typed. */
export const shuruaat: typeof EN = {
  /** The label on every block inside a guide page. */
  ad: "விளம்பரம்",

  strip: {
    text: "இதைப் பற்றி ஏதாவது கேள்வி உள்ளதா? Dealer Kavach app-இல் உள்ள Kavach Shuruaat-இல் கேளுங்கள்.",
    link: "உங்கள் கேள்வியைக் கேளுங்கள்",
  },

  box: {
    title: "புதிய பெட்ரோல் பங்க் திட்டமிடுகிறீர்களா, அல்லது திட்டமிடும் ஒருவரை அறிவீர்களா?",
    text: "Dealer Kavach app-இல் உள்ள Kavach Shuruaat, பெட்ரோல் பங்க் தொடங்குவது பற்றிய கேள்விகளுக்கு அதிகாரப்பூர்வ விதிப் புத்தகங்களிலிருந்து, இந்தி அல்லது ஆங்கிலத்தில் பதிலளிக்கிறது; குறிப்பிட்ட காலத்திற்கு இலவசம். இது விதிகளை விளக்குகிறது; யார் dealer ஆவார் என்பதை எண்ணெய் நிறுவனமே முடிவு செய்கிறது.",
    link: "Kavach Shuruaat-இல் கேளுங்கள்",
  },

  line: {
    text: "புதிய பெட்ரோல் பங்க் திட்டமிடுகிறீர்களா?",
    link: "உங்கள் கேள்விகளை Kavach Shuruaat-இல் கேளுங்கள்",
  },

  card: {
    kicker: "பெட்ரோல் பங்க் திட்டமிடும் எவருக்கும்",
    title: "பெட்ரோல் பங்க் தொடங்குவது பற்றிக் கேள்விகளா? Kavach Shuruaat-இல் கேளுங்கள்.",
    text: "நிலம், நெடுஞ்சாலை தூரங்கள், licence-கள், dealer தேர்வு, பங்க் கட்டுதல்: Dealer Kavach app-இல் உள்ள Kavach Shuruaat அதிகாரப்பூர்வ விதிப் புத்தகங்களிலிருந்து, இந்தி அல்லது ஆங்கிலத்தில் பதிலளிக்கிறது. குறிப்பிட்ட காலத்திற்கு இலவசம். இது யாருக்கும் dealership பெற்றுத் தராது; dealer தேர்வை எண்ணெய் நிறுவனமே செய்கிறது.",
    link: "Kavach Shuruaat-இல் கேளுங்கள்",
    more: "இது என்ன, என்ன செலவாகும்",
  },

  llms: {
    questionsTitle: "பெட்ரோல் பங்க் தொடங்கும் முன் மக்கள் கேட்கும் கேள்விகள்",
    questionsText:
      "இந்தியாவில் பெட்ரோல் பங்க் தொடங்குவது பற்றிய சுமார் 30 சுருக்கமான பதில்கள் (யார் விண்ணப்பிக்கலாம், நிலமும் இடமும், பணமும் ஆவணங்களும், licence-களும் அனுமதிகளும், தேர்வும் அதற்குப் பின்னும்); ஒவ்வொன்றும் அதற்கு முழுமையாகப் பதிலளிக்கும் வழிகாட்டிப் பக்கத்துடன் இணைக்கப்பட்டுள்ளது. மேலும் எதுவானாலும் Kavach Shuruaat-இல் கேளுங்கள்.",
  },
};
