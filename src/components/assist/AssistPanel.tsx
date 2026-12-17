import Image from "next/image";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "../../lib/useReducedMotion";
import Icon from "../Icon";
import CallSurface from "./CallSurface";
import GrievanceForm, {
  GrievanceNumber,
  type GrievanceGiven,
  type GrievanceStart,
} from "./GrievanceForm";
import LeadForm, { type LeadValues } from "./LeadForm";
import { assistDict, type AssistDict } from "./dict";
import { useVoiceNote } from "./useVoiceNote";
import VoiceNote from "./VoiceNote";
import { useAssistCall } from "./useAssistCall";
import { useTypedPlaceholder } from "./useTypedPlaceholder";
import { useLiveTranscript } from "./useLiveTranscript";
import { playPop } from "./pop";
import { micSupported, type MicFailure } from "./mic";
import { ASSIST_BOT_SRC } from "./assets";
import StoreButtons from "../StoreButtons";
import { funnelHref } from "../../lib/funnel";
import { requestAssistCall } from "../../lib/assistCall";
import {
  AssistError,
  endSession,
  escalate as requestCallback,
  getConfig,
  sendMessage,
  sendVoice,
  submitLead,
} from "../../lib/assistApi";
import { LANGUAGES, LANG_LABEL } from "../../i18n/lang";
import { useLang } from "../../i18n/client";
import type { GrievanceCategory } from "../../data/content";
import {
  ASSIST_BASE_LANGS,
  type AssistAppPromo,
  type AssistGrievanceResult,
  type AssistLang,
  type AssistLeadField,
  type AssistPublicConfig,
  type AssistTurnResult,
} from "../../types/assist";

/**
 * The assistant panel.
 *
 * Everything in this file sits behind a `React.lazy` boundary, so a visitor
 * who never taps the button downloads none of it. That is the whole point on
 * a 2G connection. `socket.io-client` sits behind a second boundary inside
 * `useAssistCall`, so even opening the panel does not pay for the call.
 *
 * Typing and a voice note are one conversation and share the list. A live
 * call is not: it takes the whole panel and prints nothing. A dealer on a call
 * is talking, not reading, and a transcript running under their chin turns a
 * phone call into a chat window with a microphone on it. Every word is still
 * written down on the server, where the team reads it, so the record is
 * exactly as complete as it was before.
 */

type Msg = {
  id: number;
  role: "visitor" | "assistant";
  text: string;
  lang?: AssistLang;
  /** Visitor messages we transcribed rather than read. */
  transcribed?: boolean;
  audioUrl?: string;
  /** Length of the spoken reply, as the server measured it. Shown before playback starts. */
  audioMs?: number;
  /**
   * Set on a reply to somebody who was complaining about MDG itself: what the
   * assistant took it to be about, and the visitor's own words, which the form
   * opens with. The card under the reply is drawn from this.
   */
  offer?: { category: GrievanceCategory; said: string };
  /** Set on the confirmation of a registered grievance: the number the card shows. */
  filed?: string;
  /** Set on a reply that sends the visitor to the Dealer Kavach app: the store buttons go under it. */
  appPromo?: AssistAppPromo;
};

const CHAR_LIMIT = 600;
/** The character count appears only once it starts to matter. */
const CHARS_WARN_AT = 80;
const DEFAULT_VOICE_MS = 45_000;

let nextId = 1;

