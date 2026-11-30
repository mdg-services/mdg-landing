import { cards, facts, p } from "../doc";
import type { contactUs as EN } from "../en/contactUs";

/* /ml/contact. The phone number, hours and email are the ones the rest of the site prints; none is new. */
export const contactUs: typeof EN = {
  pageTitle: "ഞങ്ങളെ ബന്ധപ്പെടുക · MDG Services",
  metaDescription:
    "toll-free number-ൽ വിളിക്കുക, ഞങ്ങൾക്ക് എഴുതുക, അല്ലെങ്കിൽ നിങ്ങളുടെ number നൽകുക, ഞങ്ങൾ തിരികെ വിളിക്കും. ഹരിയാനയിലെ ഗുരുഗ്രാമിലുള്ള VRUOOM PRIVATE LIMITED-ന്റെ brand ആണ് MDG Services.",
  eyebrow: "ഞങ്ങളെ ബന്ധപ്പെടുക",
  eyebrowDeva: undefined,
  heading: "ഒരാളോട് സംസാരിക്കൂ.",
  intro:
    "ഞങ്ങളെ വിളിക്കൂ, ഞങ്ങൾക്ക് എഴുതൂ, അല്ലെങ്കിൽ ഒരു number നൽകൂ, ഞങ്ങൾ തിരികെ വിളിക്കും. വിളിച്ചാൽ ഉത്തരം പറയുന്നത് ഒരു യഥാർത്ഥ വ്യക്തിയാണ്, ഹിന്ദിയിലോ ഇംഗ്ലീഷിലോ.",
  updated: "23 ഒക്ടോബർ 2026",
  legal: false,
  sections: [
    {
      id: "ways",
      heading: "ഞങ്ങളെ ബന്ധപ്പെടാനുള്ള വഴികൾ",
      blocks: [
        cards([
          {
            kicker: "വിളിക്കുക, toll-free",
            title: "{tollFree}",
            body: "{hours} തുറന്നിരിക്കും. വിളി സൗജന്യമാണ്.",
            link: { label: "ഇപ്പോൾ വിളിക്കുക", href: "{tollFreeHref}" },
          },
          {
            kicker: "ഞങ്ങൾക്ക് എഴുതുക",
            title: "{email}",
            body: "ചോദ്യങ്ങൾ, bill, payment എന്നിവയ്ക്കും, രേഖാമൂലം വേണമെന്ന് തോന്നുന്ന എന്തിനും. payment സംബന്ധിച്ചാണെങ്കിൽ രസീതിലെ reference കൂടി ചേർക്കുക.",
            link: { label: "email അയയ്ക്കുക", href: "mailto:{email}" },
          },
          {
            kicker: "തിരികെ വിളിക്കണോ?",
            title: "നിങ്ങളുടെ number നൽകുക",
            body: "നിങ്ങളുടെ പേരും mobile number-ഉം നൽകൂ; ഞങ്ങളുടെ team-ലെ ഒരാൾ ഒരു മണിക്കൂറിനുള്ളിൽ തിരികെ വിളിക്കും, {hours}.",
            link: { label: "തിരികെ വിളിക്കാൻ ആവശ്യപ്പെടുക", href: "home:contact" },
          },
        ]),
      ],
    },
    {
      id: "office",
      heading: "Registered office",
      blocks: [
        facts([
          ["കമ്പനി", "{legalName}"],
          ["CIN", "{cin}"],
          ["brand", "MDG Services, {site}-ൽ"],
          ["വിലാസം", "{office}"],
          ["phone", "[{tollFree}]({tollFreeHref}), toll-free"],
          ["പ്രവർത്തന സമയം", "{hours}"],
          ["email", "[{email}](mailto:{email})"],
        ]),
        p(
          "ഞങ്ങളുടെ സേവനം online ആയും phone വഴിയുമാണ് നൽകുന്നത്. സമയം കഴിഞ്ഞ് എത്തുന്നതെല്ലാം പിറ്റേന്ന് രാവിലെ ആദ്യം തന്നെ ഞങ്ങൾ നോക്കും.",
        ),
      ],
    },
    {
      id: "grievance",
      heading: "എന്തെങ്കിലും കുഴപ്പം ഉണ്ടായോ?",
      blocks: [
        p(
          "ഞങ്ങളുടെ സേവനം, app, bill, ജീവനക്കാർ, അല്ലെങ്കിൽ നിങ്ങളുടെ വിവരങ്ങൾ ഞങ്ങൾ കൈകാര്യം ചെയ്യുന്ന രീതി എന്നിവയിൽ തൃപ്തിയില്ലെങ്കിൽ അത് [പരാതി page](route:/grievance) വഴി അറിയിക്കുക. പരാതി number നിങ്ങൾക്ക് അപ്പോൾ തന്നെ ലഭിക്കും; ഞങ്ങളുടെ team-ലെ ഒരാൾ അത് പരിശോധിച്ച് മറുപടി നൽകും.",
        ),
      ],
    },
  ],
};
