import { cards, facts, note, p } from "../doc";
import type { about as EN } from "../en/about";

/* /ml/about. Company facts (name, CIN, address) stay in Latin letters, as on the company's papers. */
export const about: typeof EN = {
  pageTitle: "ഞങ്ങളെക്കുറിച്ച് · MDG Services",
  metaDescription:
    "ഗുരുഗ്രാമിലെ VRUOOM PRIVATE LIMITED എന്ന കമ്പനിയുടെ brand ആണ് MDG Services. petrol pump dealer-മാർക്കായി Dealer's Kavach, transporter-മാർക്ക് കടമായി ഇന്ധനം നൽകുന്ന pump ഉള്ളവർക്കായി Khata Kavach എന്നിവ ഞങ്ങൾ നിർമിക്കുന്നു.",
  eyebrow: "ഞങ്ങളെക്കുറിച്ച്",
  eyebrowDeva: undefined,
  heading: "ഇന്ത്യയിലെ petrol pump നടത്തുന്നവർക്കുള്ള software.",
  intro:
    "MDG Services എന്നത് ഹരിയാനയിലെ ഗുരുഗ്രാമിലുള്ള private limited കമ്പനിയായ {legalName}-ന്റെ brand ആണ്. ഹിന്ദിയിലും ഇംഗ്ലീഷിലുമായി രണ്ട് app ഞങ്ങൾ നിർമിക്കുന്നു: petrol pump dealer-മാർക്കായി Dealer's Kavach, തങ്ങളുടെ transporter-മാർക്ക് കടമായി ഇന്ധനം നൽകുന്ന pump ഉള്ളവർക്കായി Khata Kavach.",
  updated: "23 ഒക്ടോബർ 2026",
  legal: false,
  sections: [
    {
      id: "company",
      heading: "കമ്പനി",
      blocks: [
        p("ഇതെല്ലാം പൊതുരേഖകളിൽ ഉള്ളതാണ്, ആർക്കും പരിശോധിക്കാം."),
        facts([
          ["Registered name", "{legalName}"],
          ["CIN", "{cin}"],
          ["രൂപീകരിച്ചത്", "13 ഒക്ടോബർ 2021"],
          ["Registrar", "RoC ഡൽഹി"],
          ["Registered office", "{office}"],
          ["brand", "MDG Services, {site}-ൽ"],
          ["email", "[{email}](mailto:{email})"],
          ["phone", "[{tollFree}]({tollFreeHref}), toll-free, {hours}"],
        ]),
      ],
    },
    {
      id: "apps",
      heading: "ഞങ്ങൾ നിർമിക്കുന്നത്",
      blocks: [
        cards([
          {
            kicker: "petrol pump dealer-മാർക്ക്",
            title: "Dealer's Kavach",
            body: "എണ്ണക്കമ്പനിക്കും authority-കൾക്കും dealer നൽകാനുള്ള filing, പുതുക്കൽ, inspection, ദൈനംദിന report എന്നിവയെല്ലാം ഒരു app-ൽ കൃത്യസമയത്ത് ഒരുക്കിവയ്ക്കുന്നു. എന്തെങ്കിലും സഹായം വേണ്ടപ്പോൾ വിളിക്കാൻ ഒരാളുമുണ്ട്.",
            link: { label: "വില കാണുക", href: "route:/pricing" },
          },
          {
            kicker: "കടമായി ഇന്ധനം നൽകുന്ന pump-കൾക്ക്",
            title: "Khata Kavach",
            body: "ഒരു pump-ഉം അതിന്റെ transporter-മാരും പങ്കിടുന്ന ഒരു കണക്ക് പുസ്തകം. ഓരോ നിറയ്ക്കലും ഇരുകൂട്ടർക്കും കാണാം; number ഉള്ള bill pump ഉണ്ടാക്കുന്നു. ഇത് രേഖകൾ സൂക്ഷിക്കുക മാത്രം ചെയ്യുന്നു: വായ്പ നൽകുന്നില്ല, ആരുടെയും പണം കൈവശം വയ്ക്കുകയോ കൈമാറുകയോ ചെയ്യുന്നുമില്ല.",
            link: { label: "Khata Kavach-നെക്കുറിച്ച്", href: "route:/khata-kavach" },
          },
        ]),
      ],
    },
    {
      id: "independent",
      heading: "എണ്ണക്കമ്പനികളിൽ നിന്ന് സ്വതന്ത്രം",
      blocks: [
        note(
          "MDG Services, IndianOil, BPCL, HPCL എന്നിവയുടെ ഭാഗമല്ല; ഇവയിൽ ഒരു കമ്പനിയും ഞങ്ങളെ അംഗീകരിക്കുന്നില്ല. ഏതൊക്കെ dealer-മാർക്കാണ് ഞങ്ങൾ സേവനം നൽകുന്നതെന്ന് പറയാൻ മാത്രമാണ് ഈ website-ൽ അവയുടെ പേരുകൾ ഉപയോഗിക്കുന്നത്.",
        ),
      ],
    },
    {
      id: "reach",
      heading: "ഞങ്ങളോട് സംസാരിക്കൂ",
      blocks: [
        p(
          "phone എടുക്കുന്നത് ഒരാളാണ്, ഹിന്ദിയിലോ ഇംഗ്ലീഷിലോ. വിവരങ്ങൾക്ക് [ഞങ്ങളെ ബന്ധപ്പെടുക](route:/contact) page കാണുക. പരാതി അറിയിക്കാൻ [പരാതി page](route:/grievance) ഉപയോഗിക്കാം.",
        ),
      ],
    },
  ],
};
