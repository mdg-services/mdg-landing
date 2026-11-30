"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { LANG_STORE_KEY, langCookie, type Lang, type Versions } from "../i18n/lang";
import { useLang } from "../i18n/client";
import { buildMenu, matchTyped, placePopup, type Placement } from "./languageMenu";

/**
 * The language menu: a button with the page's language on it, and a list of
 * the languages to choose from. With eleven languages a row of side-by-side
 * links no longer fits a phone, so the choice sits behind one button.
 *
 * What is in the list is decided in `languageMenu.ts`: first this page's own
 * versions (`versions`), the current one marked, then, under a thin line, the
 * home pages of the languages this page does not exist in, so nobody is left
 * without a way to read the site in their language.
 *
 * Every entry is a plain link, and the list is in the HTML the server sends
 * even while it is closed (a search engine reads it, and so does a reader whose
 * script has not run): the URL decides the language, the server sends the right
 * words, and nobody waits for a script to translate the page. The link to an
 * English page of the site carries `?lang=en` (the proxy turns that into the
 * clean address plus the `mdg_lang` cookie), so choosing English works with no
 * script and in a new tab; without it a Hindi browser would be sent straight
 * back to /hi. The click only adds what a link cannot: the cookie at once, and
 * localStorage where the film pages look as well.
 *
 * Keyboard (the WAI-ARIA listbox pattern, with real focus moving along the
 * links): Enter, Space or the down arrow on the button opens it on the current
 * language (the up arrow on the last); the arrows, Home and End move; a letter
 * jumps to the next name that starts with it; Enter or Space follows the link;
 * Escape closes and gives focus back to the button; Tab closes and moves on;
 * a tap outside closes.
 *
 * `tone` picks the treatment for the surface it sits on: the white navbar,
 * or a navy band.
 */
