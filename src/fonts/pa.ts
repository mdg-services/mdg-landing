import { Noto_Sans_Gurmukhi } from "next/font/google";
import { inter, spaceGrotesk, spaceMono, lateFontClassNames } from "./shared";

/**
 * The Punjabi (Gurmukhi) page's faces: Noto Sans Gurmukhi is the page (`optional`,
 * so nothing in the body text moves when the file lands late), with Inter for the Latin
 * words and digits and the headings' and labels' faces from ./shared. The font is variable,
 * so one file holds every weight the page asks for, and only its own script's subset is
 * fetched.
 */
export const notoGurmukhi = Noto_Sans_Gurmukhi({
  subsets: ["gurmukhi"],
  preload: false,
  display: "optional",
  variable: "--font-noto-gurmukhi",
});

/** On <html> from the first byte: on the Punjabi (Gurmukhi) page Noto Sans Gurmukhi is the page. */
export const fontClassNames = [inter, spaceGrotesk, spaceMono, notoGurmukhi].map((f) => f.variable).join(" ");

export { lateFontClassNames };
