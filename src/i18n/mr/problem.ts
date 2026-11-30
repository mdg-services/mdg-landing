import type { problem as EN } from "../en/problem";

export const problem: typeof EN = {
  sectionAria: "आम्ही सोडवत असलेली अडचण",
  eyebrow: "अडचण",
  /* The accent is a key of its own: the count of portals leads, the dealer standing alone lands last. */
  headingLead: "नऊ portal. डझनभर शेवटच्या तारखा.",
  headingAccent: "आणि आपण एकटे.",
  intro:
    "बहुतेक dealer दर आठवड्याला compliance च्या अशा कामांत अनेक तास गमावतात, ज्यांचे प्रशिक्षण त्यांना कोणीच दिले नाही. आणि एखादी शेवटची तारीख चुकली तरी notice येऊ शकते. हे कवच संपूर्ण भार स्वतःवर घेते.",

  aloneLabel: "एकट्याने",
  aloneBadge: "≈ 11 तास / आठवडा",
  chaos: [
    "SDMS subsidy नोंदीची शेवटची तारीख उलटून गेली",
    "audit साठी density नोंदवही सापडत नाही",
    "Fire NOC ची मुदत 3 दिवसांत संपत आहे",
    "Automation बंद. Vendor ला कोण बोलावणार?",
  ],

  /* The gold कवच keeps its own span, so the label is written around it:
     Marathi puts the brand name before the mark and "सोबत" after it. */
  withLabelBefore: "Dealer's ",
  withLabelAfter: " सोबत",
  withBadge: "0 चुकले",
  handled: [
    "SDMS सकाळी 11 च्या अंतिम वेळेआधी भरले",
    "नोंदवह्या वर्षभर inspection साठी तयार",
    "Fire NOC चे नूतनीकरण 9 दिवस आधीच झाले",
    "Automation 22 मिनिटांत पुन्हा सुरू",
  ],
};