export default function LanguageToggle({
  versions,
  tone = "light",
  className = "",
}: {
  /** Where each language's version of this page lives (a language with no version is listed under "Other languages"). */
  versions: Versions;
  tone?: "light" | "dark";
  className?: string;
}) {
  const { lang, t } = useLang();
  const menu = buildMenu(lang, versions);

  const uid = useId();
  const listId = `${uid}-list`;
  const headId = `${uid}-others`;
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<Placement | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const opts = useRef<(HTMLAnchorElement | null)[]>([]);
  /** The entry to put focus on as soon as the list is open and placed. */
  const pending = useRef<number | null>(null);
  const typed = useRef({ text: "", timer: 0 });

  const items = menu ? [...menu.twins, ...menu.others] : [];
  const count = items.length;
  const selected = Math.max(0, items.findIndex((i) => i.current));

  /** Focus an entry and keep it in view inside the list, without moving the page. */
  function focusAt(i: number) {
    const el = opts.current[i];
    const p = panel.current;
    if (!el || !p) return;
    el.focus({ preventScroll: true });
    const pad = 6;
    if (el.offsetTop - pad < p.scrollTop) p.scrollTop = Math.max(0, el.offsetTop - pad);
    else if (el.offsetTop + el.offsetHeight + pad > p.scrollTop + p.clientHeight) {
      p.scrollTop = el.offsetTop + el.offsetHeight + pad - p.clientHeight;
    }
  }

  /** Work out where the popup goes so that it stays on screen (see `placePopup`). */
  const measure = () => {
    const w = wrap.current;
    const p = panel.current;
    if (!w || !p) return;
    const a = w.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    // the screen, cut down by every ancestor that clips what overflows it (the phone menu's panel does)
    const bounds = { left: 0, top: 0, right: vw, bottom: vh };
    for (let el = w.parentElement; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (cs.overflowX === "visible" && cs.overflowY === "visible") continue;
      const r = el.getBoundingClientRect();
      bounds.left = Math.max(bounds.left, r.left);
      bounds.top = Math.max(bounds.top, r.top);
      bounds.right = Math.min(bounds.right, r.right);
      bounds.bottom = Math.min(bounds.bottom, r.bottom);
    }
    setPlace(
      placePopup({
        anchor: { left: a.left, top: a.top, right: a.right, bottom: a.bottom },
        width: p.offsetWidth,
        height: p.scrollHeight,
        bounds,
        rtl: getComputedStyle(w).direction === "rtl",
        capHeight: vh * 0.7,
      }),
    );
  };

  useLayoutEffect(() => {
    if (open) measure();
  }, [open]);

  // Put focus on the wanted entry once the list is open AND placed (its height is
  // then final, so the entry can be scrolled into view inside the list).
  useEffect(() => {
    if (open && place && pending.current !== null) {
      const i = pending.current;
      pending.current = null;
      focusAt(i);
    }
  }, [open, place]);

  // While open: a tap or a focus outside closes it, and a turned phone places it again.
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!wrap.current?.contains(e.target as Node)) {
        setOpen(false);
        setPlace(null);
      }
    };
    const again = () => measure();
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    window.addEventListener("resize", again);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      window.removeEventListener("resize", again);
    };
  }, [open]);

  useEffect(() => {
    const state = typed.current;
    return () => window.clearTimeout(state.timer);
  }, []);

  if (!menu) return null;

  function show(at: number) {
    pending.current = at;
    setOpen(true);
  }

  function close(refocus: boolean) {
    pending.current = null;
    setOpen(false);
    setPlace(null);
    if (refocus) button.current?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const onButton = button.current?.contains(e.target as Node) ?? false;
    const here = onButton ? -1 : opts.current.findIndex((o) => o === document.activeElement);
    const go = (i: number) => (open ? focusAt(i) : show(i));
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        go(here < 0 ? selected : (here + 1) % count);
        return;
      case "ArrowUp":
        e.preventDefault();
        go(here < 0 ? count - 1 : (here - 1 + count) % count);
        return;
      case "Home":
        if (open) {
          e.preventDefault();
          focusAt(0);
        }
        return;
      case "End":
        if (open) {
          e.preventDefault();
          focusAt(count - 1);
        }
        return;
      case "Escape":
        if (open) {
          e.preventDefault();
          e.stopPropagation();
          close(true);
        }
        return;
      case "Tab":
        if (open) {
          // focus goes back to the button first, so that Tab (or Shift+Tab) moves on from where the menu is
          button.current?.focus();
          close(false);
        }
        return;
      case " ":
        // a link answers Enter by itself; Space has to be told to
        if (here >= 0) {
          e.preventDefault();
          opts.current[here]?.click();
        }
        return;
      default: {
        if (e.key.length !== 1) return;
        const buf = typed.current;
        window.clearTimeout(buf.timer);
        buf.text += e.key;
        buf.timer = window.setTimeout(() => (buf.text = ""), 700);
        const hit = matchTyped(items, buf.text, here < 0 ? selected : here);
        if (hit >= 0) {
          e.preventDefault();
          go(hit);
        }
      }
    }
  }

  const current = items[selected];
  const light = tone === "light";

  const buttonTone = light
    ? "border-ink-hairline bg-white text-ink hover:bg-paper-warm aria-expanded:border-navy-300"
    : "border-white/20 bg-white/10 text-white hover:bg-white/15 aria-expanded:border-white/40";
  const iconTone = light ? "text-navy-700" : "text-gold-300";
  const panelTone = light ? "border-ink-hairline bg-white text-ink" : "border-white/15 bg-navy-900 text-white";
  const headTone = light ? "text-ink-muted" : "text-navy-200";
  const ruleTone = light ? "border-ink-hairline" : "border-white/15";
  const optOn = light ? "bg-navy-700 text-white" : "bg-gold-400 text-navy-950";
  const optOff = light ? "text-ink hover:bg-paper-warm" : "text-navy-100 hover:bg-white/10 hover:text-white";

  const row = (item: (typeof items)[number], i: number) => (
    <li key={item.code} role="presentation">
      <a
        ref={(el) => {
          opts.current[i] = el;
        }}
        href={item.href}
        role="option"
        aria-selected={item.current}
        aria-current={item.current ? "true" : undefined}
        lang={item.code}
        hrefLang={item.bcp47}
        dir={item.dir}
        tabIndex={-1}
        title={item.title}
        onClick={(e) => {
          remember(item.code);
          if (item.current) {
            // already here: nothing to load
            e.preventDefault();
            close(true);
          } else {
            // closed again if the browser's back button brings this page back from its cache
            close(false);
          }
        }}
        className={`flex min-h-[44px] items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-start text-[15px] font-medium leading-snug transition-colors duration-150 motion-reduce:transition-none ${
          item.current ? optOn : optOff
        }`}
      >
        <span>{item.native}</span>
        {item.current && (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="shrink-0">
            <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </a>
    </li>
  );

  return (
    <div ref={wrap} onKeyDown={onKeyDown} className={`relative inline-flex shrink-0 ${className}`}>
      <button
        ref={button}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${t.ui.languageAria}: ${current.native}`}
        onClick={() => (open ? close(false) : show(selected))}
        className={`lang-menu-button inline-flex h-11 w-[8.5rem] items-center gap-2 rounded-full border ps-3 pe-2.5 text-[13px] font-semibold transition-colors duration-200 motion-reduce:transition-none lg:h-10 ${buttonTone}`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className={`shrink-0 ${iconTone}`}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
        <span lang={current.code} className="min-w-0 flex-1 truncate text-start">
          {current.native}
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden
          className="lang-menu-chevron shrink-0 opacity-70"
          style={{ transform: open ? "rotate(180deg)" : "none" }}
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        ref={panel}
        id={listId}
        role="listbox"
        aria-label={t.ui.languageAria}
        hidden={!open}
        data-tone={tone}
        data-side={place?.side ?? "below"}
        style={
          place
            ? { insetInlineStart: place.inlineStart, insetInlineEnd: "auto", maxHeight: place.maxHeight, maxWidth: place.maxWidth }
            : undefined
        }
        className={`lang-menu-panel absolute z-10 w-max min-w-[11rem] overflow-y-auto overscroll-contain rounded-2xl border p-1.5 shadow-lift ${panelTone}`}
      >
        <ul role="presentation" className="m-0 list-none p-0">
          {menu.twins.map((item, i) => row(item, i))}
        </ul>
        {menu.others.length > 0 && (
          <>
            <div role="presentation" className={`mx-2 mb-2 mt-1.5 border-t ${ruleTone}`} />
            {/* the heading is the group's name; it is not an entry, so it stays out of the list's own reading */}
            <p id={headId} aria-hidden="true" className={`px-3.5 pb-1 text-[12px] font-medium leading-snug ${headTone}`}>
              {t.ui.languageOthers}
            </p>
            <ul role="group" aria-labelledby={headId} className="m-0 list-none p-0">
              {menu.others.map((item, i) => row(item, menu.twins.length + i))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

/** A choice made on purpose: kept for a year, where the proxy and the film pages can read it. */
function remember(lang: Lang) {
  try {
    document.cookie = langCookie(lang);
  } catch {
    /* cookies blocked: the page still switches, it just will not be remembered */
  }
  try {
    localStorage.setItem(LANG_STORE_KEY, lang);
  } catch {
    /* private mode, storage disabled */
  }
}
