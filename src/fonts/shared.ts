import { Inter, Space_Grotesk, Space_Mono, Tiro_Devanagari_Hindi } from "next/font/google";

/**
 * The four faces every non-English page shares with the English one: Inter for
 * the Latin words and digits between the script's letters, Space Grotesk and
 * Space Mono for headings and tracked labels, and Tiro Devanagari Hindi for the
 * कवच marks (Devanagari in every language). One definition here, imported by each
 * language's file (`bn.ts`, `ta.ts`, …), so a language file only names its own
 * script's face. src/fonts/hi.ts and or.ts keep their own copies (they predate this
 * file); the settings are the same, and their long reasoning is in hi.ts and en.ts:
 * Inter and the script face are `optional` so nothing in the body text moves when a
 * file lands late, Space Grotesk is `swap`, Space Mono is `swap` with a hand-made
 * fallback of the same width.
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "optional",
  variable: "--font-inter",
});

export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-grotesk",
});

export const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-space-mono",
  // "Space Mono Fallback" is declared by hand in src/index.css
  adjustFontFallback: false,
  fallback: ["Space Mono Fallback", "ui-monospace", "monospace"],
});

export const tiroDeva = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-tiro",
});

/** The कवच marks' own face waits for the page to load, as on every page. */
export const lateFontClassNames = tiroDeva.variable;
