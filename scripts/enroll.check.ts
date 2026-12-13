/**
 * Checks for the registration hand-off (`server/enroll.ts`), the Terms record
 * (`server/terms.ts`) and what the website's form promises about the password.
 *
 * This site has no test runner, so these are plain `node:test` checks run
 * through the `tsx` the repo root already carries:
 *
 *   cd mdg-landing && npm run check:enroll
 *
 * They talk to a pretend API (`fetch` is replaced) and read what the mailer
 * would have sent from its dev log, so no mail leaves and nothing is stored.
 * `server/env.ts` reads the environment once, when it is first imported, so the
 * variables are set first and the server modules are imported afterwards.
 */
import assert from "node:assert/strict";
import { after, before, beforeEach, describe, it } from "node:test";

/**
 * Every edition of the Terms text there has been, oldest first, with the
 * fingerprint of each language's clauses. APPEND-ONLY: when a clause changes,
 * bump `TERMS_VERSION` in src/i18n/en/register.ts and add a new entry here;
 * never edit an old one. A registration records its version and fingerprint as
 * the proof of what the dealer agreed to, so an old entry must keep describing
 * the text that edition really was.
 */
const TERMS_HISTORY: ReadonlyArray<{
  version: string;
  en: string;
  hi: string;
  /** Kavach Shuruaat's own clauses (ADR 0058), from 2026-11-26. */
  planner?: { en: string; hi: string };
}> = [
  {
    version: "2026-10-06",
    en: "3966eee24caa725648a3784c765a606d2e9ee0aaa6ffe673e080076ba00cc578",
    hi: "8d0d791f372d07c7888675508ec0b28b3df33e9601de35e0ccfe6bdf7c831127",
  },
  {
    // The outlet clauses unchanged; Kavach Shuruaat's clauses added (ADR 0058
    // §6, with the refund and unpaid-bill rules of §13.2 and §13.3). Its
    // clauses were reworded before this edition was ever published, so no
    // registration carries an earlier fingerprint for it.
    version: "2026-11-26",
    en: "3966eee24caa725648a3784c765a606d2e9ee0aaa6ffe673e080076ba00cc578",
    hi: "8d0d791f372d07c7888675508ec0b28b3df33e9601de35e0ccfe6bdf7c831127",
    planner: {
      en: "86e597871733953a5eee9efe0c41de2dd4a28bc07a4aaab42d01971fe97b9265",
      hi: "46eb8a04357493e13f465aaa089d0654694713aaa7230253a137ba7a2652cf6d",
    },
  },
  {
    // Kavach Shuruaat's sale (owner, 2 Dec 2026): free for a limited time, so its clauses 1, 2
    // and 4 say so (the usual price stays in clause 1 as what the sale takes off). The outlet
    // clauses are unchanged.
    version: "2026-12-02",
    en: "3966eee24caa725648a3784c765a606d2e9ee0aaa6ffe673e080076ba00cc578",
    hi: "8d0d791f372d07c7888675508ec0b28b3df33e9601de35e0ccfe6bdf7c831127",
    planner: {
      en: "31c99d906e951ecbfe9f1ed5d106c9a62d84396af6c5bbc6a7b81a48ffcb135a",
      hi: "25754f6ad2e8e8d0219107df88bdc1d17b8062c1fd26926431434c7815a07664",
    },
  },
];

const PASSWORD = "Tr1cky-passw0rd-9";

type Enroll = typeof import("../server/enroll.ts");
type Terms = typeof import("../server/terms.ts");
type Register = typeof import("../src/i18n/en/register.ts");
type Templates = typeof import("../server/emails/templates.ts");

let enroll: Enroll;
let terms: Terms;
let register: Register;
let templates: Templates;
const realFetch = globalThis.fetch;
const realConsole = { info: console.info, warn: console.warn, error: console.error, log: console.log };

/** Everything the server printed, as one string, for "the password never appears" checks. */
let printed: string[] = [];
/** What the pretend API was sent, and what it will answer next. */
let sent: Array<{ url: string; body: Record<string, unknown> }> = [];
let answers: Array<{ status: number; code?: string; account?: string } | "network"> = [];

