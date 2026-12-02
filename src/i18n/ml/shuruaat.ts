import type { shuruaat as EN } from "../en/shuruaat";

/* Kavach Shuruaat blocks (see the English file for the rules). Terms follow
   GLOSSARY.md. No sentence promises a dealership, a licence or an approval. */
export const shuruaat: typeof EN = {
  ad: "പരസ്യം",

  strip: {
    text: "ഇതിനെക്കുറിച്ച് ചോദ്യമുണ്ടോ? Dealer Kavach app-ലെ Kavach Shuruaat-ൽ ചോദിക്കൂ.",
    link: "നിങ്ങളുടെ ചോദ്യം ചോദിക്കുക",
  },

  box: {
    title: "പുതിയ petrol pump തുടങ്ങാൻ ആലോചിക്കുന്നുണ്ടോ? അല്ലെങ്കിൽ അങ്ങനെ ഒരാളെ അറിയാമോ?",
    text: "Dealer Kavach app-ലെ Kavach Shuruaat, petrol pump തുടങ്ങുന്നതിനെക്കുറിച്ചുള്ള ചോദ്യങ്ങൾക്ക് ഔദ്യോഗിക നിയമപുസ്തകങ്ങളിൽ നിന്ന് ഉത്തരം നൽകുന്നു, ഹിന്ദിയിലോ ഇംഗ്ലീഷിലോ. കുറച്ചുകാലത്തേക്ക് സൗജന്യം. ഇത് നിയമങ്ങൾ വിശദീകരിക്കുന്നു; ആരാണ് dealer ആകേണ്ടത് എന്ന് തീരുമാനിക്കുന്നത് എണ്ണക്കമ്പനിയാണ്.",
    link: "Kavach Shuruaat-ൽ ചോദിക്കുക",
  },

  line: {
    text: "പുതിയ petrol pump തുടങ്ങാൻ ആലോചിക്കുന്നുണ്ടോ?",
    link: "നിങ്ങളുടെ ചോദ്യങ്ങൾ Kavach Shuruaat-ൽ ചോദിക്കുക",
  },

  card: {
    kicker: "petrol pump തുടങ്ങാൻ ആലോചിക്കുന്ന ആർക്കും",
    title: "petrol pump തുടങ്ങുന്നതിനെക്കുറിച്ച് ചോദ്യങ്ങളുണ്ടോ? Kavach Shuruaat-ൽ ചോദിക്കൂ.",
    text: "ഭൂമി, highway ദൂരങ്ങൾ, licence, dealer തിരഞ്ഞെടുപ്പ്, pump നിർമാണം: Dealer Kavach app-ലെ Kavach Shuruaat ഔദ്യോഗിക നിയമപുസ്തകങ്ങളിൽ നിന്ന് ഉത്തരം നൽകുന്നു, ഹിന്ദിയിലോ ഇംഗ്ലീഷിലോ. കുറച്ചുകാലത്തേക്ക് സൗജന്യം. ഇത് ആർക്കും dealership നേടിക്കൊടുക്കുന്നില്ല; എണ്ണക്കമ്പനിയാണ് dealer-മാരെ തിരഞ്ഞെടുക്കുന്നത്.",
    link: "Kavach Shuruaat-ൽ ചോദിക്കുക",
    more: "ഇത് എന്താണ്, വില എത്ര",
  },

  llms: {
    questionsTitle: "petrol pump തുടങ്ങുന്നതിനു മുമ്പ് ആളുകൾ ചോദിക്കുന്ന ചോദ്യങ്ങൾ",
    questionsText:
      "ഇന്ത്യയിൽ petrol pump തുടങ്ങുന്നതിനെക്കുറിച്ചുള്ള ഏകദേശം 30 ചെറിയ ഉത്തരങ്ങൾ (ആർക്ക് അപേക്ഷിക്കാം, ഭൂമിയും സ്ഥലവും, പണവും രേഖകളും, licence, അനുമതി, തിരഞ്ഞെടുപ്പും അതിനുശേഷവും). ഓരോന്നും പൂർണ്ണമായ ഉത്തരമുള്ള guide page-ലേക്ക് link ചെയ്തിട്ടുണ്ട്. കൂടുതൽ എന്തും Kavach Shuruaat-ൽ ചോദിക്കാം.",
  },
};