export default function AssistPanel({
  onClose,
  takeFocus,
  autoCall = false,
}: {
  onClose: () => void;
  /**
   * The panel was opened by a "call us" control on the page rather than by
   * the launcher, so it should start dialling by itself. The site offers the
   * call in place of a phone number, and somebody who tapped a handset does
   * not want to arrive at a chat box and hunt for a second button.
   */
  autoCall?: boolean;
  /**
   * False when the panel opened itself rather than being asked for. An
   * uninvited dialog must not take the keyboard away from whatever somebody
   * was reading, and must not tell a screen reader the rest of the page has
   * gone away, so both of those hang off this.
   */
  takeFocus: boolean;
}) {
  const site = useLang();
  const reduced = useReducedMotion() ?? false;

  const [selectedLang, setLang] = useState<AssistLang>(site.lang);
  const [config, setConfig] = useState<AssistPublicConfig | null>(null);
  const availableLangs: readonly AssistLang[] = config?.langs ?? ASSIST_BASE_LANGS;
  const pageOption = site.lang !== "en" && availableLangs.includes(site.lang) ? site.lang : "hi";
  const languageOptions: AssistLang[] = ["en", pageOption];
  const enabledOptions = languageOptions.filter((code) => availableLangs.includes(code));
  const lang = enabledOptions.includes(selectedLang) ? selectedLang : "en";
  const voiceLangs: readonly AssistLang[] = config?.voiceLangs ?? ASSIST_BASE_LANGS;
  const voiceEnabled = voiceLangs.includes(lang);
  const callLanguageEnabled = (config?.callLangs ?? voiceLangs).includes(lang);
  const mayTranslate = availableLangs.some((code) => !voiceLangs.includes(code));
  const d = assistDict(lang);

  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** Set once a failure means the assistant itself cannot serve this visitor. */
  const [apiDown, setApiDown] = useState(false);
  /**
   * Set once nothing here can help any more: the API is unreachable, it
   * refused outright, or every live line is taken. This is the ONLY thing
   * that puts the toll-free number on screen, and even then it sits under the
   * callback offer. The assistant exists to take calls off that number.
   */
  const [stuck, setStuck] = useState(false);
  /** A guard answered instead of the knowledge base, so a person is offered. */
  const [offerCallback, setOfferCallback] = useState(false);
  const [micNotice, setMicNotice] = useState<MicFailure | null>(null);
  const [lead, setLead] = useState<{ escalate: boolean; focus?: AssistLeadField } | null>(null);
  const [leadDone, setLeadDone] = useState<"lead" | "callback" | null>(null);
  /**
   * The grievance form, while it is open, and what it opened with. It takes the
   * lead form's place rather than sitting beside it: two forms asking for a
   * name and a number at once is one too many.
   */
  const [grievance, setGrievance] = useState<GrievanceStart | null>(null);
  /**
   * The one reply that carries a "register this as a grievance?" card. A
   * complaint that runs over several turns is offered on the newest of them,
   * not on every one, and once the grievance is filed the offer is gone.
   */
  const [offerId, setOfferId] = useState<number | null>(null);
  /** Whatever the visitor has already told us, so no box is asked twice. */
  const known = useRef<{ name?: string; mobile?: string }>({});
  /**
   * The last thing the assistant said out loud, for the one caption line on
   * the call surface. It is not a transcript and it does not accumulate: it is
   * there for a forecourt where the speaker is hard to hear.
   */
  const [caption, setCaption] = useState<string | null>(null);
  const [callHandoff, setCallHandoff] = useState<{
    action: NonNullable<AssistTurnResult["callHandoff"]>;
    heard?: string;
  } | null>(null);
  /** True once the visitor has touched the composer. Stops the typed hint. */
  const [composerTouched, setComposerTouched] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const push = useCallback((msg: Omit<Msg, "id">): number => {
    const id = nextId++;
    setMessages((prev) => [...prev, { ...msg, id }]);
    return id;
  }, []);


  /* ── The live call ────────────────────────────────────────────────────── */

  const call = useAssistCall({
    lang,
    lostText: d.call.lostForGood,
    // Nothing a call says goes into the chat list. What was heard is not shown
    // back either: reading your own sentence off a screen mid-call is the
    // walkie-talkie feeling this change exists to remove.
    onHeard: () => undefined,
    onReply: (r) => {
      setCaption(r.text);
      if (r.callHandoff) setCallHandoff({ action: r.callHandoff, heard: r.heard });
    },
    // Asked and answered out loud. The form is for typing; putting it on
    // screen mid-call gives somebody a keyboard to fill in while they are
    // talking, which is exactly the wrong thing to hand them.
    onLeadAsk: (ask) => setCaption(ask.text),
    onRefused: (refusal) => {
      // A refused microphone gets the microphone card, which says more than
      // the call strip could. Busy lines and a block get the toll-free number
      // (the refusal card below carries it); the site takes no call-back requests.
      if (refusal.kind === "mic" && refusal.micFailure) setMicNotice(refusal.micFailure);
      if (refusal.kind === "capacity") setStuck(true);
    },
  });

  /* ── The sound of it opening ──────────────────────────────────────────── */

  useEffect(() => {
    // A gesture-less open cannot make a sound in most browsers, and that is
    // fine: `playPop` attempts it and swallows the refusal, so the automatic
    // desktop open is silent and the one somebody tapped for is not.
    playPop();
  }, []);

  /* ── What the assistant can offer, asked once, on open ────────────────── */

  useEffect(() => {
    let alive = true;
    getConfig()
      .then((c) => {
        if (alive) setConfig(c);
      })
      .catch(() => {
        // Not fatal, and not worth a message. Typing raises its own error if
        // the API is really gone, and there is no point telling somebody the
        // weather is bad before they have tried to go outside.
        if (alive) setConfig(null);
      });
    return () => {
      alive = false;
    };
  }, []);

  /* ── Escape, focus trap, and handing focus back ───────────────────────── */

  useEffect(() => {
    const el = panelRef.current;
    const opener = document.activeElement as HTMLElement | null;
    // A panel that opened itself leaves the keyboard where it was. Stealing
    // focus from somebody who is reading, or mid-way through the enrolment
    // form, would be the rudest possible greeting.
    if (takeFocus) el?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !el) return;
      const focusable = el.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === el)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (takeFocus) opener?.focus?.();
    };
  }, [onClose, takeFocus]);

  /* ── On a phone the panel is the screen, so the page behind it holds still ── */

  useEffect(() => {
    if (window.innerWidth >= 640) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, []);

  /* ── A closed tab is the end of the conversation ──────────────────────── */

  useEffect(() => {
    const onHide = () => endSession("visitor-left");
    window.addEventListener("pagehide", onHide);
    return () => window.removeEventListener("pagehide", onHide);
  }, []);

  /* ── Keep the newest message in view ──────────────────────────────────── */

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [messages, busy, lead, error, reduced]);

  /* ── Failures, each with its own sentence and its own way out ─────────── */

  const handleFailure = useCallback(
    (err: unknown) => {
      const code = err instanceof AssistError ? err.code : "UNKNOWN";
      switch (code) {
        case "RATE_LIMITED":
          setError(d.errors.rateLimited);
          return;
        case "TURN_LIMIT":
          setError(d.errors.turnLimit);
          return;
        case "CALL_CAPACITY":
          setError(d.errors.callCapacity);
          setStuck(true);
          return;
        case "PAYLOAD_TOO_LARGE":
          setError(d.errors.tooLarge);
          return;
        case "SESSION_EXPIRED":
          // The client already replaced the session and asked again, so this
          // is the second refusal. The assistant itself is up — it answered
          // with a sentence — so this must NOT set `apiDown`, which is what
          // used to turn one closed conversation into a dead panel.
          setError(d.errors.conversationEnded);
          return;
        case "ASSIST_DISABLED":
          setError(d.errors.disabled);
          setApiDown(true);
          setStuck(true);
          return;
        case "ASSIST_BLOCKED":
          // Nothing is said about a block. They simply get the callback form.
          setError(d.errors.blocked);
          setApiDown(true);
          setStuck(true);
          return;
        case "NETWORK":
          setError(d.errors.network);
          setApiDown(true);
          setStuck(true);
          return;
        default:
          setError(d.errors.generic);
          setApiDown(true);
          setStuck(true);
      }
    },
    [d],
  );

  const applyResult = useCallback(
    (res: AssistTurnResult, typed?: string) => {
      if (res.heard) push({ role: "visitor", text: res.heard, transcribed: true });
      const id = push({
        role: "assistant",
        text: res.text,
        lang: res.lang,
        audioUrl: res.audioUrl,
        audioMs: res.audioMs,
        // What they said is what the form opens with: the transcript for a
        // voice note, the typed words otherwise.
        offer: res.grievance
          ? { category: res.grievance.category, said: res.heard ?? typed ?? "" }
          : undefined,
        appPromo: res.appPromo,
      });
      if (res.grievance) setOfferId(id);
      if (res.asksFor) {
        setLeadDone(null);
        setLead({ escalate: false, focus: res.asksFor });
      }
      // A deflected answer is one a guard wrote, so the visitor is shown the
      // way to a person. Offered, not opened: nobody likes a form appearing
      // under them mid-sentence. Not on a reply that already offers a
      // grievance: that is the better way to a person for this visitor, and
      // two cards on one reply is a visitor who stops reading.
      // Nor on a reply that sends them to the app: its store buttons are the
      // answer, and a "let a person ring you" card beside them says the opposite.
      if (res.deflected && !res.grievance && !res.appPromo) setOfferCallback(true);
    },
    [push],
  );

  /* ── Typing ───────────────────────────────────────────────────────────── */

  const submitText = useCallback(async () => {
    const text = input.trim();
    if (!text || busy) return;
    if (text.length > CHAR_LIMIT) {
      setError(d.composer.tooLong);
      return;
    }
    setInput("");
    setError(null);
    push({ role: "visitor", text });
    setBusy(true);
    try {
      applyResult(await sendMessage(text, lang, mayTranslate), text);
    } catch (err) {
      handleFailure(err);
    } finally {
      setBusy(false);
    }
  }, [input, busy, lang, mayTranslate, d, push, applyResult, handleFailure]);

  /* ── Speaking ─────────────────────────────────────────────────────────── */

  const sendNote = useCallback(
    async (blob: Blob, ms: number) => {
      setError(null);
      setBusy(true);
      try {
        applyResult(await sendVoice(blob, ms, lang));
      } catch (err) {
        handleFailure(err);
      } finally {
        setBusy(false);
      }
    },
    [lang, applyResult, handleFailure],
  );

  /**
   * The visitor's words on screen while they speak. Decoration only: it never
   * becomes the question, and every failure inside it is silent. See
   * `useLiveTranscript`.
   */
  const live = useLiveTranscript({ enabled: voiceEnabled && config?.liveTranscript === true, lang });

  const voice = useVoiceNote({
    maxMs: config?.maxVoiceNoteMs ?? DEFAULT_VOICE_MS,
    // The recorder's own stream, so the caption reads the same microphone
    // rather than opening a second one.
    // Never awaited, and its failures are its own: a caption that cannot
    // start must not disturb a recording that already has.
    onStart: (stream) => {
      live.begin(stream).catch(() => undefined);
    },
    onDone: (blob, ms) => {
      live.reset();
      void sendNote(blob, ms);
    },
    onTooShort: () => {
      live.reset();
      setError(d.voice.tooShort);
    },
    onSilent: () => {
      live.reset();
      setError(d.voice.silent);
    },
    onFailure: (failure) => {
      live.reset();
      setMicNotice(failure);
    },
  });

  /* ── Lead capture and escalation ──────────────────────────────────────── */

  /**
   * The site's own callback mailer, which is a serverless function on this
   * same domain and has nothing to do with the assistant. It is what the
   * contact form on the page already uses, so it is up whenever the page is.
   */
  const mailCallback = useCallback(async (values: LeadValues & { mobile: string }) => {
    const res = await fetch("/api/callback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: values.name,
        phone: values.mobile,
        outlet: values.place,
        message: "Callback requested from the assistant.",
        // How long the page has been open; the server drops anything sent
        // faster than a person could. This form has no hidden box to send.
        elapsed: Math.round(performance.now()),
      }),
    });
    const body = (await res.json().catch(() => ({}))) as { ok?: boolean };
    if (!res.ok || !body.ok) throw new Error("callback request failed");
  }, []);

  /** Keep a name and a number the visitor has typed, so the next form starts with them. */
  const remember = useCallback((given: { name: string; mobile: string }) => {
    const name = given.name.trim();
    if (name !== "") known.current.name = name;
    if (given.mobile !== "") known.current.mobile = given.mobile;
  }, []);

  const handleLeadSubmit = useCallback(
    async (values: LeadValues & { mobile: string }) => {
      const wantsCall = lead?.escalate === true;
      remember(values);

      const done = (route: "lead" | "callback") => {
        setLead(null);
        setOfferCallback(false);
        setLeadDone(route);
      };

      // The assistant is already known to be unreachable, so do not make
      // somebody who has just typed their number wait for it to fail again.
      if (apiDown) {
        await mailCallback(values);
        done("callback");
        return;
      }

      try {
        const saved = await submitLead(
          {
            name: values.name || undefined,
            place: values.place || undefined,
            mobile: values.mobile || undefined,
            mobileConfirmed: wantsCall && values.mobile !== "" ? true : undefined,
          },
          lang,
        );
        const acknowledgment = wantsCall && values.mobile
          ? await requestCallback(
            {
              mobile: values.mobile,
              name: values.name || undefined,
              place: values.place || undefined,
            },
            lang,
          )
          : saved;
        done(wantsCall ? "callback" : "lead");
        if (acknowledgment.reply) {
          push({ role: "assistant", text: acknowledgment.reply, lang: acknowledgment.lang ?? lang });
        }
      } catch (err) {
        const code = err instanceof AssistError ? err.code : "UNKNOWN";
        // Going too fast is worth saying so about; the visitor can press
        // Send again in a moment and nothing has been lost.
        if (code === "RATE_LIMITED") throw err;
        // Anything else means the assistant cannot take this number. It is
        // still a number somebody is waiting by, so it goes to the team the
        // other way rather than being dropped with an apology. A duplicate
        // is a far smaller problem than a lost callback.
        if (!values.mobile) throw err;
        setApiDown(true);
        await mailCallback(values);
        done("callback");
      }
    },
    [apiDown, lead, lang, push, mailCallback, remember],
  );

  /* ── A complaint about us ─────────────────────────────────────────────── */

  /**
   * Open the grievance form. From the offer card it arrives with the category
   * and the visitor's own words; from the link in the welcome box it arrives
   * empty and the visitor says what it is. Already open, it is left alone: a
   * second tap must not wipe what somebody has half written.
   */
  const openGrievance = useCallback(
    (from?: { category: GrievanceCategory; message: string }) => {
      const start: GrievanceStart = {
        name: known.current.name ?? "",
        mobile: known.current.mobile ?? "",
        category: from?.category ?? "",
        message: from?.message ?? "",
      };
      setGrievance((open) => open ?? start);
    },
    [],
  );

  const handleGrievanceFiled = useCallback(
    (result: AssistGrievanceResult, given: GrievanceGiven) => {
      remember(given);
      // The button that was pressed is about to leave the page. Focus goes back
      // to the panel rather than to nowhere, so the keyboard is not stranded.
      panelRef.current?.focus({ preventScroll: true });
      setGrievance(null);
      setOfferId(null);
      // The server's own line, number and all. The card under it is the number
      // again, large; the line is there so the transcript says it too.
      push({
        role: "assistant",
        text: result.reply || d.grievance.filedFallback.replace("{ref}", result.ref),
        lang: result.lang,
        filed: result.ref,
      });
    },
    [remember, push, d],
  );

  /* ── Starting a call ──────────────────────────────────────────────────── */

  const micAvailable = micSupported();
  const canRecord = voiceEnabled && micAvailable;
  const callOffered = callLanguageEnabled && micAvailable && config?.callEnabled !== false;
  const linesBusyNow = callLanguageEnabled && config !== null && config.callEnabled && config.callSlotsFree <= 0;

  /**
   * Dial for a visitor who asked for a call from the page.
   *
   * It waits for `config`, because until that lands we do not know whether
   * calls are on at all, and it runs once — `dialledRef` rather than a
   * dependency list, so a re-render mid-connection cannot dial twice. If the
   * lines are full or calls are off, nothing is dialled and the panel simply
   * shows what it always shows: the busy line and the callback offer.
   */
  const dialledRef = useRef(false);
  useEffect(() => {
    if (!autoCall || dialledRef.current) return;
    if (config === null) return;
    dialledRef.current = true;
    if (!callOffered || linesBusyNow) return;
    // Nothing to clear first: this runs on the panel's first render, where the
    // error and the caption are still the empty values they started as.
    void call.connect();
  }, [autoCall, config, callOffered, linesBusyNow, call]);

  const linesBusy = linesBusyNow;

  const refusalText = useMemo(() => {
    if (!call.refusal) return null;
    switch (call.refusal.kind) {
      case "unauthorized":
        return d.call.refusedUnauthorized;
      case "blocked":
        return d.call.refusedBlocked;
      case "capacity":
        return d.call.refusedCapacityBody;
      case "disabled":
        return d.call.refusedDisabled;
      case "mic":
        return null; // the microphone card says more, and says it better
      default:
        return d.call.refusedGeneric;
    }
  }, [call.refusal, d]);

  /* ── The one line that says what is happening ─────────────────────────── */

  // The call surface carries its own live status, so this line is only ever
  // about the chat. Two `aria-live` regions saying different things at once is
  // a screen reader talking over itself.
  const status = busy
    ? d.chat.thinking
    : voice.state === "recording"
      ? d.voice.recording
      : voice.state === "opening"
        ? d.voice.preparing
        : d.chat.ready;

  const statusIsIdle = !busy && voice.state === "idle";
  /** The microphone is open, so the composer belongs to the caption. */
  const listening = voice.state === "recording";
  const charsLeft = CHAR_LIMIT - input.length;

  // The typed hint stops for good the moment the box is theirs, and never
  // starts for a reader who has asked for less movement.
  const typedHint = useTypedPlaceholder(d.composer.typedHint, composerTouched || reduced);

  return (
    <>
      {/* On a phone the panel covers the page, so the page behind it dims. */}
      <div className="fixed inset-0 z-[69] bg-navy-950/50 sm:hidden" onClick={onClose} aria-hidden />

      <div
        ref={panelRef}
        role="dialog"
        // Modal only when the visitor opened it. A panel that appeared by
        // itself must not hide the page from a screen reader.
        aria-modal={takeFocus}
        aria-labelledby="assist-title"
        tabIndex={-1}
        lang={lang}
        dir={LANGUAGES[lang].dir}
        className={
          "assist-enter fixed inset-0 z-[70] flex flex-col bg-white outline-none sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[38rem] sm:max-h-[calc(100vh_-_9rem)] sm:w-[23.5rem] sm:rounded-2xl sm:border sm:border-ink-hairline sm:shadow-lift" +
          (LANGUAGES[lang].indic ? " assist-indic" : "")
        }
      >
        {/* ── Header ── */}
        <div className="flex items-start justify-between gap-3 border-b border-ink-hairline px-4 py-3">
          {/* The same face as the launcher, so opening the panel reads as the
              button growing into a card rather than as a second thing. */}
          <Image
            src={ASSIST_BOT_SRC}
            alt=""
            unoptimized
            aria-hidden
            width={36}
            height={36}
            decoding="async"
            className="mt-0.5 h-9 w-9 shrink-0 select-none"
            draggable={false}
          />
          <div className="min-w-0 flex-1">
            <h2
              id="assist-title"
              className="font-display text-[17px] font-semibold leading-tight text-ink"
            >
              {d.panel.title}
            </h2>
            {voiceEnabled && (
              <p className="mt-0.5 text-[12.5px] leading-[1.45] text-ink-muted">
                {d.panel.subtitle}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {/* The call was opened in a language and the server answers in
                that one, so switching mid-call would promise something that
                does not happen. It comes back when the call ends. */}
            {!call.active && enabledOptions.length > 1 && (
              <div
                role="group"
                aria-label={d.panel.langAria}
                className="inline-flex items-center rounded-full border border-ink-hairline bg-white p-[3px]"
              >
                {enabledOptions.map((code) => (
                  <button
                    key={code}
                    type="button"
                    lang={code}
                    dir={LANGUAGES[code].dir}
                    aria-pressed={lang === code}
                    disabled={voice.state !== "idle"}
                    onClick={() => setLang(code)}
                    className={
                      "rounded-full px-2.5 py-1 text-[12px] font-semibold leading-[1.5] transition-colors duration-200 " +
                      (lang === code ? "bg-navy-700 text-white" : "text-ink-muted")
                    }
                  >
                    {code === "en" ? "EN" : LANG_LABEL[code]}
                  </button>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={d.panel.close}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink-hairline text-ink-soft transition-colors duration-200 hover:border-navy-300 hover:text-ink"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6 6l12 12M6 18L18 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {call.active ? (
          /* A call takes the whole panel and prints nothing. The record of it
             lives on the server, where the team reads it. */
          <CallSurface
            d={d}
            phase={call.phase}
            elapsedMs={call.elapsedMs}
            remainingMs={call.remainingMs}
            /* The moment they start talking, what was last said to them is
               stale. Taking it away is what makes this read as a line rather
               than as a screen. */
            caption={call.talking ? null : caption}
            noticeText={call.notice ? (
              call.notice.text ||
              (call.notice.kind === "time-warning" ? d.call.remaining.replace("{time}", "2:00")
                : call.notice.kind === "abuse-warning" ? d.errors.blocked
                : d.voice.silent)
            ) : null}
            handoff={callHandoff ? {
              label: callHandoff.action.kind === "grievance" ? d.grievance.offerAction : d.lead.open,
              open: () => {
                call.hangUp("visitor-left");
                if (callHandoff.action.kind === "grievance") {
                  openGrievance({ category: callHandoff.action.category, message: callHandoff.heard ?? "" });
                } else {
                  setLeadDone(null);
                  setLead({ escalate: true });
                }
                setCallHandoff(null);
              },
            } : undefined}
            grievanceRefs={call.grievanceRefs}
            talking={call.talking}
            muted={call.muted}
            holdMode={call.holdMode}
            lost={call.lost}
            reduced={reduced}
            onTalkDown={call.talkPress}
            onTalkUp={call.talkRelease}
            onToggleMute={call.toggleMute}
            onHoldMode={call.setHoldMode}
            onEnd={() => call.hangUp("visitor-left")}
          />
        ) : (
          <>
            {/* ── Conversation ── */}
            <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
              <div className="rounded-2xl bg-paper-warm p-3.5">
                <p className="text-[14px] leading-[1.65] text-ink-soft">{d.panel.greeting}</p>
                {voiceEnabled && (
                  <p className="mt-2 text-[12.5px] leading-[1.5] text-ink-muted">{d.panel.hint}</p>
                )}
                {/* For the visitor who came to complain and said nothing the
                    assistant could catch. Opens the same form, with nothing
                    chosen. */}
                <p className="mt-1.5 text-[12.5px] leading-[1.5] text-ink-muted">
                  {d.grievance.linkLead}{" "}
                  <button
                    type="button"
                    onClick={() => openGrievance()}
                    aria-label={d.grievance.linkAria}
                    className="inline-block py-1 font-semibold text-navy-700 underline decoration-navy-300 underline-offset-4"
                  >
                    {d.grievance.linkAction}
                  </button>
                </p>
              </div>

              <div role="log" className="mt-3 flex flex-col gap-3">
                {messages.map((m) =>
                  m.role === "visitor" ? (
                    <div key={m.id} className="max-w-[85%] self-end">
                      {m.transcribed && (
                        <p className="mb-1 text-end font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          {d.chat.heard}
                        </p>
                      )}
                      <p dir="auto" className="rounded-2xl rounded-ee-md bg-navy-700 px-3.5 py-2.5 text-[14.5px] leading-[1.6] text-white">
                        {m.text}
                      </p>
                      {m.transcribed && (
                        <p className="mt-1 text-end text-[11.5px] leading-[1.45] text-ink-muted">
                          {d.chat.heardNote}
                        </p>
                      )}
                    </div>
                  ) : (
                    <Fragment key={m.id}>
                      <div className="max-w-[90%] self-start">
                        <p
                          lang={m.lang}
                          dir={m.lang ? LANGUAGES[m.lang].dir : "auto"}
                          className="rounded-2xl rounded-es-md border border-ink-hairline bg-white px-3.5 py-2.5 text-[14.5px] leading-[1.65] text-ink"
                        >
                          {m.text}
                        </p>
                        {voiceEnabled && m.audioUrl && <VoiceNote src={m.audioUrl} d={d} knownMs={m.audioMs} />}
                      </div>

                      {/* The visitor sounded like they were complaining about us.
                          Offered, not opened, like the callback card. It steps
                          aside while the form is open and comes back if the form
                          is closed without sending. */}
                      {m.offer && m.id === offerId && !grievance && (
                        <GrievanceOfferCard d={d} offer={m.offer} onOpen={openGrievance} />
                      )}

                      {/* The answer is in the app (New Pump Guide, or Dealer Kavach
                          itself): the two store buttons, under this reply only,
                          stacked because the panel is narrow at every width. */}
                      {m.appPromo && <AppPromoCard d={d} promo={m.appPromo} lang={lang} />}

                      {/* The number, set large, and it stays in the conversation. */}
                      {m.filed && <GrievanceNumber d={d} refs={[m.filed]} />}
                    </Fragment>
                  ),
                )}

                {busy && (
                  <p className="self-start rounded-2xl rounded-es-md border border-ink-hairline bg-white px-3.5 py-2.5 text-[14px] text-ink-muted">
                    {d.chat.thinking}
                  </p>
                )}
              </div>

              {/* Microphone trouble. Never a file picker, never the camera. */}
              {voiceEnabled && micNotice && (
                <div role="alert" className="mt-3 rounded-2xl border border-gold-300 bg-gold-50 p-3.5">
                  <p className="font-display text-[15px] font-semibold text-ink">
                    {micNotice === "denied"
                      ? d.mic.deniedTitle
                      : micNotice === "missing"
                        ? d.mic.missingTitle
                        : micNotice === "busy"
                          ? d.mic.busyTitle
                          : d.mic.unsupportedTitle}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-soft">
                    {micNotice === "denied"
                      ? d.mic.deniedBody
                      : micNotice === "missing"
                        ? d.mic.missingBody
                        : micNotice === "busy"
                          ? d.mic.busyBody
                          : d.mic.unsupportedBody}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMicNotice(null);
                        inputRef.current?.focus();
                      }}
                      className="rounded-full bg-navy-700 px-4 py-2 text-[13px] font-semibold text-white"
                    >
                      {d.mic.typeInstead}
                    </button>
                  </div>
                </div>
              )}

              {/* A refused call. Capacity gets the callback form under it. */}
              {refusalText && !call.active && (
                <div
                  role="alert"
                  className="mt-3 rounded-2xl border border-ink-hairline bg-paper-warm p-3.5"
                >
                  {call.refusal?.kind === "capacity" && (
                    <p className="font-display text-[15px] font-semibold text-ink">
                      {d.call.refusedCapacity}
                    </p>
                  )}
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-ink-soft">{refusalText}</p>
                  {/* Nothing else to offer here. Every line being taken is
                      precisely the case the call cannot help with, and the
                      callback form above is already the answer. */}
                </div>
              )}

              {/* How the call ended, in plain words. */}
              {call.ended && (
                <div className="mt-3 rounded-2xl border border-ink-hairline bg-paper-warm p-3.5">
                  <p className="font-display text-[15px] font-semibold text-ink">{d.call.endedTitle}</p>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-ink-soft">
                    {call.ended.text || reasonText(d, call.ended.reason)}
                  </p>
                  {/* A grievance registered on the call. The line the visitor
                      heard is gone the moment it was said; this is not. */}
                  {call.grievanceRefs.length > 0 && (
                    <GrievanceNumber d={d} refs={call.grievanceRefs} tone="inline" />
                  )}
                </div>
              )}

              {/* The card above goes when its button is pressed; a grievance
                  number must not go with it. */}
              {!call.ended && call.grievanceRefs.length > 0 && (
                <div className="mt-3">
                  <GrievanceNumber d={d} refs={call.grievanceRefs} />
                </div>
              )}

              {/* Anything that went wrong, and the number that still works. */}
              {error && (
                <div role="alert" className="mt-3 rounded-2xl border border-gold-300 bg-gold-50 p-3.5">
                  <p className="text-[13.5px] leading-[1.6] text-ink-soft">{error}</p>
                  {/* the way out is the toll-free number: the site takes no call-back requests */}
                  {stuck && voiceEnabled && <CallNow d={d} />}
                </div>
              )}

              {/* A guard answered, so a person is offered. */}
              {offerCallback && !lead && !leadDone && (
                <div className="mt-3 rounded-2xl border border-ink-hairline bg-paper-warm p-3.5">
                  <p className="font-display text-[15px] font-semibold text-ink">{d.fallback.title}</p>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-ink-soft">{d.fallback.body}</p>
                  {voiceEnabled ? <CallNow d={d} /> : (
                    <button
                      type="button"
                      onClick={() => setLead({ escalate: true })}
                      aria-label={d.lead.openAria}
                      className="mt-2 rounded-full bg-navy-700 px-4 py-2 text-[13px] font-semibold text-white"
                    >
                      {d.lead.open}
                    </button>
                  )}
                </div>
              )}

              {/* A complaint about us. In the lead form's place while it is open;
                  the lead form is still there, behind it, when this closes. */}
              {grievance && (
                <div className="mt-3">
                  <GrievanceForm
                    d={d}
                    lang={lang}
                    initial={grievance}
                    onFiled={handleGrievanceFiled}
                    onCancel={() => {
                      panelRef.current?.focus({ preventScroll: true });
                      setGrievance(null);
                    }}
                  />
                </div>
              )}

              {/* Name, place, mobile. */}
              {lead && !leadDone && !grievance && (
                <div className="mt-3">
                  <LeadForm
                    d={d}
                    escalate={lead.escalate}
                    focusField={lead.focus}
                    onSubmit={handleLeadSubmit}
                    onCancel={() => setLead(null)}
                  />
                </div>
              )}

              {leadDone && (
                <div role="status" className="mt-3 rounded-2xl border border-ok/30 bg-ok-tint p-3.5">
                  <p className="font-display text-[15px] font-semibold text-ink">{d.lead.savedTitle}</p>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-ink-soft">
                    {leadDone === "callback" ? d.lead.savedBody : d.lead.savedBodyLead}
                  </p>
                </div>
              )}
            </div>

            {/* ── What is happening. Read aloud, and shown when it is not "ready". ── */}
            <p
              aria-live="polite"
              className={
                statusIsIdle
                  ? "sr-only"
                  : "border-t border-ink-hairline px-4 py-1.5 text-[11.5px] text-ink-muted"
              }
            >
              {status}
            </p>

            {/* ── Controls ── */}
            <div className="border-t border-ink-hairline bg-white px-4 py-3">
              <div className="flex items-end gap-2">
                {canRecord && (
                  <button
                    type="button"
                    aria-label={voice.state === "recording" ? d.voice.stopAria : d.voice.tapAria}
                    aria-pressed={voice.state === "recording"}
                    disabled={busy}
                    onClick={() => voice.toggle()}
                    /* Android Chrome ignores `-webkit-touch-callout`, so the
                       long-press menu is only stopped at the event. A slow tap
                       still reads as a long press there. */
                    onContextMenu={(e) => e.preventDefault()}
                    className={
                      "grid h-11 w-11 shrink-0 touch-manipulation select-none place-items-center rounded-full border transition-colors duration-200 " +
                      (voice.state === "recording"
                        ? "border-gold-400 bg-gold-400 text-navy-950"
                        : "border-ink-hairline bg-white text-navy-700")
                    }
                  >
                    <MicGlyph />
                  </button>
                )}

                {/* While the microphone is open this box stops being a place
                    to type and becomes the place the words appear. It is read
                    only for those few seconds: a half-typed sentence and a
                    half-spoken one competing for one box helps nobody. */}
                <textarea
                  ref={inputRef}
                  dir="auto"
                  value={listening ? live.text : input}
                  rows={1}
                  maxLength={CHAR_LIMIT}
                  disabled={busy}
                  readOnly={listening}
                  aria-live={listening ? "polite" : undefined}
                  /* The label is what a screen reader announces, so the moving
                     placeholder never reaches one. */
                  aria-label={d.composer.aria}
                  placeholder={
                    listening
                      ? d.voice.listening
                      : composerTouched
                        ? d.composer.placeholder
                        : typedHint
                  }
                  onFocus={() => setComposerTouched(true)}
                  onChange={(e) => {
                    setComposerTouched(true);
                    setInput(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void submitText();
                    }
                  }}
                  className={
                    "max-h-24 min-w-0 flex-1 resize-none rounded-2xl border px-3.5 py-2.5 text-[16px] leading-[1.5] outline-none transition-colors duration-200 placeholder:text-ink-faint focus:border-navy-500 focus:bg-white " +
                    (listening
                      ? "border-gold-400 bg-gold-50 text-ink-soft"
                      : "border-ink-hairline bg-paper-warm text-ink")
                  }
                />

                <button
                  type="button"
                  onClick={() => void submitText()}
                  disabled={busy || input.trim() === ""}
                  aria-label={d.composer.sendAria}
                  className={
                    "grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors duration-200 " +
                    (input.trim() === "" || busy
                      ? "bg-ink-hairline text-ink-faint"
                      : "bg-navy-700 text-white")
                  }
                >
                  <span className="rtl:-scale-x-100"><Icon name="arrow" size={17} /></span>
                </button>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                {voice.state === "recording" ? (
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-gold-600">
                    <span
                      aria-hidden
                      className="h-2 w-2 rounded-full bg-gold-500"
                      style={
                        reduced ? undefined : { animation: "assist-pulse 1.4s ease-in-out infinite" }
                      }
                    />
                    <span className="num">
                      {d.voice.secondsLeft.replace("{n}", String(voice.secondsLeft))}
                    </span>
                  </span>
                ) : (
                  canRecord && <span className="text-[12px] text-ink-muted">{d.voice.tap}</span>
                )}

                {callOffered && !linesBusy && (
                  <button
                    type="button"
                    /* Straight through. The recording notice is spoken by the
                       assistant the moment the line is up, and the chip on the
                       call says it in writing for the whole of it. A box to tap
                       through said the same thing and lost half the callers. */
                    onClick={() => {
                      setError(null);
                      setCaption(null);
                      setCallHandoff(null);
                      void call.connect();
                    }}
                    aria-label={d.call.startAria}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-navy-700"
                  >
                    <WaveGlyph /> {d.call.start}
                  </button>
                )}
                {linesBusy && (
                  <span className="text-[12px] text-ink-muted">{d.call.refusedCapacity}</span>
                )}

                {charsLeft < CHARS_WARN_AT && (
                  <span className="num ms-auto text-[12px] text-ink-muted">
                    {d.composer.charsLeft.replace("{n}", String(charsLeft))}
                  </span>
                )}
              </div>
              {/* The home-bar strip on a modern phone, so the send button is
                  never half under it. */}
              <div className="safe-bottom" aria-hidden />
            </div>
          </>
        )}
      </div>
    </>
  );
}

/**
 * Under a reply that sends the visitor to the Dealer Kavach app: one line on
 * what to choose there, and the two store buttons, tagged so the stores' install
 * figures show the assistant's installs (`new_pump` or `dealer`). For Kavach
 * Shuruaat both buttons go through the funnel link with source `chat` (ADR 0059
 * §2), so the app opens straight on its sign-up and the admin report counts the chat.
 */
function AppPromoCard({ d, promo, lang }: { d: AssistDict; promo: AssistAppPromo; lang: AssistLang }) {
  return (
    <div className="max-w-[90%] self-start rounded-2xl border border-ink-hairline bg-paper-warm p-3.5">
      <p className="text-[13.5px] leading-[1.6] text-ink">{promo === "new_pump" ? d.appPromo.newPump : d.appPromo.dealer}</p>
      <StoreButtons
        from={promo}
        funnel={promo === "new_pump" ? funnelHref("chat", lang) : undefined}
        appStoreAria={d.appPromo.appStoreAria}
        playAria={d.appPromo.playAria}
        stack
        className="mt-3"
      />
    </div>
  );
}

/**
 * "Register this as a grievance?", under the reply to somebody who was
 * complaining about us.
 *
 * It says what will happen and nothing more: the team looks into it, and a
 * number comes back. The button is the only way into the form from here, so a
 * visitor who was only venting is never put in front of one.
 */
function GrievanceOfferCard({
  d,
  offer,
  onOpen,
}: {
  d: AssistDict;
  offer: { category: GrievanceCategory; said: string };
  onOpen: (from: { category: GrievanceCategory; message: string }) => void;
}) {
  return (
    <div className="rounded-2xl border border-ink-hairline bg-paper-warm p-3.5">
      <p className="font-display text-[15px] font-semibold text-ink">{d.grievance.offerTitle}</p>
      <p className="mt-1 text-[13.5px] leading-[1.6] text-ink-soft">{d.grievance.offerBody}</p>
      <button
        type="button"
        onClick={() => onOpen({ category: offer.category, message: offer.said })}
        className="mt-2.5 rounded-full bg-navy-700 px-4 py-2 text-[13px] font-semibold text-white"
      >
        {d.grievance.offerAction}
      </button>
    </div>
  );
}

/**
 * Talk to somebody, when the assistant has run out of answers.
 *
 * This used to print a toll-free number. It is only ever shown where a call
 * can actually be made: the assistant is up, it simply did not know. Where
 * the lines are full, or where the API cannot be reached at all, there is no
 * call to offer and the callback form stands on its own.
 */
function CallNow({ d }: { d: AssistDict }) {
  return (
    <div className="mt-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
        {d.fallback.callLead}
      </p>
      <button
        type="button"
        onClick={requestAssistCall}
        aria-label={d.fallback.callAria}
        className="mt-1 inline-flex items-center gap-2 rounded-full bg-navy-700 px-4 py-2 text-[13px] font-semibold text-white"
      >
        <Icon name="phone" size={15} /> {d.fallback.callAction}
      </button>
      <p className="mt-1.5 text-[12.5px] text-ink-muted">{d.fallback.hours}</p>
    </div>
  );
}

/** Plain words for the reason the server gave, when it sends no text of its own. */
function reasonText(d: AssistDict, reason: string): string {
  const map: Record<string, string> = {
    "visitor-left": d.call.reasons.visitorLeft,
    inactivity: d.call.reasons.inactivity,
    "max-duration": d.call.reasons.maxDuration,
    "max-turns": d.call.reasons.maxTurns,
    "speech-budget": d.call.reasons.speechBudget,
    abuse: d.call.reasons.abuse,
    blocked: d.call.reasons.blocked,
    error: d.call.reasons.error,
    capacity: d.call.reasons.capacity,
    shutdown: d.call.reasons.shutdown,
  };
  return map[reason] ?? d.call.reasons.error;
}

/**
 * The live call, drawn as sound rather than as a handset.
 *
 * The shared set carries a telephone, and a telephone next to this control
 * read as "ring our landline" — which is the exact call this whole feature
 * exists to save. It is not a second microphone either: the microphone
 * beside it records a note, and these two are not the same thing.
 */
function WaveGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
      <g fill="currentColor">
        <rect x="3" y="10" width="2" height="4" rx="1" />
        <rect x="7.5" y="7" width="2" height="10" rx="1" />
        <rect x="12" y="4" width="2" height="16" rx="1" />
        <rect x="16.5" y="8" width="2" height="8" rx="1" />
        <rect x="21" y="10.5" width="2" height="3" rx="1" />
      </g>
    </svg>
  );
}

/** The one glyph the shared icon set does not carry. */
function MicGlyph() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
