"use client";

import { useState } from "react";

/**
 * The page's video as a click-to-load poster: the page carries one picture
 * and a play button, and the YouTube player is not requested until the visitor
 * presses it (the same rule as the film and explainer pages). The poster is a
 * real link to the video on YouTube, so it still works with no script.
 */
export default function HelpVideo({ id, title, thumbnail, watch }: { id: string; title: string; thumbnail: string; watch: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-navy-950 shadow-lift">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=hi&cc_lang_pref=hi&cc_load_policy=1`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <a
          href={watch}
          target="_blank"
          rel="noopener"
          aria-label={`वीडियो चलाइए: ${title}`}
          onClick={(e) => {
            // a plain click plays it here; a new-tab or modified click still opens YouTube
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            setPlaying(true);
          }}
          className="group absolute inset-0 block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a YouTube still, served by YouTube; next/image would route it through our own optimiser */}
          <img src={thumbnail} alt="" width={480} height={360} loading="lazy" decoding="async" className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
          <span aria-hidden className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-400 text-navy-950 shadow-glow transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
            </svg>
          </span>
        </a>
      )}
    </div>
  );
}
