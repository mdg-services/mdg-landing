import type { SiteType } from "../../data/content";

/* The dealer enrolment page at /register, and the Terms & Conditions behind
   the checkbox on it.

   Portal, document and product names (SDMS, SAP, Annexure I, PESO, OMC, GST,
   UPI, Type A / Type B) belong to other people's systems and paperwork, so
   they stay in Latin script in both languages: that is how a dealer sees them
   on every screen and on every piece of paper they already have. */
/**
 * Which edition of the Terms & Conditions below a dealer ticks. The server
 * sends it with every registration, together with a fingerprint of the clause
 * text in the page's language, so a registration can prove what it agreed to.
 * CHANGE THE VERSION WHENEVER A CLAUSE CHANGES, in either language and in
 * either list (`terms` for an outlet, `plannerTerms` for Kavach Shuruaat): the
 * fingerprints are pinned in `scripts/enroll.check.ts`, and that check fails
 * on a changed clause with an unchanged version.
 */
export const TERMS_VERSION = "2026-12-02";

export const register = {
  /** The browser tab's title on this page. */
  pageTitle: "Get the Dealer Kavach app · MDG Services",

  /* ── the slim header ── */
  /** Used twice: after the "←" in the header, and on the success card. */
  backToHome: "Back to home",

  /* ── the dark hero band ── */
  /* The eyebrow is set bilingually on the English page: the English phrase,
     a dot, then the Devanagari word. On the Hindi page the pair would say the
     same thing twice, so Hindi puts its own word in `eyebrow` and leaves
     `eyebrowDeva` as `undefined`, and the component drops the dot with it.
     Write `undefined` there, not an empty string. */
  eyebrow: "Get the app",
  eyebrowDeva: undefined as string | undefined,
  heading: "Register in the Dealer Kavach app.",
  intro:
    "Download the app from the App Store or Google Play and register inside it with your mobile number. You are signed in the moment you finish, and you pick your services there.",

  /** Under the intro: the app's sign-in screen opens this same form. */
  /** Under the intro: the same call line the film pages carry. */
  appLead: "Any question before you start? Call us toll-free, 9am to 9pm, every day.",
  appLink: "Call us",
  /** What the two store buttons say to a screen reader. */
  appStoreAria: "Download the Dealer Kavach app on the App Store",
  playAria: "Get the Dealer Kavach app on Google Play",
  /** The three steps under the buttons. */
  stepsHeading: "Three steps",
  steps: [
    { title: "Download the app", body: "Tap the App Store button on an iPhone, or Google Play on an Android phone. The app is free." },
    { title: "Register inside it", body: "Give your name, mobile number and pump details. There is nothing to fill in on this website." },
    { title: "Pick your services", body: "Choose what you need. Your pricing is confirmed in writing before we begin." },
  ],
  computerNote: "On a computer? Open this page on your phone, or search for Dealer Kavach in your phone's store.",

  /* ── the form ── */
  sectionAria: "Enrolment form",
  formAria: "Dealer enrolment",
  /** The gold asterisk sits between these two halves, so each language
      decides for itself where in the sentence the mark belongs. */
  requiredLead: "Fields marked",
  requiredTail: "are required.",

  fields: {
    name: { label: "Your Name", placeholder: "Ramesh Kumar" },
    mobile: { label: "Your Mobile", placeholder: "Your mobile number" },
    email: { label: "Your Email", placeholder: "Enter your email" },
    pumpName: { label: "Pump Name", placeholder: "Your pump's name" },
    sapCode: { label: "SAP Code", placeholder: "Your SAP code" },
    /* Chosen here, used to sign in to the app: the team never makes or sees it. */
    password: {
      label: "Choose a password",
      placeholder: "At least 8 characters",
      hint: "You will sign in to the Dealer Kavach app with your mobile number and this password. Nobody at MDG can see it.",
    },
    passwordConfirm: { label: "Type the password again", placeholder: "The same password again" },
  },

  /** The small button inside a password box, and what a screen reader hears. */
  passwordShow: "Show",
  passwordHide: "Hide",
  passwordShowAria: "Show the password",
  passwordHideAria: "Hide the password",
  /** Shown under the box that is wrong, in the language on screen. */
  passwordShort: "Use at least 8 characters.",
  passwordMismatch: "The two passwords are not the same.",

  siteTypeLegend: "Site type",
  /**
   * Only the label a dealer reads. The value submitted to the enrolment API,
   * and the name the signed agreement uses, is the key itself and never
   * changes with the language.
   */
  siteTypes: {
    "Type A": "Type A",
    "Type B": "Type B",
  } satisfies Record<SiteType, string>,

  /* The agreement line wraps the link that opens the modal, so it is stored
     as the two pieces around that link. In English the tail is only the full
     stop; in Hindi the verb lands after the link, so the tail carries it. */
  agreeLead: "I have read and agree to the",
  termsLink: "Terms & Conditions",
  /* The same tick also covers the messages about the account that arrive on
     WhatsApp (the account-ready message and the bill), so it says so. */
  agreeTail: ", and I agree to get messages about my account on WhatsApp.",
  agreeAria: "I agree to the Terms and Conditions, and to messages about my account on WhatsApp",

  /** The enrolment API answers in English and its messages are generic, so a
      failed submit shows this instead of whatever the server said. */
  errorGeneric: "We could not complete your registration. Please try again, or",
  /** Instead of the line above when the form was refused for coming too often:
      trying again at once would only be refused again. */
  errorBusy: "We can't take another registration from you just now. Please try again later, or",
  /** Both notes end on a link that starts a call, so each says "or" last. */
  errorCallLink: "call us now",
  errorEnd: ".",

  privacy: "We will never share your details.",
  submit: "Submit",
  submitting: "Submitting…",

  /** When the line is open, mid-sentence. Its own string rather than
      `hours.toLowerCase()`, because lower case does not exist in Devanagari
      and the call would quietly do nothing. */
  hours: "9am to 9pm, every day",

  /* ── after a successful enrolment ── */
  /** By where the dealer stands once registered, as /api/enroll answers it (`server/result.ts`). */
  success: {
    /** The account is open: sign in now. */
    ready: {
      badge: "Account ready",
      heading: "Your Dealer Kavach account is ready.",
      promise: "Get the Dealer Kavach app and sign in with your mobile number and the password you chose here.",
      next: "The app's chat shows you the next steps, and MDG's team answers you there.",
    },
    /** This mobile already signs in to an account: someone registering twice, or a second pump. */
    existing: {
      badge: "Already registered",
      heading: "This mobile number already has a Dealer Kavach account.",
      promise: 'Sign in to the Dealer Kavach app with it. Forgot the password? Tap "Forgot your password?" on the sign-in screen.',
      next: "If this is another pump of yours, MDG's team will contact you to add it to your account.",
    },
    /** MDG's team looks first. */
    waiting: {
      badge: "Enrolment received",
      heading: "Thank you. Your registration is with us.",
      /** The one promise on this page. It names no time: when the team calls is theirs to say. */
      promise: "MDG's team will contact you shortly.",
      /** What happens after that, in the order it happens. */
      next: "You will get a message on WhatsApp when your account is ready. Then sign in to the Dealer Kavach app with your mobile number and the password you chose here.",
    },
    /** The Play Store button, under `ready` and `existing`. */
    appButton: "Get the Dealer Kavach app",
    /** `{hours}` is filled in with `hours` above, so the opening times can
        sit wherever the sentence wants them rather than being glued on in
        English word order. The sentence then wraps a link, so its last two
        pieces are separate keys. */
    bodyLead: "Can't wait? Our line is open {hours}.",
    callLink: "Call us directly",
    bodyEnd: ".",
  },

  /* ── the Terms & Conditions modal ── */
  termsEyebrow: "The agreement",
  /** The modal's own heading. Kept apart from `termsLink` above so a language
      can set the link and the title differently if it reads better. */
  termsTitle: "Terms & Conditions",
  close: "Close",
  agreeContinue: "I agree & continue",

  /* The footnote under the clauses. "Annexure I" is the name of a document in
     the signed agreement, so it stays put; the sentence is stored as the
     pieces around it and around the phone link. */
  annexureLead: "Services and rates are set out in",
  annexureTail:
    "; anything outside it is negotiated between both parties. Questions before you sign?",
  annexureCallLink: "Call us",
  annexureEnd: ".",

  /**
   * A translation of a contract is not the contract. On the Hindi page these
   * three carry a notice saying the English text is the binding one, plus the
   * labels for the control that swaps the clause list between the Hindi
   * translation and the English original. English is already the binding
   * text, so on this side all three are empty and the modal shows neither the
   * notice nor the control.
   */
  bindingNotice: "",
  showEnglish: "",
  showHindi: "",

  /**
   * The ten clauses, verbatim from the signed service agreement, in the order
   * they appear there. The only edit is the reference in clause 1, which the
   * agreement types as "Annexure - I" and which is written here the way the
   * same clause writes it a sentence later.
   */
  terms: [
    "The Dealer shall share the User ID and the Password to the Service Provider for carrying out services, as mutually agreed. The list of services as well as respective charges/rates for the services provided by the Service Provider to the Dealer is illustrated in Annexure-I. Any services outside the scope of Annexure-I shall be mutually negotiated between the Parties.",
    "Parties agree to maintain confidentiality of the data/information disclosed to each other. Party receiving such Confidential Information shall not disclose this information without the prior written consent of the Disclosing Party.",
    "Service Provider shall provide all the services to the Dealer virtually only (Online services). However, upon urgent request of the Dealer, onsite services shall be provided by the Service Provider subject to the availability of manpower as well as accessibility of the Dealer's Location. Cost for providing such services physically at the location of the Dealer shall be mutually negotiated between the Parties.",
    "It is acknowledged and confirmed by the Dealer that Service Provider is fully dependent on the Dealer in respect of the data/information/documents required for providing services to the Dealer. It is further acknowledged and confirmed by the Dealer that the Service Provider has no mechanism to check the authenticity/accuracy of such data/information/documents, and therefore Service Provider shall not be responsible for any deficiency in services on account of wrong/incorrect data/information/documents provided by the Dealer to the Service Provider.",
    "It is agreed between the Parties that since the services are being provided by the Service Provider virtually therefore in the event of any delay/deficiency of services on account of poor internet network, dealer's non-cooperation, non-availability of the spare parts, and other FORCE MAJEURE events including flood, Strike, Lock down, Earthquake, Government Holidays, riots etc, Service Provider shall not be liable for fine/penalty which might be imposed on the Dealer for non-compliance/delayed compliance/failure to comply with PESO/OMC/Government regulations/guidelines.",
    "It is acknowledged and confirmed by the Dealer that all the services being carried out by the Service Provider is, for and on behalf of the Dealer, and the Service Provider shall be acting as an independent Consultant, and therefore Service Provider shall not be responsible for any acts or failure of the Dealer to follow the PESO/OMC/Government regulations/guidelines.",
    "Dealer shall make all the payment to the Service Provider through Bank Transfer/UPI Transfer or in any manner as agreed between the Parties. Service Provider shall add applicable GST charges and raise invoice in the name of the Dealer. Payment shall be made within 10 days of receipt of the invoice. Any delay beyond this period shall entitle the Service Provider to charge interest @ 18% per annum.",
    "Dealer agrees to defend and indemnify the Service Provider against all suits, actions, penalties and liabilities that may arise from failure on the part of the Dealer to comply regulatory provisions/statutory guidelines as notified by OMC/PESO/Government Authorities from time to time.",
    "This agreement shall remain valid for a period of 1 year from the Signing Date, and may further be renewed for successive terms of 1 (One) year each unless terminated by Parties with prior 30 days written notice to the other Party. However, Service Provider shall be entitled to terminate this Agreement immediately in the event of non-receipt of the payment within the period/timeline stipulated in the invoice.",
    "Parties agree that all the disputes related to the services provided by the Service Provider under this agreement shall be the exclusive jurisdiction of Courts at Delhi.",
  ],

  /**
   * Kavach Shuruaat's own terms (ADR 0058 §6, §13.2, §13.3): what someone planning
   * a pump ticks in the app's Kavach Shuruaat sign-up (`kind: "planner"`), in place of the
   * outlet agreement above, which does not fit a person with no pump yet. Its
   * fingerprint is kept apart from the outlet clauses' (server/terms.ts), and the
   * same TERMS_VERSION rule holds: change a word here, bump the version.
   * The usual price in clause 1 must match NEW_PUMP in src/data/content.ts
   * (scripts/enroll.check.ts checks it). The app shows a word-for-word copy
   * (mdg-client src/features/register/terms.ts), pinned to the same fingerprints.
   */
  plannerTerms: [
    "Special sale: free for a limited time. Its usual price is ₹199 a month plus 18% GST (₹234.82 in all); nothing is charged while the sale lasts.",
    "The plan starts as soon as you sign up. There is nothing to pay, and no autopay to set up. If we start charging later, we will tell you in the app and on WhatsApp first, and nothing is charged unless you approve it.",
    "It can be cancelled at any time. Access continues to the end of the month already paid for. A month that has started is not refunded, and there is no first-month money-back: the first-month money-back of Dealer's Kavach does not apply to Kavach Shuruaat.",
    "We may end the sale at any time by saying so in the app. If it ends and you do not approve the charge, the plan pauses until you choose to continue.",
    "The answers are general guidance read from official documents. They are not legal advice and they are not an approval: the oil company, PESO, the highway authority and the other offices concerned decide.",
    "MDG Services does not promise, sell, allot or arrange a dealership, a licence or an approval.",
    "When the pump opens and the account switches to Dealer's Kavach, Kavach Shuruaat and its autopay stop, and the price and terms of Dealer's Kavach apply from then on.",
    "The Terms and conditions and the Refund and cancellation policy published on mdgservices.in also apply.",
  ],
};