const form = {
  name: "Ramesh Kumar",
  mobile: "9876543210",
  email: "ramesh@example.com",
  siteType: "Type A",
  pumpName: "Sai Petroleums",
  sapCode: "41001234",
  agree: true,
  source: "website",
  submissionId: "form-0001-abcdef",
  password: PASSWORD,
  consentWhatsApp: true,
  ref: "film-abc_1",
  lang: "hi",
};

before(async () => {
  process.env.WEBSITE_INTAKE_SECRET = "test-secret";
  process.env.MDG_API_URL = "http://localhost:4000/api/v1";
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;
  enroll = await import("../server/enroll.ts");
  terms = await import("../server/terms.ts");
  register = await import("../src/i18n/en/register.ts");
  templates = await import("../server/emails/templates.ts");
});

beforeEach(() => {
  printed = [];
  sent = [];
  answers = [];
  const capture =
    (name: keyof typeof realConsole) =>
    (...args: unknown[]) => {
      printed.push(args.map((a) => (typeof a === "string" ? a : JSON.stringify(a))).join(" "));
      void name;
    };
  console.info = capture("info");
  console.warn = capture("warn");
  console.error = capture("error");
  console.log = capture("log");
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    sent.push({ url: String(input), body: JSON.parse(String(init?.body ?? "{}")) });
    const next = answers.shift() ?? { status: 200 };
    if (next === "network") throw new TypeError("fetch failed");
    const ok = next.status < 300;
    return new Response(
      JSON.stringify(
        ok
          ? { ok: true, data: { id: "enr1", duplicate: false, ...(next.account ? { account: next.account } : {}) } }
          : { ok: false, error: { code: next.code ?? "ERR" } },
      ),
      { status: next.status, headers: { "content-type": "application/json" } },
    );
  }) as typeof fetch;
});

after(() => {
  globalThis.fetch = realFetch;
  Object.assign(console, realConsole);
});

/** A fresh mobile per call, so the per-number limit of one test never reaches the next. */
let counter = 0;
const fresh = (over: Record<string, unknown> = {}) => ({
  ...form,
  mobile: `98765${String(10000 + (counter += 1)).slice(-5)}`,
  ...over,
});

describe("Terms record", () => {
  it("matches the latest pinned edition: a clause changed without a new version fails here", () => {
    const latest = TERMS_HISTORY[TERMS_HISTORY.length - 1];
    assert.equal(
      register.TERMS_VERSION,
      latest.version,
      "TERMS_VERSION and the last entry of TERMS_HISTORY must name the same edition",
    );
    assert.equal(
      terms.termsTextHash("en"),
      latest.en,
      "the English Terms text changed: bump TERMS_VERSION and append a new TERMS_HISTORY entry",
    );
    assert.equal(
      terms.termsTextHash("hi"),
      latest.hi,
      "the Hindi Terms text changed: bump TERMS_VERSION and append a new TERMS_HISTORY entry",
    );
    assert.equal(
      terms.termsTextHash("en", "planner"),
      latest.planner?.en,
      "Kavach Shuruaat's English Terms changed: bump TERMS_VERSION and append a new TERMS_HISTORY entry",
    );
    assert.equal(
      terms.termsTextHash("hi", "planner"),
      latest.planner?.hi,
      "Kavach Shuruaat's Hindi Terms changed: bump TERMS_VERSION and append a new TERMS_HISTORY entry",
    );
  });

  it("states Kavach Shuruaat's price in its Terms as the site prints it", async () => {
    const { newPumpPrice, rupeesPaise } = await import("../src/lib/docText.ts");
    const { before, total } = newPumpPrice();
    for (const clauses of [register.register.plannerTerms]) {
      assert.ok(clauses[0].includes(rupeesPaise(before)), "the price before GST");
      assert.ok(clauses[0].includes(rupeesPaise(total)), "the price with GST");
    }
    assert.equal(rupeesPaise(total), "₹234.82");
  });

  it("never reuses a version for different text", () => {
    const versions = TERMS_HISTORY.map((h) => h.version);
    assert.equal(new Set(versions).size, versions.length);
    for (let i = 1; i < TERMS_HISTORY.length; i += 1) {
      const [before, now] = [TERMS_HISTORY[i - 1], TERMS_HISTORY[i]];
      assert.ok(now.version > before.version, "versions are dates and only go forward");
      assert.ok(
        now.en !== before.en ||
          now.hi !== before.hi ||
          now.planner?.en !== before.planner?.en ||
          now.planner?.hi !== before.planner?.hi,
        "a new edition changes some text",
      );
    }
  });

  it("records the language of the page, and English when the form did not say", () => {
    assert.equal(terms.termsRecord("hi").termsTextHash, terms.termsTextHash("hi"));
    assert.equal(terms.termsRecord("en").termsTextHash, terms.termsTextHash("en"));
    assert.equal(terms.termsRecord(undefined).termsTextHash, terms.termsTextHash("en"));
    assert.notEqual(terms.termsTextHash("en"), terms.termsTextHash("hi"));
    assert.match(terms.termsTextHash("hi"), /^[0-9a-f]{64}$/);
  });
});

