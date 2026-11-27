import { Noto_Sans_Bengali } from "next/font/google";
import { inter, spaceGrotesk, spaceMono, lateFontClassNames } from "./shared";

/**
 * The Bengali page's faces: Noto Sans Bengali is the page (preloaded, `optional`,
 * so nothing in the body text moves when the file lands late), with Inter for the Latin
 * words and digits and the headings' and labels' faces from ./shared. The font is variable,
 * so one file holds every weight the page asks for, and only its own script's subset is
 * fetched. Loaded on Bengali pages only: this file is imported by src/fonts/index.ts and
 * reached only from app/[lang]/layout.tsx for this language.
 */
export const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  display: "optional",
  variable: "--font-noto-bengali",
});

/** On <html> from the first byte: on the Bengali page Noto Sans Bengali is the page. */
export const fontClassNames = [inter, spaceGrotesk, spaceMono, notoBengali].map((f) => f.variable).join(" ");

export { lateFontClassNames };
