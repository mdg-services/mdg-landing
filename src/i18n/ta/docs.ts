import type { docs as EN } from "../en/docs";

/* The words every company page shares. The company name, the CIN and the
   address stay in Latin letters, as on the company's papers. */
export const docs: typeof EN = {
  backToHome: "முகப்புக்குத் திரும்புங்கள்",
  updatedLabel: "கடைசியாகப் புதுப்பிக்கப்பட்டது",
  legalLine: "MDG Services என்பது **{legalName}** நிறுவனத்தின் வணிகப் பெயர் · CIN\u00a0{cin}",
  onThisPage: "இந்தப் பக்கத்தில்",
  questions:
    "இந்தப் பக்கம் பற்றி ஏதேனும் கேள்விகள் உள்ளனவா? [{email}](mailto:{email}) முகவரிக்கு எழுதுங்கள் அல்லது [{tollFree}]({tollFreeHref}) எண்ணை அழையுங்கள், {hours}.",
  bindingNotice: "இந்தத் தமிழ் மொழிபெயர்ப்பு உங்கள் வசதிக்காக மட்டுமே. சட்டப்படி ஆங்கில மூலமே செல்லுபடியாகும்.",
  readEnglish: "ஆங்கில மூலத்தைப் படியுங்கள்",
};
