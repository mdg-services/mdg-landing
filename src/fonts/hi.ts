import { Inter, Noto_Sans_Devanagari, Space_Grotesk, Space_Mono, Tiro_Devanagari_Hindi } from "next/font/google";

/**
 * The shared Latin faces are preloaded. The browser fetches the script face
 * when it sees text using it. The shared language layout imports every script,
 * so enabling automatic preloads here would fetch them all on every visit.
 * Optional body faces avoid moving text on a slow connection.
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

export const notoDeva = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  preload: false,
  display: "optional",
  variable: "--font-noto-deva",
});

export const tiroDeva = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-tiro",
});

/** On <html> from the first byte: on the Hindi page Noto Sans Devanagari is the page. */
export const fontClassNames = [inter, spaceGrotesk, spaceMono, notoDeva].map((f) => f.variable).join(" ");

/** The कवच marks' own face waits for the page to load, as on the English page. */
export const lateFontClassNames = tiroDeva.variable;