describe("the registration hand-off", () => {
  it("sends the password, the Terms record, the consent, the ref and the language to the API, and answers ok", async () => {
    const result = await enroll.processEnrollment(fresh());
    // The pretend API says nothing about the account, as one from before the answer existed: waiting.
    assert.deepEqual(result, { ok: true, status: 200, account: "waiting" });
    assert.equal(sent.length, 1);
    const [call] = sent;
    assert.ok(call.url.endsWith("/website/enrolments"));
    assert.equal(call.body.password, PASSWORD);
    assert.equal(call.body.termsVersion, register.TERMS_VERSION);
    assert.equal(call.body.termsTextHash, terms.termsTextHash("hi"));
    assert.equal(call.body.consentWhatsApp, true);
    assert.equal(call.body.ref, "film-abc_1");
    assert.equal(call.body.lang, "hi");
    // The browser's own claim about `agree` is not forwarded as a field.
    assert.equal("agree" in call.body, false);
  });

  it("never lets the password reach a log line, an email or the answer", async () => {
    // Success, then a refusal, then a network failure: every path.
    for (const answer of [{ status: 200 }, { status: 400, code: "VALIDATION" }, "network" as const, "network" as const]) {
      answers.push(answer);
    }
    const ok = await enroll.processEnrollment(fresh());
    const refused = await enroll.processEnrollment(fresh());
    const down = await enroll.processEnrollment(fresh());
    for (const text of [JSON.stringify(ok), JSON.stringify(refused), JSON.stringify(down), printed.join("\n")]) {
      assert.equal(text.includes(PASSWORD), false);
    }
    // Only the request to the API carries it.
    assert.ok(sent.every((s) => s.body.password === PASSWORD));
  });

  it("tells the visitor so when the API is down, and still emails the team, marked", async () => {
    answers.push("network", "network");
    const result = await enroll.processEnrollment(fresh());
    assert.deepEqual(result, {
      ok: false,
      status: 502,
      error: "We could not complete your registration. Please try again, or call us.",
    });
    const team = printed.filter((l) => l.includes("[mailer:dev]"));
    assert.equal(team.length, 1, "one email, to the team, and no welcome");
    assert.ok(team[0].includes("[NOT REGISTERED — call them]"));
  });

  it("tries once more after a try that got no answer, and with the same submission id", async () => {
    answers.push("network", { status: 200 });
    const result = await enroll.processEnrollment(fresh());
    assert.equal(result.ok, true);
    assert.equal(sent.length, 2);
    assert.equal(sent[0].body.submissionId, sent[1].body.submissionId);
  });

  it("does not try again after the API answered no", async () => {
    answers.push({ status: 400, code: "VALIDATION" });
    const result = await enroll.processEnrollment(fresh());
    assert.equal(result.ok, false);
    assert.equal(sent.length, 1);
  });

  it("passes the API's own 'too many' on as a 429, which the form words differently", async () => {
    answers.push({ status: 429, code: "RATE_LIMITED" });
    const result = await enroll.processEnrollment(fresh());
    assert.equal(result.ok, false);
    assert.equal(result.status, 429);
    assert.equal(sent.length, 1);
    assert.ok(printed.some((l) => l.includes("[NOT REGISTERED — call them]")));
  });

  it("hands the API the browser's signature, for the kind of device, and leaves it out of the answer", async () => {
    const ua = "Mozilla/5.0 (Linux; Android 13; SM-A145F; wv) AppleWebKit/537.36 Version/4.0 Chrome/130.0 Mobile Safari/537.36";
    const result = await enroll.processEnrollment(fresh(), { userAgent: ua });
    assert.equal(sent[0].body.userAgent, ua);
    assert.equal(JSON.stringify(result).includes("Mozilla"), false);
    // None given (the dev server, an old caller): nothing is sent for it.
    sent = [];
    await enroll.processEnrollment(fresh());
    assert.equal(sent[0].body.userAgent, undefined);
  });

  it("passes on where the dealer stands: ready, an existing account, and waiting for anything else", async () => {
    answers.push({ status: 200, account: "ready" }, { status: 201, account: "existing" }, { status: 200, account: "approved?" });
    assert.deepEqual(await enroll.processEnrollment(fresh()), { ok: true, status: 200, account: "ready" });
    assert.deepEqual(await enroll.processEnrollment(fresh()), { ok: true, status: 200, account: "existing" });
    assert.deepEqual(await enroll.processEnrollment(fresh()), { ok: true, status: 200, account: "waiting" });
  });

  it("only confirms current app registration when an account is usable", async () => {
    answers.push({ status: 201, account: "waiting" }, { status: 201, account: "ready" });
    const input = { source: "app", consentWhatsApp: true } as const;
    const waiting = await enroll.processEnrollment(fresh(input));
    assert.equal(waiting.status, 502);
    assert.equal(waiting.ok, false);
    assert.equal(printed.filter((line) => line.includes("[mailer:dev]")).length, 1);
    assert.deepEqual(await enroll.processEnrollment(fresh(input)), { ok: true, status: 200, account: "ready" });
  });

  it("words the emails by it: a ready account's welcome links the app, and the team is told there is nothing to approve", () => {
    const data = { ...form, lang: "en" as const } as unknown as Parameters<Templates["welcomeEmail"]>[0];
    const ready = templates.welcomeEmail(data, "ready").text;
    assert.match(ready, /Your Dealer Kavach account is ready/);
    assert.match(ready, /play\.google\.com\/store\/apps\/details\?id=in\.mdgservices\.dealerkavach/);
    assert.doesNotMatch(ready, /when your account is ready/);
    const waiting = templates.welcomeEmail(data).text;
    assert.match(waiting, /You will get a message on WhatsApp when your account is ready/);
    assert.doesNotMatch(waiting, /play\.google\.com/);
    assert.match(templates.welcomeEmail(data, "existing").text, /already has a Dealer Kavach account/);
    const meta = { submittedAt: new Date().toISOString(), handOff: "ok" as const, hasPassword: true };
    assert.match(templates.enrollmentNotificationEmail(data, { ...meta, account: "ready" }).text, /Nothing to approve/);
    assert.match(templates.enrollmentNotificationEmail(data, meta).text, /Waiting for someone to approve it/);
    // A registration that was not saved has no account to speak of.
    assert.doesNotMatch(templates.enrollmentNotificationEmail(data, { ...meta, handOff: "failed" }).text, /Account:/);
  });

  it("sends the welcome to the dealer only when the registration was saved", async () => {
    await enroll.processEnrollment(fresh());
    const saved = printed.filter((l) => l.includes("[mailer:dev]"));
    assert.equal(saved.length, 2, "the team's and the welcome");
    assert.ok(saved.some((l) => l.includes("to:      ramesh@example.com")));
  });

  it("still registers a form from before the password existed (an older app)", async () => {
    const { password: _omitted, consentWhatsApp: _c, lang: _l, ...old } = fresh({ source: "app" });
    void _omitted;
    void _c;
    void _l;
    const result = await enroll.processEnrollment(old);
    assert.equal(result.ok, true);
    assert.equal("password" in sent[0].body && sent[0].body.password !== undefined, false);
    // No language given: recorded against the English text, which is the binding one.
    assert.equal(sent[0].body.termsTextHash, terms.termsTextHash("en"));
  });

  it("refuses a password that is there but too short, and says nothing about its value", async () => {
    const result = await enroll.processEnrollment(fresh({ password: "short" }));
    assert.equal(result.ok, false);
    assert.equal(result.status, 400);
    assert.equal(sent.length, 0);
    assert.equal(JSON.stringify(result).includes("short\""), false);
  });

  it("drops a malformed ref instead of refusing the registration", async () => {
    const result = await enroll.processEnrollment(fresh({ ref: "not a code!!" }));
    assert.equal(result.ok, true);
    assert.equal(sent[0].body.ref, undefined);
  });
});

