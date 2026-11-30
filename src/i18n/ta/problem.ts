import type { problem as EN } from "../en/problem";

export const problem: typeof EN = {
  sectionAria: "நாங்கள் தீர்க்கும் பிரச்சினை",
  eyebrow: "பிரச்சினை",
  headingLead: "ஒன்பது portal-கள். டஜன் கணக்கில் கடைசித் தேதிகள்.",
  headingAccent: "நீங்களோ ஒருவர் மட்டுமே.",
  intro:
    "பெரும்பாலான dealer-கள் தங்களுக்கு யாரும் கற்றுத்தராத compliance பணிகளில் ஒவ்வொரு வாரமும் பல மணி நேரத்தை இழக்கிறார்கள். ஒரு கடைசித் தேதி தவறினாலே notice வரக்கூடும். இந்தச் சுமை முழுவதையும் कवच ஏற்றுக்கொள்கிறது.",

  aloneLabel: "நீங்களே தனியாக",
  aloneBadge: "≈ 11 மணி நேரம் / வாரம்",
  chaos: [
    "SDMS மானிய entry தாமதமாகிவிட்டது",
    "audit-க்கு density log இல்லை",
    "Fire NOC 3 நாளில் காலாவதியாகும்",
    "Automation நின்றுவிட்டது. Vendor எங்கே?",
  ],

  /* The gold कवच keeps its own span: the label reads "Dealer's कवच-உடன்". */
  withLabelBefore: "Dealer's ",
  withLabelAfter: "-உடன்",
  withBadge: "0 தவறியது",
  handled: [
    "காலை 11 மணி கடைசி நேரத்துக்கு முன்பே SDMS filing முடிந்தது",
    "log-கள் ஆண்டு முழுவதும் inspection-க்குத் தயார்",
    "Fire NOC 9 நாட்களுக்கு முன்பே renew செய்யப்பட்டது",
    "Automation 22 நிமிடங்களில் மீண்டும் இயங்கியது",
  ],
};