describe("Kavach Shuruaat's sign-up (kind: planner)", () => {
  const planner = (over: Record<string, unknown> = {}) => ({
    kind: "planner",
    name: "Suresh Yadav",
    mobile: `97654${String(10000 + (counter += 1)).slice(-5)}`,
    email: "suresh@example.com",
    password: PASSWORD,
    stateCode: "06",
    district: "Rewari",
    oilCompany: "undecided",
    stage: "exploring",
    agree: true,
    source: "app",
    submissionId: "plan-0001-abcdef",
    consentWhatsApp: true,
    lang: "hl",
    ...over,
  });

  it("hands the API the planner's fields, its own Terms record and the app's language, with no SAP code", async () => {
    answers.push({ status: 200, account: "ready" });
    const result = await enroll.processEnrollment(planner());
    assert.deepEqual(result, { ok: true, status: 200, account: "ready" });
    const [call] = sent;
    assert.ok(call.url.endsWith("/website/enrolments"));
    assert.equal(call.body.kind, "planner");
    assert.equal(call.body.stateCode, "06");
    assert.equal(call.body.district, "Rewari");
    assert.equal(call.body.oilCompany, "undecided");
    assert.equal(call.body.stage, "exploring");
    assert.equal(call.body.lang, "hl");
    assert.equal(call.body.password, PASSWORD);
    assert.equal(call.body.termsVersion, register.TERMS_VERSION);
    // Hinglish reads Latin letters: the English clauses, as the API's baseLangOf says
    assert.equal(call.body.termsTextHash, terms.termsTextHash("en", "planner"));
    for (const field of ["sapCode", "siteType", "pumpName", "agree"]) assert.equal(field in call.body, false, field);
  });

  it("passes on the page that sent them, tidied, and leaves the Terms record alone", async () => {
    await enroll.processEnrollment(planner({ from: " Pump:Dealership-Documents " }));
    assert.equal(sent[0].body.from, "pump:dealership-documents");
    assert.equal(sent[0].body.termsTextHash, terms.termsTextHash("en", "planner"));
  });

  it("drops a tag that is not the safe shape, and still signs them up", async () => {
    for (const from of ["pump/../x", "<b>", "x".repeat(81), 7]) {
      sent.length = 0;
      const result = await enroll.processEnrollment(planner({ from }));
      assert.equal(result.ok, true, JSON.stringify(from));
      assert.equal(sent[0].body.from, undefined, JSON.stringify(from));
    }
  });

  it("records a Hindi app's tick against the Hindi clauses", async () => {
    await enroll.processEnrollment(planner({ lang: "hi" }));
    assert.equal(sent[0].body.termsTextHash, terms.termsTextHash("hi", "planner"));
  });

  it("refuses a planner form without a state, a password or the tick, and sends nothing", async () => {
    for (const bad of [{ stateCode: "" }, { stateCode: "Haryana" }, { password: undefined }, { agree: false }, { oilCompany: "shell" }, { lang: undefined }]) {
      const result = await enroll.processEnrollment(planner(bad));
      assert.equal(result.ok, false, JSON.stringify(bad));
      assert.equal(result.status, 400);
    }
    assert.equal(sent.length, 0);
  });

  it("mails the team a Kavach Shuruaat sign-up, and the person a welcome, never the password", async () => {
    answers.push({ status: 200, account: "ready" });
    await enroll.processEnrollment(planner({ lang: "en" }));
    const mails = printed.filter((l) => l.includes("[mailer:dev]"));
    assert.equal(mails.length, 2);
    assert.ok(mails.some((l) => l.includes("Kavach Shuruaat sign-up")));
    assert.ok(mails.some((l) => l.includes("to:      suresh@example.com")));
    assert.equal(printed.join("\n").includes(PASSWORD), false);
  });

  it("tells the person when the API is down, and marks the team's mail", async () => {
    answers.push("network", "network");
    const result = await enroll.processEnrollment(planner());
    assert.equal(result.ok, false);
    assert.equal(result.status, 502);
    assert.ok(printed.some((l) => l.includes("[NOT SIGNED UP — call them]")));
  });

  it("still reads a form with no kind as an outlet's", async () => {
    const result = await enroll.processEnrollment(fresh());
    assert.equal(result.ok, true);
    assert.equal(sent[0].body.sapCode, "41001234");
    assert.equal(sent[0].body.kind, undefined);
  });
});

describe("the Start services link (/start)", () => {
  const ANDROID = "Mozilla/5.0 (Linux; Android 13; SM-A145F) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36";
  const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148";
  const tap = async (agent: string, query = "") => {
    const { GET } = await import("../app/start/route.ts");
    return GET(new Request(`https://mdgservices.in/start${query}`, { headers: { "user-agent": agent } }));
  };

  it("sends an Android phone to the app on Google Play, tagged as an invite tap", async () => {
    const res = await tap(ANDROID, "?lang=hi");
    assert.equal(res.status, 302);
    const to = new URL(res.headers.get("location") ?? "");
    assert.equal(to.origin + to.pathname, "https://play.google.com/store/apps/details");
    assert.equal(to.searchParams.get("id"), "in.mdgservices.dealerkavach");
    assert.match(to.searchParams.get("referrer") ?? "", /utm_source=whatsapp/);
  });

  it("sends an iPhone to the app on the App Store", async () => {
    const res = await tap(IPHONE, "?lang=hi");
    assert.equal(res.status, 302);
    assert.equal(res.headers.get("location"), "https://apps.apple.com/in/app/dealer-kavach/id6828100923");
    assert.equal(res.headers.get("cache-control"), "private, no-store");
  });

  it("tags Kavach Shuruaat's Android link with its own campaign", async () => {
    const res = await tap(ANDROID, "?for=new-pump&lang=hi");
    const to = new URL(res.headers.get("location") ?? "");
    assert.equal(to.searchParams.get("id"), "in.mdgservices.dealerkavach");
    assert.match(to.searchParams.get("referrer") ?? "", /utm_campaign=new_pump/);
  });

  it("sends a computer that came for Kavach Shuruaat back to its page, the language kept", async () => {
    const res = await tap("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0", "?for=new-pump&lang=hi");
    assert.equal(res.headers.get("location"), "https://mdgservices.in/new-pump?lang=hi");
    const bare = await tap("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0", "?for=new-pump");
    assert.equal(bare.headers.get("location"), "https://mdgservices.in/new-pump");
  });

  it("sends a computer to the register page, which shows both store buttons and no form", async () => {
    const res = await tap("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0", "?lang=hi");
    assert.equal(res.status, 302);
    assert.equal(res.headers.get("location"), "https://mdgservices.in/register?lang=hi");
    assert.equal(res.headers.get("cache-control"), "private, no-store");
  });
});
